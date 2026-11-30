import { sql } from "drizzle-orm";
import { CORRIDOR_CSV_LAYERS, corridorEntities } from "../corridor.js";
import type { CurationPatch, CurationSet } from "../types.js";
import { ENTITY_TYPES, regionFromText, type EntityType, type Region } from "../vocabulary.js";
import { REVIEWED } from "./10-identity.js";

/**
 * TYPE, REGION AND CONFIDENCE FOR THE CORRIDOR'S CSV LAYERS.
 *
 * These nine layers were imported from spreadsheet exports with no type, mostly no region and a
 * blanket "low" confidence. The rules below are recomputed on every run from the rows themselves.
 *
 * TYPE is set per source file, because each file is one kind of table. Several are comparison
 * tables whose NAME column holds a culture ("Greek") and whose summary holds the thing compared
 * ("Zeus & Hera"); the type says what the row is (a deity-group, a myth), and `data.subject` records
 * the thing so a reader is not misled by the name.
 *
 * REGION comes from the row's own place text, matched against the controlled list in
 * vocabulary.ts. The original place string is kept in `data.place`. A row whose text names no place
 * gets the file's default region where the file has one subject, and otherwise none.
 *
 * CONFIDENCE is NOT raised wholesale: nothing here has been checked against a source. A row moves
 * from "low" to "medium" only when a reviewed `same_as` ties it to a row that an independently
 * graded dataset rates medium or high; `data.corroboratedBy` names that row.
 */
type FileRule = { type: EntityType; region?: Region; subjectInSummary?: boolean; placeInSummary?: boolean; placeInName?: boolean };
const FILES: Record<string, FileRule> = {
  // csv-buddhism-dharma
  "buddhist-schools": { type: "school", region: "South Asia", placeInSummary: true },
  "early-buddhist-schools": { type: "school", region: "South Asia", placeInSummary: true },
  "lucid-dreaming": { type: "practice", subjectInSummary: true, placeInName: true },
  "muslim-illuminationism": { type: "figure", subjectInSummary: true, placeInName: true },
  // csv-persian-achaemenid
  "achaemenid-kings": { type: "monarch", region: "Iran" },
  "crimean-tartars": { type: "event", region: "Eurasian Steppe" },
  tartaria: { type: "event", region: "Central Asia" },
  mithridates: { type: "event", region: "Anatolia" },
  seljuks: { type: "event", region: "Middle East" },
  "saka-scythian": { type: "event", region: "Eurasian Steppe" },
  "danube-region-timeline": { type: "event", region: "Eastern Europe" },
  // csv-pie-origins
  "core-myths": { type: "motif", subjectInSummary: true, placeInName: true },
  "divine-twins": { type: "deity-group", subjectInSummary: true, placeInName: true },
  "dyads-triads-more": { type: "deity-group", subjectInSummary: true, placeInName: true },
  "flood-babel-myths": { type: "myth", subjectInSummary: true, placeInName: true },
  "primordial-man": { type: "myth", subjectInSummary: true, placeInName: true },
  "two-brothers": { type: "myth", placeInSummary: true },
  "two-brothers-pie-table-a": { type: "myth" },
  "two-brothers-pie-table-b": { type: "myth" },
  "tarquinia-timeline": { type: "event", region: "Italy/Roman world" },
  "tuscan-origins-timeline": { type: "event", region: "Italy/Roman world" },
  // single-file layers
  "saka-scythian-timeline": { type: "event", region: "Eurasian Steppe" },
  "steppe-cult-timeline": { type: "cult" },
  "mithras-timeline": { type: "attestation" },
  "maitreya-timeline": { type: "event" },
  "avestan-language-timelin": { type: "event" },
  bardiya: { type: "event", region: "Iran" },
};

/** The corridor's ten `temples` rows carry a free-text type; the original is kept in `data.typeRaw`. */
const TEMPLE_TYPE: [RegExp, EntityType][] = [
  [/^city/i, "settlement"],
  [/rock edict/i, "inscription"],
  [/monaster/i, "monastery"],
  [/stupa/i, "stupa"],
  [/buddhist/i, "monastery"],
];

const fileOf = (dataset: string, slug: string) => {
  if (dataset === "bardiya") return "bardiya";
  return slug.slice(`tl-${dataset}-`.length).replace(/-r\d+$/, "").replace(/-[0-9a-f]{6}$/, "");
};

