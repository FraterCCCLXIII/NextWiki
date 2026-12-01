#!/usr/bin/env node
/**
 * Generates packages/db/src/seeds/timeline/sources/_gandhara-sites-data.ts from the Gandhāra corpus:
 * the places of the in-repo atlas layer and the stupas of the corpus stupa atlas.
 *
 *   node packages/db/scripts/gen-gandhara-sites.mjs <corpus-dir> [--check]
 *
 * <corpus-dir> is the extracted `stupa_atlas_latest_*.zip` (it must contain
 * stupa_reconstruction/stupas.json). The atlas places are read from the repository, not the corpus,
 * because apps/web/public/atlas/data/gandhara-bactria.js is the same data the map renders.
 *
 * External ids come from scripts/gandhara-site-ids.json (run resolve-gandhara-ids.mjs to refresh).
 * They are never re-resolved here, so a regeneration without the network is byte-identical.
 *
 * Verdicts below were read by hand against a live dump of every tl-* entity (name tokens + distance):
 * a place is held when the timeline already carries that site under any dataset. The `temples` rows
 * are one-line comparative-myths CSV rows (placeholder years, no coordinates); they still count as
 * held because a second row with the same name would double the site in the timeline. The atlas
 * coordinates for those are therefore not imported yet — see docs/gandhara-ingest-plan.md.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "../../..");
const OUT = path.join(HERE, "../src/seeds/timeline/sources/_gandhara-sites-data.ts");
const check = process.argv.includes("--check");
const corpusDir = process.argv.slice(2).find((a) => !a.startsWith("--"));

if (!corpusDir) {
  console.error("usage: gen-gandhara-sites.mjs <corpus-dir> [--check]");
  process.exit(1);
}
const stupaFile = path.join(corpusDir, "stupa_reconstruction/stupas.json");
if (!fs.existsSync(stupaFile)) {
  console.error(`! ${stupaFile} not found — unzip stupa_atlas_latest_*.zip first`);
  process.exit(1);
}

const atlas = await import(pathToFileURL(path.join(ROOT, "apps/web/public/atlas/data/gandhara-bactria.js")).href);
const ids = JSON.parse(fs.readFileSync(path.join(HERE, "gandhara-site-ids.json"), "utf8"));
const stupaRows = JSON.parse(fs.readFileSync(stupaFile, "utf8"));

/** place id -> the timeline row that already carries it (dataset + slug from the live audit). */
const HELD = {
  // real site records, with coordinates: the atlas adds nothing that is not already there
  jaulian: ["stupas", "tl-stupas-pakistan-jaulian"],
  "mohra-muradu": ["stupas", "tl-stupas-pakistan-mohra-muradu"],
  bhamala: ["stupas", "tl-stupas-pakistan-bhamala-stupa"],
  mankiala: ["stupas", "tl-stupas-pakistan-mankiala-stupa"],
  "aziz-dheri": ["stupas", "tl-stupas-pakistan-aziz-dheri"],
  butkara: ["stupas", "tl-stupas-pakistan-butkara-stupa"],
  shingardar: ["stupas", "tl-stupas-pakistan-shingardar-stupa"],
  "amluk-dara": ["stupas", "tl-stupas-pakistan-amluk-dara-stupa"],
  hadda: ["stupas", "tl-stupas-afghanistan-hadda-stupas"],
  "mes-aynak": ["stupas", "tl-stupas-afghanistan-mes-aynak"],
  "surkh-kotal": ["sites", "tl-sites-surkh-kotal"],
  "kanishka-stupa": ["stupas", "tl-stupas-pakistan-kanishka-stupa-shah-ji-ki-dheri"],
  guldara: ["stupas", "tl-stupas-afghanistan-guldara-stupa"],
  sphola: ["stupas", "tl-stupas-pakistan-sphola-stupa"],
  kunala: ["stupas", "tl-stupas-pakistan-kunala-stupa"],
  "sahri-bahlol": ["stupas", "tl-stupas-pakistan-sahr-i-bahlol-stupa-and-monastery"],
  ranigat: ["stupas", "tl-stupas-pakistan-ranigat-buddhist-complex"],
  // one-line temples CSV rows: same site, placeholder year, no coordinates
  sirkap: ["temples", "tl-temples-temples-8b82f5-r18"],
  "takht-i-bahi": ["temples", "tl-temples-temples-8b82f5-r29"],
  "jamal-garhi": ["temples", "tl-temples-temples-8b82f5-r28"],
  shahbazgarhi: ["temples", "tl-temples-temples-8b82f5-r17"],
  "ai-khanoum": ["temples", "tl-temples-temples-8b82f5-r13"],
  bamiyan: ["temples", "tl-temples-temples-8b82f5-r41"],
  dharmarajika: ["temples", "tl-temples-temples-8b82f5-r14"],
  jandial: ["temples", "tl-temples-temples-8b82f5-r178"],
  barikot: ["temples", "tl-temples-temples-8b82f5-r19"],
  "termez-bactria": ["temples", "tl-temples-temples-8b82f5-r33"],
  kabul: ["wb-kosmographica-vol2", "tl-wb-kosmographica-vol2-wbp-temples-0ff75a-r58"],
};

