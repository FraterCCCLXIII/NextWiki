import { sql } from "drizzle-orm";
import { fromHistorical, slugifyKey } from "../dates.js";
import { addClaim, type Db } from "../../kosmo/util.js";
import type { TimelineBundle, TimelineRecord } from "../types.js";
import { HELD_ATLAS, PLACES, SKIPPED, STUPAS, type GandharaSiteRow } from "./_gandhara-sites-data.js";

/**
 * The Gandhāra corridor's site layer, split by the dataset that already owns it: atlas places join
 * `sites`, the new corpus stupas join `stupas`. Both are written into the existing datasets rather
 * than a parallel `gandhara-sites` one, so a mound appears once.
 *
 * The corpus rows and the diff verdicts live in `_gandhara-sites-data.ts`; the verdicts there were
 * read by hand against a dump of every timeline entity, so nothing relies on the database at load
 * time (unlike `dedupe: true`, which the host modules already run).
 */
const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;

function record(r: GandharaSiteRow, dataset: "sites" | "stupas"): TimelineRecord {
  const rec: TimelineRecord = {
    key: dataset === "sites" ? r.key : `${slugifyKey(r.country ?? "")}-${slugifyKey(r.name)}`,
    dataset,
    datasetLabel: dataset === "sites" ? "Religious sites" : "Stupas",
    kind: r.end != null ? "period" : "event",
    type: r.type ?? "stupa",
    name: r.name,
    summary: r.summary,
    start: fromHistorical(r.start),
    lane: dataset === "sites" ? `${r.religionFamily ?? "Unclassified"}: sites` : `Buddhist stupas: ${r.country ?? "Unknown"}`,
    region: dataset === "sites" ? (r.group === "bactria" ? "Bactria" : "Gandhara") : r.country,
    confidence: r.externalIds.length ? "medium" : "low",
    sources: r.wiki ? [wikiUrl(r.wiki)] : [],
    rank: r.unesco ? 0.5 : 0.25,
    data: {
      corpus: "gandhara",
      siteKind: r.kind,
      form: r.form,
      polity: r.polity,
      modern: r.modern,
      country: r.country,
      dateLabel: r.dateLabel,
      dateBasis: r.dateBasis,
      datePrecision: r.datePrecision,
      buildings: r.buildings,
      wiki: r.wiki ?? undefined,
      idNote: r.idNote,
      unesco: r.unesco || undefined,
      atlas: dataset === "sites" ? "gandhara-bactria" : "stupa-atlas",
    },
  };
  if (r.end != null) rec.end = fromHistorical(r.end);
  if (r.approx) rec.approx = true;
  if (typeof r.lat === "number" && typeof r.lon === "number") { rec.lat = r.lat; rec.lon = r.lon; }
  if (r.externalIds.length) rec.externalIds = r.externalIds;
  return rec;
}

export function gandharaPlaces(): Pick<TimelineBundle, "records" | "skipped"> {
  return {
    records: PLACES.map((r) => record(r, "sites")),
    skipped: SKIPPED.filter((s) => s.ref.startsWith("place:")),
  };
}

/**
 * Merges the atlas record into corridor sites the timeline already holds as one-line `temples` rows:
 * the occupation window replaces the CSV's placeholder year and the point fills a missing coordinate.
 * A coordinate already on the row is kept. Runs after every import, so re-seeding `temples` is
 * followed by the same fill; the date claims are updated with the columns so a credit stays honest.
 */
export async function mergeHeldAtlas(db: Db): Promise<number> {
  const PRECISION = 50;
  let filled = 0;
  for (const h of HELD_ATLAS) {
    const start = fromHistorical(h.start);
    const end = h.end != null ? fromHistorical(h.end) : null;
    const res = await db.execute(sql`
      update kosmo_entities
      set time_start = ${start}::float8,
          time_end = ${end}::float8,
          time_precision_years = ${PRECISION}::float8,
          time_kind = ${end != null ? "interval" : "instant"}::text,
          data = coalesce(data, '{}'::jsonb) || jsonb_build_object(
            'lat', coalesce((data->>'lat')::float8, ${h.lat}::float8),
            'lon', coalesce((data->>'lon')::float8, ${h.lon}::float8),
            'approx', true,
            'dateBasis', 'corpus atlas occupation window; this row carried a placeholder year',
            'gandharaAtlas', jsonb_build_object(
              'id', ${h.atlasId}::text,
              'name', ${h.name}::text,
              'modern', ${h.modern ?? null}::text,
              'polity', ${h.polity ?? null}::text,
              'start', ${h.start}::int,
              'end', ${h.end ?? null}::int
            )
          )
      where slug = ${h.slug}
      returning id`);
    const rows = Array.isArray(res) ? (res as { id: number }[]) : (((res as unknown) as { rows?: { id: number }[] }).rows ?? []);
    for (const row of rows) {
      // keep the date claims in step with the columns, so a credit still resolves to a year
      const upd = await db.execute(sql`
        update kosmo_claims
        set value_num = ${start}::float8,
            value_err = ${PRECISION}::float8,
            qualifiers = coalesce(qualifiers, '{}'::jsonb) || '{"atlasBasis": true}'::jsonb
        where subject_id = ${row.id} and predicate = 'time_start'
        returning id`);
      const changed = Array.isArray(upd) ? upd.length : ((upd as { rowCount?: number }).rowCount ?? 0);
      if (!changed) await addClaim(db, { subjectId: row.id, predicate: "time_start", valueText: "best", valueNum: start, valueErr: PRECISION, unit: "year", method: "verbatim", qualifiers: { approx: true, atlasBasis: true } });
      if (end != null) {
        const updEnd = await db.execute(sql`
          update kosmo_claims
          set value_num = ${end}::float8,
              value_err = ${PRECISION}::float8,
              qualifiers = coalesce(qualifiers, '{}'::jsonb) || '{"atlasBasis": true}'::jsonb
          where subject_id = ${row.id} and predicate = 'time_end'
          returning id`);
        const changedEnd = Array.isArray(updEnd) ? updEnd.length : ((updEnd as { rowCount?: number }).rowCount ?? 0);
        if (!changedEnd) await addClaim(db, { subjectId: row.id, predicate: "time_end", valueText: "best", valueNum: end, valueErr: PRECISION, unit: "year", method: "verbatim", qualifiers: { approx: true, atlasBasis: true } });
      }
      filled++;
    }
  }
  return filled;
}

export function gandharaStupas(): Pick<TimelineBundle, "records" | "skipped"> {
  return {
    records: STUPAS.map((r) => record(r, "stupas")),
    skipped: SKIPPED.filter((s) => s.ref.startsWith("stupa:")),
  };
}
