/**
 * Merge the curated Indus records and the imported drafts into one catalogue:
 * one record per physical object.
 *
 *   pnpm gen:indus-drafts       # first, if the raw sources changed
 *   pnpm gen:indus-catalogue
 *
 * Output:
 *   apps/web/src/lib/indus/data/catalogue.json       the merged catalogue
 *   tools/indus-datasets/raw/review/merge-report.md  what was joined, what conflicts, what was refused
 *
 * Two records are joined only when
 *   (a) they share an identical identifier of the same kind (Mackay number,
 *       field number, CISI number, accession number), and that identifier
 *       is not "unverified" and is not repeated within one catalogue; or
 *   (b) a hand-confirmed entry in apps/web/src/lib/indus/concordance.ts says so.
 * Nothing is joined on resemblance. Candidates from size and sign-count
 * evidence come from `pnpm gen:indus-candidates`, for a person to check.
 *
 * Precedence when fields disagree: curated seed > CISI transcription >
 * Mackay 1938 > Marshall 1931. The losing values are kept in `conflicts`.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { CONCORDANCE } from "../apps/web/src/lib/indus/concordance";
import { OBJECTS, REFERENCES, SITES } from "../apps/web/src/lib/indus/seed";
import type { IndusIdentifiers, IndusObject, ProvenanceGrade, Sourced } from "../apps/web/src/lib/indus/types";
import { validateObjects } from "../apps/web/src/lib/indus/validate";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = resolve(root, "apps/web/src/lib/indus/data");
const REVIEW = resolve(root, "tools/indus-datasets/raw/review");

interface Entry { obj: IndusObject; dataset: string; rank: number }

const DRAFT_SETS = [
  { file: "cisi-carlson.json", dataset: "cisi-carlson", rank: 1 },
  { file: "mackay-1938.json", dataset: "mackay-1938", rank: 2 },
  { file: "marshall-1931.json", dataset: "marshall-1931", rank: 3 },
];

const entries: Entry[] = [
  ...OBJECTS.map((obj) => ({ obj, dataset: "seed", rank: 0 })),
  ...DRAFT_SETS.flatMap(({ file, dataset, rank }) =>
    (JSON.parse(readFileSync(resolve(DATA, file), "utf8")).objects as IndusObject[]).map((obj) => ({ obj, dataset, rank })),
  ),
];
const byId = new Map(entries.map((e) => [e.obj.id, e]));
if (byId.size !== entries.length) throw new Error("record ids collide across curated and draft sets");

// ------------------------------------------------------------ union-find --

const parent = new Map(entries.map((e) => [e.obj.id, e.obj.id]));
const find = (x: string): string => {
  let r = x;
  while (parent.get(r) !== r) r = parent.get(r)!;
  parent.set(x, r);
  return r;
};
const why = new Map<string, Set<string>>(); // root -> reasons, rebuilt after joining
const joins: { a: string; b: string; reason: string }[] = [];
const union = (a: string, b: string, reason: string) => {
  const ra = find(a), rb = find(b);
  joins.push({ a, b, reason });
  if (ra !== rb) parent.set(rb, ra);
};

// (a) shared identifiers
const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
type IdKind = keyof IndusIdentifiers;
const JOIN_KINDS: IdKind[] = ["cisi", "icit", "mahadevan", "excavation", "report", "accession"];

const keyed = new Map<string, Entry[]>();
for (const e of entries) {
  for (const kind of JOIN_KINDS) {
    const v = e.obj.ids[kind] as Sourced<string> | undefined;
    if (!v || v.status === "unverified") continue;
    // Accession numbers are only unique within one museum.
    const scope = kind === "accession" ? `${e.obj.holder?.institution ?? "?"}|` : "";
    const k = `${kind}:${scope}${norm(v.value)}`;
    keyed.set(k, [...(keyed.get(k) ?? []), e]);
  }
}
const ambiguous: { key: string; records: string[] }[] = [];
for (const [k, list] of keyed) {
  const perDataset = new Map<string, number>();
  for (const e of list) perDataset.set(e.dataset, (perDataset.get(e.dataset) ?? 0) + 1);
  if ([...perDataset.values()].some((n) => n > 1)) {
    // The same number twice inside one catalogue is a misprint, a transcription
    // slip, or two objects under one lot number. Either way it can't be a join key.
    ambiguous.push({ key: k, records: list.map((e) => e.obj.id) });
    continue;
  }
  for (const e of list.slice(1)) union(list[0].obj.id, e.obj.id, `shared ${k}`);
}

// (b) hand-confirmed concordance
for (const link of CONCORDANCE) {
  for (const id of link.records) if (!byId.has(id)) throw new Error(`concordance names unknown record ${id}`);
  for (const id of link.records.slice(1)) union(link.records[0], id, `concordance: ${link.basis}`);
}

// ----------------------------------------------------------------- merge --

const groups = new Map<string, Entry[]>();
for (const e of entries) groups.set(find(e.obj.id), [...(groups.get(find(e.obj.id)) ?? []), e]);
for (const j of joins) {
  const r = find(j.a);
  why.set(r, (why.get(r) ?? new Set()).add(j.reason));
}

const STATUS_RANK = { stated: 0, reported: 1, unverified: 2 } as const;
const GRADE_RANK: Record<ProvenanceGrade, number> = { A: 0, B: 1, C: 2, D: 3 };
const show = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));

function mergeGroup(group: Entry[]): IndusObject {
  const g = [...group].sort((x, y) => x.rank - y.rank || x.obj.id.localeCompare(y.obj.id));
  if (g.length === 1) return g[0].obj;
  const base = g[0].obj;
  const conflicts: NonNullable<IndusObject["conflicts"]> = [];

  /** First defined value by precedence; disagreeing values are recorded, not dropped. */
  function pick<K extends keyof IndusObject>(field: K, same: (a: unknown, b: unknown) => boolean = (a, b) => norm(show(a)) === norm(show(b))) {
    const vals = g.map((e) => ({ v: e.obj[field], from: e.obj.id })).filter((x) => x.v !== undefined && x.v !== null && x.v !== "unknown");
    if (!vals.length) return field === "phase" ? ("unknown" as IndusObject[K]) : undefined;
    const differing = vals.filter((x) => !same(x.v, vals[0].v));
    if (differing.length) conflicts.push({ field, values: [vals[0], ...differing].map((x) => ({ value: show(x.v), from: x.from })) });
    return vals[0].v as IndusObject[K];
  }

  const ids: IndusIdentifiers = {};
  for (const kind of [...JOIN_KINDS, "wikidata"] as IdKind[]) {
    const vals = g.map((e) => ({ v: e.obj.ids[kind], from: e.obj.id, rank: e.rank })).filter((x) => x.v !== undefined);
    if (!vals.length) continue;
    if (kind === "wikidata") { ids.wikidata = vals[0].v as string; continue; }
    vals.sort((a, b) => STATUS_RANK[(a.v as Sourced<string>).status] - STATUS_RANK[(b.v as Sourced<string>).status] || a.rank - b.rank);
    const first = vals[0].v as Sourced<string>;
    (ids as Record<string, Sourced<string>>)[kind] = first;
    const differing = vals.filter((x) => norm((x.v as Sourced<string>).value) !== norm(first.value));
    if (differing.length) conflicts.push({ field: `ids.${kind}`, values: [vals[0], ...differing].map((x) => ({ value: (x.v as Sourced<string>).value, from: x.from })) });
  }

  const sameDims = (a: unknown, b: unknown) => {
    const da = a as IndusObject["dimensionsMm"], db = b as IndusObject["dimensionsMm"];
    // Compare footprints order-free: catalogues print h × w and w × h interchangeably.
    const fa = [da?.h, da?.w].filter((x): x is number => x !== undefined).sort((x, y) => x - y);
    const fb = [db?.h, db?.w].filter((x): x is number => x !== undefined).sort((x, y) => x - y);
    return fa.length === fb.length && fa.every((x, i) => Math.abs(x - fb[i]) <= 0.6);
  };

  const uniq = <T>(xs: T[], key: (x: T) => string = (x) => JSON.stringify(x)) => [...new Map(xs.map((x) => [key(x), x])).values()];
  const notes = uniq(g.map((e) => e.obj.fieldMotifNote).filter((x): x is string => Boolean(x)));

  const merged: IndusObject = {
    ...base,
    name: pick("name", () => true)!, // the curated name wins; draft names are just "Mackay no. N"
    type: pick("type")!,
    ids,
    site: pick("site") ?? null,
    findContext: pick("findContext"),
    // The most secure grade any source supports: a context recorded by one excavator is still recorded.
    provenance: g.map((e) => e.obj.provenance).sort((a, b) => GRADE_RANK[a] - GRADE_RANK[b])[0],
    phase: pick("phase")!,
    dateNote: uniq(g.map((e) => e.obj.dateNote).filter((x): x is string => Boolean(x))).join(" / ") || undefined,
    material: pick("material"),
    dimensionsMm: pick("dimensionsMm", sameDims),
    fieldMotif: pick("fieldMotif"),
    fieldMotifNote: notes.join(" ") || undefined,
    holder: pick("holder"),
    texts: uniq(g.flatMap((e) => e.obj.texts)),
    images: uniq(g.flatMap((e) => e.obj.images), (i) => i.url),
    refs: uniq(g.flatMap((e) => e.obj.refs)),
    pages: uniq(g.flatMap((e) => e.obj.pages ?? [])),
    todo: uniq(g.flatMap((e) => e.obj.todo ?? [])),
    mergedFrom: g.map((e) => ({ id: e.obj.id, dataset: e.dataset, row: e.obj.origin?.row })),
    conflicts: conflicts.length ? conflicts : undefined,
  };
  if (!merged.pages?.length) delete merged.pages;
  if (!merged.todo?.length) delete merged.todo;
  for (const k of Object.keys(merged) as (keyof IndusObject)[]) if (merged[k] === undefined) delete merged[k];

  // A CISI number from the concordance has been checked against print: it wins.
  const link = CONCORDANCE.find((l) => l.records.some((id) => g.some((e) => e.obj.id === id)));
  if (link?.cisi) merged.ids.cisi = link.cisi;
  return merged;
}