/** Resolutions rejected on the coordinate check (article sits far from the atlas point). */
const REJECT_ID = {};

/** Religion family used for the `sites` lane; the default is the corridor's Buddhist material. */
const LANE = {
  "ai-khanoum": "Greco-Roman",
  bactra: "Greco-Roman",
  "kampir-tepe": "Greco-Roman",
  dilberjin: "Iranian",
  "takht-i-sangin": "Iranian",
  "gonur-tepe": "Prehistoric/unknown",
  "sapalli-tepe": "Prehistoric/unknown",
  jarkutan: "Prehistoric/unknown",
  "dashly-tepe": "Prehistoric/unknown",
  shortugai: "Prehistoric/unknown",
};

const TYPE = { city: "settlement", capital: "settlement", settlement: "settlement", monastery: "monastery", sanctuary: "sanctuary", fortress: "fortress" };
/** Physical form written to `data.form` (the stupa rows carry the same field). */
const FORM = { city: "city", capital: "capital city", settlement: "settlement", monastery: "monastic complex", sanctuary: "sanctuary", fortress: "fortress" };

const COUNTRIES = new Set(["Pakistan", "Afghanistan", "Tajikistan", "Uzbekistan", "Turkmenistan", "India", "Nepal", "China"]);
/** Admin regions the atlas writes without their country. */
const COUNTRY_OF_REGION = { "Khyber Pakhtunkhwa": "Pakistan", Kabul: "Afghanistan" };

/** `modern` is a place string ("Taxila, Punjab, Pakistan"); the country is its last country-like part. */
function countryOf(modern) {
  if (!modern) return null;
  const parts = modern.split(",").map((s) => s.trim());
  const last = parts[parts.length - 1];
  if (COUNTRIES.has(last)) return last;
  for (let i = parts.length - 1; i >= 0; i--) if (COUNTRY_OF_REGION[parts[i]]) return COUNTRY_OF_REGION[parts[i]];
  return null;
}

const era = (y) => `${y < 0 ? -y : y} ${y < 0 ? "BCE" : "CE"}`;
/** Readable label for the atlas occupation window, which is the only date text the layer carries. */
/** The atlas gives round years. They are estimates of an occupation window, never an excavation date. */
const ROUNDED_BASIS = "atlas estimate rounded to the half-century; an occupation window, not an excavation or foundation date";
const rangeLabel = (from, to) => (to != null && to !== from ? `c. ${era(from)} – ${era(to)}` : `c. ${era(from)}`);

/**
 * Corpus stupas: one verdict per row of the 47-row corpus atlas. STUPA_PICK holds the rows the
 * timeline does not already carry (they are imported); STUPA_VERDICT gives every other row's
 * verdict — the dataset that already holds it, or why it cannot be an entity. The guard below
 * refuses to write unless the two sets are disjoint and together cover every corpus row.
 */