const set: CurationSet = {
  id: "corridor-vocabulary",
  label: "Controlled type and region, and corroborated confidence, for the corridor's CSV layers",
  async load(db) {
    const layers = new Set<string>(CORRIDOR_CSV_LAYERS);
    const ents = await corridorEntities(db);
    const patches: CurationPatch[] = [];

    for (const e of ents) {
      if (e.dataset === "temples") {
        const raw = e.type ?? "";
        const type = TEMPLE_TYPE.find(([re]) => re.test(raw))?.[1] ?? (/temple/i.test(e.name) ? "temple" : undefined);
        if (type && type !== raw) patches.push({ slug: e.slug, basis: `free-text type "${raw}" mapped to the controlled vocabulary`, set: { type, data: { typeRaw: raw } } });
        continue;
      }
      if (!layers.has(e.dataset)) continue;
      const file = fileOf(e.dataset, e.slug);
      const rule = FILES[file];
      if (!rule) throw new Error(`corridor-vocabulary: no rule for source file "${file}" (${e.slug}); add it to FILES`);
      if (!(rule.type in ENTITY_TYPES)) throw new Error(`corridor-vocabulary: "${rule.type}" is not in ENTITY_TYPES`);

      const prior = typeof e.data.region === "string" ? e.data.region : undefined;
      const place = prior ?? (rule.placeInSummary ? e.summary : rule.placeInName ? e.name : undefined) ?? undefined;
      // A single-word row of the Tuscan table is a place-name set beside its supposed cognates, not an event.
      const toponym = file === "tuscan-origins-timeline" && /^\p{L}+$/u.test(e.name) && !!e.summary && e.summary.length < 20;
      // The CSV layers' lane is often just the dataset's name ("persian-achaemenid"), which says nothing about the row.
      const lane = e.lane === e.dataset.replace(/^csv-/, "") || / timeline$/i.test(e.lane) ? undefined : e.lane;
      // A file with one subject keeps that subject's region unless the row has place text of its own:
      // matching place-names inside an event sentence misfires ("Cyrus" is not the Rus).
      const region = rule.region
        ? (regionFromText(place, lane) ?? rule.region)
        : regionFromText(place, lane, rule.placeInName ? undefined : e.name, rule.subjectInSummary ? undefined : e.summary);

      const data: Record<string, unknown> = {};
      if (place && place !== region) data.place = place.slice(0, 200);
      if (rule.subjectInSummary && e.summary) data.subject = e.summary.slice(0, 300);
      patches.push({
        slug: e.slug,
        basis: `source file ${file}: every row is a ${toponym ? "toponym" : rule.type}; region ${region ? `"${region}" from ${place ? "the row's place text" : "the file's subject"}` : "not determinable from the row"}`,
        set: { type: toponym ? "toponym" : rule.type, region, data: Object.keys(data).length ? data : undefined },
      });
    }

    // Corroboration: a reviewed same_as to a row graded medium or high elsewhere.
    const targets = [...new Set(REVIEWED.map((r) => r[2]))];
    const res = (await db.execute(sql`
      select slug, data->>'confidence' as c, data->'sources' as sources from kosmo_entities
      where slug in (${sql.join(targets.map((s) => sql`${s}`), sql`, `)})`)) as unknown;
    const graded = new Map(((Array.isArray(res) ? res : ((res as { rows?: unknown[] }).rows ?? [])) as { slug: string; c: string | null; sources: string[] | null }[]).map((r) => [r.slug, r]));
    const inSlice = new Map(ents.map((e) => [e.slug, e]));
    for (const [from, fromName, to] of REVIEWED) {
      const src = inSlice.get(from);
      const tgt = graded.get(to);
      if (!src || !layers.has(src.dataset) || !tgt || !["medium", "high"].includes(tgt.c ?? "")) continue;
      patches.push({
        slug: from,
        name: fromName,
        basis: `corroborated: reviewed same_as to ${to}, which its own dataset grades "${tgt.c}"`,
        set: { confidence: "medium", data: { corroboratedBy: [to] }, addSources: (tgt.sources ?? []).slice(0, 3) },
      });
    }
    return { patches };
  },
};
export default set;
