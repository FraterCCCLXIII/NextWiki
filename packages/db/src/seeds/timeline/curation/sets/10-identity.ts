import { CORRIDOR_CSV_LAYERS, corridorEntities, type CorridorEntity } from "../corridor.js";
import { SAME_AS, type CurationLink, type CurationSet } from "../types.js";

/**
 * IDENTITY IN THE CORRIDOR SLICE — which rows are the same thing.
 *
 * A shared name is not identity. Greek Heracles and the Heracles of Hellenised Armenia, or Vedic
 * Indra and the Indra of Buddhist cosmology, are different entities that stand in a relation
 * (reception, adaptation); those go in 20-deity-relations.ts. `same_as` is kept for one referent
 * recorded twice. Three kinds are asserted here:
 *
 *  A. EXACT REPEATS inside one dataset: same name, dates, lane and summary. These are the same source
 *     row imported twice (a CSV that repeats a block, or two files that share rows). Rule, recomputed
 *     on every run. The lowest row number is kept as the preferred row.
 *  B. TWIN EVENTS across the CSV layers: an event sentence (12+ letters) with the same start year in
 *     two layers. In practice this is `persian-achaemenid/saka-scythian.csv` against the fuller
 *     `saka-scythian-timeline`. Rule. The row with a summary is preferred.
 *  C. REVIEWED PAIRS: checked one by one against dates, lane and description. Listed below with the
 *     expected names, so a re-keyed source row cannot silently redirect a link.
 */
const norm = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
const rowNo = (slug: string) => Number(/-r(\d+)$/.exec(slug)?.[1] ?? 0);

const P = "tl-pantheons-";
const M = "tl-mithras-timeline-mithras-timeline-68f4f3-r";
const K = "tl-csv-persian-achaemenid-achaemenid-kings-4bf42f-r";
const R = "tl-royals-";

/** [from slug, from name, to slug, to name, basis] — `to` is the preferred row. */
export const REVIEWED: [string, string, string, string, string][] = [
  // Achaemenid kings: a four-row CSV against the curated royal line; reign years agree exactly.
  [`${K}3`, "Cyrus the Great", `${R}ir-ach-cyrus2`, "Cyrus the Great", "same king; both rows give the reign 559–530 BCE"],
  [`${K}4`, "Cambyses II", `${R}ir-ach-cambyses2`, "Cambyses II", "same king; both rows give the reign 530–522 BCE"],
  [`${K}7`, "Darius I", `${R}ir-ach-darius1`, "Darius I", "same king; both rows give the reign 522–486 BCE"],
  [`${K}8`, "Xerxes I", `${R}ir-ach-xerxes1`, "Xerxes I", "same king; both rows give the reign 486–465 BCE"],
  // Wikidata rows that repeat a curated monarch. The curated row is preferred: the Wikidata start is a birth-derived approximation.
  [`${R}wd-q188472`, "Artaxerxes II", `${R}ir-ach-artaxerxes2`, "Artaxerxes II", "same king (reign ends 358 BCE in both); the Wikidata row's start is marked approximate"],
  [`${R}wd-q192867`, "Artaxerxes III", `${R}ir-ach-artaxerxes3`, "Artaxerxes III", "same king (reign ends 338 BCE in both); the Wikidata row's start is marked approximate"],
  [`${R}wd-q297855`, "Cyaxares", `${R}ir-media-cyaxares`, "Cyaxares", "same Median king (reign ends 585 BCE in both)"],
  [`${R}wd-q538082`, "Dasaratha Maurya", `${R}in-maurya-dasharatha`, "Dasharatha Maurya", "same Maurya emperor; identical reign 232–224 BCE, spelling differs"],
  // The Mithra dossier lists attestations by language; where one names the deity of a tradition the deity graph already holds, it is that deity.
  [`${M}2`, "Proto-Mitra/Mithra", `${P}pie-mitra`, "Mitra (reconstructed)", "both are the reconstructed Proto-Indo-European *Mitra"],
  [`${M}3`, "Mitra", `${P}mitanni-mitra`, "Mitra (Mitanni)", "the Mitanni treaty attestation of Mitra, c. 1400 BCE, in both"],
  [`${M}4`, "Mitra", `${P}vedic-mitra`, "Mitra", "Vedic Mitra, dated to the Rigveda (c. 1200 BCE) in both"],
  [`${M}7`, "Mithra", `${P}iranian-mithra`, "Mithra", "Avestan Mithra, dated c. 900 BCE in both"],
  [`${M}9`, "Mihr/Mithra", `${P}iranian-mihr`, "Mihr / Mithra (Middle Persian)", "the Middle Iranian form Mihr of the same deity"],
  [`${M}11`, "Mithras", `${P}roman-mithras`, "Mithras (Mystery Cult)", "the Mithras of the Roman mysteries"],
  [`${M}12`, "Mithras-Helios", `${P}roman-mithras-helios`, "Mithras-Helios", "the Greco-Roman Mithras-Helios syncretism, from 200 CE in both"],
  [`${M}14`, "Varuna", `${P}vedic-varuna`, "Varuna", "Vedic Varuna, paired with Mitra in both descriptions"],
  [`${M}15`, "Savitr", `${P}vedic-savitr`, "Savitr", "Vedic Savitr, the impeller sun of the Gāyatrī"],
  [`${M}16`, "Surya", `${P}vedic-surya`, "Sūrya (Vedic)", "Vedic Sūrya; the dossier row's lane is Vedic Sanskrit"],
  [`${M}18`, "Maitreya", `${P}buddhist-maitreya`, "Maitreya", "the future Buddha Maitreya, from c. 100 BCE in both"],
  [`${M}19`, "Michael (Archangel)", `${P}abrahamic-michael`, "Michael (Archangel)", "the archangel Michael of Second Temple and later tradition"],
  [`${M}23`, "Amitāyus", `${P}buddhist-amitayus`, "Amitāyus", "the Buddha Amitāyus"],
  [`${M}24`, "Vairocana", `${P}buddhist-vairocana`, "Vairocana", "the cosmic Buddha Vairocana"],
  ["tl-csv-pie-origins-two-brothers-8bd663-r3", "Divine Twins", `${P}pie-divine-twins`, "Divine Twins", "the reconstructed Proto-Indo-European Divine Twins; the table row's culture is Proto-Indo-European"],
  ["tl-steppe-cults-steppe-cult-timeline-ae676f-r11", "Heracles", `${P}greek-heracles`, "Heracles", "the Greek hero cult of Heracles (Thebes, Athens, Tiryns)"],
  ["tl-steppe-cults-steppe-cult-timeline-ae676f-r15", "Dioskouroi (Castor & Polydeuces)", `${P}greek-dioscuri`, "Dioscuri / Castor and Polydeuces", "the Greek cult of the Dioscuri at Sparta"],
  // One place recorded by both the corridor atlas and the stupa survey.
  ["tl-sites-ajina-tepe", "Ajina Tepe", "tl-stupas-tajikistan-ajina-tepa", "Ajina Tepa", "both rows are the Vakhsh-valley monastery with the 13-metre reclining Buddha, 12 km east of Bokhtar, Tajikistan"],
  // The same religion as a Wikidata item and as the tradition node of a deity lane.
  ["tl-wikidata-q432", "Islam", `${P}trad-islam`, "Islam", "the same religion"],
  ["tl-wikidata-q5043", "Christianity", `${P}trad-christian`, "Christianity", "the same religion"],
  ["tl-wikidata-q9316", "Sikhism", `${P}trad-sikh`, "Sikhism", "the same religion"],
];

