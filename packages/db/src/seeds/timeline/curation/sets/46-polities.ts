import { SAME_AS, type CurationLink, type CurationSet } from "../types.js";
import { typeClass } from "../vocabulary.js";
import { graphEntities, normName, type GraphEntity } from "./_graph.js";

/**
 * BELLIGERENTS TO THE REST OF THE GRAPH. The `polities` dataset (built from the war rows) connects
 * every power to its conflicts; these rules connect it to the rulers and states held elsewhere, so
 * that a monarch, a dynasty and a battle are on one path.
 *
 *   same_as        polity -> a state or culture of exactly the same name in another dataset
 *                  (Wikidata empires, the civilisations list, the gap-fill rows). Only when exactly one
 *                  such row exists; the polity is the secondary row because it carries no dates.
 *   rulers_of      a royals realm node "Monarchs of X" -> the polity X.
 *   ruler_of       monarch -> polity, where the monarch row's own `realm` field is the polity's name.
 *
 * All three match on the full name after folding case and accents. Nothing is matched on part of a
 * name: "Kingdom of France" and "France" stay two polities, as the war rows have them.
 */
const set: CurationSet = {
  id: "polities",
  label: "Belligerents: identity with states held elsewhere, and their rulers",
  async load(db) {
    const ents = await graphEntities(db);
    const polities = new Map<string, GraphEntity>();
    for (const e of ents) if (e.dataset === "polities") polities.set(e.norm, e);
    const links: CurationLink[] = [];

    const states = new Map<string, GraphEntity[]>();
    for (const e of ents) {
      if (e.dataset === "polities" || e.dataset === "royals" || typeClass(e.type) !== "polity") continue;
      if (!polities.has(e.norm)) continue;
      states.set(e.norm, [...(states.get(e.norm) ?? []), e]);
    }
    for (const [n, g] of states) {
      const datasets = new Set(g.map((e) => e.dataset));
      // several rows of one dataset under one name are different phases (two "Roman Empire" rows); skip
      if (datasets.size !== g.length) continue;
      for (const e of g) links.push({ type: SAME_AS, from: polities.get(n)!.slug, to: e.slug, basis: `the belligerent "${polities.get(n)!.name}" and the ${e.type} of the same name in ${e.dataset}` });
    }

    for (const e of ents) {
      if (e.dataset !== "royals") continue;
      const realm = typeof e.data.realm === "string" ? e.data.realm : undefined;
      if (e.type === "royal-house") {
        const m = /^(?:Monarchs|Rulers|Kings|Emperors) of (?:the )?(.+)$/i.exec(e.name);
        const p = m ? polities.get(normName(m[1]!)) : undefined;
        if (p) links.push({ type: "rulers_of", cat: "other", from: e.slug, to: p.slug, basis: `the realm node's own name: "${e.name}"` });
      } else if (realm && (e.type === "monarch" || e.type === "legendary-monarch")) {
        const p = polities.get(normName(realm));
        if (p) links.push({ type: "ruler_of", cat: "other", from: e.slug, to: p.slug, basis: `the monarch row's realm field: "${realm}"` });
      }
    }
    return { links };
  },
};
export default set;
