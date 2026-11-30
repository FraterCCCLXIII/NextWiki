/**
 * Rank possible CISI numbers for the Mackay and Marshall seals, for a person
 * to check against the printed CISI volumes. Writes a review queue; never
 * writes a CISI number into a record.
 *
 *   node tools/indus-datasets/fetch-sources.mjs --only=evidence
 *   pnpm gen:indus-catalogue
 *   pnpm gen:indus-candidates
 *
 * Output (git-ignored, regenerate on demand):
 *   tools/indus-datasets/raw/review/candidates.md
 *   tools/indus-datasets/raw/review/candidates.json
 *
 * Evidence, per seal:
 *   footprint  the two face dimensions, compared order-free. Mackay printed
 *              hundredths of an inch (tolerance 0.3 mm); Marshall tenths
 *              (tolerance 1.3 mm).
 *   material   must agree when both sides give one.
 *   signs      sign count read off Mackay's plates (Koshy's photo codings,
 *              medium/high confidence only) against the length of the CISI
 *              text. Exact = strong; off by one = allowed; more = excluded.
 *   iconography shown, not scored: the reviewer judges it.
 *
 * The CISI-side evidence comes from the indus-website SQL dump (GPL-3.0). It
 * is used here only to rank; none of it is written to a published file.
 *
 * Confirmed links go into apps/web/src/lib/indus/concordance.ts, citing the
 * CISI volume and page where the excavation number is printed.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type { IndusObject } from "../apps/web/src/lib/indus/types";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RAW = resolve(root, "tools/indus-datasets/raw");
const REVIEW = resolve(RAW, "review");

interface CisiSeal {
  cisi: string; site: string; material: string | null; museum: string | null;
  widthMm: number | null; heightMm: number | null; iconography: string | null; signCount: number;
}
interface Coding { mackay_no: string; n_signs: string; confidence: string; note: string }

const evidence = JSON.parse(readFileSync(resolve(RAW, "evidence.json"), "utf8")) as { seals: CisiSeal[]; photoCodings: Coding[] };
const catalogue = JSON.parse(readFileSync(resolve(root, "apps/web/src/lib/indus/data/catalogue.json"), "utf8")).objects as IndusObject[];

const norm = (s: string) => s.toUpperCase().replace(/\s+/g, "");
const footprint = (a?: number, b?: number) => (a && b ? [a, b].sort((x, y) => x - y) : null);

// CISI numbers some record already carries (stated or reported): a match to one of
// these means the two records would merge, which the reviewer should know.
const carriedBy = new Map<string, string>();
for (const o of catalogue) {
  const c = o.ids.cisi;
  if (c && c.status !== "unverified") carriedBy.set(norm(c.value), o.id);
}

const codings = new Map(
  evidence.photoCodings.filter((c) => c.confidence !== "low" && c.n_signs !== "").map((c) => [c.mackay_no, c]),
);

/** Which draft catalogue a record (or the merged record built on it) came from. */
function sourceOf(o: IndusObject): { set: "mackay" | "marshall"; row: string } | null {
  const parts = o.mergedFrom ?? [{ id: o.id, dataset: o.origin?.dataset ?? "", row: o.origin?.row }];
  for (const p of parts) {
    if (p.id.includes("-mackay-") && p.row) return { set: "mackay", row: p.row };
    if (p.id.includes("-marshall-") && p.row) return { set: "marshall", row: p.row };
  }
  return null;
}

const pool = evidence.seals.filter((s) => s.site === "Mohenjo-daro" && s.widthMm && s.heightMm);

interface Candidate {
  cisi: string; footprintMm: number[]; deltaMm: number; material: string | null; signCount: number;
  signsMatch: "exact" | "±1" | "n/a"; iconography: string | null; museum: string | null; wouldMergeWith?: string;
}
interface Row {
  record: string; name: string; set: "mackay" | "marshall"; row: string; footprintMm: number[];
  material?: string; signsOnPlate?: number; plateNote?: string; currentCisi?: string; candidates: Candidate[];
  tier?: "strong" | "possible" | "too-many";
}