function exactRepeats(ents: CorridorEntity[]): CurationLink[] {
  const groups = new Map<string, CorridorEntity[]>();
  for (const e of ents) {
    const k = JSON.stringify([e.dataset, norm(e.name), e.start, e.end, e.lane, e.summary]);
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }
  const out: CurationLink[] = [];
  for (const g of groups.values()) {
    if (g.length < 2) continue;
    g.sort((a, b) => rowNo(a.slug) - rowNo(b.slug) || a.slug.localeCompare(b.slug));
    for (const dup of g.slice(1)) out.push({ type: SAME_AS, from: dup.slug, to: g[0]!.slug, basis: "exact repeat in one dataset: same name, dates, lane and summary" });
  }
  return out;
}

function twinEvents(ents: CorridorEntity[]): CurationLink[] {
  const layers = new Set<string>(CORRIDOR_CSV_LAYERS);
  const groups = new Map<string, CorridorEntity[]>();
  for (const e of ents) {
    if (!layers.has(e.dataset) || e.start == null || norm(e.name).length < 12) continue;
    const k = `${norm(e.name)}|${e.start}`;
    groups.set(k, [...(groups.get(k) ?? []), e]);
  }
  const out: CurationLink[] = [];
  for (const g of groups.values()) {
    if (new Set(g.map((e) => e.dataset)).size < 2) continue;
    g.sort((a, b) => Number(!!b.summary) - Number(!!a.summary) || a.slug.localeCompare(b.slug));
    for (const dup of g.slice(1)) if (dup.dataset !== g[0]!.dataset) out.push({ type: SAME_AS, from: dup.slug, to: g[0]!.slug, basis: "the same event sentence with the same start year in two CSV layers" });
  }
  return out;
}

const set: CurationSet = {
  id: "corridor-identity",
  label: "same_as inside the corridor slice",
  async load(db) {
    const ents = await corridorEntities(db);
    const reviewed: CurationLink[] = REVIEWED.map(([from, fromName, to, toName, basis]) => ({ type: SAME_AS, from, fromName, to, toName, basis }));
    return { links: [...exactRepeats(ents), ...twinEvents(ents), ...reviewed] };
  },
};
export default set;