const STUPA_PICK = [
  "kesiya-stupa",
  "mirpur-khas-stupas",
  "paharpur-somapura-stupa-complex",
  "phra-pathommachedi",
  "rato-machhendranath-chortens",
  "great-stupa-of-universal-compassion",
];
/** Corpus row id -> what the timeline already holds it as, or why it stays out. */
const STUPA_VERDICT = {
  "piprahwa": "held by `stupas` as Piprahwa Stupa",
  "vaishali-relic-stupa": "held by `stupas` as Relic Stupa of Vaishali",
  "lauriya-nandangarh-stupas": "held by `stupas` as Lauriya Nandangarh Stupa",
  "sanchi-stupa-1": "held by `stupas` as Great Stupa of Sanchi (Stupa 1)",
  "sarnath-dharmarajika": "held by `stupas` as Dharmarajika Stupa, Sarnath",
  "taxila-dharmarajika": "held by `stupas` as Dharmarajika Stupa (Taxila)",
  "mahabodhi-vajrasana-stupa": "held by `sites` as Mahabodhi Temple, whose shrine is the Vajrasana; no separate stupa row",
  "anuradhapura-thuparamaya": "held by `stupas` as Thuparamaya",
  "sanchi-stupa-2": "held by `stupas` as Sanchi Stupa 2",
  "bharhut-stupa": "held by `stupas` as Bharhut Stupa",
  "anuradhapura-ruwanwelisaya": "held by `stupas` as Ruwanwelisaya",
  "butkara-i": "held by `stupas` as Butkara Stupa",
  "sanchi-stupa-3": "held by `stupas` as Sanchi Stupa 3",
  "bodh-gaya-railing-stupa": "held by `temples` as a Bodh Gaya railing-stupa CSV row",
  "amaravati-mahachaitya": "held by `stupas` as Amaravati Stupa",
  "anuradhapura-abhayagiri": "held by `stupas` as Abhayagiri Dagoba",
  "kanaganahalli-stupa": "held by `stupas` as Kanganhalli (Kanaganahalli) Stupa",
  "manikyala-stupa": "held by `stupas` as Mankiala Stupa",
  "shah-ji-ki-dheri-kanishka": "held by `stupas` as Kanishka Stupa (Shah-ji-ki-Dheri)",
  "nagarjunakonda-stupas": "held by `stupas` as Nagarjunakonda Mahachaitya",
  "jamal-garhi-stupas": "held by `stupas` as Jamal Garhi",
  "takht-i-bahi-votive-stupas": "held by `stupas` as Takht-i-Bahi",
  "anuradhapura-jetavanaramaya": "held by `stupas` as Jetavanaramaya",
  "dhamek-stupa": "held by `stupas` as Dhamek Stupa",
  "nalanda-stupas": "held by `stupas` as Nalanda Stupa 3 (Sariputta Stupa)",
  "shwedagon-pagoda": "held by `stupas` as Shwedagon Pagoda",
  "boudhanath-stupa": "held by `stupas` as Boudhanath",
  "swayambhunath-stupa": "held by `stupas` as Swayambhunath",
  "kyaiktiyo-pagoda": "held by `stupas` as Kyaiktiyo Pagoda (Golden Rock)",
  "seokgatap": "held by `stupas` as Dabotap and Seokgatap (Bulguksa)",
  "dabotap": "held by `stupas` as Dabotap and Seokgatap (Bulguksa)",
  "borobudur": "held by `stupas` as Borobudur",
  "ratnagiri-stupas": "held by `stupas` as Ratnagiri Stupas",
  "bagan-shwezigon": "held by `stupas` as Shwezigon Pagoda",
  "bagan-dhammayazika": "held by `stupas` as Dhammayazika Pagoda",
  "wat-phra-that-hariphunchai": "held by `stupas` as Wat Phra That Hariphunchai",
  "mingalazedi-pagoda": "held by `stupas` as Mingalazedi",
  "kumbum-gyantse": "held by `stupas` as Gyantse Kumbum",
  "bodhnath-style-nepal-chortens": "generic typological row (Bodhnath-style chortens, 'Medieval and later'), not a single monument; not imported",
  "pha-that-luang": "held by `stupas` as Pha That Luang",
  "chorten-kora": "held by `stupas` as Chorten Kora",
};
/**
 * Picked rows whose prose date is a span rather than a point. Years are HISTORICAL. The corpus line
 * is kept verbatim in `dateLabel`; `dateBasis` says how the range was read from it.
 */
