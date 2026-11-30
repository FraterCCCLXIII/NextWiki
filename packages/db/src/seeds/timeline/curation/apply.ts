import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { sql } from "drizzle-orm";
import * as schema from "../../../schema/index.js";
import { chunk, inBatch, upsertSource, type Db } from "../../kosmo/util.js";
import type { CurationLink, CurationPatch, CurationSet } from "./types.js";

export const CURATION_SOURCE_KEY = "timeline-curation";

type Row = Record<string, unknown>;
const rowsOf = (res: unknown): Row[] => (Array.isArray(res) ? (res as Row[]) : ((res as { rows?: Row[] }).rows ?? []));
const norm = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

interface Entity {
  id: number;
  slug: string;
  name: string;
  type: string | null;
  summary: string | null;
  data: Record<string, unknown>;
  timeStart: number | null;
  timeEnd: number | null;
  timePrecisionYears: number | null;
  timeKind: string | null;
}
/** The entity columns curation may change, as they were before any patch. Stored so a patch can be undone. */
type Prev = Pick<Entity, "type" | "summary" | "timeStart" | "timeEnd" | "timePrecisionYears" | "timeKind"> & { data: Record<string, unknown> };

export interface CurationReport {
  sets: { id: string; label: string; links: number; patches: number }[];
  linksWritten: number;
  linksAlreadyHeld: number;
  entitiesPatched: number;
  dateClaims: number;
  reverted: number;
  problems: { set: string; ref: string; reason: string }[];
}

export async function loadSets(): Promise<CurationSet[]> {
  const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "sets");
  if (!fs.existsSync(dir)) return [];
  const out: CurationSet[] = [];
  for (const f of fs.readdirSync(dir).filter((f) => /\.(ts|js)$/.test(f) && !f.endsWith(".d.ts") && !f.startsWith("_")).sort()) {
    const mod = (await import(pathToFileURL(path.join(dir, f)).href)) as { default?: CurationSet | CurationSet[] };
    if (!mod.default) continue;
    out.push(...(Array.isArray(mod.default) ? mod.default : [mod.default]));
  }
  return out;
}

async function fetchEntities(db: Db, slugs: string[]): Promise<Map<string, Entity>> {
  const map = new Map<string, Entity>();
  for (const batch of chunk([...new Set(slugs)], 2000)) {
    const res = rowsOf(
      await db.execute(sql`
        select id, slug, name, type, summary, data, time_start, time_end, time_precision_years, time_kind
        from kosmo_entities where slug in (${sql.join(batch.map((s) => sql`${s}`), sql`, `)})`)
    );
    for (const r of res)
      map.set(String(r.slug), {
        id: Number(r.id),
        slug: String(r.slug),
        name: String(r.name),
        type: (r.type as string | null) ?? null,
        summary: (r.summary as string | null) ?? null,
        data: (r.data as Record<string, unknown>) ?? {},
        timeStart: r.time_start == null ? null : Number(r.time_start),
        timeEnd: r.time_end == null ? null : Number(r.time_end),
        timePrecisionYears: r.time_precision_years == null ? null : Number(r.time_precision_years),
        timeKind: (r.time_kind as string | null) ?? null,
      });
  }
  return map;
}

/**
 * Undoes the previous run: restores every patched entity from the `prev` snapshot kept in
 * `data.curation`, and deletes every claim the curation source wrote. After this the database is as
 * the seeds left it, so re-applying the current files is a pure function of (seeds, files) and an
 * entry removed from a file really disappears. An entity re-seeded since the last run has no
 * `data.curation` (the importer rewrites `data`), so it is simply not touched here.
 */
async function revert(db: Db, sourceId: number): Promise<number> {
  const res = rowsOf(
    await db.execute(sql`
      with r as (
        update kosmo_entities e set
          type = e.data->'curation'->'prev'->>'type',
          summary = e.data->'curation'->'prev'->>'summary',
          time_start = (e.data->'curation'->'prev'->>'timeStart')::double precision,
          time_end = (e.data->'curation'->'prev'->>'timeEnd')::double precision,
          time_precision_years = (e.data->'curation'->'prev'->>'timePrecisionYears')::double precision,
          time_kind = e.data->'curation'->'prev'->>'timeKind',
          data = e.data->'curation'->'prev'->'data'
        where e.data ? 'curation' and e.data->'curation' ? 'prev'
        returning 1)
      select count(*)::int as n from r`)
  );
  await db.execute(sql`delete from kosmo_claims where source_id = ${sourceId}`);
  return Number(res[0]?.n ?? 0);
}

