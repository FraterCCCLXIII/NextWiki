import { fileURLToPath, pathToFileURL } from "node:url";
import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation, TimelineSource } from "../types.js";

/**
 * Wars, campaigns, battles, sieges, revolts and treaties across civilizations (tools/timeline-wars/index.mjs).
 * Part-of, ended-by, preceded-by, caused and same-conflict links become relations. Rows that carry a Wikidata Q-id
 * supersede the same item in the `wikidata` dataset (see sources/wikidata.ts).
 *
 * BELLIGERENTS. Each row names the powers that fought (`civilizations`, and for the hand-curated rows
 * `sides[].belligerents`). Those names were kept only as strings inside `data`, so no war was linked to
 * anything outside this dataset. Every distinct name now becomes an entity in a second dataset,
 * `polities`, with a `participant_in` relation to each conflict it is named in. A polity carries no
 * date of its own: the source says who fought, not when the state existed. `data.attested` records
 * the first and last conflict it appears in, which is a fact about this dataset and is labelled so.
 */
const FILE = fileURLToPath(new URL("../../../../../../tools/timeline-wars/index.mjs", import.meta.url));

interface Row {
  id: string; name: string; type: string; start: number; end?: number; approx?: boolean; region: string;
  civilizations?: string[]; lat?: number; lon?: number; place?: string; parent?: string;
  sides?: { name: string; belligerents?: string[] }[]; outcome?: string; summary?: string; confidence?: string;
  sources?: string[]; theme?: string; wikidata?: string; parentInferred?: boolean; unlinked?: boolean;
}

const CAT: Record<string, TimelineRelation["cat"]> = { part_of: "other", ended_by: "other", preceded_by: "other", caused: "influence", same_conflict_as: "parallel" };

const source: TimelineSource = {
  id: "wars",
  label: "Wars & battles",
  trustTier: "structured",
  async load(): Promise<TimelineBundle> {
    const mod = (await import(pathToFileURL(FILE).href)) as { GROUP: string; ROWS: Row[]; LINKS: { from: string; to: string; type: string }[] };
    const records: TimelineRecord[] = [];
    const ids = new Set<string>();
    for (const r of mod.ROWS) {
      if (ids.has(r.id)) continue;
      ids.add(r.id);
      const start = fromHistorical(r.start);
      const end = r.end != null ? fromHistorical(r.end) : undefined;
      const rec: TimelineRecord = {
        key: r.id,
        dataset: "wars",
        datasetLabel: mod.GROUP,
        kind: end != null && end - start > 1 ? "period" : "event",
        type: r.type,
        name: r.name,
        summary: [r.summary, r.outcome && `Outcome: ${r.outcome}`].filter(Boolean).join("\n\n") || undefined,
        start,
        end,
        approx: r.approx || undefined,
        lane: `${r.region}: ${r.type === "treaty" ? "treaties" : r.type === "battle" || r.type === "naval-battle" || r.type === "siege" ? "battles & sieges" : "wars & campaigns"}`,
        region: r.region,
        confidence: r.confidence,
        sources: r.sources,
        rank: r.type === "war" || r.type === "civil-war" || r.type === "conquest" ? 0.6 : r.type === "campaign" ? 0.45 : 0.3,
        data: { civilizations: r.civilizations, sides: r.sides, theme: r.theme, place: r.place, parent: r.parent, parentInferred: r.parentInferred || undefined, unlinkedTreaty: r.unlinked || undefined },
      };
      if (typeof r.lat === "number" && typeof r.lon === "number") { rec.lat = r.lat; rec.lon = r.lon; }
      if (r.wikidata) rec.externalIds = [{ scheme: "wikidata", value: r.wikidata, url: `https://www.wikidata.org/wiki/${r.wikidata}` }];
      records.push(rec);
    }
    const relations: TimelineRelation[] = [];
    const seenRel = new Set<string>();
    const add = (from: string, to: string, type: string) => {
      if (!ids.has(from) || !ids.has(to) || from === to) return;
      const k = `${from}>${to}:${type}`;
      if (seenRel.has(k)) return;
      seenRel.add(k);
      relations.push({ from: `wars:${from}`, to: `wars:${to}`, type, cat: CAT[type] ?? "other" });
    };
    for (const l of mod.LINKS) add(l.from, l.to, l.type);
    for (const r of mod.ROWS) if (r.parent) add(r.id, r.parent, "part_of");

    // ---- belligerents -------------------------------------------------------------------------------
    const polityKey = (name: string) => name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    const polities = new Map<string, { name: string; wars: Set<string>; first: number; last: number; regions: Map<string, number> }>();
    const seenRow = new Set<string>();
    for (const r of mod.ROWS) {
      if (seenRow.has(r.id)) continue;
      seenRow.add(r.id);
      const names = new Set([...(r.civilizations ?? []), ...(r.sides ?? []).flatMap((s) => s.belligerents ?? [])].map((n) => n.trim()).filter(Boolean));
      for (const name of names) {
        const key = polityKey(name);
        if (!key) continue;
        let p = polities.get(key);
        if (!p) { p = { name, wars: new Set(), first: Infinity, last: -Infinity, regions: new Map() }; polities.set(key, p); }
        p.wars.add(r.id);
        p.first = Math.min(p.first, r.start);
        p.last = Math.max(p.last, r.end ?? r.start);
        p.regions.set(r.region, (p.regions.get(r.region) ?? 0) + 1);
      }
    }
    for (const [key, p] of polities) {
      const region = [...p.regions.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
      records.push({
        key,
        dataset: "polities",
        datasetLabel: "Belligerents (states, peoples and powers)",
        kind: "period",
        type: "polity",
        name: p.name,
        undated: true,
        lane: `${region ?? "Unplaced"}: belligerents`,
        region,
        confidence: "medium",
        sources: ["tools/timeline-wars (belligerents named on the war rows)"],
        rank: Math.min(0.6, 0.1 + p.wars.size / 200),
        data: { attested: { conflicts: p.wars.size, firstConflict: p.first, lastConflict: p.last, note: "span of the conflicts this dataset records for the name (historical years), not the lifetime of the state" } },
      });
      for (const w of p.wars) relations.push({ from: `polities:${key}`, to: `wars:${w}`, type: "participant_in", cat: "other" });
    }
    return { records, relations };
  },
};

export default source;
