import { sql } from "drizzle-orm";
import type { CurationLink, CurationSet } from "../types.js";
import { rowsOf } from "./_graph.js";

/**
 * DISCOVERY EVENTS TO THE OBJECT DISCOVERED. Every `kosmo-catalogue` timeline row is "Discovery of X"
 * and carries the catalogue id of X; the catalogue object itself is an entity with the slug
 * `object:<id>`. Rule: join the two on that id.
 */
const set: CurationSet = {
  id: "discoveries",
  label: "Catalogue discovery events to the object discovered",
  async load(db) {
    const res = rowsOf(
      await db.execute(sql`
        select e.slug, o.slug as object from kosmo_entities e
        join kosmo_entity_external_ids x on x.entity_id = e.id and x.scheme = 'kosmographica'
        join kosmo_entities o on o.slug = 'object:' || x.value
        where e.data->>'dataset' = 'kosmo-catalogue'`)
    );
    const links: CurationLink[] = res.map((r) => ({ type: "discovery_of", cat: "other", from: String(r.slug), to: String(r.object), basis: "the discovery row's catalogue id is this object's id" }));
    return { links };
  },
};
export default set;