const precisionFor = (p: CurationPatch["set"], start: number, end: number | null) => {
  if (p.startMin != null && p.startMax != null) return Math.max((p.startMax - p.startMin) / 2, 1);
  if (p.approx) return Math.max(Math.abs((end ?? start) - start) * 0.05, Math.abs(start) > 1000 ? 50 : 10);
  return 1;
};

/**
 * Applies every set under ./sets. Safe to run any number of times and after any partial reseed.
 * With `check`, loads and resolves everything and reports, but writes nothing.
 */
export async function applyCuration(db: Db, opts: { check?: boolean; only?: string[] } = {}): Promise<CurationReport> {
  const report: CurationReport = { sets: [], linksWritten: 0, linksAlreadyHeld: 0, entitiesPatched: 0, dateClaims: 0, reverted: 0, problems: [] };
  // A write undoes the whole previous run first, so it must re-apply every set; a subset is check-only.
  if (opts.only && !opts.check) throw new Error("--only is for --check: a write always applies every set");
  const sets = (await loadSets()).filter((s) => !opts.only || opts.only.includes(s.id));
  // Sets read the database as the seeds left it, not as the last curation run left it.
  const sourceId = opts.check ? 0 : await upsertSource(db, { key: CURATION_SOURCE_KEY, title: "Timeline curation (reviewed links and corrections)" });
  if (!opts.check) report.reverted = await revert(db, sourceId);

  const links: (CurationLink & { setId: string })[] = [];
  const patches: (CurationPatch & { setId: string })[] = [];
  for (const s of sets) {
    const out = await s.load(db);
    for (const l of out.links ?? []) links.push({ ...l, setId: s.id });
    for (const p of out.patches ?? []) patches.push({ ...p, setId: s.id });
    report.sets.push({ id: s.id, label: s.label, links: out.links?.length ?? 0, patches: out.patches?.length ?? 0 });
  }

  const ents = await fetchEntities(db, [...links.flatMap((l) => [l.from, l.to]), ...patches.map((p) => p.slug)]);
  const resolve = (set: string, slug: string, expected: string | undefined, ref: string): Entity | null => {
    const e = ents.get(slug);
    if (!e) { report.problems.push({ set, ref, reason: `no entity with slug ${slug}` }); return null; }
    if (expected != null && norm(expected) !== norm(e.name)) {
      report.problems.push({ set, ref, reason: `drift: ${slug} is now "${e.name}", expected "${expected}"` });
      return null;
    }
    return e;
  };

  // ---- patches: fold every patch for an entity into one write --------------------------------------
  const folded = new Map<string, { e: Entity; next: Entity; sets: Set<string>; basis: string[]; date?: CurationPatch["set"] }>();
  for (const p of patches) {
    if (!p.basis?.trim()) { report.problems.push({ set: p.setId, ref: p.slug, reason: "patch without a basis" }); continue; }
    const e = resolve(p.setId, p.slug, p.name, p.slug);
    if (!e) continue;
    let f = folded.get(p.slug);
    if (!f) { f = { e, next: { ...e, data: { ...e.data } }, sets: new Set(), basis: [] }; folded.set(p.slug, f); }
    const n = f.next;
    const s = p.set;
    if (s.type !== undefined) n.type = s.type;
    if (s.summary !== undefined) n.summary = s.summary;
    if (s.region !== undefined) n.data.region = s.region;
    if (s.confidence !== undefined) n.data.confidence = s.confidence;
    if (s.start !== undefined) {
      if (!Number.isFinite(s.start) || (s.end != null && s.end < s.start)) { report.problems.push({ set: p.setId, ref: p.slug, reason: "bad start/end" }); continue; }
      const end = s.end === undefined ? n.timeEnd : s.end;
      n.timeStart = s.start;
      n.timeEnd = end != null && end !== s.start ? end : null;
      n.timePrecisionYears = precisionFor(s, s.start, n.timeEnd);
      n.timeKind = n.timeEnd != null ? "interval" : "instant";
      n.data.timeline = true;
      if (s.approx !== undefined) n.data.approx = s.approx || undefined;
      delete n.data.undated;
      f.date = s;
    }
    for (const [k, v] of Object.entries(s.data ?? {})) { if (v === null) delete n.data[k]; else n.data[k] = v; }
    if (s.addSources?.length) n.data.sources = [...new Set([...((n.data.sources as string[] | undefined) ?? []), ...s.addSources])];
    f.sets.add(p.setId);
    if (!f.basis.includes(p.basis)) f.basis.push(p.basis);
  }

  // ---- links ------------------------------------------------------------------------------------
  const resolved: { l: CurationLink & { setId: string }; a: Entity; b: Entity }[] = [];
  const seen = new Set<string>();
  for (const l of links) {
    const ref = `${l.from} -${l.type}-> ${l.to}`;
    if (!l.basis?.trim()) { report.problems.push({ set: l.setId, ref, reason: "link without a basis" }); continue; }
    const a = resolve(l.setId, l.from, l.fromName, ref);
    const b = resolve(l.setId, l.to, l.toName, ref);
    if (!a || !b) continue;
    if (a.id === b.id) { report.problems.push({ set: l.setId, ref, reason: "links an entity to itself" }); continue; }
    const k = `${a.id}|${l.type}|${b.id}`;
    // same_as is symmetric: the reverse of a link already listed adds nothing
    if (seen.has(k) || (l.type === "same_as" && seen.has(`${b.id}|${l.type}|${a.id}`))) continue;
    seen.add(k);
    resolved.push({ l, a, b });
  }

  if (opts.check) {
    report.entitiesPatched = folded.size;
    report.linksWritten = resolved.length;
    return report;
  }

  for (const batch of chunk([...folded.values()], 200)) {
    await inBatch(db, async (tx) => {
      for (const f of batch) {
        const prev: Prev = { type: f.e.type, summary: f.e.summary, timeStart: f.e.timeStart, timeEnd: f.e.timeEnd, timePrecisionYears: f.e.timePrecisionYears, timeKind: f.e.timeKind, data: f.e.data };
        const data = { ...f.next.data, curation: { sets: [...f.sets], basis: f.basis, prev } };
        await tx.execute(sql`
          update kosmo_entities set type = ${f.next.type}, summary = ${f.next.summary},
            time_start = ${f.next.timeStart}, time_end = ${f.next.timeEnd},
            time_precision_years = ${f.next.timePrecisionYears}, time_kind = ${f.next.timeKind},
            data = ${JSON.stringify(data)}::jsonb, updated_at = now()
          where id = ${f.e.id}`);
        if (f.date) {
          // "curated", not "best": the source's own date claim (if any) stays beside it, untouched.
          const q = { earliest: f.date.startMin, latest: f.date.startMax, approx: f.date.approx || undefined, calendar: "astronomical", basis: f.basis.join(" | ") };
          const rows = [{ subjectId: f.e.id, predicate: "time_start", valueText: "curated", valueNum: f.next.timeStart!, valueErr: f.next.timePrecisionYears, unit: "year", sourceId, method: "inferred" as const, qualifiers: q }];
          if (f.next.timeEnd != null) rows.push({ ...rows[0]!, predicate: "time_end", valueNum: f.next.timeEnd });
          await tx.insert(schema.kosmoClaims).values(rows).onConflictDoNothing();
          report.dateClaims += rows.length;
        }
        report.entitiesPatched++;
      }
    });
  }

  for (const batch of chunk(resolved, 500)) {
    const inserted = await db
      .insert(schema.kosmoClaims)
      .values(batch.map(({ l, a, b }) => ({
        subjectId: a.id,
        predicate: `timeline:${l.type}`,
        objectId: b.id,
        sourceId,
        method: "inferred" as const,
        qualifiers: { cat: l.cat ?? "other", weight: l.weight, curated: true, set: l.setId, basis: l.basis },
      })))
      // A source dataset that already states the same relation keeps its own claim and provenance.
      .onConflictDoNothing()
      .returning();
    report.linksWritten += inserted.length;
    report.linksAlreadyHeld += batch.length - inserted.length;
  }
  return report;
}

