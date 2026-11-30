/**
 * Turn the openly licensed seal catalogues fetched into tools/indus-datasets/raw
 * into draft IndusObject records.
 *
 *   node tools/indus-datasets/fetch-sources.mjs --only=epachayan,mayig
 *   pnpm gen:indus-drafts
 *
 * Output: apps/web/src/lib/indus/data/
 *   mackay-1938.json   Mackay, Further Excavations at Mohenjo-daro (1938), seal table
 *   marshall-1931.json Marshall, Mohenjo-daro and the Indus Civilization (1931), seal table
 *   cisi-carlson.json  CISI texts with Parpola sign numbers (Carlson's digitization)
 *
 * These are drafts: the same physical seal can appear in all three files under
 * different numbers. They are not merged here, because no open concordance
 * links Mackay/Marshall numbers to CISI numbers. Merging waits for that.
 *
 * The build never invents a value. Fields the source does not give stay unset;
 * every identifier is marked "reported" with the transcription as its ref,
 * because these are AI-assisted transcriptions, not the printed page.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { REFERENCES, SITES } from "../apps/web/src/lib/indus/seed";
import type { FieldMotif, IndusObject, IndusObjectType, ProvenanceGrade } from "../apps/web/src/lib/indus/types";
import { validateObjects } from "../apps/web/src/lib/indus/validate";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = resolve(root, "tools/indus-datasets/raw");
const OUT = resolve(root, "apps/web/src/lib/indus/data");

type Row = Record<string, string>;
const readRaw = (name: string) => JSON.parse(readFileSync(resolve(RAW, name), "utf8"));
const pad = (n: string) => n.replace(/^(\d+)/, (d) => d.padStart(4, "0")).toLowerCase();
const num = (s: string) => (s && Number.isFinite(Number(s)) ? Number(s) : undefined);

/** "1.4x1.39x0.3" (inches, in printed order) -> mm. Anything with "?" is left alone. */
function dimsMm(s: string): IndusObject["dimensionsMm"] {
  if (!s || s.includes("?")) return undefined;
  const parts = s.split(/x/i).map((p) => Number(p.trim()));
  if (parts.some((p) => !Number.isFinite(p))) return undefined;
  const [h, w, d] = parts.map((p) => Math.round(p * 25.4 * 10) / 10);
  return { h, w, d };
}

/** Clean a material; ambiguous "ditto" runs stay out of the field and go in the note. */
function material(s: string): { value?: string; note?: string } {
  if (!s) return {};
  if (/^ditto/i.test(s)) return { note: `Material printed as a ditto mark (${s}); ambiguous.` };
  return { value: s.replace(/\s*\(as printed\)/i, "").toLowerCase() };
}

/**
 * Mackay's and Marshall's seal type letters. Only "A" (cylinder) and "F"
 * (rectangular, inscription only) are mapped beyond "stamp seal", because those
 * are the only two the transcription's data dictionary defines.
 */
function sealType(letter: string): { type: IndusObjectType; motif?: FieldMotif } {
  if (letter === "A") return { type: "cylinder-seal" };
  if (letter === "F") return { type: "stamp-seal", motif: "script-only" };
  return { type: "stamp-seal" };
}

const KOSHY = "koshy-2026";

function mackay(rows: Row[]): IndusObject[] {
  return rows.map((r) => {
    const t = sealType(r.type);
    const m = material(r.material);
    const locus = [r.area && `${r.area} area`, r.block && `Block ${r.block}`, r.house && `House ${r.house}`, r.room && `Room ${r.room}`, r.street]
      .filter(Boolean)
      .join(", ");
    const level = r.level_ft === "surface" ? "surface" : r.level_ft ? `level ${r.level_ft} ft (${r.area === "SD" ? "SD" : "DK"} datum)` : "";
    // "A" needs a locus finer than the excavation area plus a recorded level.
    const fineLocus = Boolean(r.block || r.house || r.room || r.street);
    const grade: ProvenanceGrade = fineLocus && level && level !== "surface" ? "A" : "B";
    const notes = [`Mackay type ${r.type || "—"}.`, m.note].filter(Boolean).join(" ");
    return {
      id: `indus-mohenjo-daro-mackay-${pad(r.no)}`,
      origin: { dataset: "koshy-2026/mackay_seal_table.csv", row: r.no },
      name: `Mohenjo-daro seal, Mackay no. ${r.no}`,
      type: t.type,
      ids: {
        report: { value: `Mackay 1938, no. ${r.no}`, ref: KOSHY, status: "reported" },
        ...(r.field_no ? { excavation: { value: r.field_no, ref: KOSHY, status: "reported" as const } } : {}),
      },
      site: "mohenjo-daro",
      findContext: [locus, level].filter(Boolean).join("; ") || undefined,
      provenance: grade,
      // Mackay's Early / Intermediate / Late periods all fall inside the Mature Harappan city.
      phase: r.phase_estimate && r.phase_estimate !== "surface" ? "integration" : "unknown",
      dateNote: r.phase_estimate ? `Mackay period, estimated from level by Koshy: ${r.phase_estimate} (approximate)` : undefined,
      material: m.value,
      dimensionsMm: dimsMm(r.dims_in),
      fieldMotif: t.motif,
      fieldMotifNote: notes,
      texts: [],
      images: [],
      refs: ["mackay-1938", KOSHY],
    } satisfies IndusObject;
  });
}

