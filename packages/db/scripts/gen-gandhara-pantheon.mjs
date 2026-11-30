#!/usr/bin/env node
/**
 * Generates packages/db/src/seeds/timeline/sources/_gandhara-pantheon-data.ts from the corpus
 * `hindu-kush-pantheon-atlas/atlas.json`.
 *
 *   node packages/db/scripts/gen-gandhara-pantheon.mjs <corpus-dir>
 *
 * <corpus-dir> is the extracted hindu-kush-pantheon-atlas.zip directory (the one holding atlas.json).
 * The output is appended to the `pantheons` dataset by `_gandhara-pantheon.ts`, so a deity appears
 * once; the nineteen names the timeline already carries are listed in HELD_DEITIES so their existing
 * row gets the corpus membership claim instead of a duplicate.
 *
 * DATES: the atlas dates its material in prose ("Ethnography: 19th–21st centuries", "Material
 * evidence"), never in years, and the corpus gives no sourced start for any tradition. Every record
 * is therefore written UNDATED — it is imported so it can be cited and written about, but it carries
 * no `time_start` and so never appears on the timeline with a year nobody sourced. Do not add a
 * TRADITION_WINDOW here to put it back on the timeline: that was an editorial invention and was
 * removed deliberately (see docs/gandhara-ingest-plan.md).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "../src/seeds/timeline/sources/_gandhara-pantheon-data.ts");
const corpusDir = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!corpusDir) {
  console.error("usage: gen-gandhara-pantheon.mjs <corpus-dir>");
  process.exit(1);
}
const atlasFile = path.join(corpusDir, "atlas.json");
if (!fs.existsSync(atlasFile)) {
  console.error(`! ${atlasFile} not found — unzip hindu-kush-pantheon-atlas.zip first`);
  process.exit(1);
}
const atlas = JSON.parse(fs.readFileSync(atlasFile, "utf8"));

/** Deities the timeline already carries, by normalised name -> the row that holds them. */
const HELD = {
  suchi: "world-history:tl-world-history-r615c1094",
  mitra: "wb-kosmographica-vol2:tl-wb-kosmographica-vol2-mithras-timeline-bb69e7-r4",
  varuna: "mixed-timeline:tl-mixed-timeline-mixed-timeline-dcec2d-r16",
  indra: "pantheons:tl-pantheons-buddhist-indra",
  yama: "pantheons:tl-pantheons-buddhist-yama",
  yami: "pantheons:tl-pantheons-vedic-yami",
  gandharvas: "pantheons:tl-pantheons-buddhist-gandharvas",
  mithra: "wb-kosmographica-vol2:tl-wb-kosmographica-vol2-mithras-timeline-bb69e7-r7",
  ahuramazda: "mixed-timeline:tl-mixed-timeline-mixed-timeline-dcec2d-r18",
  vayu: "pantheons:tl-pantheons-iranian-vayu",
  verethragna: "pantheons:tl-pantheons-iranian-verethragna",
  tir: "pantheons:tl-pantheons-armenian-tir",
  nana: "pantheons:tl-pantheons-armenian-cult-nana",
  heracles: "pantheons:tl-pantheons-greek-heracles",
  serapis: "mixed-timeline:tl-mixed-timeline-mixed-timeline-dcec2d-r48",
  buddha: "wb-kosmographica-vol2:tl-wb-kosmographica-vol2-wbp-mixed-timeline-0344c4-r565",
  hariti: "pantheons:tl-pantheons-buddhist-hariti",
  mithras: "wb-kosmographica-vol2:tl-wb-kosmographica-vol2-mithras-timeline-bb69e7-r11",
};

const norm = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const slug = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const SRC = Object.fromEntries((atlas.sources ?? []).map((s) => [s.id, s]));
const cite = (id) => {
  const s = SRC[id];
  return s ? `${s.title} — ${s.url}` : id;
};

const skipped = [];
const traditions = [];
for (const t of atlas.traditions ?? []) {
  traditions.push({
    key: `gandhara-${t.id}`,
    name: t.name,
    region: t.region,
    status: t.status,
    language: t.language,
    period: t.period,
    mithra: t.mithra,
    summary: t.description,
    sources: (t.sources ?? []).map(cite),
  });
}

const traditionKeys = new Map(traditions.map((t) => [t.key.slice("gandhara-".length), t.key]));
const deities = [];
const heldDeities = [];
const seenName = new Set();
for (const d of atlas.deities ?? []) {
  const key = norm(d.name ?? "");
  const traditionKey = traditionKeys.get(d.tradition);
  if (HELD[key]) {
    heldDeities.push({ name: d.name, slug: HELD[key].split(":")[1], heldBy: HELD[key].split(":")[0], traditionKey, tradition: d.tradition });
    skipped.push({ ref: `deity:${d.name}`, reason: `held by ${HELD[key]} — membership claim added to that row` });
    continue;
  }
  if (!traditionKey) {
    skipped.push({ ref: `deity:${d.name}`, reason: `tradition ${d.tradition} is not in the atlas` });
    continue;
  }
  if (seenName.has(key)) continue;
  seenName.add(key);
  const aliases = String(d.aliases ?? "").split(";").map((s) => s.trim()).filter(Boolean);
  deities.push({
    key: `gandhara-${d.tradition}-${slug(d.name)}`,
    name: d.name,
    tradition: d.tradition,
    traditionName: traditions.find((t) => t.key === traditionKey)?.name ?? d.tradition,
    traditionKey,
    deityKind: d.kind,
    role: d.role,
    aliases,
    summary: d.description,
    evidence: d.evidence,
    witness: d.witness,
    reference: d.reference,
    dateLabel: d.date,
    textStatus: d.text_status,
    sources: (d.sources ?? []).map(cite),
  });
}

console.log(`traditions ${traditions.length}, deities ${deities.length} new, ${heldDeities.length} held, skipped ${skipped.length}`);
console.log("  every record is undated: the atlas gives prose dates, not years");

const body = `// Generated by packages/db/scripts/gen-gandhara-pantheon.mjs — do not edit by hand.
// Source: hindu-kush-pantheon-atlas/atlas.json (15 traditions, 60 deities) from the Gandhāra corpus.
// No record carries a year: the atlas dates this material in prose only, so they are imported undated.

export interface GandharaTradition {
  key: string;
  name: string;
  region?: string;
  status?: string;
  language?: string;
  period?: string;
  mithra?: string;
  summary?: string;
  sources: string[];
}

export interface GandharaDeity {
  key: string;
  name: string;
  tradition: string;
  traditionName: string;
  traditionKey: string;
  deityKind?: string;
  role?: string;
  aliases: string[];
  summary?: string;
  evidence?: string;
  witness?: string;
  reference?: string;
  dateLabel?: string;
  textStatus?: string;
  sources: string[];
}

export const TRADITIONS: GandharaTradition[] = ${JSON.stringify(traditions, null, 2)};

export const DEITIES: GandharaDeity[] = ${JSON.stringify(deities, null, 2)};

/** Corpus deities the timeline already holds: the membership claim goes onto the existing row. */
export const HELD_DEITIES: { name: string; slug: string; heldBy: string; traditionKey: string; tradition: string }[] = ${JSON.stringify(heldDeities, null, 2)};

export const SKIPPED: { ref: string; reason: string }[] = ${JSON.stringify(skipped, null, 2)};
`;
fs.writeFileSync(OUT, body);
console.log(`wrote ${path.relative(process.cwd(), OUT)}`);
