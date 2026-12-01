import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { sql } from "drizzle-orm";
import { db } from "../../index.js";
import { importBundle, purgeDataset, reassertExternalIds, validate, type DeclaredExternalId } from "./import.js";
import { qualityIssues } from "./quality.js";
import type { TimelineSource } from "./types.js";

/**
 *   pnpm db:seed:timeline                    import every source in ./sources
 *   pnpm db:seed:timeline --check            load + validate + report, write nothing
 *   pnpm db:seed:timeline --only bardiya,csv-tables
 *   pnpm db:seed:timeline --root ~/Documents/github   where the research repos live
 */
const args = process.argv.slice(2);
const check = args.includes("--check");
const strict = args.includes("--strict");
const only = args.includes("--only") ? args[args.indexOf("--only") + 1]!.split(",") : null;
const root = args.includes("--root") ? args[args.indexOf("--root") + 1]! : path.join(os.homedir(), "Documents/github");

const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "sources");
const files = fs.readdirSync(dir).filter((f) => /\.(ts|js)$/.test(f) && !f.endsWith(".d.ts") && !f.startsWith("_") && !/-config\./.test(f)).sort();

let failed = 0;
const declaredIds: DeclaredExternalId[] = [];
for (const f of files) {
  const mod = (await import(pathToFileURL(path.join(dir, f)).href)) as { default?: TimelineSource };
  const source = mod.default;
  if (!source) { console.warn(`! ${f}: no default export, skipped`); continue; }
  if (only && !only.includes(source.id)) continue;
  try {
    const t0 = Date.now();
    const bundle = await source.load({ root });
    if (source.dedupe) {
      const norm = (n: string) => n.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
      const own = new Set(bundle.records.map((r) => r.dataset));
      const existing = new Map<string, number[]>();
      const res = (await db.execute(sql`select name, time_start, data->>'dataset' as ds from kosmo_entities where slug like 'tl-%'`)) as unknown as { name: string; time_start: number | null; ds: string }[] | { rows: { name: string; time_start: number | null; ds: string }[] };
      for (const row of Array.isArray(res) ? res : res.rows) {
        if (row.time_start == null || own.has(row.ds)) continue;
        const k = norm(row.name);
        if (k.length >= 4) existing.set(k, [...(existing.get(k) ?? []), Number(row.time_start)]);
      }
      const keep: typeof bundle.records = [];
      const kept = new Map<string, number[]>();
      let dropped = 0;
      for (const r of bundle.records) {
        const k = norm(r.name);
        const tol = r.approx ? 250 : 100;
        const start = r.undated ? undefined : r.start;
        // an undated record can still be held elsewhere, but without a date it cannot be a date match
        const near = (arr?: number[]) => start != null && arr?.some((y) => Math.abs(y - start) <= tol);
        if (k.length >= 4 && (near(existing.get(k)) || near(kept.get(k)))) { dropped++; continue; }
        if (start != null) kept.set(k, [...(kept.get(k) ?? []), start]);
        keep.push(r);
      }
      bundle.records = keep;
      if (bundle.relations) { const ids = new Set(keep.map((r) => `${r.dataset}:${r.key}`)); bundle.relations = bundle.relations.filter((x) => ids.has(x.from) && ids.has(x.to)); }
      console.log(`\n  dedupe: dropped ${dropped} records already held by other datasets or repeated within this one`);
    }
    const report = validate(bundle);
    const quality = qualityIssues(source, bundle, report);
    const reasons = new Map<string, number>();
    for (const p of report.problems) reasons.set(p.reason.replace(/\d+/g, "N"), (reasons.get(p.reason.replace(/\d+/g, "N")) ?? 0) + 1);
    console.log(`\n${source.id} — ${source.label}`);
    console.log(`  records ${report.valid.length}/${report.records}, relations ${bundle.relations?.length ?? 0}, years ${Number.isFinite(report.minYear) ? `${report.minYear}..${report.maxYear}` : "-"}, ${Date.now() - t0} ms`);
    if (reasons.size) console.log("  skipped:", Object.fromEntries([...reasons.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)));
    if (quality.length) {
      const counts = quality.reduce<Record<string, number>>((acc, issue) => {
        const key = `${issue.severity}: ${issue.reason}`;
        acc[key] = (acc[key] ?? 0) + 1;
        return acc;
      }, {});
      console.log("  quality:", Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8)));
      if (strict && quality.some((issue) => issue.severity === "error")) {
        failed++;
        console.error("  strict quality gate failed; no records written for this source");
        continue;
      }
    }
    const datasets = new Set(report.valid.map((r) => r.dataset));
    if (!check) {
      for (const d of datasets) await purgeDataset(db, d);
      const res = await importBundle(db, source, bundle, report);
      declaredIds.push(...(res.declared ?? []));
      console.log(`  wrote ${res.entities} entities, ${res.relations} relations`);
    }
  } catch (e) {
    failed++;
    console.error(`! ${source.id} failed:`, e instanceof Error ? e.message : e);
  }
}

if (!check) {
  // External ids skipped because an entity purged later in this run still held them (see import.ts).
  const ext = await reassertExternalIds(db, declaredIds);
  console.log(`\nExternal ids: registered ${ext.added} that an earlier holder had blocked; ${ext.held.length} are held by another entity.`);
  for (const h of ext.held.slice(0, 8)) console.log(`  ${h.scheme}:${h.value} declared by ${h.slug}, held by ${h.holder}`);

  // tie timeline entities to wiki articles with the same title (exact, case-insensitive); never overwrites an existing link
  const linked = await db.execute(sql`
    update kosmo_entities e set page_id = p.id
    from (select distinct on (lower(title)) id, lower(title) as t from wiki_pages order by lower(title), id) p
    where e.page_id is null and e.slug like 'tl-%' and lower(e.name) = p.t
      and coalesce(e.data->>'noPageLink', 'false') <> 'true'
    returning e.id`);
  const n = Array.isArray(linked) ? linked.length : ((linked as { rowCount?: number }).rowCount ?? 0);
  console.log(`\nLinked ${n} timeline entities to wiki pages by title.`);

  // A held corridor site may be a one-line CSV row without coordinates or with a placeholder year;
  // the atlas supplies both. Then the corpus pantheon's tradition membership goes onto held deities.
  const { mergeHeldAtlas } = await import("./sources/_gandhara-sites.js");
  const filled = await mergeHeldAtlas(db);
  console.log(`Filled ${filled} already-held corridor sites from the Gandhāra atlas.`);
  const { mergeHeldDeities } = await import("./sources/_gandhara-pantheon.js");
  const deityLinks = await mergeHeldDeities(db);
  console.log(`Linked ${deityLinks} already-held deities to their Gandhāra tradition.`);

  // The corpus's own source keys, so a date claim credits a registered, licensed row and not a bare key.
  const { registerCorridorSources } = await import("./sources/_gandhara-sources.js");
  const corridor = await registerCorridorSources(db);
  console.log(`Registered ${corridor.sources} corridor source keys; linked ${corridor.claims} date claims to them.`);

  // Last, always, and even after `--only`: purging one dataset cascades away every cross-dataset
  // claim that touched it, and re-importing overwrites patched fields. The curation files are the
  // record; this rebuilds their projection. See curation/types.ts.
  const { applyCuration, printReport } = await import("./curation/apply.js");
  printReport(await applyCuration(db), false);
}
process.exit(failed ? 1 : 0);