const catalogue = [...groups.values()].map(mergeGroup).sort((a, b) => a.id.localeCompare(b.id));

// -------------------------------------------------------------- validate --

const errors = validateObjects(catalogue, REFERENCES, SITES);
const covered = catalogue.reduce((n, o) => n + (o.mergedFrom?.length ?? 1), 0);
if (covered !== entries.length) errors.push(`merge lost records: ${entries.length} in, ${covered} accounted for`);
if (errors.length) throw new Error(errors.join("\n"));

// ----------------------------------------------------------------- write --

const head = {
  generated: "tools/build-indus-catalogue.ts",
  inputs: ["seed.ts", ...DRAFT_SETS.map((d) => `data/${d.file}`), "concordance.ts"],
  attribution: [
    'Mackay and Marshall tables: Nitin Stephen Koshy, "Indus script: seal catalogues and text-structure analysis" (2026), CC BY 4.0',
    "CISI sign transcriptions: Michael Carlson, Indus Valley Script corpus, MIT",
  ],
};
writeFileSync(
  resolve(DATA, "catalogue.json"),
  `${JSON.stringify(head).slice(0, -1)},\n"objects":[\n${catalogue.map((o) => JSON.stringify(o)).join(",\n")}\n]}\n`,
);

const merged = catalogue.filter((o) => o.mergedFrom);
const withConflicts = merged.filter((o) => o.conflicts);
const lines = [
  `# Indus merge report`,
  ``,
  `Generated by \`pnpm gen:indus-catalogue\`. ${entries.length} input records → ${catalogue.length} objects.`,
  ``,
  `| | count |`,
  `|---|---|`,
  ...[...new Set(entries.map((e) => e.dataset))].map((d) => `| input: ${d} | ${entries.filter((e) => e.dataset === d).length} |`),
  `| merged objects (2+ records) | ${merged.length} |`,
  `| … of which with conflicts | ${withConflicts.length} |`,
  `| concordance links applied | ${CONCORDANCE.length} |`,
  `| identifiers refused as join keys (repeated within one catalogue) | ${ambiguous.length} |`,
  ``,
  `## Merged`,
  ``,
  ...merged.map((o) => `- **${o.id}** ← ${o.mergedFrom!.map((m) => m.id).join(", ")} (${[...(why.get(find(o.mergedFrom![0].id)) ?? [])].join("; ")})`),
  ``,
  `## Conflicts`,
  ``,
  ...(withConflicts.length
    ? withConflicts.flatMap((o) => [`- **${o.id}**`, ...o.conflicts!.map((c) => `  - \`${c.field}\`: ${c.values.map((v) => `${v.value} (${v.from})`).join(" vs ")}`)])
    : ["None."]),
  ``,
  `## Identifiers refused as join keys`,
  ``,
  `Each appears more than once inside one catalogue. Check the printed page: misprint, transcription slip, or two objects under one number.`,
  ``,
  ...ambiguous.sort((a, b) => a.key.localeCompare(b.key)).map((a) => `- \`${a.key}\`: ${a.records.join(", ")}`),
  ``,
];
mkdirSync(REVIEW, { recursive: true });
writeFileSync(resolve(REVIEW, "merge-report.md"), lines.join("\n"));

console.log(`catalogue: ${entries.length} records → ${catalogue.length} objects; ${merged.length} merged, ${withConflicts.length} with conflicts; ${ambiguous.length} ambiguous keys refused`);
