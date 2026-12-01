import { sql } from "drizzle-orm";
import {
  addClaim,
  addExternalId,
  chunk,
  ensureTaxon,
  inBatch,
  linkEntityTaxon,
  slugify,
  upsertEntity,
  upsertSource,
  type Db,
} from "../kosmo/util.js";
import * as schema from "../../schema/index.js";
import { slugifyKey } from "./dates.js";
import { canonicalType } from "./curation/vocabulary.js";
import { regionFor } from "./normalize.js";
import type { TimelineBundle, TimelineRecord, TimelineSource } from "./types.js";

export const entitySlug = (r: Pick<TimelineRecord, "dataset" | "key">) => `tl-${r.dataset}-${slugifyKey(r.key) || slugify(r.key)}`;

export interface ValidationReport {
  records: number;
  valid: TimelineRecord[];
  problems: { ref: string; reason: string }[];
  minYear: number;
  maxYear: number;
}

/** Drops records the database cannot hold and reports why. */
export function validate(bundle: TimelineBundle): ValidationReport {
  const seen = new Set<string>();
  const valid: TimelineRecord[] = [];
  const problems: { ref: string; reason: string }[] = [...(bundle.skipped ?? [])];
  let minYear = Infinity;
  let maxYear = -Infinity;
  for (const r of bundle.records) {
    const ref = `${r.dataset}:${r.key}`;
    if (!r.name?.trim()) { problems.push({ ref, reason: "empty name" }); continue; }
    if (!r.undated) {
      if (!Number.isFinite(r.start)) { problems.push({ ref, reason: "start is not a number" }); continue; }
      if (r.end != null && !Number.isFinite(r.end)) { problems.push({ ref, reason: "end is not a number" }); continue; }
      if (r.start! < -14e9 || r.start! > 3000) { problems.push({ ref, reason: `start ${r.start} outside -14e9..3000` }); continue; }
    }
    if (!r.lane?.trim()) { problems.push({ ref, reason: "empty lane" }); continue; }
    const slug = entitySlug(r);
    if (seen.has(slug)) { problems.push({ ref, reason: "duplicate key" }); continue; }
    seen.add(slug);
    const rec = { ...r };
    if (rec.undated) {
      delete rec.start;
      delete rec.end;
      valid.push(rec);
      continue;
    }
    if (rec.end != null && rec.end < rec.start!) [rec.start, rec.end] = [rec.end, rec.start];
    if (rec.end === rec.start) delete rec.end;
    valid.push(rec);
    minYear = Math.min(minYear, rec.start!);
    maxYear = Math.max(maxYear, rec.end ?? rec.start!);
  }
  return { records: bundle.records.length, valid, problems, minYear, maxYear };
}

const precisionOf = (r: TimelineRecord, start: number) => {
  if (r.startMin != null && r.startMax != null) return Math.max((r.startMax - r.startMin) / 2, 1);
  if (r.approx) return Math.max(Math.abs((r.end ?? start) - start) * 0.05, Math.abs(start) > 1000 ? 50 : 10);
  return 1;
};

