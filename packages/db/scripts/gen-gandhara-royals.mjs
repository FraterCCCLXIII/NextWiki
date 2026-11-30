/**
 * Builds packages/db/src/seeds/timeline/sources/_gandhara-royals-data.ts from the Desktop corpus.
 *
 *   node packages/db/scripts/gen-gandhara-royals.mjs <corpus-dir>
 *
 * <corpus-dir> is the extracted all_royal_lines_research_files.zip, i.e. it contains
 * gandhara_bactria_atlas/ (rulers.csv, atlas.json) and buddhist_royal_atlas/ (royal_lineages.csv).
 * The corpus itself is never written to. The maps below are hand-maintained verdicts from reading
 * the diff against what the timeline already holds; regenerating with them is byte-identical.
 *
 *   mkdir -p /tmp/gandhara && unzip -q ~/Desktop/Organize/"chatgpt recent work"/Gandhara/all_royal_lines_research_files.zip -d /tmp/gandhara
 *   node packages/db/scripts/gen-gandhara-royals.mjs /tmp/gandhara
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, "../src/seeds/timeline/sources/_gandhara-royals-data.ts");

const CORPUS = process.argv[2];
if (!CORPUS) {
  console.error("usage: node scripts/gen-gandhara-royals.mjs <corpus-dir>");
  process.exit(1);
}
const ATLAS_DIR = path.join(CORPUS, "gandhara_bactria_atlas");
const LINEAGE_DIR = path.join(CORPUS, "buddhist_royal_atlas");

const atlas = JSON.parse(fs.readFileSync(path.join(ATLAS_DIR, "atlas.json"), "utf8"));

function parseCsv(text) {
  const rows = []; let cur = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { cur.push(f); f = ""; }
    else if (c === '\n') { cur.push(f.replace(/\r$/, "")); rows.push(cur); cur = []; f = ""; }
    else f += c;
  }
  if (f || cur.length) { cur.push(f.replace(/\r$/, "")); rows.push(cur); }
  const head = rows.shift();
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

const rulers = parseCsv(fs.readFileSync(path.join(ATLAS_DIR, "rulers.csv"), "utf8"));
const lineages = parseCsv(fs.readFileSync(path.join(LINEAGE_DIR, "royal_lineages.csv"), "utf8"));

/** Rows the royals dataset already holds (matched on name and a close date). */
const HELD = new Set([
  "seleucus_i_nicator_seleucid", "antiochus_i_soter_seleucid", "antiochus_ii_theos_seleucid",
  "seleucus_ii_callinicus_seleucid", "chandragupta_maurya_maurya", "bindusara_maurya", "ashoka_maurya",
  "dasharatha_maurya_maurya", "samprati__traditional_maurya", "kujula_kadphises_kushan",
  "vima_kadphises_kushan", "huvishka_kushan", "vasudeva_i_kushan", "ardashir_i_sasanian",
  "shapur_i_sasanian", "hormizd_i_sasanian", "bahram_i_sasanian", "bahram_ii_sasanian", "narseh_sasanian",
]);
/** Same person under a name the royals dataset already holds. */
const TRUE_DUP = new Set(["kanishka_i_kushan", "gondophares_i_indoparthian"]);
/** Two corpus rows describe one person; the second is folded into the first. */
const MERGE_INTO = { demetrius_i__indo_greek_campaigns_indogreek: "demetrius_i_grecobactrian" };
/** Existing entity carries the same name without the numeral. */
const NUMERAL_SPLIT = new Set(["kanishka_ii_kushan", "kanishka_iii_kushan", "vasudeva_ii_kushan"]);
/** Name collides with an unrelated existing entity; read by hand and kept. */
const NEEDS_REVIEW = {
  diodotus_i_grecobactrian: "collided with Diodotus Tryphon; Greco-Bactrian founder, different person",
  pantaleon_grecobactrian: "collided with St. Pantaleon's Church; Bactrian king, different subject",
  apollodotus_i_indogreek: "collided with Apollo; Indo-Greek king, different subject",
  demetrius_i_grecobactrian: "collided with Demetrius II Aetolicus; Greco-Bactrian king, different person",
  vonones_saka: "collided with Vonones I of Parthia; Saka ruler in Arachosia, different person",
  vishnuvarma_apraca: "collided with Vishnu; Apraca ruler, different subject",
  indravarma_apraca: "collided with Indravarman II; Apraca prince, different person",
  sases___gondophares_sases_indoparthian: "collided with Gondophares; distinct Gondopharid ruler",
  ardashir_kushanshah__proposed_early_dating_kushanshahs: "collided with Ardashir I; Kushanshah, different person",
  amyntas_indogreek: "collided with Amyntas IV of Macedon; Indo-Greek king, different person",
};
const LINEAGE_TRACK = {
  saka: { lane: "Saka & Achaemenid", type: "people-group" },
  gandhara_ach: { lane: "Saka & Achaemenid", type: "province" },
  rukh: { lane: "Apraca", type: "monarch" },
  vaga: { lane: "Apraca", type: "monarch" },
  visp: { lane: "Apraca", type: "monarch" },
  kushshah: { lane: "Kushano-Sasanians", type: "successor-state", region: "Central Asia" },
  kidar: { lane: "Kidarites", type: "successor-state", region: "Central Asia" },
  alchon: { lane: "Alchon Huns", type: "successor-state", region: "Central Asia" },
  barha: { lane: "Turk Shahi", type: "monarch" },
  tegin: { lane: "Turk Shahi", type: "monarch" },
  phromo: { lane: "Turk Shahi", type: "monarch" },
  lagatur: { lane: "Turk Shahi", type: "monarch" },
  kallara: { lane: "Hindu Shahi", type: "monarch" },
  jayapala: { lane: "Hindu Shahi", type: "monarch" },
  anand: { lane: "Hindu Shahi", type: "monarch" },
};
/** Lineage rows already represented by a ruler record in this same dataset. */
const LINEAGE_OF_RULER = {
  diodotus: "diodotus_i_grecobactrian", euthyd: "euthydemus_i_grecobactrian",
  demetrius: "demetrius_i_grecobactrian", eucratides: "eucratides_i_grecobactrian",
  menander: "menander_i_indogreek", agathocleia: "agathocleia_indogreek", strato: "strato_i_indogreek",
  maues: "maues___moga_saka", azes: "azes_saka", raj: "rajuvula_mathura", sodasa: "sodasa_mathura",
  visnu: "vishnuvarma_apraca", vijaya: "vijayamitra_apraca", indra1: "indravarma_apraca",
  indravasu: "indravasu_apraca", asp: "aspavarma_indoparthian", senav: "senavarman_odi",
  gondo: "gondophares_i_indoparthian", abdag: "abdagases_i_indoparthian", kujula: "kujula_kadphises_kushan",
  taktu: "vima_taktu_kushan", kadph: "vima_kadphises_kushan", kanish: "kanishka_i_kushan",
  huvi: "huvishka_kushan", vasu: "vasudeva_i_kushan",
};
const LINEAGE_HELD = {
  sudd: "Suddhodana", darius: "Darius I", chandra: "Chandragupta Maurya", bindu: "Bindusara",
  ashoka: "Ashoka", songtsen: "Songtsen Gampo", trisong: "Trisong Detsen", ralpa: "Ralpacan",
  gopala: "Gopala I", dharma: "Dharmapala", deva: "Devapala",
};
const LINEAGE_DROP = {
  sakya: "Śākya clan: out of corridor (Magadha/Tarai)",
  buddha: "Gautama Buddha: out of corridor (Magadha/Tarai)",
  bhaddiya: "Bhaddiya: out of corridor (Magadha/Tarai)",
  bimbi: "Bimbisara: out of corridor (Magadha/Tarai)",
  ajata: "Ajatashatru: out of corridor (Magadha/Tarai)",
  cyrus: "Cyrus II: numeral split against the held Cyrus I, but the corpus row is not a Gandhāra ruler",
  nahapana: "Nahapana: Western Kshatrapa, outside the corridor",
  chastana: "Chastana: Western Kshatrapa, outside the corridor",
  rudra: "Rudradaman I: Western Kshatrapa, outside the corridor",
  vasumitra: "Vasumitra: dates conflict with the held Vasumitra by 151 years; must be settled before import",
  khottrad: "Khotan foundation legend: lane 8, outside the corridor",
  khotearly: "Vijaya/Khotanese rulers: lane 8, outside the corridor",
  khot7: "Vijaya Saṃgrāma: lane 8, outside the corridor",
  khot8: "Vijaya Vikrama: lane 8, outside the corridor",
  khot9: "Vijaya Dharma: lane 8, outside the corridor",
  khot10: "Vijaya Vāhana: lane 8, outside the corridor",
  khot11: "Viśa Kīrti: lane 8, outside the corridor",
  mah: "Mahipala I: Pala Bengal, outside the corridor",
  rama: "Ramapala: Pala Bengal, outside the corridor",
};
/** Rows the timeline already holds outside `royals`, found by auditing the live import
 *  against every tl- dataset (exact name, start year within the dedupe tolerance). */
