import type { CurationLink, CurationSet } from "../types.js";
import { graphEntities, tokensOf, type GraphEntity } from "./_graph.js";

/**
 * MENTIONS — tying the unstructured layers to the structured ones.
 *
 * Most of the timeline is rows from spreadsheets and from the World History grid: a name, a year and
 * sometimes a sentence. They state no relations, so they were islands. But they talk about the
 * rulers, wars, places, gods, texts and powers that the structured datasets hold. This set reads each
 * such row and links it to what it names:
 *
 *     <row> -mentions-> <ruler | conflict | site | deity | text | figure | polity>
 *
 * `mentions` claims only that the row's own words name the target; it is not identity (a row about
 * the Roman Empire in 100 CE is not the Roman Empire) and it is not a causal or historical claim.
 *
 * GATES. A name match alone is not enough ("Victoria" is a queen, a lake and a ship):
 *   - the target's whole name must appear in the row as whole words, in order;
 *   - the name must be distinctive: two or more words, or one word of at least the length set per
 *     kind below. Bare culture and country names are never matched;
 *   - DATE: the row's year must fall in the target's own span, widened by the margin for its kind.
 *     A ruler is matched from 40 years before the reign (a lifetime) to 40 after; a conflict within
 *     5 years; a site or text only from 50 years before its start, with no upper limit (a place can
 *     be mentioned ever after). Undated deities are matched only from rows of the religion and myth
 *     layers. A polity is matched within 150 years of the conflicts recorded for it;
 *   - UNAMBIGUOUS: if two targets of one kind share the name and both pass the date gate, neither is
 *     linked;
 *   - where one match lies inside a longer one ("Fidenae" inside "Battle of Fidenae"), only the
 *     longer is kept;
 *   - at most eight links per row.
 * The weight is 0.8 for a name of two or more words and 0.5 for a single word. The basis on each
 * claim quotes the matched name and where it was found.
 */
type Kind = "ruler" | "conflict" | "site" | "deity" | "text" | "figure" | "polity";

/** Datasets that already state their own relations; their rows are targets, not sources. */
const STRUCTURED = new Set(["royals", "wars", "polities", "sites", "stupas", "pantheons", "traditions", "kosmo-catalogue", "classics", "scripture", "inscriptions", "manuscripts", "lineages", "wikidata"]);
/** Layers about religion and myth: the only rows from which an undated deity may be matched. */
const RELIGION_LAYER = /pantheon|myth|cult|religion|hellenic|abrahamic|esoteric|mithras|apollo|pan-|daimon|god|buddhism|pie-|steppe|maitreya|avestan|kosmographica|mixed|tantric|meditation|judaism|christ/i;
const RELIGION_LANE = /RELIGION|HINDUISM|BUDDHISM|JUDAISM|ESOTERIC|HERES/;

/** A belligerent may be a state, a people or a person; the war rows do not say which. */
const LABEL: Record<Kind, string> = { ruler: "ruler", conflict: "conflict", site: "site", deity: "deity", text: "text", figure: "figure", polity: "belligerent" };
const MIN_SINGLE: Record<Kind, number> = { ruler: 6, conflict: 9, site: 9, deity: 5, text: 99, figure: 7, polity: 8 };
/** Words that are a name only by accident of the source's phrasing. */
const STOP = new Set(["unknown", "various", "anonymous", "ancient", "modern", "medieval", "europe", "africa", "america", "empire", "kingdom", "dynasty", "temple", "church", "council", "persia", "greece", "egypt", "china", "india", "japan", "russia", "france", "germany", "england", "britain", "italy", "spain", "israel", "rome", "roman", "greek", "persian", "egyptian", "indian", "chinese", "christian", "christianity", "buddhism", "judaism", "hinduism", "revolution", "reformation", "renaissance", "enlightenment", "philosophy", "apocalypse", "creation", "exodus", "genesis", "wisdom", "victory", "justice"]);

function kindOf(e: GraphEntity): Kind | null {
  switch (e.type) {
    case "monarch": case "legendary-monarch": return e.dataset === "royals" ? "ruler" : null;
    case "war": case "civil-war": case "campaign": case "conquest": case "battle": case "naval-battle": case "siege": case "revolt": case "revolution": case "treaty":
      return e.dataset === "wars" || e.dataset === "wikidata" ? "conflict" : null;
    case "deity": return e.dataset === "pantheons" ? "deity" : null;
    case "text": return e.dataset === "classics" || e.dataset === "scripture" ? "text" : null;
    case "figure": return e.dataset === "golden-chain" || e.dataset === "lineages" || e.dataset === "classics" ? "figure" : null;
    case "polity": return e.dataset === "polities" ? "polity" : null;
    default: return e.dataset === "sites" || e.dataset === "stupas" ? "site" : null;
  }
}

