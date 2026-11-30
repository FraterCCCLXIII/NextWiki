import { sql, type SQL } from "drizzle-orm";
import type { Db } from "../../kosmo/util.js";

/**
 * THE CORRIDOR SLICE — the first part of the graph to be fully curated.
 *
 * Scope: the steppe, Iran, Bactria, Gandhāra, the Tarim basin and north India, 2000 BCE to 800 CE:
 * the ground on which Proto-Indo-European religion, the Indo-Iranian traditions, Buddhism and their
 * neighbours can be followed as one history. The slice is a query, not a tag: nothing is written to
 * an entity to mark it, so widening the slice later is a change to this file only.
 *
 * Years are astronomical (year 0 = 1 BCE): 2000 BCE is -1999.
 */
export const CORRIDOR_FROM = -1999;
export const CORRIDOR_TO = 800;

/** Datasets that are in the slice whole: their subject is the corridor even where a row strays outside the window. */
export const CORRIDOR_DATASETS = [
  "pantheons",
  "csv-pie-origins",
  "csv-persian-achaemenid",
  "saka-scythian-timeline",
  "steppe-cults",
  "mithras-timeline",
  "maitreya-timeline",
  "csv-buddhism-dharma",
  "bardiya",
  "avestan-language",
] as const;

/** The CSV-derived layers among them: imported with no type, mostly no region, and a blanket "low" confidence. */
export const CORRIDOR_CSV_LAYERS = CORRIDOR_DATASETS.filter((d) => d !== "pantheons");

/**
 * Realms of the `royals` dataset that belong to the corridor when the row carries no coordinates.
 * Matched against `data.realm`; the Central Asia lanes are in whole, and South Asia minus Sri Lanka.
 */
export const CORRIDOR_REALM_RE =
  "achaemenid|median|anshan|persia|parthia|sasanian|seleucid|elymais|characene|indo-|kushan|bactria|sogd|khotan|kidar|alchon|hephthal|hun|xiongnu|yuezhi|turkic|göktürk|gokturk|tibetan";
const SRI_LANKA_RE = "anuradhapura|upatissa|sri lanka";

/**
 * Two boxes: Iran–Bactria–Gandhāra–Tarim–north India, and the steppe belt north of it. The first
 * box's western edge takes in the Zagros, so the Mesopotamian and Caucasian countries it clips are
 * excluded by name.
 */
const GEO = `(
  ((e.data->>'lon')::float between 44 and 96 and (e.data->>'lat')::float between 23 and 50)
  or ((e.data->>'lon')::float between 28 and 96 and (e.data->>'lat')::float between 44 and 56)
) and coalesce(e.data->>'country','') not in ('Iraq','Armenia','Georgia','Azerbaijan','Bahrain','Kuwait','Turkey','Syria')`;
const WINDOW = `e.time_start <= ${CORRIDOR_TO} and coalesce(e.time_end, e.time_start) >= ${CORRIDOR_FROM}`;

/** SQL condition on `kosmo_entities e` selecting the slice. */
export const CORRIDOR_WHERE: SQL = sql.raw(`(
  e.data->>'dataset' in (${CORRIDOR_DATASETS.map((d) => `'${d}'`).join(",")})
  or (e.data->>'dataset' in ('sites','stupas','temples') and e.data ? 'lat' and ${WINDOW} and ${GEO})
  or (e.data->>'dataset' in ('sites','stupas','royals') and e.data->>'corpus' = 'gandhara' and ${WINDOW})
  or (e.data->>'dataset' = 'royals' and ${WINDOW} and (
        e.data->>'lane' like '%Central Asia'
        or (e.data->>'lane' like '%South Asia' and coalesce(e.data->>'realm','') !~* '${SRI_LANKA_RE}')
        or coalesce(e.data->>'realm','') ~* '${CORRIDOR_REALM_RE}'))
)`);

export interface CorridorEntity {
  id: number;
  slug: string;
  name: string;
  type: string | null;
  summary: string | null;
  dataset: string;
  lane: string;
  start: number | null;
  end: number | null;
  data: Record<string, unknown>;
}

type Row = Record<string, unknown>;
const rowsOf = (res: unknown): Row[] => (Array.isArray(res) ? (res as Row[]) : ((res as { rows?: Row[] }).rows ?? []));

export async function corridorEntities(db: Db, extra?: SQL): Promise<CorridorEntity[]> {
  const res = rowsOf(
    await db.execute(sql`
      select e.id, e.slug, e.name, e.type, e.summary, e.data, e.time_start, e.time_end
      from kosmo_entities e where e.slug like 'tl-%' and ${CORRIDOR_WHERE} ${extra ? sql`and ${extra}` : sql``}
      order by e.slug`)
  );
  return res.map((r) => {
    const data = (r.data as Record<string, unknown>) ?? {};
    return {
      id: Number(r.id),
      slug: String(r.slug),
      name: String(r.name),
      type: (r.type as string | null) ?? null,
      summary: (r.summary as string | null) ?? null,
      dataset: String(data.dataset ?? ""),
      lane: String(data.lane ?? ""),
      start: r.time_start == null ? null : Number(r.time_start),
      end: r.time_end == null ? null : Number(r.time_end),
      data,
    };
  });
}