const HELD_ELSEWHERE = {
  diodotus_i_grecobactrian: "world-history",
  diodotus_ii_grecobactrian: "world-history",
  euthydemus_i_grecobactrian: "world-history",
  demetrius_i_grecobactrian: "world-history",
  euthydemus_ii_grecobactrian: "world-history",
  antimachus_i_grecobactrian: "world-history",
  pantaleon_grecobactrian: "world-history",
  agathocles_grecobactrian: "world-history",
  apollodotus_i_indogreek: "world-history",
  archebius_indogreek: "csv-comparative-myths",
};
/** In-corridor lineages whose name another dataset holds, but whose date range it does not: the
 *  name-and-date audit flags them, the span says they are different rows, so both are kept. */
const KEPT_ALONGSIDE = {
  kidar: "Kidarites: `wikidata` holds 301–477; this row is 350–470, a different span for the dynasty, so it is kept as its own record",
  alchon: "Alchon Huns: `world-history` holds a single 381 start with no end; this row is 420–570, so it is kept as its own record",
};
const GROUP_RE = /successors|issuers|women and donors|rulers and relatives|xihou/i;
const REGION = {
  seleucid: "Iran", indoparthian: "Iran", sasanian: "Iran",
  maurya: "South Asia", indogreek: "South Asia", saka: "South Asia", apraca: "South Asia", odi: "South Asia", mathura: "South Asia",
  grecobactrian: "Central Asia", yuezhi: "Central Asia", kushan: "Central Asia", kushanshahs: "Central Asia",
};
const POLITIES = Object.values(atlas.polities);
const POLITY_BY_ID = Object.fromEntries(POLITIES.map((p) => [p.id, p]));
const SOURCES = Object.fromEntries(atlas.sources.map((s) => [s.id, { title: s.title, url: s.url }]));

