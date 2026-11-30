#!/usr/bin/env node
/**
 * Build the ancient-world atlas basemap.
 *
 * Source files (public domain, Natural Earth via world-atlas) live in
 * tools/atlas-geo-src/. This script flattens them into one small geo.json of
 * [lon, lat, ...] arrays so the browser needs no map library, no tiles and no
 * network. Only the flattened file is published with the atlas.
 *
 *   node tools/build-atlas-geo.mjs
 */
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "tools/atlas-geo-src");
const dir = resolve(root, "apps/web/public/atlas/data");

const round = (v) => Math.round(v * 100) / 100;

/** Decode a TopoJSON arc into lon/lat pairs, dropping points that round together. */
function arcToRing(topology, index) {
  const { scale, translate } = topology.transform;
  const arc = topology.arcs[index < 0 ? ~index : index];
  let x = 0;
  let y = 0;
  const out = [];
  let lastX = Infinity;
  let lastY = Infinity;
  for (const [dx, dy] of arc) {
    x += dx;
    y += dy;
    const lon = round(x * scale[0] + translate[0]);
    const lat = round(y * scale[1] + translate[1]);
    if (lon === lastX && lat === lastY) continue;
    out.push(lon, lat);
    lastX = lon;
    lastY = lat;
  }
  return out;
}

function stitch(topology, arcs) {
  const ring = [];
  for (const index of arcs) {
    const part = arcToRing(topology, index);
    // consecutive arcs repeat their shared endpoint
    if (ring.length && part.length) ring.pop(), ring.pop();
    for (const value of part) ring.push(value);
  }
  return ring;
}

const topology = JSON.parse(readFileSync(resolve(src, "land-50m.json"), "utf8"));
const geometries = topology.objects.land.geometries;

/** land: [polygon, ...]; polygon: [outerRing, ...holes]; ring: flat [lon, lat, ...] */
const land = [];
for (const geometry of geometries) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.arcs] : geometry.type === "MultiPolygon" ? geometry.arcs : [];
  for (const polygon of polygons) {
    land.push(polygon.map((ring) => stitch(topology, ring)));
  }
}

const featureCollection = (file) => JSON.parse(readFileSync(resolve(src, file), "utf8")).features;

const flatten = (part) => {
  const flat = [];
  let lastX = Infinity;
  let lastY = Infinity;
  for (const [lon, lat] of part) {
    const x = round(lon);
    const y = round(lat);
    if (x === lastX && y === lastY) continue;
    flat.push(x, y);
    lastX = x;
    lastY = y;
  }
  return flat;
};

const lines = (file, keep) => {
  const out = [];
  for (const feature of featureCollection(file)) {
    if (!keep(feature) || !feature.geometry) continue;
    const { type, coordinates } = feature.geometry;
    const parts = type === "LineString" ? [coordinates] : type === "MultiLineString" ? coordinates : [];
    for (const part of parts) {
      const flat = flatten(part);
      if (flat.length >= 4) out.push({ n: feature.properties.name || "", r: feature.properties.scalerank ?? 9, c: flat });
    }
  }
  return out;
};

const polygons = (file, keep) => {
  const out = [];
  for (const feature of featureCollection(file)) {
    if (!keep(feature) || !feature.geometry) continue;
    const { type, coordinates } = feature.geometry;
    const shapes = type === "Polygon" ? [coordinates] : type === "MultiPolygon" ? coordinates : [];
    for (const shape of shapes) {
      const rings = shape.map((ring) => flatten(ring)).filter((ring) => ring.length >= 6);
      if (rings.length) out.push({ n: feature.properties.name || "", r: feature.properties.scalerank ?? 9, c: rings });
    }
  }
  return out;
};

// Rivers at 50m: rank 6 is the finest class Natural Earth ships, so keep it all.
const rivers = lines("rivers-50m.geojson", (f) => (f.properties.scalerank ?? 9) <= 6);
// Lakes: keep the ones big enough to orient yourself by.
const lakes = polygons("lakes-50m.geojson", (f) => (f.properties.scalerank ?? 9) <= 1);

const out = { source: "Natural Earth 1:50m (public domain) via world-atlas 2.0.2", land, rivers, lakes };
const target = resolve(dir, "geo.json");
writeFileSync(target, JSON.stringify(out));

const count = (rings) => rings.reduce((n, r) => n + r.length / 2, 0);
console.log(
  `geo.json ${(statSync(target).size / 1024).toFixed(0)} KB · land ${land.length} polygons (${count(land.flat())} pts) · rivers ${rivers.length} · lakes ${lakes.length} (${count(lakes.map((l) => l.c.flat()))} pts)`,
);
