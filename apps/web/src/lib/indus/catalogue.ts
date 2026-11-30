/**
 * Server-side access to the merged Indus catalogue (data/catalogue.json, built
 * by `pnpm gen:indus-catalogue`). Pages filter and paginate here so the browser
 * only ever receives the rows on screen, not the 1 MB catalogue.
 */
import "server-only";

import raw from "./data/catalogue.json";
import { REFERENCES, SITES } from "./seed";
import type { IndusObject, IndusObjectType, ProvenanceGrade } from "./types";

const DATA = raw as unknown as { attribution: string[]; objects: IndusObject[] };

export const OBJECTS: IndusObject[] = DATA.objects;
export const ATTRIBUTION = DATA.attribution;
const BY_ID = new Map(OBJECTS.map((o) => [o.id, o]));
/** Ids of records folded into another by the merge, mapped to the id that survived. */
const ALIAS = new Map(OBJECTS.flatMap((o) => (o.mergedFrom ?? []).filter((m) => m.id !== o.id).map((m) => [m.id, o.id] as const)));
export const getObject = (id: string) => BY_ID.get(id);
/** The surviving id for a record that was merged away, so old links keep working. */
export const mergedInto = (id: string) => ALIAS.get(id);

export const SITE_NAME = new Map(SITES.map((s) => [s.slug, s.name]));
export const REF_BY_KEY = new Map(REFERENCES.map((r) => [r.key, r]));

/** Which catalogue a record came from, for the "Source" filter and badge. */
export type SourceKey = "curated" | "cisi" | "mackay" | "marshall";
export const SOURCE_LABEL: Record<SourceKey, string> = {
  curated: "Curated",
  cisi: "CISI (Carlson)",
  mackay: "Mackay 1938",
  marshall: "Marshall 1931",
};
export function sourcesOf(o: IndusObject): SourceKey[] {
  const ids = o.mergedFrom?.map((m) => m.id) ?? [o.id];
  const out = new Set<SourceKey>();
  for (const id of ids) {
    if (id.includes("-mackay-")) out.add("mackay");
    else if (id.includes("-marshall-")) out.add("marshall");
    else if (id.includes("-cisi-")) out.add("cisi");
    else out.add("curated");
  }
  return [...out];
}

export const TYPE_LABEL: Record<IndusObjectType, string> = {
  "stamp-seal": "Stamp seal",
  "cylinder-seal": "Cylinder seal",
  sealing: "Sealing",
  tablet: "Tablet",
  "copper-tablet": "Copper tablet",
  bangle: "Bangle",
  "pottery-inscription": "Pottery inscription",
  graffito: "Graffito",
  "ivory-rod": "Ivory rod",
  signboard: "Signboard",
  sculpture: "Sculpture",
  figurine: "Figurine",
  bead: "Bead",
  vessel: "Vessel",
  other: "Other",
};

export const GRADE_LABEL: Record<ProvenanceGrade, string> = {
  A: "Recorded excavation, locus and level",
  B: "Site known, context not recorded",
  C: "Attributed by label or dealer",
  D: "No provenance",
};

export interface Filters {
  q: string;
  site: string;
  type: string;
  source: string;
  grade: string;
  text: boolean;
  images: boolean;
  page: number;
}

export const PAGE_SIZE = 50;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function parseFilters(sp: Record<string, string | string[] | undefined>): Filters {
  return {
    q: one(sp.q).trim().slice(0, 100),
    site: one(sp.site),
    type: one(sp.type),
    source: one(sp.source),
    grade: one(sp.grade),
    text: one(sp.text) === "1",
    images: one(sp.images) === "1",
    page: Math.max(1, Number.parseInt(one(sp.page), 10) || 1),
  };
}

const fold = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
const squash = (s: string) => fold(s).replace(/[^a-z0-9]/g, "");

/** Everything a search should hit: name, ids, numbers, find context, material, motif notes. */
function haystack(o: IndusObject) {
  const ids = Object.values(o.ids)
    .map((v) => (typeof v === "string" ? v : v?.value))
    .filter(Boolean)
    .join(" ");
  return fold([o.name, o.id, ids, o.findContext, o.material, o.fieldMotifNote, o.holder?.institution].filter(Boolean).join(" "));
}
const HAY = new Map(OBJECTS.map((o) => [o.id, { text: haystack(o), squashed: squash(haystack(o)) }]));

/**
 * Curated records first, then by catalogue and number, so the default view
 * opens on the objects with prose and images rather than on row 1 of Mackay.
 */
const RANK: Record<SourceKey, number> = { curated: 0, cisi: 1, mackay: 2, marshall: 3 };
const SORTED = [...OBJECTS].sort(
  (a, b) =>
    Math.min(...sourcesOf(a).map((s) => RANK[s])) - Math.min(...sourcesOf(b).map((s) => RANK[s])) ||
    a.id.localeCompare(b.id, "en", { numeric: true }),
);

export function filterObjects(f: Filters) {
  const terms = fold(f.q).split(/\s+/).filter(Boolean);
  const rows = SORTED.filter((o) => {
    if (f.site && o.site !== f.site) return false;
    if (f.type && o.type !== f.type) return false;
    if (f.grade && o.provenance !== f.grade) return false;
    if (f.source && !sourcesOf(o).includes(f.source as SourceKey)) return false;
    if (f.text && !o.texts.some((t) => t.signs.length)) return false;
    if (f.images && !o.images.length) return false;
    if (terms.length) {
      const h = HAY.get(o.id)!;
      // A term matches as typed, or with spaces and punctuation ignored, so "dk5175" finds "DK 5175".
      if (!terms.every((t) => h.text.includes(t) || h.squashed.includes(squash(t)))) return false;
    }
    return true;
  });
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(f.page, pages);
  return { total: rows.length, page, pages, rows: rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

/** Facet counts over the whole catalogue, for the filter menus and the summary. */
export function stats() {
  const count = <K extends string>(key: (o: IndusObject) => K | K[] | null | undefined) => {
    const m = new Map<K, number>();
    for (const o of OBJECTS) {
      const v = key(o);
      const keys: K[] = Array.isArray(v) ? v : v ? [v] : [];
      for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1);
    }
    return m;
  };
  return {
    total: OBJECTS.length,
    sites: count((o) => o.site),
    types: count((o) => o.type),
    sources: count((o) => sourcesOf(o)),
    grades: count((o) => o.provenance),
    withText: OBJECTS.filter((o) => o.texts.some((t) => t.signs.length)).length,
    withImages: OBJECTS.filter((o) => o.images.length).length,
    merged: OBJECTS.filter((o) => o.mergedFrom).length,
  };
}

/** Build a /indus URL for a filter state, dropping defaults so links stay short. */
export function hrefFor(f: Partial<Filters>) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.site) p.set("site", f.site);
  if (f.type) p.set("type", f.type);
  if (f.source) p.set("source", f.source);
  if (f.grade) p.set("grade", f.grade);
  if (f.text) p.set("text", "1");
  if (f.images) p.set("images", "1");
  if (f.page && f.page > 1) p.set("page", String(f.page));
  const s = p.toString();
  return s ? `/indus?${s}` : "/indus";
}

export const formatMm = (d: IndusObject["dimensionsMm"]) =>
  d ? [d.h, d.w, d.d].filter((x): x is number => x !== undefined).map((x) => x.toFixed(1)).join(" × ") : "";