const people = [];
const skipped = [];
const emitKeys = new Set();

for (const r of rulers) {
  if (HELD.has(r.id)) { skipped.push({ ref: r.id, reason: "already held by the royals dataset" }); continue; }
  if (TRUE_DUP.has(r.id)) { skipped.push({ ref: r.id, reason: "same person already held by the royals dataset under a name variant" }); continue; }
  if (HELD_ELSEWHERE[r.id]) { skipped.push({ ref: r.id, reason: `already held by the ${HELD_ELSEWHERE[r.id]} dataset` }); continue; }
  if (MERGE_INTO[r.id]) {
    const into = MERGE_INTO[r.id];
    const holder = HELD_ELSEWHERE[into];
    skipped.push({ ref: r.id, reason: holder ? `one person with ${into}, which the ${holder} dataset already holds` : `one person with ${into}; folded into that record` });
    continue;
  }
  const polity = POLITY_BY_ID[r.polity];
  const group = GROUP_RE.test(r.name);
  const p = {
    key: r.id,
    name: r.name,
    polity: r.polity,
    start: Number(r.start),
    end: r.end === "" ? undefined : Number(r.end),
    approx: /approximate/.test(r.date_status),
    region: REGION[r.polity],
    type: group ? "ruler-group" : "monarch",
    verdict: NUMERAL_SPLIT.has(r.id) ? "numeral-split" : NEEDS_REVIEW[r.id] ? "needs-review" : "new",
    note: r.notes || undefined,
    diffNote: NEEDS_REVIEW[r.id],
    sources: String(r.sources ?? "").split(";").map((s) => s.trim()).filter(Boolean),
    data: { polityFamily: polity?.family, polityRegions: polity?.regions, dateStatus: r.date_status },
  };
  people.push(p); emitKeys.add(p.key);
}