const STUPA_SPAN = {
  "kesiya-stupa": {
    start: 1,
    end: 300,
    dateBasis: "corpus date 'Early centuries CE; uncertain'; the range is the early centuries CE (1-300 CE), not a fixed foundation year",
  },
  "rato-machhendranath-chortens": {
    start: 1600,
    end: 1700,
    dateBasis: "corpus date 'date varies' with sortYear 1650; the range is a +/-50-year window around that ordinal, not a sourced foundation date",
  },
};
/** Wikipedia titles per corpus stupa id (the corpus carries no `wiki` field). */
const STUPA_WIKI = {
  "kesiya-stupa": "Kesariya",
  "mirpur-khas-stupas": "Mirpur Khas",
  "paharpur-somapura-stupa-complex": "Somapura Mahavihara",
  "phra-pathommachedi": "Phra Pathommachedi",
  "rato-machhendranath-chortens": "Rato Machhendranath",
  "great-stupa-of-universal-compassion": "Great Stupa of Universal Compassion",
};
const STUPA_REJECT = {
  "rato-machhendranath-chortens": "resolves to Matsyendranatha, the saint, not the Patan chortens",
  "mirpur-khas-stupas": "resolves to the town of Mirpur Khas, not the stupa group",
};

const externalIds = (title) => {
  const v = title ? ids[title] : null;
  if (!v) return [];
  const out = [];
  if (v.qid) out.push({ scheme: "wikidata", value: v.qid, url: `https://www.wikidata.org/wiki/${v.qid}` });
  if (v.pleiades) out.push({ scheme: "pleiades", value: v.pleiades, url: `https://pleiades.stoa.org/places/${v.pleiades}` });
  if (v.page) out.push({ scheme: "wikipedia", value: v.page, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(v.page.replace(/ /g, "_"))}` });
  return out;
};

const places = [];
const heldAtlas = [];
const skipped = [];
for (const p of atlas.PLACES) {
  const held = HELD[p.id];
  if (held) {
    skipped.push({ ref: `place:${p.id}`, reason: `held by ${held[0]} as ${held[1]}` });
    // A held `temples` row is a one-line CSV entry with a placeholder year and no coordinates;
    // the atlas point is merged into it after the import instead of creating a second row.
    if (held[0] === "temples") {
      heldAtlas.push({
        slug: held[1],
        atlasId: p.id,
        name: p.name,
        lat: p.lat,
        lon: p.lon,
        start: p.from,
        ...(p.to != null && p.to !== p.from ? { end: p.to } : {}),
        modern: p.modern,
        polity: p.polity,
        buildings: p.buildings?.length ? p.buildings.map((b) => ({ name: b.n, kind: b.t, start: b.s })) : undefined,
      });
    }
    continue;
  }
  const title = p.wiki;
  const rejected = REJECT_ID[p.id];
  const rec = {
    key: p.id,
    name: p.name,
    group: p.group,
    kind: p.kind,
    type: TYPE[p.kind] ?? "other",
    religionFamily: LANE[p.id] ?? "Dharmic",
    start: p.from,
    ...(p.to != null && p.to !== p.from ? { end: p.to } : {}),
    approx: true,
    lat: p.lat,
    lon: p.lon,
    modern: p.modern,
    country: countryOf(p.modern),
    form: FORM[p.kind] ?? p.kind,
    dateLabel: rangeLabel(p.from, p.to),
    ...(p.from % 50 === 0 ? { dateBasis: ROUNDED_BASIS, datePrecision: "half-century" } : {}),
    polity: p.polity,
    summary: p.summary,
    wiki: title ?? null,
    ...(p.unesco ? { unesco: true } : {}),
    ...(p.buildings?.length ? { buildings: p.buildings.map((b) => ({ name: b.n, kind: b.t, start: b.s })) } : {}),
    externalIds: rejected ? [] : externalIds(title),
    ...(rejected ? { idNote: rejected } : {}),
    sources: ["atlas:gandhara-bactria"],
  };
  places.push(rec);
}

const stupas = [];
for (const id of STUPA_PICK) {
  const row = stupaRows.find((r) => r.id === id);
  if (!row) {
    skipped.push({ ref: `stupa:${id}`, reason: "not in the corpus stupa atlas" });
    continue;
  }
  const title = STUPA_WIKI[id];
  const rejected = STUPA_REJECT[id];
  const span = STUPA_SPAN[id];
  const coord = !rejected ? ids[title]?.coord ?? null : null;
  const rec = {
    key: id,
    name: row.name,
    country: row.region,
    form: row.form,
    start: span?.start ?? row.sortYear,
    ...(span ? { end: span.end } : {}),
    approx: true,
    ...(coord ? { lat: coord[0], lon: coord[1] } : {}),
    dateLabel: row.date,
    ...(span ? { dateBasis: span.dateBasis } : {}),
    summary: row.note,
    wiki: title,
    externalIds: rejected ? [] : externalIds(title),
    ...(rejected ? { idNote: rejected } : {}),
    sources: row.sources ?? [],
  };
  stupas.push(rec);
}
const corpusIds = new Set(stupaRows.map((r) => r.id));
const verdictIds = new Set([...STUPA_PICK, ...Object.keys(STUPA_VERDICT)]);
const missing = [...corpusIds].filter((id) => !verdictIds.has(id));
const unknown = [...verdictIds].filter((id) => !corpusIds.has(id));
const overlap = STUPA_PICK.filter((id) => id in STUPA_VERDICT);
if (missing.length || unknown.length || overlap.length) {
  console.error(`! stupa verdicts do not cover the corpus: ${missing.length} missing (${missing.join(", ")}), ${unknown.length} unknown (${unknown.join(", ")}), ${overlap.length} both new and held`);
  process.exit(1);
}
for (const [id, reason] of Object.entries(STUPA_VERDICT)) skipped.push({ ref: `stupa:${id}`, reason });

const withoutCountry = places.filter((p) => !p.country);
if (withoutCountry.length) {
  console.error(`! no country for ${withoutCountry.map((p) => p.id).join(", ")}`);
  process.exit(1);
}

console.log(`places ${places.length} of ${atlas.PLACES.length}, stupas ${stupas.length} of ${STUPA_PICK.length}, stupa verdicts ${verdictIds.size}/${stupaRows.length}, skipped ${skipped.length}`);
const withQid = places.filter((p) => p.externalIds.some((e) => e.scheme === "wikidata")).length;
const withPleiades = places.filter((p) => p.externalIds.some((e) => e.scheme === "pleiades")).length;
console.log(`  wikidata ids ${withQid}/${places.length}, pleiades ids ${withPleiades}/${places.length}`);
if (check) {
  console.log("  --check: nothing written");
  process.exit(0);
}

const body = `// Generated by packages/db/scripts/gen-gandhara-sites.mjs — do not edit by hand.
// Source: apps/web/public/atlas/data/gandhara-bactria.js (${atlas.PLACES.length} places) and the corpus stupa atlas
// (stupa_reconstruction/stupas.json). External ids: packages/db/scripts/gandhara-site-ids.json.

export interface GandharaSiteRow {
  key: string;
  name: string;
  group?: string;
  kind?: string;
  type?: string;
  religionFamily?: string;
  country?: string;
  form?: string;
  start: number;
  end?: number;
  approx?: boolean;
  lat?: number;
  lon?: number;
  modern?: string;
  polity?: string;
  summary?: string;
  wiki?: string | null;
  dateLabel?: string;
  dateBasis?: string;
  datePrecision?: string;
  unesco?: boolean;
  buildings?: { name: string; kind: string; start: number }[];
  externalIds: { scheme: string; value: string; url?: string }[];
  idNote?: string;
  sources: string[];
}

export const PLACES: GandharaSiteRow[] = ${JSON.stringify(places, null, 2)};

export const STUPAS: GandharaSiteRow[] = ${JSON.stringify(stupas, null, 2)};

/** Rows the corpus offers that the timeline already carries, or that the atlas cannot hold. */
export const SKIPPED: { ref: string; reason: string }[] = ${JSON.stringify(skipped, null, 2)};

/** Every atlas place the timeline already holds, with the row that holds it (parity check uses this). */
export const HELD_ROWS: { atlasId: string; dataset: string; slug: string }[] = ${JSON.stringify(Object.entries(HELD).map(([id, [dataset, slug]]) => ({ atlasId: id, dataset, slug })), null, 2)};

/** Corridor places already held as thin temples CSV rows: the atlas point is merged into the row. */
export const HELD_ATLAS: { slug: string; atlasId: string; name: string; lat: number; lon: number; start: number; end?: number; modern?: string; polity?: string; buildings?: { name: string; kind: string; start: number }[] }[] = ${JSON.stringify(heldAtlas, null, 2)};
`;
fs.writeFileSync(OUT, body);
console.log(`wrote ${path.relative(process.cwd(), OUT)}`);
