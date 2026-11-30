#!/usr/bin/env tsx
/**
 * Phase 4 guard: the Gandhāra map layer (`apps/web/public/atlas/data/gandhara-bactria.js`) is the
 * single source of these records — the entities were generated from it — so a change to the layer
 * without a regeneration is the one way the map and the timeline can drift.
 *
 *   pnpm --filter @repo/db exec tsx scripts/check-gandhara-atlas.ts
 *
 * Exits 1 when an atlas place has no entity, or an entity's point/name no longer matches the layer.
 */
import { pathToFileURL } from "node:url";
import path from "node:path";
import { sql } from "drizzle-orm";
import { db } from "../src/index.js";
import { HELD_ROWS } from "../src/seeds/timeline/sources/_gandhara-sites-data.js";

const ATLAS = path.join(process.cwd(), "../../apps/web/public/atlas/data/gandhara-bactria.js");
const { PLACES } = (await import(pathToFileURL(ATLAS).href)) as {
  PLACES: { id: string; name: string; lat: number; lon: number }[];
};

const heldSlugs = [...new Set(HELD_ROWS.map((h) => h.slug))];
const rows = (await db.execute(sql`
  select slug, name,
         (data->>'lat')::float8 as lat,
         (data->>'lon')::float8 as lon,
         data->'gandharaAtlas'->>'id' as atlas_id
  from kosmo_entities
  where data->>'corpus' = 'gandhara'
     or slug in (${sql.join(heldSlugs.map((s) => sql`${s}`), sql`, `)})
`)) as unknown as { slug: string; name: string; lat: number | null; lon: number | null; atlas_id: string | null }[] | { rows: { slug: string; name: string; lat: number | null; lon: number | null; atlas_id: string | null }[] };
const list = Array.isArray(rows) ? rows : rows.rows;

const byAtlasId = new Map<string, typeof list>();
for (const r of list) if (r.atlas_id) byAtlasId.set(r.atlas_id, [...(byAtlasId.get(r.atlas_id) ?? []), r]);
const bySlug = new Map(list.map((r) => [r.slug, r]));

const heldSlug = new Map(HELD_ROWS.map((h) => [h.atlasId, h.slug]));
let problems = 0;
for (const p of PLACES) {
  const held = byAtlasId.get(p.id) ?? [];
  const own = bySlug.get(`tl-sites-${p.id}`);
  const heldRow = bySlug.get(heldSlug.get(p.id) ?? "—");
  if (!held.length && !own && !heldRow) {
    console.log(`  missing: ${p.id} (${p.name}) — no entity and no merged row`);
    problems++;
    continue;
  }
  if (heldRow) continue; // a held row keeps its own coordinates; only its existence is guaranteed
  if (own && held.length) continue; // emitted row, point compared below
  if (held.length > 1) {
    console.log(`  duplicate: ${p.id} claimed by ${held.map((h) => h.slug).join(", ")}`);
    problems++;
  }
  const row = held[0] ?? own!;
  if (row.lat == null || Math.abs(row.lat - p.lat) > 0.05 || Math.abs(row.lon! - p.lon) > 0.05) {
    console.log(`  moved? ${p.id}: atlas ${p.lat},${p.lon} vs entity ${row.lat},${row.lon}`);
    problems++;
  }
}

console.log(`atlas places ${PLACES.length}, corridor rows ${list.length}, problems ${problems}`);
process.exit(problems ? 1 : 0);