const rows: Row[] = [];
for (const o of catalogue) {
  const src = sourceOf(o);
  const fp = footprint(o.dimensionsMm?.h, o.dimensionsMm?.w);
  if (!src || !fp) continue;
  if (o.ids.cisi && o.ids.cisi.status !== "unverified") continue; // already settled
  const tol = src.set === "mackay" ? 0.3 : 1.3;
  const coding = src.set === "mackay" ? codings.get(src.row) : undefined;
  const nPlate = coding ? Number(coding.n_signs) : undefined;

  const candidates: Candidate[] = [];
  for (const s of pool) {
    const sf = footprint(s.widthMm!, s.heightMm!)!;
    const delta = Math.max(Math.abs(sf[0] - fp[0]), Math.abs(sf[1] - fp[1]));
    if (delta > tol) continue;
    if (o.material && s.material && o.material !== s.material.toLowerCase()) continue;
    let signsMatch: Candidate["signsMatch"] = "n/a";
    if (nPlate !== undefined && s.signCount) {
      const d = Math.abs(nPlate - s.signCount);
      if (d > 1) continue;
      signsMatch = d === 0 ? "exact" : "±1";
    }
    candidates.push({
      cisi: s.cisi, footprintMm: sf, deltaMm: Math.round(delta * 100) / 100, material: s.material, signCount: s.signCount,
      signsMatch, iconography: s.iconography, museum: s.museum, wouldMergeWith: carriedBy.get(norm(s.cisi)),
    });
  }
  if (!candidates.length) continue;
  candidates.sort((a, b) => (a.signsMatch === "exact" ? 0 : 1) - (b.signsMatch === "exact" ? 0 : 1) || a.deltaMm - b.deltaMm);
  rows.push({
    record: o.id, name: o.name, set: src.set, row: src.row, footprintMm: fp, material: o.material,
    signsOnPlate: nPlate, plateNote: coding?.note, currentCisi: o.ids.cisi?.value, candidates,
  });
}

// Tiering. "strong" = exactly one candidate, with an exact sign-count match, and
// no other seal in the queue claims that CISI number.
const claims = new Map<string, number>();
for (const r of rows) for (const c of r.candidates) claims.set(c.cisi, (claims.get(c.cisi) ?? 0) + 1);
for (const r of rows) {
  const only = r.candidates.length === 1 ? r.candidates[0] : null;
  r.tier = only && only.signsMatch === "exact" && claims.get(only.cisi) === 1 ? "strong" : r.candidates.length <= 5 ? "possible" : "too-many";
}
const order = { strong: 0, possible: 1, "too-many": 2 } as const;
rows.sort((a, b) => order[a.tier!] - order[b.tier!] || a.candidates.length - b.candidates.length || a.record.localeCompare(b.record));

// ----------------------------------------------------------------- write --

mkdirSync(REVIEW, { recursive: true });
writeFileSync(resolve(REVIEW, "candidates.json"), JSON.stringify(rows, null, 1));

const count = (t: string) => rows.filter((r) => r.tier === t).length;
const fmt = (n: number[]) => n.map((x) => x.toFixed(1)).join(" × ");
const md = [
  "# Indus CISI candidates — review queue",
  "",
  "Generated by `pnpm gen:indus-candidates`. **Evidence, not identifications.** Check each against the printed CISI page,",
  "which gives the excavation number, then add the link to `apps/web/src/lib/indus/concordance.ts`.",
  "CISI-side sizes, sign counts and iconography come from the indus-website dump (GPL-3.0): don't copy them into records.",
  "",
  `| tier | seals |`,
  `|---|---|`,
  `| strong: one candidate, exact sign count, unclaimed | ${count("strong")} |`,
  `| possible: 2–5 candidates | ${count("possible")} |`,
  `| too many: 6+ candidates (needs iconography from the plate) | ${count("too-many")} |`,
  "",
  ...rows
    .filter((r) => r.tier !== "too-many")
    .flatMap((r) => [
      `## ${r.name} — ${r.tier}`,
      "",
      `\`${r.record}\` · ${fmt(r.footprintMm)} mm · ${r.material ?? "material ?"}` +
        (r.signsOnPlate !== undefined ? ` · ${r.signsOnPlate} signs on plate` : "") +
        (r.currentCisi ? ` · current CISI (unverified): ${r.currentCisi}` : ""),
      ...(r.plateNote ? [`> plate note: ${r.plateNote}`] : []),
      "",
      "| CISI | footprint mm | Δ mm | signs | iconography | museum | note |",
      "|---|---|---|---|---|---|---|",
      ...r.candidates.map(
        (c) =>
          `| ${c.cisi} | ${fmt(c.footprintMm)} | ${c.deltaMm} | ${c.signCount} (${c.signsMatch}) | ${c.iconography ?? ""} | ${c.museum ?? ""} | ${c.wouldMergeWith ? `would merge with \`${c.wouldMergeWith}\`` : ""} |`,
      ),
      "",
    ]),
  `## Too many candidates`,
  "",
  `${count("too-many")} seals match six or more CISI entries on size and material alone; see candidates.json.`,
  "",
];
writeFileSync(resolve(REVIEW, "candidates.md"), md.join("\n"));

console.log(`candidates: ${rows.length} seals with at least one candidate — ${count("strong")} strong, ${count("possible")} possible, ${count("too-many")} too many`);