for (const l of lineages) {
  if (LINEAGE_OF_RULER[l.id]) {
    skipped.push({ ref: `lineage:${l.id}`, reason: `represented by ruler record ${LINEAGE_OF_RULER[l.id]}` });
    continue;
  }
  if (LINEAGE_HELD[l.id]) { skipped.push({ ref: `lineage:${l.id}`, reason: `already held by the royals dataset as ${LINEAGE_HELD[l.id]}` }); continue; }
  const track = LINEAGE_TRACK[l.id];
  if (!track) {
    // Scope decisions are not coverage gaps: only rows that were wanted and could not be used
    // (a date conflict, say) are reported. Out-of-corridor rows are simply not in this dataset.
    const why = LINEAGE_DROP[l.id];
    if (why && !/corridor|Pala Bengal|not a Gandhāra ruler/.test(why)) skipped.push({ ref: `lineage:${l.id}`, reason: why });
    continue;
  }
  people.push({
    key: `lineage-${l.id}`,
    name: l.label,
    start: Number(l.start),
    end: l.end === "" ? undefined : Number(l.end),
    approx: /approximate|disputed|reconstruct|illustrative|tradition/i.test(l.note ?? ""),
    region: track.region ?? "South Asia",
    lane: `Rulers: ${track.lane}`,
    type: track.type,
    place: l.place || undefined,
    verdict: KEPT_ALONGSIDE[l.id] ? "needs-review" : "new",
    note: l.note || undefined,
    diffNote: KEPT_ALONGSIDE[l.id],
    certainty: l.certain || undefined,
    sources: String(l.source ?? "").split(";").map((s) => s.trim()).filter(Boolean),
    data: { lineageTrack: l.lane, lineageKind: l.kind, lineageDates: `${l.start}..${l.end}` },
  });
}

for (const p of people) {
  if (p.polity && !p.lane) p.lane = `Rulers: ${POLITY_BY_ID[p.polity].name}`;
  if (p.polity) p.data.polity = p.polity;
  if (!p.polity) continue;
  const src = p.sources.filter((s) => SOURCES[s]);
  if (src.length !== p.sources.length) console.warn("unknown source key on", p.key, p.sources.filter((s) => !SOURCES[s]));
}

// relations: kept when each endpoint is either a record here or a person `royals` already holds.
// The merge in _gandhara-royals.ts resolves the latter by name, since both datasets become one bundle.
const resolvable = (id) => emitKeys.has(id) || HELD.has(id) || TRUE_DUP.has(id);
const relations = [];
for (const rel of atlas.relationships) {
  const from = rulers.find((r) => r.id === rel.from_id);
  const to = rulers.find((r) => r.id === rel.to_id);
  if (!from || !to || !resolvable(rel.from_id) || !resolvable(rel.to_id)) {
    skipped.push({ ref: `relation:${rel.from_id}>${rel.to_id}`, reason: `endpoint ${!resolvable(rel.from_id) ? rel.from_id : rel.to_id} is in neither dataset, so it cannot resolve` });
    continue;
  }
  relations.push({ from: rel.from_id, to: rel.to_id, type: rel.type, certainty: rel.certainty, sources: rel.sources, note: rel.note || undefined });
}

