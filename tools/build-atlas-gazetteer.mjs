#!/usr/bin/env node
/**
 * Build the atlas gazetteer layer from the datasets fetched into
 * tools/atlas-datasets/raw.
 *
 *   node tools/build-atlas-gazetteer.mjs
 *
 * Output: apps/web/public/atlas/data/gazetteer.json
 *
 * This layer is deliberately thin. It carries only what a map dot can say —
 * where, what it is called, when — and it never invents a field. Pleiades is
 * CC BY 3.0, the EAMENA sets are CC BY 4.0, and both are credited on the map
 * and in the Sources section, as their licences require.
 *
 * Coordinates are rounded to 3 decimal degrees (~110 m) for Pleiades and 4
 * (~11 m) for EAMENA. Rounding can only lose precision, never add it, which
 * matters: several of these sources fuzz locations on purpose.
 */

import { createReadStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createGunzip } from "node:zlib";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(HERE, "atlas-datasets", "raw");
const OUT = path.join(HERE, "..", "apps", "web", "public", "atlas", "data", "gazetteer.json");

const round = (n, places) => Math.round(n * 10 ** places) / 10 ** places;

/** Minimal RFC-4180 CSV parser: quoted fields, embedded commas and newlines. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (c !== "\r") {
      field += c;
    }
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function intOrNull(value) {
  if (!value || value === "None") return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? n : null;
}

/* ------------------------------------------------------------------ *
 * Pleiades — the CSV dump of places
 * ------------------------------------------------------------------ */

async function readPleiades() {
  const file = path.join(RAW, "pleiades", "pleiades-places-latest.csv.gz");
  const chunks = [];
  await new Promise((resolve, reject) => {
    createReadStream(file)
      .pipe(createGunzip())
      .on("data", (c) => chunks.push(c))
      .on("end", resolve)
      .on("error", reject);
  });
  const rows = parseCsv(Buffer.concat(chunks).toString("utf8"));
  const header = rows.shift();
  const col = Object.fromEntries(header.map((name, i) => [name, i]));

  const points = [];
  let skippedNoCoords = 0;
  for (const row of rows) {
    if (!row.length) continue;
    const lat = Number.parseFloat(row[col.reprLat]);
    const lon = Number.parseFloat(row[col.reprLong]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      skippedNoCoords += 1;
      continue;
    }
    const title = (row[col.title] || "").trim();
    if (!title) continue;
    const from = intOrNull(row[col.minDate]);
    const to = intOrNull(row[col.maxDate]);
    const type = (row[col.featureTypes] || "").split(",")[0].trim().toLowerCase();
    points.push([
      round(lon, 3),
      round(lat, 3),
      from,
      to,
      title,
      type || null,
      "p",
      row[col.id],
    ]);
  }
  console.log(`pleiades: ${points.length} mappable places (${skippedNoCoords} without coordinates skipped)`);
  return points;
}

/* ------------------------------------------------------------------ *
 * EAMENA — the published Zenodo subsets
 * ------------------------------------------------------------------ */

/** Unzip to stdout with the system unzip; Node has no zip reader built in. */
function unzipMember(zipPath, member) {
  return execFileSync("unzip", ["-p", zipPath, member], { maxBuffer: 512 * 1024 * 1024 });
}

function listZipMembers(zipPath) {
  return execFileSync("unzip", ["-Z1", zipPath], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean);
}

function centroid(geometry) {
  if (!geometry) return null;
  const { type, coordinates } = geometry;
  if (type === "Point") return coordinates;
  if (type === "LineString" || type === "MultiPoint") {
    const n = coordinates.length;
    return [
      coordinates.reduce((a, c) => a + c[0], 0) / n,
      coordinates.reduce((a, c) => a + c[1], 0) / n,
    ];
  }
  if (type === "Polygon") {
    const ring = coordinates[0];
    return [
      ring.reduce((a, c) => a + c[0], 0) / ring.length,
      ring.reduce((a, c) => a + c[1], 0) / ring.length,
    ];
  }
  if (type === "MultiPolygon") {
    const ring = coordinates[0][0];
    return [
      ring.reduce((a, c) => a + c[0], 0) / ring.length,
      ring.reduce((a, c) => a + c[1], 0) / ring.length,
    ];
  }
  return null;
}

function readEamena() {
  const dir = path.join(RAW, "eamena");
  const files = execFileSync("ls", [dir], { encoding: "utf8" }).split("\n").filter((f) => f.endsWith(".zip"));
  const points = [];
  const seen = new Set();
  let skippedGrid = 0;

  for (const file of files) {
    const zipPath = path.join(dir, file);
    const members = listZipMembers(zipPath).filter((m) => m.endsWith(".geojson"));
    for (const member of members) {
      let doc;
      try {
        doc = JSON.parse(unzipMember(zipPath, member).toString("utf8"));
      } catch (err) {
        console.warn(`  ! ${file}:${member} unreadable (${err.message})`);
        continue;
      }
      const features = doc.features || [];
      // Grid squares carry a single 'Grid ID' or 'gs' property: they are a
      // survey frame, not heritage places, and must never be drawn as sites.
      if (!features.length) continue;
      const keys = Object.keys(features[0].properties || {});
      if (keys.length <= 2 && keys.some((k) => /^(gs|Grid ID)$/i.test(k))) {
        skippedGrid += features.length;
        continue;
      }

      for (const feature of features) {
        const props = feature.properties || {};
        const pair = centroid(feature.geometry);
        if (!pair) continue;
        const [lon, lat] = pair;
        if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
        const id = props["EAMENA ID"] || props.resourceid || null;
        if (id && seen.has(id)) continue;
        if (id) seen.add(id);

        const from = intOrNull(props["Archaeological From Date"]);
        const to = intOrNull(props["Archaeological To Date"]);
        const kind = (props["Heritage Place Type"] || "").toString().trim().toLowerCase();
        const name = (props["Resource Name"] || "").toString().trim();
        points.push([
          round(lon, 4),
          round(lat, 4),
          from,
          to,
          name || null,
          kind || null,
          "e",
          id,
        ]);
      }
    }
  }
  console.log(`eamena: ${points.length} heritage places (${skippedGrid} grid squares excluded)`);
  return points;
}

/* ------------------------------------------------------------------ *
 * main
 * ------------------------------------------------------------------ */

async function main() {
  const pleiades = await readPleiades();
  const eamena = readEamena();
  const points = [...pleiades, ...eamena];

  const dated = points.filter((p) => p[2] != null || p[3] != null).length;
  const payload = {
    generated: new Date().toISOString().slice(0, 10),
    note:
      "Thin gazetteer layer built from downloaded sources. Not atlas entries: no buildings, no prose. Pleiades CC BY 3.0, EAMENA CC BY 4.0.",
    sources: {
      p: { name: "Pleiades", licence: "CC BY 3.0", url: "https://pleiades.stoa.org/places/", records: pleiades.length },
      e: { name: "EAMENA", licence: "CC BY 4.0", url: "https://database.eamena.org/", records: eamena.length },
    },
    fieldOrder: ["lon", "lat", "from", "to", "name", "type", "source", "id"],
    points,
  };

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload));
  const { size } = await import("node:fs/promises").then((m) => m.stat(OUT));
  console.log(
    `wrote ${path.relative(process.cwd(), OUT)} — ${points.length} points, ${dated} dated, ${(size / 1e6).toFixed(2)} MB`,
  );
}

main().catch((err) => {
  console.error("build failed:", err.message);
  process.exit(1);
});
