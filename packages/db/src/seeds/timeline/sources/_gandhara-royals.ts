import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation } from "../types.js";
import { PEOPLE, POLITIES, RELATIONSHIPS, SKIPPED, SOURCES } from "./_gandhara-royals-data.js";

/**
 * The Gandhāra, Bactria and corridor corpus, built for the `royals` dataset.
 *
 * These rows used to be written as their own dataset (`gandhara-royals`). They are merged into
 * `royals` so a ruler appears once, in that dataset's `Monarchs:` lanes, instead of in a parallel
 * block of 18 `Rulers:` lanes. The corpus keeps its own rows where `royals` does not already hold
 * the person (see SKIPPED for the 32 it does), so the merge adds records and never overwrites one.
 *
 * Merging into one bundle also restores relationships the importer could not draw while the two
 * datasets were apart: HELD_BY_ROYALS names the `royals` records that the corpus rows were held
 * against, so edges into those people resolve inside the merged bundle.
 */
const CAT: Record<string, TimelineRelation["cat"]> = {
  parent_of: "genealogical",
  brother_of: "genealogical",
  claimed_parent_of: "genealogical",
  possible_parent_of: "genealogical",
  regent_or_family: "genealogical",
  co_issuer_or_associate: "other",
  related_dynasty: "other",
  successor_or_relative: "other",
  associated: "other",
};

/** Corpus region → the `Monarchs:` lane `royals` already uses for it. */
const LANE_REGION: Record<string, string> = {
  "South Asia": "South Asia",
  "Central Asia": "Central Asia",
  Iran: "Middle East",
};

/**
 * Corpus keys whose person `royals` already holds under a different name. The corpus row stays out
 * of the dataset (SKIPPED records why), but relationships to that person still resolve, because both
 * sides now travel in the same bundle. Names are matched against the `royals` module's own records.
 */
const HELD_BY_ROYALS: Record<string, string> = {
  kujula_kadphises_kushan: "Kujula Kadphises",
  vima_kadphises_kushan: "Vima Kadphises",
  kanishka_i_kushan: "Kanishka",
  gondophares_i_indoparthian: "Gondophares",
};

const cite = (key: string): string => {
  const s = SOURCES[key];
  return s ? `${s.title} — ${s.url}` : key;
};

export interface GandharaMerge {
  /** Dataset key the records are written under, i.e. `royals`. */
  dataset: string;
  /** Dataset label, so every record in the merged bundle carries the same one. */
  datasetLabel: string;
  /** Id of the `royals` record holding this person, when that module has one. */
  royalIdFor: (name: string) => string | undefined;
}

export function gandharaMerge(o: GandharaMerge): TimelineBundle {
  const records: TimelineRecord[] = [];
  const ids = new Set<string>();

  for (const p of PEOPLE) {
    if (ids.has(p.key)) continue;
    ids.add(p.key);
    const polity = p.polity ? POLITIES[p.polity] : undefined;
    const region = LANE_REGION[p.region ?? ""] ?? p.region ?? "Unclassified";
    const rec: TimelineRecord = {
      key: p.key,
      dataset: o.dataset,
      datasetLabel: o.datasetLabel,
      kind: p.end != null ? "period" : "event",
      type: p.type,
      name: p.name,
      summary: p.note,
      start: fromHistorical(p.start),
      lane: `Monarchs: ${region}`,
      region,
      confidence: p.certainty,
      sources: p.sources.map(cite),
      rank: 0.3,
      data: {
        corpus: "gandhara",
        corpusRegion: p.region,
        // The corpus keys behind `sources`, kept apart from the rendered "title — url" strings so
        // the importer can point each date claim at the registered source row.
        sourceKeys: p.sources,
        polity: p.polity,
        polityName: polity?.name,
        polityFamily: p.data.polityFamily,
        polityRegions: p.data.polityRegions,
        dateStatus: p.data.dateStatus,
        place: p.place,
        note: p.note,
        certainty: p.certainty,
        lineageTrack: p.data.lineageTrack,
        lineageKind: p.data.lineageKind,
        lineageDates: p.data.lineageDates,
        rabatakChain: p.data.rabatakChain,
        verdict: p.verdict,
        diffNote: p.diffNote,
      },
    };
    if (p.end != null) rec.end = fromHistorical(p.end);
    if (p.approx) rec.approx = true;
    // The Indo-Greek king Plato shares a name with the philosopher; the importer's title match links
    // every `tl-*` entity to the wiki page of the same name, which is wrong for this one row.
    if (p.key === "plato_grecobactrian") rec.data!.noPageLink = true;
    records.push(rec);
  }

  /** Ref of a corpus key inside the merged dataset: its own record, or the `royals` record holding it. */
  const ref = (key: string): string | undefined => {
    if (ids.has(key)) return `${o.dataset}:${key}`;
    const held = HELD_BY_ROYALS[key];
    const id = held ? o.royalIdFor(held) : undefined;
    return id ? `${o.dataset}:${id}` : undefined;
  };

  const relations: TimelineRelation[] = [];
  const seen = new Set<string>();
  for (const r of RELATIONSHIPS) {
    const from = ref(r.from);
    const to = ref(r.to);
    if (!from || !to || from === to) continue;
    const sig = `${from}>${to}:${r.type}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    relations.push({ from, to, type: r.type, cat: CAT[r.type] ?? "other" });
  }

  // SKIPPED is written by the generator, which cannot see the merged bundle: drop the entries for
  // edges that now resolve, and keep everything else (held rows, duplicates, the date conflict).
  const unresolved = new Set(relations.map((r) => `${r.from}>${r.to}`));
  const skipped = SKIPPED.filter((s) => {
    if (!s.ref.startsWith("relation:")) return true;
    const [from, to] = s.ref.slice("relation:".length).split(">");
    const a = ref(from ?? "");
    const b = ref(to ?? "");
    return !(a && b && unresolved.has(`${a}>${b}`));
  });

  return { records, relations, skipped };
}