// Rabatak chain on Vima Taktu; the recovered edges are drawn in the merged bundle
const taktu = people.find((p) => p.key === "vima_taktu_kushan");
if (taktu) taktu.data.rabatakChain = "Rabatak inscription: Kujula Kadphises → Vima Taktu → Vima Kadphises → Kanishka I";

const rel = (o) => JSON.stringify(o, null, 2).replace(/\n/g, "\n  ");
const body = `/**
 * Rulers of Gandhāra, Bactria and the corridor, and the in-corridor royal lineages, written into the
 * \`royals\` dataset by _gandhara-royals.ts rather than as a dataset of their own.
 *
 * Generated on 2026-11-28 from the Desktop corpus, extracted read-only:
 *   gandhara_bactria_atlas/rulers.csv       91 rows
 *   gandhara_bactria_atlas/atlas.json       polities, sources, relationships
 *   buddhist_royal_atlas/royal_lineages.csv 70 rows
 *
 * Regenerate with \`node packages/db/scripts/gen-gandhara-royals.mjs <corpus-dir>\`, where <corpus-dir>
 * is all_royal_lines_research_files.zip extracted; the verdict maps in that script are hand-maintained.
 * The rows are kept in the repository rather than read from the corpus at load time so a re-import is
 * reproducible without the Desktop folder. The diff verdicts below are part of the data:
 * SKIPPED lists the rows that were wanted but could not be used; rows outside the corridor are
 * a scope decision, not a coverage gap, and are not listed.
 */

/** Declared by the corpus; "oxus" is declared there but no record cites it. */
export const SOURCES: Record<string, { title: string; url: string }> = ${rel(SOURCES)};

export const POLITIES: Record<string, { id: string; name: string; family: string; start: number; end: number; regions: string[] }> = ${rel(Object.fromEntries(POLITIES.map((p) => [p.id, p])))};

export interface Person {
  key: string;
  name: string;
  /** Corpus polity id; absent on lineage-only rows. */
  polity?: string;
  start: number;
  end?: number;
  approx: boolean;
  region?: string;
  lane?: string;
  type: string;
  place?: string;
  note?: string;
  certainty?: string;
  /** How the row was classified against what the royals dataset holds. */
  verdict: "new" | "needs-review" | "numeral-split";
  diffNote?: string;
  sources: string[];
  data: Record<string, unknown>;
}

export const PEOPLE: Person[] = [
${people.map((p) => "  " + rel(p)).join(",\n")},
];

export const RELATIONSHIPS: { from: string; to: string; type: string; certainty: string; sources: string[]; note?: string }[] = [
${relations.map((r) => "  " + rel(r)).join(",\n")},
];

/** Rows read but not imported, with the reason, for the coverage report. */
export const SKIPPED: { ref: string; reason: string }[] = [
${skipped.map((s) => "  " + rel(s)).join(",\n")},
];
`;
fs.writeFileSync(OUT, body);
console.log("people", people.length, "relations", relations.length, "skipped", skipped.length);
const byType = {}; for (const p of people) byType[p.type] = (byType[p.type] ?? 0) + 1;
console.log("types", byType);
const byVerdict = {}; for (const p of people) byVerdict[p.verdict] = (byVerdict[p.verdict] ?? 0) + 1;
console.log("verdicts", byVerdict);
console.log("keys missing lane:", people.filter((p) => !p.lane).map((p) => p.key));
console.log("region missing:", people.filter((p) => !p.region).map((p) => p.key));
