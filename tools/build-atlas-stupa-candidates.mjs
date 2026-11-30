#!/usr/bin/env node
/**
 * Ancient World Atlas — stupa candidate inventory.
 *
 * Builds tools/atlas-stupa-candidates/candidates.json: every stupa the
 * candidate sources can offer, with the metadata that would be needed to put
 * it on the map (coordinates, date and where the date comes from, country,
 * class, article, licence), plus a flag for whether the atlas already has it.
 *
 * Sources, in the order they are queried:
 *   wikidata  CC0    items whose class falls under "stupa", with coordinates
 *   osm       ODbL   man_made/building/historic=stupa and =chorten, Asia
 *   eamena    CC BY 4.0  the published GeoJSON subsets, feature by feature
 *   manual    —      monuments that were skipped for want of a sourced point
 *
 * Nothing here is published to the atlas. It is a shopping list, and every
 * record says where its date came from so nothing can enter the atlas as if
 * it were dated when it is not.
 *
 * Run: node tools/build-atlas-stupa-candidates.mjs
 */

import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createGunzip } from "node:zlib";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const execFileAsync = promisify(execFile);
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const DATA = join(ROOT, "apps/web/public/atlas/data");
const RAW = join(HERE, "atlas-datasets/raw");
const OUT_DIR = join(HERE, "atlas-stupa-candidates");
const UA = "NextWiki-atlas-candidates/1.0 (https://github.com/nextwiki)";

/* ---------------------------------------------------------------- helpers */