/** Name as it is to be found in running text: parentheticals and qualifiers after a slash dropped. */
const matchTokens = (name: string) => tokensOf(name.replace(/\s*\([^)]*\)/g, "").split(" / ")[0]!);

function passesDate(kind: Kind, t: GraphEntity, year: number | null): boolean {
  if (kind === "deity") return true;
  if (kind === "polity") {
    const a = t.data.attested as { firstConflict?: number; lastConflict?: number } | undefined;
    if (year == null || !a || a.firstConflict == null || a.lastConflict == null) return false;
    return year >= a.firstConflict - 150 && year <= a.lastConflict + 150;
  }
  if (t.start == null) return kind === "figure" || kind === "text";
  if (year == null) return false;
  const end = t.end ?? t.start;
  if (kind === "ruler") return year >= t.start - 40 && year <= end + 40;
  if (kind === "conflict") return year >= t.start - 5 && year <= end + 5;
  if (kind === "figure") return year >= t.start - 20 && year <= end + 90;
  return year >= t.start - 50; // site, text
}

const set: CurationSet = {
  id: "mentions",
  label: "Unstructured rows to the rulers, conflicts, sites, deities, texts and powers they name",
  async load(db) {
    const ents = await graphEntities(db);
    // first word -> targets starting with it
    const index = new Map<string, { t: GraphEntity; kind: Kind; toks: string[] }[]>();
    for (const t of ents) {
      const kind = kindOf(t);
      if (!kind) continue;
      const toks = matchTokens(t.name);
      if (!toks.length || toks.length > 8) continue;
      if (toks.length === 1 && (toks[0]!.length < MIN_SINGLE[kind] || STOP.has(toks[0]!))) continue;
      if (toks.every((w) => STOP.has(w) || w.length < 3)) continue;
      const list = index.get(toks[0]!);
      if (list) list.push({ t, kind, toks }); else index.set(toks[0]!, [{ t, kind, toks }]);
    }

    const links: CurationLink[] = [];
    for (const e of ents) {
      if (STRUCTURED.has(e.dataset)) continue;
      const religious = RELIGION_LAYER.test(e.dataset) || RELIGION_LANE.test(e.lane);
      const fields: [string, string[]][] = [["name", tokensOf(e.name)], ["summary", tokensOf((e.summary ?? "").slice(0, 600))]];
      const found: { t: GraphEntity; kind: Kind; len: number; field: string; pos: number }[] = [];
      for (const [field, words] of fields) {
        for (let i = 0; i < words.length; i++) {
          const cands = index.get(words[i]!);
          if (!cands) continue;
          const here = new Map<Kind, { t: GraphEntity; len: number }[]>();
          for (const c of cands) {
            if (c.t.dataset === e.dataset) continue;
            if (c.kind === "deity" && !religious) continue;
            let ok = true;
            for (let j = 1; j < c.toks.length; j++) if (words[i + j] !== c.toks[j]) { ok = false; break; }
            if (!ok || !passesDate(c.kind, c.t, e.start)) continue;
            here.set(c.kind, [...(here.get(c.kind) ?? []), { t: c.t, len: c.toks.length }]);
          }
          for (const [kind, hits] of here) {
            const longest = Math.max(...hits.map((h) => h.len));
            const top = hits.filter((h) => h.len === longest);
            if (top.length !== 1) continue; // ambiguous
            found.push({ t: top[0]!.t, kind, len: longest, field, pos: i });
          }
        }
      }
      // a match inside a longer match in the same field is dropped
      const kept = found.filter((f) => !found.some((g) => g !== f && g.field === f.field && g.len > f.len && g.pos <= f.pos && g.pos + g.len >= f.pos + f.len));
      const seen = new Set<string>();
      let n = 0;
      for (const f of kept.sort((a, b) => b.len - a.len)) {
        if (seen.has(f.t.slug) || n >= 8) continue;
        seen.add(f.t.slug);
        n++;
        links.push({
          type: "mentions", cat: "other", from: e.slug, to: f.t.slug, weight: f.len > 1 ? 0.8 : 0.5,
          basis: `the row's ${f.field} names the ${LABEL[f.kind]} "${f.t.name}"${f.kind === "deity" ? " (religion layer; deities are undated)" : e.start != null ? `; row year ${e.start} is inside its date gate` : ""}`,
        });
      }
    }
    return { links };
  },
};
export default set;