function marshall(rows: Row[]): IndusObject[] {
  return rows.map((r) => {
    const t = sealType(r.type.replace(/\s*\(\?\)/, ""));
    const m = material(r.material);
    const field = [r.area, r.serial].filter(Boolean).join(" ");
    const depth = r.level_ft === "surface" ? "surface" : num(r.depth_ft) !== undefined ? `${r.depth_ft} ft below modern surface` : "";
    return {
      id: `indus-mohenjo-daro-marshall-${pad(r.plate_no)}`,
      origin: { dataset: "koshy-2026/marshall_seal_table_transcribed.csv", row: r.plate_no },
      name: `Mohenjo-daro seal, Marshall no. ${r.plate_no}`,
      type: t.type,
      ids: {
        report: { value: `Marshall 1931, seal no. ${r.plate_no}`, ref: KOSHY, status: "reported" },
        ...(field ? { excavation: { value: field, ref: KOSHY, status: "reported" as const } } : {}),
      },
      site: "mohenjo-daro",
      findContext: [r.area && `${r.area} area`, depth].filter(Boolean).join("; ") || undefined,
      // Marshall gives area and depth only, never a building; that is grade A by the
      // scale's own wording (depth reported), but no finer.
      provenance: r.area && depth && depth !== "surface" ? "A" : "B",
      // Marshall gives depth below the modern surface only; no period, so none is assigned.
      phase: "unknown",
      material: m.value,
      dimensionsMm: dimsMm(r.size_in),
      fieldMotif: t.motif,
      fieldMotifNote: [`Marshall type ${r.type || "—"}.`, m.note].filter(Boolean).join(" "),
      texts: [],
      images: [],
      refs: ["marshall-1931", KOSHY],
    } satisfies IndusObject;
  });
}

interface CarlsonSide { id: string; description: string; graphemes: { id: string }[] }

/** "M-4A" -> { site letter "M", number "4", side "a" }. */
function parseCisi(id: string) {
  const m = /^([A-Za-z]+)-(\d+)([A-Za-z]?)$/.exec(id);
  if (!m) throw new Error(`unexpected CISI id ${id}`);
  return { prefix: m[1].toUpperCase(), n: m[2], side: (m[3] || "a").toLowerCase() as "a" };
}

const PREFIX_SITE = new Map(SITES.filter((s) => s.cisiPrefix).map((s) => [s.cisiPrefix!, s.slug]));

function carlson(objects: { path: string; sides: CarlsonSide[] }[]): IndusObject[] {
  return objects.map(({ path, sides }) => {
    const first = parseCisi(sides[0].id);
    const site = PREFIX_SITE.get(first.prefix) ?? null;
    const desc = sides[0].description;
    return {
      id: `indus-${site ?? first.prefix.toLowerCase()}-cisi-${first.prefix.toLowerCase()}-${first.n.padStart(4, "0")}`,
      origin: { dataset: "carlson-cisi/" + path, row: sides.map((s) => s.id).join(",") },
      name: `${first.prefix}-${first.n}, ${desc}`,
      type: /sealing/i.test(desc) ? "sealing" : /tablet/i.test(desc) ? "tablet" : "stamp-seal",
      ids: { cisi: { value: `${first.prefix}-${first.n}`, ref: "carlson-cisi", status: "reported" } },
      site,
      // CISI is a corpus of objects in collections; the find context is not in this transcription.
      provenance: "B",
      phase: "unknown",
      fieldMotif: /unicorn/i.test(desc) ? "unicorn" : undefined,
      fieldMotifNote: `Carlson's motif class: ${desc}.`,
      texts: sides.map((s) => ({
        signList: "parpola-1982" as const,
        // Carlson writes graphemes left to right as they appear on the impression; the text reads right to left.
        signs: s.graphemes.map((g) => g.id),
        direction: "rtl" as const,
        side: parseCisi(s.id).side,
        ref: "carlson-cisi",
      })),
      images: [],
      refs: ["cisi-1", "carlson-cisi"],
    } satisfies IndusObject;
  });
}

function validate(label: string, objs: IndusObject[]) {
  const errors = validateObjects(objs, REFERENCES, SITES);
  if (errors.length) throw new Error(`${label}:\n  ${errors.join("\n  ")}`);
}

// ------------------------------------------------------------------ run --

const epachayan = readRaw("epachayan.json");
const mayig = readRaw("mayig.json");

const sets: [string, IndusObject[], string][] = [
  ["mackay-1938", mackay(epachayan.mackay), epachayan.attribution],
  ["marshall-1931", marshall(epachayan.marshall), epachayan.attribution],
  ["cisi-carlson", carlson(mayig.objects), mayig.attribution],
];

mkdirSync(OUT, { recursive: true });
for (const [name, objs, attribution] of sets) {
  validate(name, objs);
  const head = { attribution, source: name === "cisi-carlson" ? mayig.source : epachayan.source, generated: "tools/build-indus-drafts.ts" };
  // One record per line: small, and a re-run diffs row by row.
  const body = `${JSON.stringify(head).slice(0, -1)},\n"objects":[\n${objs.map((o) => JSON.stringify(o)).join(",\n")}\n]}\n`;
  JSON.parse(body);
  writeFileSync(resolve(OUT, `${name}.json`), body);
  console.log(`${name}: ${objs.length} drafts`);
}