const get = async (url, options = {}) => {
  const { accept, headers, ...rest } = options;
  const res = await fetch(url, {
    ...rest,
    headers: { "User-Agent": UA, Accept: accept || "*/*", ...(headers || {}) },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url.slice(0, 120)}`);
  return res;
};

const sparql = async (query) => {
  const res = await get("https://query.wikidata.org/sparql?format=json", {
    accept: "application/sparql-results+json",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    method: "POST",
    body: new URLSearchParams({ query }).toString(),
  });
  const json = await res.json();
  return json.results.bindings;
};

const val = (row, key) => (row[key] ? row[key].value : null);

const parsePoint = (wkt) => {
  const m = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(wkt || "");
  return m ? { lon: +m[1], lat: +m[2] } : null;
};

/** Year of a Wikidata time literal such as "+1059-00-00T00:00:00Z". */
const parseYear = (iso) => {
  if (!iso) return null;
  const m = /^([+-]?\d{1,6})-/.exec(iso.replace(/^\+/, ""));
  return m ? +m[1] : null;
};

const km = (a, b) => {
  const R = 6371;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
};

/* ------------------------------------------------------------- the atlas */

/**
 * The atlas modules are ES modules without a package "type": "module" above
 * them, so import them from a .mjs copy in the temp directory instead.
 */
const loadAtlasPlaces = async () => {
  const files = ["cities-afro-eurasia", "cities-asia-europe", "gandhara-bactria"];
  const dir = join(tmpdir(), "atlas-candidates");
  await mkdir(dir, { recursive: true });
  const places = [];
  for (const name of files) {
    const dest = join(dir, `${name}.mjs`);
    await copyFile(join(DATA, `${name}.js`), dest);
    const mod = await import(pathToFileURL(dest).href);
    places.push(...mod.PLACES);
  }
  return places;
};

/* --------------------------------------------------------------- sources */

const fromWikidata = async () => {
  const query = `
    SELECT ?i ?iLabel ?desc ?coord ?countryLabel ?inception ?clsLabel ?article ?heritageLabel WHERE {
      ?i wdt:P31/wdt:P279* wd:Q180987 .
      ?i wdt:P625 ?coord .
      OPTIONAL { ?i schema:description ?desc . FILTER(LANG(?desc) = "en") }
      OPTIONAL { ?i wdt:P17 ?country }
      OPTIONAL { ?i wdt:P571 ?inception }
      OPTIONAL { ?i wdt:P31 ?cls }
      OPTIONAL { ?article schema:about ?i ; schema:isPartOf <https://en.wikipedia.org/> }
      OPTIONAL { ?i wdt:P1435 ?heritage }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 1000`;

  const rows = await sparql(query);
  const byItem = new Map();
  for (const row of rows) {
    const qid = val(row, "i");
    const point = parsePoint(val(row, "coord"));
    if (!qid || !point) continue;
    const rec = byItem.get(qid) || {
      name: val(row, "iLabel"),
      description: val(row, "desc"),
      ...point,
      country: null,
      year: null,
      classes: new Set(),
      heritage: new Set(),
      wiki: null,
    };
    rec.country = rec.country || val(row, "countryLabel");
    rec.year = rec.year ?? parseYear(val(row, "inception"));
    if (val(row, "clsLabel")) rec.classes.add(val(row, "clsLabel"));
    if (val(row, "heritageLabel")) rec.heritage.add(val(row, "heritageLabel"));
    if (val(row, "article")) {
      rec.wiki = decodeURIComponent(val(row, "article").split("/wiki/")[1] || "");
    }
    byItem.set(qid, rec);
  }

  return [...byItem].map(([qid, r]) => ({
    source: "wikidata",
    sourceId: qid,
    name: r.name,
    description: r.description,
    lat: r.lat,
    lon: r.lon,
    country: r.country,
    classes: [...r.classes],
    heritage: [...r.heritage],
    wiki: r.wiki,
    year: r.year,
    dateBasis: r.year == null ? null : "wikidata:P571",
    licence: "CC0 1.0",
  }));
};

const fromOsm = async () => {
  // Overpass is slow and flaky, so a successful fetch is cached: reruns reuse
  // the dump unless --refresh-osm is passed.
  const cachePath = join(OUT_DIR, "osm-cache.json");
  if (!process.argv.includes("--refresh-osm")) {
    try {
      const cached = JSON.parse(await readFile(cachePath, "utf8"));
      if (Array.isArray(cached.elements) && cached.elements.length) {
        console.warn(`   osm: ${cached.elements.length} elements from cache (${cached.fetchedAt})`);
        return shapeOsm(cached.elements);
      }
    } catch {
      /* no cache yet */
    }
  }

  // One query for all of Asia times out, so the continent is cut into tiles and
  // each tile is asked separately, from whichever mirror answers.
  const tiles = [
    [5, 55, 40, 80], // Iran, Afghanistan, Pakistan, north India
    // India is too large for one Overpass call and has to be cut again.
    [5, 80, 22, 100], // peninsular India, Sri Lanka, Bengal
    [22, 80, 32, 92], // north India, Nepal
    [22, 92, 32, 100], // northeast India, Bangladesh, upper Burma
    [32, 80, 40, 100], // Himalaya, Tibet, Xinjiang edge
    [-12, 95, 12, 130], // Indonesia, Malaysia
    [12, 95, 30, 130], // mainland Southeast Asia
    [20, 100, 50, 140], // China, Korea, Japan
  ];
  const mirrors = [
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
  ];

  const seen = new Map();
  const failedTiles = [];

  for (const [s, w, n, e] of tiles) {
    const query = `[out:json][timeout:180];
(
  nwr["man_made"="stupa"](${s},${w},${n},${e});
  nwr["building"="stupa"](${s},${w},${n},${e});
  nwr["historic"="stupa"](${s},${w},${n},${e});
  nwr["man_made"="chorten"](${s},${w},${n},${e});
  nwr["building"="chorten"](${s},${w},${n},${e});
  nwr["historic"="archaeological_site"]["site_type"="stupa"](${s},${w},${n},${e});
);
out center tags;`;

    let elements = null;
    for (const url of mirrors) {
      try {
        const res = await get(url, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: "data=" + encodeURIComponent(query),
          accept: "application/json",
          // A stalled mirror must not hold the whole build hostage.
          signal: AbortSignal.timeout(75_000),
        });
        const json = await res.json();
        elements = json.elements || [];
        console.warn(`   osm: tile ${s},${w},${n},${e} -> ${elements.length} elements`);
        break;
      } catch (err) {
        console.warn(`   osm: tile ${s},${w},${n},${e} failed on ${new URL(url).host} (${err.name})`);
      }
    }
    if (!elements) {
      failedTiles.push(`${s},${w},${n},${e}`);
      continue;
    }
    for (const el of elements) seen.set(`${el.type}/${el.id}`, el);
  }

  if (!seen.size) throw new Error(`no Overpass tile answered (failed: ${failedTiles.join(" | ")})`);
  if (failedTiles.length) console.warn(`   osm: ${failedTiles.length} tile(s) unavailable`);

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(
    cachePath,
    JSON.stringify({ fetchedAt: new Date().toISOString(), failedTiles, elements: [...seen.values()] })
  );

  return shapeOsm([...seen.values()]);
};

const shapeOsm = (elements) =>
  elements
    .map((el) => {
      const t = el.tags || {};
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      if (lat == null || lon == null) return null;
      const name = t["name:en"] || t.name || null;
      const start = t.start_date || t.inception || "";
      const yearMatch = /(-?\d{3,4})/.exec(start);
      return {
        source: "osm",
        sourceId: `${el.type}/${el.id}`,
        name,
        description: [t.historic, t.man_made, t.building, t.site_type].filter(Boolean).join(";") || null,
        lat,
        lon,
        country: t["addr:country"] || null,
        year: yearMatch ? +yearMatch[1] : null,
        dateBasis: yearMatch ? "osm:start_date" : null,
        wiki: t.wikipedia || (t.wikidata ? `wikidata:${t.wikidata}` : null),
        heritage: t.heritage ? [t.heritage] : [],
        tags: t,
        licence: "ODbL 1.0",
      };
    })
    .filter(Boolean);

const fromEamena = async () => {
  const { stdout } = await execFileAsync("bash", [
    "-lc",
    `ls "${RAW}"/eamena/*.zip 2>/dev/null || true`,
  ]);
  const zips = stdout.split("\n").filter(Boolean);
  const records = [];

  for (const zip of zips) {
    let listing;
    try {
      ({ stdout: listing } = await execFileAsync("unzip", ["-Z1", zip]));
    } catch {
      continue;
    }
    const members = listing.split("\n").filter((f) => /\.(geojson|json)$/i.test(f));
    for (const member of members) {
      let text;
      try {
        ({ stdout: text } = await execFileAsync("unzip", ["-p", zip, member], {
          maxBuffer: 256 * 1024 * 1024,
        }));
      } catch {
        continue;
      }
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch {
        continue;
      }
      const feats = parsed.features || (Array.isArray(parsed) ? parsed : []);
      if (!feats.length) continue;

      const fields = new Map(); // property -> number of features where it is set
      const types = new Map(); // monument / resource type values
      const periods = new Map();
      let withCoords = 0;
      let dated = 0;

      for (const f of feats) {
        const p = f.properties || {};
        for (const [k, v] of Object.entries(p)) {
          if (v === null || v === "" || v === undefined) continue;
          fields.set(k, (fields.get(k) || 0) + 1);
        }
        const t = p["Monument Type"] || p["Monument Type Type"] || p["Resource Type"] || p["Cultural Period Type"];
        if (t) types.set(String(t), (types.get(String(t)) || 0) + 1);
        const period = p["Cultural Period Type"];
        if (period) periods.set(String(period), (periods.get(String(period)) || 0) + 1);
        const g = f.geometry || {};
        const c = g.type === "Point" ? g.coordinates : g.type === "Polygon" ? g.coordinates?.[0]?.[0] : null;
        if (Array.isArray(c) && c.length >= 2 && typeof c[0] === "number") withCoords++;
        const from = p["Archaeological From Date"];
        const to = p["Archaeological To Date"];
        const fromYear = from ? +String(from).slice(0, 4) : null;
        const toYear = to ? +String(to).slice(0, 4) : null;
        if (fromYear || toYear) {
          dated++;
          records.push({
            source: "eamena",
            sourceId: `${zip.split("/").pop()} :: feature ${feats.indexOf(f)}`,
            file: zip.split("/").pop(),
            member,
            name: p["Resource Name"] || p.Name || null,
            lat: Array.isArray(c) ? c[1] : null,
            lon: Array.isArray(c) ? c[0] : null,
            year: fromYear,
            yearTo: toYear,
            dateBasis: "eamena:Archaeological From/To Date",
            period: period || null,
            monumentType: p["Monument Type"] || p["Monument Type Type"] || null,
            country: p["Country Type"] || null,
            condition: p["Condition Type"] || null,
            threat: p["Disturbance Cause Type"] || null,
            licence: "CC BY 4.0",
          });
        }
      }

      records.push({
        source: "eamena:file",
        sourceId: `${zip.split("/").pop()} :: ${member}`,
        file: zip.split("/").pop(),
        member,
        features: feats.length,
        withCoordinates: withCoords,
        dated,
        geometryTypes: [...new Set(feats.map((f) => f.geometry?.type).filter(Boolean))],
        populatedFields: [...fields].sort((a, b) => b[1] - a[1]).slice(0, 12),
        typeValues: [...types].sort((a, b) => b[1] - a[1]).slice(0, 8),
        licence: "CC BY 4.0",
      });
    }
  }
  return records;
};

/** Monuments that were skipped for want of a sourced point. */
const fromManual = async () => {
  const wanted = [
    { name: "Sulamani Temple", note: "Bagan, 1183, Narapatisithu" },
    { name: "Bojjannakonda", note: "Sankaram, Andhra Pradesh, rock-cut stupas" },
    { name: "Bavikonda", note: "Visakhapatnam, hilltop stupa complex" },
    { name: "Parihasapura", note: "Kashmir, Lalitaditya's capital" },
    { name: "Swayambhunath", note: "Kathmandu valley stupa" },
    { name: "Mirisawetiya", note: "Anuradhapura, 161 BCE" },
    { name: "Somawathiya", note: "Sri Lanka, relic stupa" },
    { name: "Satdhara", note: "Sanchi group, Madhya Pradesh" },
    { name: "Sonari", note: "Sanchi group, Madhya Pradesh" },
  ];

  const out = [];
  for (const want of wanted) {
    const search = await get(
      `https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&language=en&limit=3&search=${encodeURIComponent(want.name)}`
    );
    let hits = (await search.json()).search || [];
    // A bare name can match a person or a village; retry with the monument word.
    const weak = !hits.length || /given name|family name|village|town in|genus/i.test(hits[0].description || "");
    if (weak) {
      const retry = await get(
        `https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&language=en&limit=5&search=${encodeURIComponent(want.name + " stupa")}`
      );
      const more = (await retry.json()).search || [];
      if (more.length) hits = more;
    }
    if (!hits.length) {
      out.push({ source: "manual", name: want.name, note: want.note, resolved: false });
      continue;
    }
    const qid = hits[0].id;
    const rows = await sparql(`
      SELECT ?coord ?inception ?article ?countryLabel WHERE {
        OPTIONAL { wd:${qid} wdt:P625 ?coord }
        OPTIONAL { wd:${qid} wdt:P571 ?inception }
        OPTIONAL { wd:${qid} wdt:P17 ?country }
        OPTIONAL { ?article schema:about wd:${qid} ; schema:isPartOf <https://en.wikipedia.org/> }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }`);
    const row = rows[0] || {};
    const point = parsePoint(row.coord?.value);
    // "Somawathiya" resolving to Somawathiya National Park is a coordinate we
    // can use and a date we cannot: keep the point, drop the year, say so.
    const lowConfidence = /park|given name|family name|village|town in|city in|district/i.test(
      hits[0].description || ""
    );
    out.push({
      source: "manual",
      sourceId: qid,
      name: want.name,
      matchedLabel: hits[0].label,
      description: hits[0].description,
      matchConfidence: lowConfidence ? "low" : "high",
      note: want.note,
      lat: point ? point.lat : null,
      lon: point ? point.lon : null,
      country: row.countryLabel?.value || null,
      year: lowConfidence ? null : parseYear(row.inception?.value),
      dateBasis: !lowConfidence && row.inception ? "wikidata:P571" : null,
      wiki: row.article?.value ? decodeURIComponent(row.article.value.split("/wiki/")[1]) : null,
      resolved: Boolean(point),
      licence: "CC0 1.0 (coordinates)",
    });
  }
  return out;
};

/* ---------------------------------------------------------------- build */

const main = async () => {
  const places = await loadAtlasPlaces();
  const stupaPlaces = places.filter((p) => (p.buildings || []).some((b) => b.t === "stupa"));

  const [wikidata, osm, eamena, manual] = await Promise.all([
    fromWikidata().catch((e) => ({ error: String(e) })),
    fromOsm().catch((e) => ({ error: String(e) })),
    fromEamena().catch((e) => ({ error: String(e) })),
    fromManual().catch((e) => ({ error: String(e) })),
  ]);

  const annotate = (rec) => {
    if (rec.lat == null || rec.lon == null) return rec;
    let best = null;
    for (const p of places) {
      const d = km({ lat: rec.lat, lon: rec.lon }, { lat: p.lat, lon: p.lon });
      if (!best || d < best.km) best = { km: d, place: p };
    }
    return {
      ...rec,
      nearestAtlasSite: best ? { id: best.place.id, name: best.place.name, km: +best.km.toFixed(2) } : null,
      inAtlas: Boolean(best && best.km < 1.5),
      hasStupaInAtlas: Boolean(best && best.km < 1.5 && (best.place.buildings || []).some((b) => b.t === "stupa")),
      // The slider runs -9000..1600; a dated point outside it cannot be shown.
      withinAtlasRange: rec.year != null && rec.year >= -9000 && rec.year <= 1600,
    };
  };

  const wikidataRecords = Array.isArray(wikidata) ? wikidata.map(annotate) : [];
  const osmRecords = Array.isArray(osm) ? osm.map(annotate) : [];
  const eamenaRecords = Array.isArray(eamena) ? eamena : [];

  const summary = {
    atlas: {
      places: places.length,
      stupaSites: stupaPlaces.length,
      stupaRecords: places.reduce(
        (n, p) => n + (p.buildings || []).filter((b) => b.t === "stupa").length,
        0
      ),
    },
    wikidata: {
      total: wikidataRecords.length,
      dated: wikidataRecords.filter((r) => r.year != null).length,
      withArticle: wikidataRecords.filter((r) => r.wiki).length,
      alreadyInAtlas: wikidataRecords.filter((r) => r.inAtlas).length,
      newAndDated: wikidataRecords.filter((r) => r.year != null && !r.inAtlas).length,
      byCountry: Object.entries(
        wikidataRecords.reduce((acc, r) => {
          const k = r.country || "unknown";
          acc[k] = (acc[k] || 0) + 1;
          return acc;
        }, {})
      )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 15),
    },
    osm: {
      // Coverage matters as much as the count: a tile that failed is a hole.
      coverage: await (async () => {
        try {
          const cached = JSON.parse(await readFile(join(OUT_DIR, "osm-cache.json"), "utf8"));
          return {
            fetchedAt: cached.fetchedAt,
            elements: cached.elements?.length ?? null,
            missingTiles: cached.failedTiles ?? [],
            box: "12S–50N, 55E–140E",
          };
        } catch {
          return { fetchedAt: null, elements: null, missingTiles: null, box: "12S–50N, 55E–140E" };
        }
      })(),
      total: osmRecords.length,
      named: osmRecords.filter((r) => r.name).length,
      dated: osmRecords.filter((r) => r.year != null).length,
      alreadyInAtlas: osmRecords.filter((r) => r.inAtlas).length,
      byTag: Object.entries(
        osmRecords.reduce((acc, r) => {
          const k = r.tags?.man_made || r.tags?.building || r.tags?.historic || "other";
          acc[k] = (acc[k] || 0) + 1;
          return acc;
        }, {})
      ).sort((a, b) => b[1] - a[1]),
    },
    eamena: {
      files: eamenaRecords.filter((r) => r.source === "eamena:file").length,
      features: eamenaRecords
        .filter((r) => r.source === "eamena:file")
        .reduce((n, r) => n + r.features, 0),
      datedFeatures: eamenaRecords.filter((r) => r.source === "eamena").length,
      withStupaType: eamenaRecords.filter((r) =>
        /stupa|buddh|chorten/i.test(String(r.monumentType || ""))
      ).length,
    },
    manual: Array.isArray(manual) ? manual : { error: String(manual) },
    addable: {
      note: "records with a point, inside the atlas time range, not already within 1.5 km of an atlas place",
      wikidata: wikidataRecords.filter((r) => r.withinAtlasRange && !r.inAtlas).length,
      osm: osmRecords.filter((r) => r.withinAtlasRange && !r.inAtlas).length,
      eamena: eamenaRecords.filter((r) => r.source === "eamena" && r.year != null && r.lat != null).length,
      manual: (Array.isArray(manual) ? manual : []).filter((r) => r.resolved && r.matchConfidence === "high").length,
    },
    errors: {
      wikidata: wikidata.error || null,
      osm: osm.error || null,
      eamena: eamena.error || null,
      manual: manual.error || null,
    },
  };

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(
    join(OUT_DIR, "candidates.json"),
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        notes: [
          "Candidate stupas from the sources the atlas could draw on. Nothing here is on the map yet.",
          "year is the foundation year where a source states one; dateBasis names that source. Null means undated — do not infer a date to fill it.",
          "inAtlas is true when a point lies within 1.5 km of an atlas place; hasStupaInAtlas when that place also has a stupa building.",
        ],
        summary,
        sources: {
          wikidata: { licence: "CC0 1.0", endpoint: "https://query.wikidata.org/sparql" },
          osm: {
            licence: "ODbL 1.0",
            endpoint: "https://overpass-api.de/api/interpreter",
            bbox: "12S–50N, 55E–140E",
            caveat: "ODbL attribution and share-alike obligations apply; most entries are modern chortens.",
          },
          eamena: {
            licence: "CC BY 4.0 per record",
            source: "tools/atlas-datasets/raw/eamena",
            caveat: "Published subsets only; Monument Type is empty on every feature, so nothing can be selected as a stupa.",
          },
          manual: {
            licence: "mixed",
            note: "Monuments skipped for want of a sourced coordinate, resolved here where Wikidata has one.",
          },
        },
        records: [...wikidataRecords, ...osmRecords, ...eamenaRecords, ...(Array.isArray(manual) ? manual : [])],
      },
      null,
      1
    )
  );

  console.log(JSON.stringify(summary, null, 2));
};

main().catch((e) => {
  console.error("failed:", e);
  process.exit(1);
});