export function printReport(r: CurationReport, check: boolean) {
  console.log(`\nCuration${check ? " (check, nothing written)" : ""}`);
  for (const s of r.sets) console.log(`  ${s.id.padEnd(34)} ${String(s.links).padStart(5)} links ${String(s.patches).padStart(5)} patches   ${s.label}`);
  console.log(`  ${check ? "would write" : "wrote"} ${r.linksWritten} links (${r.linksAlreadyHeld} already stated by a source), patched ${r.entitiesPatched} entities, ${r.dateClaims} date claims; reverted ${r.reverted} from the previous run`);
  if (r.problems.length) {
    console.log(`  ${r.problems.length} entries NOT applied:`);
    const by = new Map<string, number>();
    for (const p of r.problems) by.set(`${p.set}: ${p.reason.replace(/tl-[^\s"]+/g, "<slug>").replace(/"[^"]*"/g, '"…"')}`, (by.get(`${p.set}: ${p.reason.replace(/tl-[^\s"]+/g, "<slug>").replace(/"[^"]*"/g, '"…"')}`) ?? 0) + 1);
    for (const [k, n] of [...by.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`    ${n} × ${k}`);
    for (const p of r.problems.slice(0, 15)) console.log(`    - [${p.set}] ${p.ref}: ${p.reason}`);
  }
}