/** Writes one dataset: entities, date claims, lane taxa, external ids and relations. Idempotent. */
export async function importBundle(db: Db, source: TimelineSource, bundle: TimelineBundle, report: ValidationReport) {
  const first = report.valid[0];
  if (!first) return { entities: 0, relations: 0, declared: [] as DeclaredExternalId[] };
  const sourceId = await upsertSource(db, { key: `timeline-${first.dataset}`, title: source.label });
  const rootTaxon = await ensureTaxon(db, { scheme: "history", slug: "timeline-lanes", name: "Timeline lanes" });
  const datasetTaxon = new Map<string, number>();
  const laneTaxon = new Map<string, number>();
  const idByRef = new Map<string, number>();
  const declared: DeclaredExternalId[] = [];

  for (const batch of chunk(report.valid, 150)) {
    await inBatch(db, async (tx) => {
      for (const r of batch) {
        let dTax = datasetTaxon.get(r.dataset);
        if (!dTax) {
          dTax = await ensureTaxon(tx, { scheme: "history", slug: `lane-${r.dataset}`, name: r.datasetLabel, parentId: rootTaxon });
          datasetTaxon.set(r.dataset, dTax);
        }
        const laneKey = `${r.dataset}|${r.lane}`;
        let lTax = laneTaxon.get(laneKey);
        if (!lTax) {
          lTax = await ensureTaxon(tx, { scheme: "history", slug: `lane-${r.dataset}-${slugifyKey(r.lane) || "x"}`, name: r.lane, parentId: dTax });
          laneTaxon.set(laneKey, lTax);
        }
        const precision = r.undated ? null : precisionOf(r, r.start!);
        // The controlled vocabulary is enforced here, for every dataset; the source's word is kept.
        const canon = canonicalType(r);
        const id = await upsertEntity(tx, {
          slug: entitySlug(r),
          kind: r.kind,
          name: r.name.slice(0, 400),
          type: canon.type,
          summary: r.summary ?? null,
          sourceId,
          timeStart: r.undated ? null : r.start!,
          timeEnd: r.undated ? null : r.end ?? null,
          timePrecisionYears: precision,
          timeKind: r.undated ? null : r.end != null ? "interval" : "instant",
          data: {
            // `timeline` means "has a place on the time axis". An undated entity has none, so it
            // must not carry the flag: the timeline view filters on time_start, and a stale `true`
            // here would mislead any consumer that reads the flag instead.
            ...(r.undated ? {} : { timeline: true }),
            dataset: r.dataset,
            datasetLabel: r.datasetLabel,
            lane: r.lane,
            region: regionFor(r.lane, r.region),
            confidence: r.confidence,
            approx: r.approx || undefined,
            lat: r.lat,
            lon: r.lon,
            rank: r.rank,
            sources: r.sources,
            ...(r.data ?? {}),
            typeRaw: canon.raw,
          },
        });
        idByRef.set(`${r.dataset}:${r.key}`, id);
        await linkEntityTaxon(tx, id, lTax);
        for (const ext of r.externalIds ?? []) {
          await addExternalId(tx, { entityId: id, scheme: ext.scheme, value: ext.value, url: ext.url ?? null, sourceId });
          declared.push({ slug: entitySlug(r), scheme: ext.scheme, value: ext.value, url: ext.url ?? null, sourceId });
        }
        if (r.undated) continue;
        const qualifiers = { earliest: r.startMin, latest: r.startMax, approx: r.approx || undefined, calendar: "astronomical" };
        await addClaim(tx, { subjectId: id, predicate: "time_start", valueText: "best", valueNum: r.start!, valueErr: precision, unit: "year", sourceId, method: "verbatim", qualifiers });
        if (r.end != null) await addClaim(tx, { subjectId: id, predicate: "time_end", valueText: "best", valueNum: r.end, valueErr: precision, unit: "year", sourceId, method: "verbatim", qualifiers: { approx: r.approx || undefined, calendar: "astronomical" } });
      }
    });
  }

  let relations = 0;
  for (const batch of chunk(bundle.relations ?? [], 300)) {
    await inBatch(db, async (tx) => {
      for (const rel of batch) {
        const a = idByRef.get(rel.from);
        const b = idByRef.get(rel.to);
        if (!a || !b || a === b) continue;
        await addClaim(tx, {
          subjectId: a,
          predicate: `timeline:${rel.type}`,
          objectId: b,
          sourceId,
          method: "verbatim",
          note: rel.basis ?? null,
          qualifiers: {
            cat: rel.cat,
            weight: rel.weight,
            sources: rel.sources,
          },
        });
        relations++;
      }
    });
  }
  return { entities: report.valid.length, relations, declared };
}

export interface DeclaredExternalId { slug: string; scheme: string; value: string; url: string | null; sourceId: number }

/**
 * Re-asserts every external id the sources of this run declared, after all of them are written.
 *
 * WHY. `(scheme, value)` is unique, so an id can sit on one entity only, and the insert skips on
 * conflict. Two datasets may hand the same item over between runs: the `wikidata` layer leaves an
 * item to `wars` once the wars dataset carries it. During the import the old holder still exists
 * when the new one is written, so the new row's id is skipped, and the old holder is purged moments
 * later, taking the id with it. 3,716 war Wikidata ids were lost that way. Re-asserting at the end,
 * when every purge has happened, registers them. An id still held by another entity afterwards is a
 * real overlap between two datasets and is returned, so the run can report it.
 */
export async function reassertExternalIds(db: Db, declared: DeclaredExternalId[]) {
  let added = 0;
  const held: { slug: string; scheme: string; value: string; holder: string }[] = [];
  for (const batch of chunk(declared, 500)) {
    const slugs = [...new Set(batch.map((d) => d.slug))];
    const idRows = (await db.execute(sql`select id, slug from kosmo_entities where slug in (${sql.join(slugs.map((s) => sql`${s}`), sql`, `)})`)) as unknown;
    const ids = new Map(((Array.isArray(idRows) ? idRows : ((idRows as { rows?: unknown[] }).rows ?? [])) as { id: number; slug: string }[]).map((r) => [r.slug, Number(r.id)]));
    const values = batch.filter((d) => ids.has(d.slug)).map((d) => ({ entityId: ids.get(d.slug)!, scheme: d.scheme, value: d.value, url: d.url, sourceId: d.sourceId }));
    if (!values.length) continue;
    const inserted = await db.insert(schema.kosmoEntityExternalIds).values(values).onConflictDoNothing().returning();
    added += inserted.length;
    const holders = (await db.execute(sql`
      select x.scheme, x.value, e.slug from kosmo_entity_external_ids x join kosmo_entities e on e.id = x.entity_id
      where (x.scheme, x.value) in (${sql.join(values.map((v) => sql`(${v.scheme}, ${v.value})`), sql`, `)})`)) as unknown;
    const holderOf = new Map(((Array.isArray(holders) ? holders : ((holders as { rows?: unknown[] }).rows ?? [])) as { scheme: string; value: string; slug: string }[]).map((r) => [`${r.scheme}|${r.value}`, r.slug]));
    for (const d of batch) {
      const h = holderOf.get(`${d.scheme}|${d.value}`);
      if (h && h !== d.slug) held.push({ slug: d.slug, scheme: d.scheme, value: d.value, holder: h });
    }
  }
  return { added, held };
}

/** Removes everything a dataset previously wrote, so a changed source does not leave stale rows. */
export async function purgeDataset(db: Db, dataset: string) {
  await db.execute(sql`delete from kosmo_entities where slug like ${`tl-${dataset}-%`}`);
}
export { schema };
