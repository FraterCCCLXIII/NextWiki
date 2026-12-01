import { SAME_AS, type CurationLink, type CurationSet } from "../types.js";
import { typeClass } from "../vocabulary.js";
import { graphEntities, preferred, type GraphEntity } from "./_graph.js";

/**
 * IDENTITY ACROSS THE WHOLE GRAPH — the rules of 10-identity.ts without the corridor filter, plus the
 * two that only make sense graph-wide. Everything here is a rule, recomputed on every run; the
 * reviewed pairs stay in 10-identity.ts.
 *
 *  A. EXACT REPEAT in one dataset: same name, dates, lane and summary. One source row imported twice.
 *  B. CROSS-LISTING in the World History grid: the workbook draws one event in several lanes
 *     ("Gallic Wars" under WARS AND BATTLES, FRANCE and GERMANY), and repeats a span label along its
 *     bar. Same name and same start year in that dataset is one referent. A name that the grid uses
 *     as a recurring label ("de jure", "Composition/Redaction": four or more different years) is not
 *     an event name and is left alone.
 *  C. SHARED WIKIDATA ITEM: two rows that both say they are the same Wikidata item.
 *  D. SAME NAME, SAME YEAR, TWO DATASETS: the name matches after folding case and accents, both rows
 *     are dated and the start years are at most one apart, and the types do not contradict (a battle
 *     is never joined to a king). Where neither row has a type, only a name of three or more words
 *     counts, because the CSV layers use bare culture names ("Greek", "Egypt") as row names. An
 *     untyped row is not joined to a text on a one-word name (the prophet Hosea, the book of Hosea).
 *
 * What is NOT asserted: same name with different dates. A row about the Roman Empire in 100 CE is
 * not the Roman Empire; that is a `mentions` link (see 70-mentions.ts).
 */
const key = (...parts: unknown[]) => JSON.stringify(parts);

function group<T>(items: T[], by: (t: T) => string | null): T[][] {
  const m = new Map<string, T[]>();
  for (const it of items) {
    const k = by(it);
    if (k == null) continue;
    const g = m.get(k);
    if (g) g.push(it); else m.set(k, [it]);
  }
  return [...m.values()].filter((g) => g.length > 1);
}

const linkGroup = (g: GraphEntity[], basis: (dup: GraphEntity, keep: GraphEntity) => string, weight?: number): CurationLink[] => {
  const sorted = [...g].sort(preferred);
  const keep = sorted[0]!;
  return sorted.slice(1).map((dup) => ({ type: SAME_AS, from: dup.slug, to: keep.slug, basis: basis(dup, keep), weight }));
};

const set: CurationSet = {
  id: "graph-identity",
  label: "same_as across every dataset: repeats, cross-listings, shared Wikidata items, same name and year",
  async load(db) {
    const ents = await graphEntities(db);
    const links: CurationLink[] = [];

    // A
    for (const g of group(ents, (e) => key(e.dataset, e.norm, e.start, e.end, e.lane, e.summary)))
      links.push(...linkGroup(g, () => "exact repeat in one dataset: same name, dates, lane and summary"));

    // B
    const wh = ents.filter((e) => e.dataset === "world-history" && e.start != null && e.norm.length >= 5);
    const years = new Map<string, Set<number>>();
    for (const e of wh) years.set(e.norm, (years.get(e.norm) ?? new Set()).add(e.start!));
    for (const g of group(wh, (e) => ((years.get(e.norm)?.size ?? 0) <= 3 ? key(e.norm, e.start) : null))) {
      const lanes = [...new Set(g.map((e) => e.lane))];
      links.push(...linkGroup(g, () => `World History grid: the same name at the same year, drawn ${lanes.length > 1 ? `in ${lanes.length} lanes (${lanes.slice(0, 4).join(", ")})` : "more than once in one lane"}`));
    }

    // C
    for (const g of group(ents, (e) => e.qid ?? null))
      links.push(...linkGroup(g, (_d, keep) => `both rows are Wikidata item ${keep.qid}`));

    // D
    const dated = ents.filter((e) => e.start != null && e.norm.length >= 5);
    const byName = group(dated, (e) => e.norm);
    for (const g of byName) {
      if (new Set(g.map((e) => e.dataset)).size < 2) continue;
      const sorted = [...g].sort(preferred);
      const done = new Set<string>();
      for (const keep of sorted) {
        if (done.has(keep.slug)) continue;
        for (const dup of sorted) {
          if (dup === keep || done.has(dup.slug) || dup.dataset === keep.dataset) continue;
          if (Math.abs(dup.start! - keep.start!) > 1) continue;
          const ca = typeClass(keep.type);
          const cb = typeClass(dup.type);
          if (ca !== "open" && cb !== "open" && ca !== cb) continue;
          if (ca === "open" && cb === "open" && keep.tokens.length < 3) continue;
          // a one-word title is also its subject's name: the book of Hosea is not the prophet Hosea
          if ((ca === "written" || cb === "written") && ca !== cb && keep.tokens.length < 2) continue;
          done.add(dup.slug);
          links.push({
            type: SAME_AS, from: dup.slug, to: keep.slug, weight: ca === "open" && cb === "open" ? 0.8 : 0.9,
            basis: `same name in two datasets (${dup.dataset}, ${keep.dataset}) with start years ${dup.start} and ${keep.start}; types ${dup.type ?? "none"} / ${keep.type ?? "none"} do not conflict`,
          });
        }
        done.add(keep.slug);
      }
    }
    return { links };
  },
};
export default set;
