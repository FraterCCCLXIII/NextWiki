import { sql } from "drizzle-orm";
import type { Db } from "../../../kosmo/util.js";

/**
 * Every timeline entity, read once per run and shared by the graph-wide rule sets. Sets read the
 * database as the seeds left it (apply.ts reverts the previous run first), so one snapshot serves
 * them all.
 */
export interface GraphEntity {
  slug: string;
  name: string;
  /** Lower-case, accents stripped, punctuation removed. */
  norm: string;
  /** The same, as words. */
  tokens: string[];
  type: string | null;
  kind: string;
  summary: string | null;
  dataset: string;
  lane: string;
  start: number | null;
  end: number | null;
  approx: boolean;
  /** Wikidata item this row is about, when the row says so. */
  qid?: string;
  data: Record<string, unknown>;
}

export const fold = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
export const tokensOf = (s: string) => fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
export const normName = (s: string) => tokensOf(s).join("");

type Row = Record<string, unknown>;
export const rowsOf = (res: unknown): Row[] => (Array.isArray(res) ? (res as Row[]) : ((res as { rows?: Row[] }).rows ?? []));

/** Datasets whose `sources` list carries the row's own Wikidata item as a URL. */
const QID_IN_SOURCES = new Set(["wars", "wikidata", "royals"]);

let cache: Promise<GraphEntity[]> | null = null;
export function graphEntities(db: Db): Promise<GraphEntity[]> {
  cache ??= (async () => {
    const res = rowsOf(
      await db.execute(sql`
        select e.slug, e.name, e.type, e.kind, e.summary, e.data, e.time_start, e.time_end,
          (select x.value from kosmo_entity_external_ids x where x.entity_id = e.id and x.scheme = 'wikidata' limit 1) as ext_qid
        from kosmo_entities e where e.slug like 'tl-%' order by e.slug`)
    );
    return res.map((r) => {
      const data = (r.data as Record<string, unknown>) ?? {};
      const dataset = String(data.dataset ?? "");
      let qid = (r.ext_qid as string | null) ?? (typeof data.wikidata === "string" ? data.wikidata : undefined) ?? undefined;
      if (!qid && QID_IN_SOURCES.has(dataset) && Array.isArray(data.sources)) {
        for (const s of data.sources as unknown[]) {
          const m = typeof s === "string" ? /wikidata\.org\/wiki\/(Q\d+)/.exec(s) : null;
          if (m) { qid = m[1]; break; }
        }
      }
      const name = String(r.name);
      const tokens = tokensOf(name);
      return {
        slug: String(r.slug), name, norm: tokens.join(""), tokens, type: (r.type as string | null) ?? null, kind: String(r.kind ?? ""),
        summary: (r.summary as string | null) ?? null, dataset, lane: String(data.lane ?? ""),
        start: r.time_start == null ? null : Number(r.time_start), end: r.time_end == null ? null : Number(r.time_end),
        approx: data.approx === true, qid, data,
      };
    });
  })();
  return cache;
}

/**
 * Which row of a group to keep as the preferred one: the dataset with the better dates and sources
 * first. A dataset not listed ranks after all of these and before the bare grid of `world-history`.
 */
const PRIORITY = ["royals", "pantheons", "inscriptions", "manuscripts", "classics", "scripture", "wars", "sites", "stupas", "traditions", "polities", "lineages", "golden-chain", "wikidata", "civilisations", "temples"];
export const priority = (e: GraphEntity) => {
  const i = PRIORITY.indexOf(e.dataset);
  return i >= 0 ? i : e.dataset === "world-history" ? 999 : 100;
};
export const preferred = (a: GraphEntity, b: GraphEntity) =>
  priority(a) - priority(b) || Number(b.end != null) - Number(a.end != null) || (b.summary?.length ?? 0) - (a.summary?.length ?? 0) || a.slug.localeCompare(b.slug);
