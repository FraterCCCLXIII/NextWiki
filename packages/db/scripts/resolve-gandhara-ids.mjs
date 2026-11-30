#!/usr/bin/env node
/**
 * Resolves the Gandhāra atlas `wiki` titles (and the stupa atlas names) to a Wikidata QID, the
 * Pleiades id where Wikidata carries one (P1584) and the item's coordinates (P625).
 *
 *   node packages/db/scripts/resolve-gandhara-ids.mjs            resolve, write the cache
 *   node packages/db/scripts/resolve-gandhara-ids.mjs --dry      print, write nothing
 *
 * The output (scripts/gandhara-site-ids.json) is committed so gen-gandhara-sites.mjs never needs the
 * network: a corpus re-import must be reproducible offline. Re-run this only to refresh an id.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "gandhara-site-ids.json");
const dry = process.argv.includes("--dry");
const UA = "NextWiki-gandhara-ingest/1.0 (https://github.com/nextwiki; research ingest)";

const atlasFile = path.join(HERE, "../../../apps/web/public/atlas/data/gandhara-bactria.js");
const { PLACES } = await import(pathToFileURL(atlasFile).href);

/** Stupa atlas names that have no `wiki` field of their own. */
const STUPA_WIKI = {
  "vaishali-relic-stupa": "Vaishali (ancient city)",
  "sanchi-stupa-1": "Sanchi Stupa",
  "bodh-gaya-railing-stupa": "Mahabodhi Temple",
  "kanaganahalli-stupa": "Kanaganahalli",
  "kesiya-stupa": "Kesariya",
  "manikyala-stupa": "Mankiala Stupa",
  "mirpur-khas-stupas": "Mirpur Khas",
  "paharpur-somapura-stupa-complex": "Somapura Mahavihara",
  "phra-pathommachedi": "Phra Pathommachedi",
  "rato-machhendranath-chortens": "Rato Machhendranath",
  "great-stupa-of-universal-compassion": "Great Stupa of Universal Compassion",
};

const wanted = new Map(); // wiki title -> array of refs that want it
for (const p of PLACES) if (p.wiki) wanted.set(p.wiki, [...(wanted.get(p.wiki) ?? []), p.id]);
for (const [k, t] of Object.entries(STUPA_WIKI)) wanted.set(t, [...(wanted.get(t) ?? []), k]);

const CHUNK = 45;
const chunks = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
const get = async (url) => {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (res.ok) return res.json();
    if (res.status !== 429) throw new Error(`${res.status} ${url}`);
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
  }
  throw new Error(`giving up: ${url}`);
};

/** Wikipedia title -> QID and coordinates, following redirects and normalisation. */
const qidOf = new Map();
const resolvedTitle = new Map();
const wikiCoord = new Map();
for (const batch of chunks([...wanted.keys()], CHUNK)) {
  const url =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageprops%7Ccoordinates&ppprop=wikibase_item&redirects=1&titles=" +
    encodeURIComponent(batch.join("|"));
  const data = await get(url);
  const norm = new Map((data.query?.normalized ?? []).map((n) => [n.from, n.to]));
  const redir = new Map((data.query?.redirects ?? []).map((r) => [r.from, r.to]));
  const byTitle = new Map();
  for (const page of Object.values(data.query?.pages ?? {})) {
    if (page.missing !== undefined) continue;
    byTitle.set(page.title, page);
  }
  for (const t of batch) {
    const final = redir.get(norm.get(t) ?? t) ?? norm.get(t) ?? t;
    const page = byTitle.get(final);
    if (!page) continue;
    resolvedTitle.set(t, final);
    if (page.pageprops?.wikibase_item) qidOf.set(t, page.pageprops.wikibase_item);
    const c = page.coordinates?.[0];
    if (c) wikiCoord.set(t, [c.lat, c.lon]);
  }
}

/** QID -> { pleiades, coord } from Wikidata. */
const meta = new Map();
const qids = [...new Set(qidOf.values())];
for (const batch of chunks(qids, 45)) {
  const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids=${batch.join("|")}`;
  const data = await get(url);
  for (const [qid, ent] of Object.entries(data.entities ?? {})) {
    const claim = (p) => ent.claims?.[p]?.[0]?.mainsnak?.datavalue?.value;
    const coord = claim("P625");
    meta.set(qid, {
      pleiades: claim("P1584") ?? null,
      coord: coord ? [coord.latitude, coord.longitude] : null,
    });
  }
}

const out = {};
for (const [title, refs] of wanted) {
  const qid = qidOf.get(title) ?? null;
  const m = qid ? meta.get(qid) ?? {} : {};
  out[title] = {
    refs,
    page: resolvedTitle.get(title) ?? null,
    qid,
    url: qid ? `https://www.wikidata.org/wiki/${qid}` : null,
    pleiades: m.pleiades ?? null,
    pleiadesUrl: m.pleiades ? `https://pleiades.stoa.org/places/${m.pleiades}` : null,
    coord: m.coord ?? wikiCoord.get(title) ?? null,
    coordFrom: m.coord ? "wikidata" : wikiCoord.get(title) ? "wikipedia" : null,
  };
}

const resolved = Object.values(out).filter((v) => v.qid).length;
const withPleiades = Object.values(out).filter((v) => v.pleiades).length;
const withCoord = Object.values(out).filter((v) => v.coord).length;
console.log(`titles ${wanted.size}, resolved ${resolved}, with Pleiades ${withPleiades}, with coordinates ${withCoord}`);
for (const [title, v] of Object.entries(out)) if (!v.qid) console.log(`  unresolved: ${title}`);
for (const [title, v] of Object.entries(out)) if (v.qid && !v.coord) console.log(`  no coordinates: ${title}`);
if (!dry) {
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`wrote ${path.relative(process.cwd(), OUT)}`);
}
