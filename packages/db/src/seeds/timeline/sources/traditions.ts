import { fileURLToPath, pathToFileURL } from "node:url";
import type { TimelineBundle, TimelineRecord, TimelineSource } from "../types.js";
import { familySlug, splitLabels, traditionKey, traditionSlug } from "./_tradition-map.js";

/**
 * Religions and religion families named by the religious-sites dataset (tools/timeline-sites).
 *
 * WHY. 6,143 sites each state a religion ("Catholicism", "Shinto", "Maya religion") and most also a
 * Wikidata id for it, but only the religions that happen to have a deity lane in `pantheons` existed
 * as entities, so a cathedral or a synagogue had nothing to be linked to. This source creates one
 * node per stated religion that has no node yet, and one per religion family. Nothing here is typed
 * in: names, families and Wikidata ids are read from the site rows. The nodes are undated because the
 * site rows say which religion a place belongs to, not when the religion began.
 *
 * The links themselves (site -> tradition, tradition -> family, branch -> parent) are curation:
 * see curation/sets/42-site-traditions.ts.
 */
const FILE = fileURLToPath(new URL("../../../../../../tools/timeline-sites/index.mjs", import.meta.url));
const DATASET = "traditions";
const LABEL = "Religions & religion families";

interface Row { religion?: string; religionQid?: string | null; religionFamily?: string }

const source: TimelineSource = {
  id: "traditions",
  label: LABEL,
  trustTier: "structured",
  async load(): Promise<TimelineBundle> {
    const mod = (await import(pathToFileURL(FILE).href)) as { ROWS: Row[] };
    const byLabel = new Map<string, { label: string; sites: number; qids: Map<string, number>; families: Map<string, number> }>();
    const families = new Map<string, number>();
    for (const r of mod.ROWS) {
      const parts = splitLabels(r.religion);
      if (r.religionFamily) families.set(r.religionFamily, (families.get(r.religionFamily) ?? 0) + 1);
      for (const label of parts) {
        const key = traditionKey(label);
        let t = byLabel.get(key);
        if (!t) { t = { label, sites: 0, qids: new Map(), families: new Map() }; byLabel.set(key, t); }
        t.sites++;
        // a row with several religions carries one id, which cannot be assigned to either
        if (r.religionQid && parts.length === 1) t.qids.set(r.religionQid, (t.qids.get(r.religionQid) ?? 0) + 1);
        if (r.religionFamily) t.families.set(r.religionFamily, (t.families.get(r.religionFamily) ?? 0) + 1);
      }
    }
    const top = (m: Map<string, number>) => [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    const records: TimelineRecord[] = [];
    const skipped: NonNullable<TimelineBundle["skipped"]> = [];
    for (const [family, n] of families) {
      if (/unknown|unclassified/i.test(family) && !/prehistoric/i.test(family)) continue;
      records.push({
        key: `family-${traditionKey(family)}`, dataset: DATASET, datasetLabel: LABEL, kind: "period", type: "tradition", name: `${family} religions`,
        undated: true, lane: "Religion families", confidence: "medium", rank: 0.5,
        sources: ["tools/timeline-sites (religionFamily field)"], data: { family: true, sites: n },
      });
    }
    for (const [key, t] of byLabel) {
      const target = traditionSlug(t.label);
      if (!target) continue;
      if (target.held) { skipped.push({ ref: `traditions:${key}`, reason: "held by the pantheons dataset" }); continue; }
      const qid = top(t.qids);
      const family = top(t.families);
      const rec: TimelineRecord = {
        key, dataset: DATASET, datasetLabel: LABEL, kind: "period", type: "tradition", name: t.label,
        undated: true, lane: family ? `${family}: religions` : "Religions", confidence: "medium", rank: Math.min(0.6, 0.15 + t.sites / 500),
        sources: ["tools/timeline-sites (religion field)", ...(qid ? [`https://www.wikidata.org/wiki/${qid}`] : [])],
        data: { sites: t.sites, religionFamily: family, familySlug: family ? familySlug(family) : undefined, wikidata: qid, otherWikidata: t.qids.size > 1 ? [...t.qids.keys()].filter((q) => q !== qid) : undefined },
      };
      if (qid) rec.externalIds = [{ scheme: "wikidata", value: qid, url: `https://www.wikidata.org/wiki/${qid}` }];
      records.push(rec);
    }
    return { records, skipped };
  },
};

export default source;
