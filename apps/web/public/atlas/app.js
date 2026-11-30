import {
  ERAS,
  GROUPS,
  KINDS,
  BUILDING_TYPES,
  FOCUS_REGIONS,
  SOURCES,
} from "./data/atlas-meta.js";
import { PLACES as AFRO_EURASIA } from "./data/cities-afro-eurasia.js";
import { PLACES as ASIA_EUROPE } from "./data/cities-asia-europe.js";
import { PLACES as FOCUS_PLACES } from "./data/gandhara-bactria.js";
import { KINGDOMS } from "./data/kingdoms.js";
import { ROUTES } from "./data/routes.js";
import { SIRKAP_PLAN } from "./data/sirkap-plan.js";

/* ------------------------------------------------------------------ *
 * data
 * ------------------------------------------------------------------ */

const PLACES = [...FOCUS_PLACES, ...AFRO_EURASIA, ...ASIA_EUROPE].map((place) => ({
  ...place,
  buildings: Array.isArray(place.buildings) ? place.buildings : [],
  layer: place.group === "gandhara" || place.group === "bactria" ? place.group : "world",
  x: place.lon + 180,
  y: 90 - place.lat,
}));

const BY_ID = new Map(PLACES.map((p) => [p.id, p]));
const GROUP_LABEL = Object.fromEntries(GROUPS.map((g) => [g.id, g.label]));
const GROUP_INDEX = Object.fromEntries(GROUPS.map((g, i) => [g.id, i]));
const TOTAL_BUILDINGS = PLACES.reduce((n, p) => n + p.buildings.length, 0);
const FOCUS_COUNT = PLACES.filter((p) => p.layer !== "world").length;

const VIEWS = {
  world: { label: "World", lon: 0, lat: 0, k: 1 },
  sirkap: { label: "Sirkap", lon: 72.828, lat: 33.756, k: 33000 },
  gandhara: { label: "Gandhāra", lon: 71.9, lat: 34.3, k: 26 },
  bactria: { label: "Bactria", lon: 67.3, lat: 36.9, k: 26 },
  "near-east": { label: "Near East", lon: 42, lat: 33, k: 6 },
  iran: { label: "Iran & Central Asia", lon: 58, lat: 34, k: 5 },
  mediterranean: { label: "Mediterranean", lon: 17, lat: 37, k: 6 },
  "south-asia": { label: "South Asia", lon: 78, lat: 23, k: 6 },
  "east-asia": { label: "East Asia", lon: 110, lat: 34, k: 5 },
  europe: { label: "Europe", lon: 13, lat: 49, k: 6 },
  africa: { label: "Africa", lon: 25, lat: 8, k: 3.6 },
  americas: { label: "Americas", lon: -78, lat: 8, k: 2.4 },
};

/* ------------------------------------------------------------------ *
 * state & helpers
 * ------------------------------------------------------------------ */

const state = {
  year: 100,
  useTime: false,
  group: "all",
  q: "",
  layers: { kingdoms: true, rivers: true, regions: true, routes: true, legs: true, cultures: true, labels: true, counts: false, gazetteer: true, rounded: false, plan: true },
  selected: null,
  view: { k: 1, tx: 0, ty: 0 },
  focus: "world",
};

const MIN_K = 0.9;
// 600× puts roughly two screen pixels on the 3-decimal coordinate resolution of
// the country-level data. The city plan is a different, surveyed layer (metres,
// not rounded degrees), so the limit is raised to where its rooms can be read.
const MAX_K = 160000;
// Below this the traced Sirkap plan is too small to read, so it stays hidden.
const CITY_MIN_K = 6000;
// The gazetteer is a world-scale dot layer. Past this zoom it shows nothing
// useful, and its CSS scale would make a composited layer millions of pixels
// wide, which is enough to stop the map painting altogether.
const GAZ_MAX_K = 400;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const esc = (value) =>
  String(value ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const fmtYear = (year) => {
  if (year === null || year === undefined) return "undated";
  return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
};

const rangeText = (place) => {
  if (place.from === null && place.to === null) return "unknown";
  if (place.to === null || place.to === undefined) return `from ${fmtYear(place.from)}`;
  return `${fmtYear(place.from)} – ${fmtYear(place.to)}`;
};

const typeLabel = (id) => BUILDING_TYPES[id] || id;

const groupLabel = (id) => GROUP_LABEL[id] || id;

const isFocus = (place) => place.layer !== "world";

/* ------------------------------------------------------------------ *
 * label geometry
 *
 * Labels are drawn in map units, so every size below is converted from
 * screen pixels by (unitsPerPixel / zoom). Text is laid out against
 * approximate box widths: exact enough to stop labels colliding, cheap
 * enough to rerun on every zoom step.
 * ------------------------------------------------------------------ */

/**
 * Text is measured, not estimated: a hidden node carries the same font rules
 * as the labels, and each string's advance width is cached in em, so later
 * zooms only multiply. Guessing from character counts was 20% short and let
 * labels overlap in exactly the crowded places that matter.
 */
const widthCache = new Map();
let measurer = null;

function textWidth(text, size, tracking = 0, bold = false) {
  const key = `${bold ? "b" : "n"}|${tracking}|${text}`;
  let em = widthCache.get(key);
  if (em === undefined) {
    if (!measurer) {
      measurer = document.createElementNS("http://www.w3.org/2000/svg", "text");
      measurer.setAttribute("class", "label-measure");
      measurer.setAttribute("visibility", "hidden");
      measurer.setAttribute("aria-hidden", "true");
      measurer.setAttribute("font-size", "100");
      // Baked in rather than left to the stylesheet: a stale cached CSS file
      // would otherwise measure a serif font and misplace every label.
      measurer.setAttribute(
        "font-family",
        'ui-sans-serif, -apple-system, system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      );
      svg.appendChild(measurer);
    }
    measurer.setAttribute("font-weight", bold ? "600" : "400");
    measurer.setAttribute("letter-spacing", tracking ? `${tracking}em` : "0");
    measurer.textContent = text;
    em = measurer.getComputedTextLength() / 100;
    if (!em) em = text.length * 0.55; // before layout: a usable fallback
    widthCache.set(key, em);
  }
  return em * size;
}

/** Bounding box of a label drawn at (x, y) with the given baseline anchor. */
function labelBox(x, y, text, size, anchor = "middle", tracking = 0, bold = false) {
  const w = textWidth(text, size, tracking, bold);
  const x0 = anchor === "end" ? x - w : anchor === "start" ? x : x - w / 2;
  return { x0, x1: x0 + w, y0: y - size * 0.78, y1: y + size * 0.24 };
}

/** Visible extent of the map in map units, padded by a few screen pixels. */
function viewBounds(padPx = 24) {
  const k = state.view.k;
  const pad = (padPx * unitsPerPixel()) / k;
  return {
    x0: -state.view.tx / k - pad,
    x1: (360 - state.view.tx) / k + pad,
    y0: -state.view.ty / k - pad,
    y1: (180 - state.view.ty) / k + pad,
  };
}

function inside(box, view) {
  return box.x >= view.x0 && box.x <= view.x1 && box.y >= view.y0 && box.y <= view.y1;
}

function boxWithin(box, view) {
  return box.x0 >= view.x0 && box.x1 <= view.x1 && box.y0 >= view.y0 && box.y1 <= view.y1;
}

function boxHits(box, boxes, pad = 0) {
  for (const b of boxes) {
    if (box.x0 - pad < b.x1 && box.x1 + pad > b.x0 && box.y0 - pad < b.y1 && box.y1 + pad > b.y0) return true;
  }
  return false;
}

/** Kept at a readable size whatever the zoom; capitals lead, minor sites trail. */
function labelPx(place, selected) {
  // Screen pixels, fixed at every zoom: the map moves under the names, the
  // names keep their size.
  const base = selected ? 11.5 : place.kind === "capital" ? 11 : place.kind === "city" ? 10.5 : 9.5;
  return state.view.k < 2 ? base * 0.85 : base;
}

const MAX_LABELS = 90;
let markerBoxes = [];
let realmLabelBoxes = [];
let regionLabelBoxes = [];
let routeLabelBoxes = [];
let legLabelBoxes = [];

/* ------------------------------------------------------------------ *
 * dom
 * ------------------------------------------------------------------ */

const svg = $("#map-svg");
const wrap = $("#map-wrap");
const world = $("#world");
const layers = {
  city: $("#city-plan"),
  graticule: $("#graticule"),
  regions: $("#regions"),
  land: $("#land"),
  kingdoms: $("#kingdoms"),
  realmLabels: $("#realm-labels"),
  hydro: $("#hydro"),
  routes: $("#routes"),
  markers: $("#markers"),
  labels: $("#labels"),
};
const tip = $("#tip");
const detail = $("#detail");
const detailBody = $("#detail-body");

/* ------------------------------------------------------------------ *
 * hover card
 * ------------------------------------------------------------------ */

/** Metadata a visitor needs before deciding to open the entry. */
function tipContent(place) {
  const n = place.buildings.length;
  const named = place.buildings.slice(0, 3).map((building) => building.n).join(" · ");
  return `
    <span class="tip-kicker">${esc(groupLabel(place.group))}${isFocus(place) ? " · focus region" : ""}</span>
    <strong>${esc(place.name)}</strong>
    <span class="tip-range">${esc(rangeText(place))}${place.polity ? ` · ${esc(place.polity)}` : ""}</span>
    <span class="tip-buildings">${
      n ? `${n} recorded structure${n === 1 ? "" : "s"}: ${esc(named)}${n > 3 ? "…" : ""}` : "No individual structures recorded"
    }</span>
    <span class="tip-more">Click to open the entry</span>`;
}

/** Placed from the card's real size, so it never runs off the map. */
function placeTip(clientX, clientY) {
  const rect = wrap.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  let left = clientX - rect.left + 16;
  let top = clientY - rect.top + 16;
  if (left + w > rect.width - 10) left = clientX - rect.left - w - 16;
  if (top + h > rect.height - 10) top = clientY - rect.top - h - 16;
  tip.style.left = `${Math.max(10, left)}px`;
  tip.style.top = `${Math.max(10, top)}px`;
}

/* ------------------------------------------------------------------ *
 * filtering
 * ------------------------------------------------------------------ */

function passesGroup(place) {
  return state.group === "all" || place.group === state.group;
}

function passesYear(place) {
  if (!state.useTime) return true;
  const from = place.from ?? -10000;
  const to = place.to ?? 3000;
  return from <= state.year && state.year <= to;
}

function matchesQuery(place, q) {
  if (!q) return true;
  return [
    place.name,
    ...(place.also || []),
    place.modern,
    place.polity,
    place.summary,
    groupLabel(place.group),
    ...place.buildings.flatMap((b) => [b.n, typeLabel(b.t)]),
  ]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

function visiblePlaces() {
  const q = state.q.trim().toLowerCase();
  return PLACES.filter((p) => passesGroup(p) && passesYear(p) && matchesQuery(p, q));
}

/* ------------------------------------------------------------------ *
 * geometry
 * ------------------------------------------------------------------ */

let geo = null;

/**
 * A ring as map-unit points, unwrapped across the antimeridian.
 *
 * The sharp path, the rounded path and the hit tests all need the same
 * unwrapping, so it lives in one place: a territory that crosses 180° would
 * otherwise be drawn right across the map. Consecutive duplicates are dropped
 * — most rings repeat their first point to close — because a corner with no
 * length is not a corner.
 */
function unwrapRing(ring) {
  // basemap rings are flat [lon, lat, ...]; kingdom rings are [[lon, lat], ...]
  if (Array.isArray(ring[0])) ring = ring.flat();
  const pts = [];
  let offset = 0;
  let prevLon = null;
  for (let i = 0; i < ring.length; i += 2) {
    const lon = ring[i];
    if (prevLon !== null) {
      const delta = lon - prevLon;
      if (delta > 180) offset -= 360;
      else if (delta < -180) offset += 360;
    }
    const x = lon + offset + 180;
    const y = 90 - ring[i + 1];
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) > 1e-6) pts.push({ x, y });
    prevLon = lon;
  }
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (pts.length > 2 && Math.hypot(first.x - last.x, first.y - last.y) < 1e-6) pts.pop();
  return pts;
}

/** A ring as a closed path, plus the x extent it occupies on the map. */
function ringInfo(ring) {
  const pts = unwrapRing(ring);
  let d = "";
  let minX = Infinity;
  let maxX = -Infinity;
  for (let i = 0; i < pts.length; i++) {
    const { x, y } = pts[i];
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
  }
  return { d: `${d}Z`, minX, maxX };
}

/**
 * The same ring with every corner cut by a quadratic curve.
 *
 * Each corner consumes `fraction` of its shorter neighbouring edge, so a small
 * territory rounds in proportion rather than collapsing into a blob.
 */
function roundedRingPath(ring, fraction = 0.22) {
  const pts = unwrapRing(ring);
  const n = pts.length;
  if (n < 4) return ringInfo(ring).d;

  let d = "";
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    const inLen = Math.hypot(cur.x - prev.x, cur.y - prev.y);
    const outLen = Math.hypot(next.x - cur.x, next.y - cur.y);
    const r = Math.min(inLen, outLen) * fraction;
    const ax = cur.x + ((prev.x - cur.x) * r) / inLen;
    const ay = cur.y + ((prev.y - cur.y) * r) / inLen;
    const bx = cur.x + ((next.x - cur.x) * r) / outLen;
    const by = cur.y + ((next.y - cur.y) * r) / outLen;
    d +=
      `${i === 0 ? "M" : "L"}${ax.toFixed(2)} ${ay.toFixed(2)}` +
      `Q${cur.x.toFixed(2)} ${cur.y.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)}`;
  }
  return `${d}Z`;
}

/**
 * Any outline — realm, culture area or focus-region extent — drawn sharp or
 * with rounded corners, depending on the one layer toggle.
 */
const outlinePath = (rings) =>
  rings.map((ring) => (state.layers.rounded ? roundedRingPath(ring) : ringInfo(ring).d)).join(" ");

function polylinePath(coords) {
  let offset = 0;
  let prev = null;
  let d = "";
  for (let i = 0; i < coords.length; i += 2) {
    const lon = coords[i];
    if (prev !== null) {
      const delta = lon - prev;
      if (delta > 180) offset -= 360;
      else if (delta < -180) offset += 360;
    }
    d += `${i === 0 ? "M" : "L"}${(lon + offset + 180).toFixed(2)} ${(90 - coords[i + 1]).toFixed(2)}`;
    prev = lon;
  }
  return d;
}

function buildBasemap() {
  if (!geo) return;

  // graticule
  let grate = "";
  for (let lon = -180; lon <= 180; lon += 30) {
    grate += `<path d="M${lon + 180} 0V180" />`;
  }
  for (let lat = -60; lat <= 80; lat += 20) {
    grate += `<path d="M0 ${90 - lat}H360" />`;
  }
  grate += `<path d="M0 90H360" />`;
  layers.graticule.innerHTML = grate;

  // land — duplicate only the rings that touch a map edge, so the seam is filled
  let landHtml = "";
  for (const polygon of geo.land) {
    let minX = Infinity;
    let maxX = -Infinity;
    const paths = polygon.map((ring) => {
      const info = ringInfo(ring);
      minX = Math.min(minX, info.minX);
      maxX = Math.max(maxX, info.maxX);
      return info.d;
    });
    const d = paths.join(" ");
    landHtml += `<path class="coast" d="${d}" />`;
    if (minX < 1 || maxX > 359) {
      landHtml += `<path class="coast" d="${d}" transform="translate(-360 0)" />`;
      landHtml += `<path class="coast" d="${d}" transform="translate(360 0)" />`;
    }
  }
  layers.land.innerHTML = landHtml;

  // lakes
  let lakeHtml = "";
  for (const lake of geo.lakes) {
    for (const ring of lake.c) {
      lakeHtml += `<path class="lake" d="${ringInfo(ring).d}" />`;
    }
  }

  // rivers
  let riverHtml = "";
  for (const river of geo.rivers) {
    riverHtml += `<path class="river" d="${polylinePath(river.c)}"><title>${esc(river.n || "river")}</title></path>`;
  }
  layers.hydro.innerHTML = `${lakeHtml}${riverHtml}`;
}

/* ------------------------------------------------------------------ *
 * roads and caravan routes
 * ------------------------------------------------------------------ */

const ROUTE_BY_ID = new Map(ROUTES.map((route) => [route.id, route]));

/**
 * Travel times. A day's stage assumes one night's rest and no night marching:
 * 30 km on foot with a load, 45 km in the saddle — a horse walks at about the
 * same pace as a person but can keep it up for more hours. Couriers with relays
 * did two or three times this; caravans and armies did less.
 */
const WALK_KM_DAY = 30;
const RIDE_KM_DAY = 45;
const MAX_LEG_LABELS = 40;

function haversineKm(a, b) {
  const rad = Math.PI / 180;
  const dLat = (b[1] - a[1]) * rad;
  const dLon = (b[0] - a[0]) * rad;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(s)));
}

const stageDays = (km, rate) => Math.max(1, Math.ceil(km / rate));
const days = (n) => `${n} ${n === 1 ? "day" : "days"}`;

/** One entry per consecutive pair of waypoints in every route. */
const LEGS = ROUTES.flatMap((route) =>
  route.paths.flatMap((path) =>
    path.slice(1).map((to, i) => {
      const from = path[i];
      const km = haversineKm(from, to);
      return { route, from, to, km, walk: stageDays(km, WALK_KM_DAY), ride: stageDays(km, RIDE_KM_DAY) };
    }),
  ),
);

function routeTotals(route) {
  const legs = LEGS.filter((leg) => leg.route === route);
  // A route with branches is measured along its longest branch: adding the
  // passes together would invent a road nobody travelled.
  const km = Math.max(
    ...route.paths.map((path) => path.slice(1).reduce((sum, to, i) => sum + haversineKm(path[i], to), 0)),
  );
  return {
    km: Math.round(km / 10) * 10,
    walk: stageDays(km, WALK_KM_DAY),
    ride: stageDays(km, RIDE_KM_DAY),
    // Every leg, in order, for the tooltip: a fallback for legs too short to
    // carry a number on the map at the current zoom.
    legs: legs.map((leg) => `${leg.walk}/${leg.ride}`).join(", "),
  };
}

/**
 * Density control. Fifty dashed lines at planetary scale read as fuzz, not as a
 * road net, so world view carries the signature corridors only and the
 * provincial roads appear as the map is zoomed. Ranks live in the display, not
 * in the data: a road is a road at every scale, this is only how much of it we
 * can usefully draw at once.
 */
const SIGNATURE_ROUTES = new Set([
  "silk-road", "steppe-route", "royal-road", "uttarapatha", "dakshinapatha",
  "kings-highway", "via-maris", "nile-corridor", "khorasan-road",
  "via-militaris", "via-appia", "via-egnatia", "incense-route",
  "euphrates-road", "lapis-road", "assyrian-trade-road",
]);
const routeRank = (route) => route.rank || (SIGNATURE_ROUTES.has(route.id) ? 1 : 2);
const routeMinZoom = (route) => {
  const rank = routeRank(route);
  return rank === 1 ? 0 : rank === 2 ? 1.7 : 3.1;
};

function routeVisible(route) {
  return state.year >= route.from && state.year <= route.to;
}

/** In date range and legible at the current zoom. */
function routeShown(route) {
  return routeVisible(route) && state.view.k >= routeMinZoom(route);
}

function buildRoutes() {
  layers.routes.innerHTML =
    ROUTES.map(
      (route) => {
        const totals = routeTotals(route);
        return `
      <g class="route" data-route="${route.id}" style="--route:${route.color}">
        ${route.paths
          .map((path) => {
            const d = polylinePath(path.flat());
            return `<path class="route-casing" d="${d}" /><path class="route-line" d="${d}"><title>${esc(route.name)} · ${esc(rangeText(route))} · ${totals.km} km end to end: ${days(totals.walk)} on foot or ${days(totals.ride)} riding, a night's rest each stage. Legs, days on foot / riding: ${totals.legs}</title></path>`;
          })
          .join("")}
      </g>`;
      },
    ).join("") + `<g id="route-labels"></g><g id="leg-labels"></g>`;
}

/** Widths and dashes are set in map units so the lines stay the same weight on screen. */
function renderRoutes() {
  if (!state.layers.routes) {
    layers.routes.style.display = "none";
    routeLabelBoxes = [];
    legLabelBoxes = [];
    const legs = layers.routes.querySelector("#leg-labels");
    if (legs) legs.innerHTML = "";
    return;
  }
  layers.routes.style.display = "";


  for (const node of layers.routes.querySelectorAll("g.route")) {
    const route = ROUTE_BY_ID.get(node.dataset.route);
    node.style.display = route && routeShown(route) ? "" : "none";
  }

  const hidden = ROUTES.filter((route) => routeVisible(route) && !routeShown(route)).length;
  const note = $("#route-note");
  if (note) {
    note.textContent = hidden
      ? `${hidden} provincial road${hidden === 1 ? "" : "s"} appear as you zoom in`
      : "";
  }

  renderRouteLabels();
}

function renderRouteLabels() {
  const holder = layers.routes.querySelector("#route-labels");
  if (!holder) return;

  const u = unitsPerPixel();
  const k = state.view.k;
  const size = (8.2 * u) / k;
  const view = viewBounds();
  const obstacles = [...realmLabelBoxes, ...regionLabelBoxes];
  const placed = [];
  const out = [];

  // Fewer names at world scale: a label per visible road would bury the map.
  const maxLabels = k < 1.7 ? 6 : 14;
  if (out.length >= maxLabels) {
    layers.routes.querySelector("#route-labels").innerHTML = out.join("");
    return;
  }

  for (const route of ROUTES) {
    if (!routeShown(route)) continue;
    if (out.length >= maxLabels) break;
    const x = route.label[0] + 180;
    const caption = route.name.toUpperCase();
    let y = 90 - route.label[1];
    let box = labelBox(x, y, caption, size, "middle", 0.14);
    // Nudge above or below a kingdom name rather than dropping the route name.
    for (const shift of [-1.8, 1.8, -3.6, 3.6]) {
      if (!boxHits(box, obstacles, size * 0.6)) break;
      y = 90 - route.label[1] + shift * size;
      box = labelBox(x, y, caption, size, "middle", 0.14);
    }
    if (boxHits(box, obstacles, size * 0.6)) continue;
    if (!boxWithin(box, view)) continue;
    obstacles.push(box);
    placed.push(box);
    out.push(
      `<text class="route-label" style="--route:${route.color}" x="${x}" y="${y.toFixed(3)}" font-size="${size.toFixed(3)}" stroke-width="${(size * 0.26).toFixed(3)}">${esc(route.name)}</text>`,
    );
  }
  holder.innerHTML = out.join("");
  routeLabelBoxes = placed;
}

/**
 * Travel times sit beside each leg, not on it, and are placed after the place
 * names so a city is never hidden by a number. They appear once a leg is long
 * enough on screen to hold one.
 */
function renderLegLabels(obstacles, dots = []) {
  const holder = layers.routes.querySelector("#leg-labels");
  if (!holder) return;
  holder.innerHTML = "";
  legLabelBoxes = [];
  if (!state.layers.routes || !state.layers.legs) return;

  const k = state.view.k;
  if (k < 2) return;

  const u = unitsPerPixel();
  const size = (7 * u) / k;
  // No outward pad, and a little inward: a number must stay inside the map,
  // unlike a place name whose edge may run off.
  const raw = viewBounds(0);
  const inset = (8 * u) / k;
  const view = { x0: raw.x0 + inset, x1: raw.x1 - inset, y0: raw.y0 + inset, y1: raw.y1 - inset };
  const blocked = [...obstacles];
  const placed = [];
  const out = [];

  for (const leg of LEGS) {
    if (out.length >= MAX_LEG_LABELS) break;
    if (!routeVisible(leg.route)) continue;

    const x1 = leg.from[0] + 180;
    const y1 = 90 - leg.from[1];
    const x2 = leg.to[0] + 180;
    const y2 = 90 - leg.to[1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (!len || (len * k) / u < 16) continue;

    // Offset to the north side of the leg so the line stays readable.
    let nx = -dy / len;
    let ny = dx / len;
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }
    const text = `${leg.walk}d / ${leg.ride}d`;

    // The leg midpoint is crowded by definition — cities sit on roads — so the
    // number slides along the leg until it finds a clear stretch of its own.
    let spot = null;
    for (const t of [0.5, 0.38, 0.62, 0.27, 0.73, 0.18, 0.82]) {
      const x = x1 + dx * t + nx * size * 1.25;
      const y = y1 + dy * t + ny * size * 1.25;
      const box = labelBox(x, y, text, size, "middle", 0.02);
      if (!boxWithin(box, view)) continue;
      if (boxHits(box, blocked, size * 0.7)) continue;
      // A number must not sit on a city dot and read as that city's.
      if (boxHits(box, dots, size * 1.2)) continue;
      spot = { x, y, box };
      break;
    }
    if (!spot) continue;

    blocked.push(spot.box);
    placed.push(spot.box);
    out.push(
      `<text class="leg-label" x="${spot.x.toFixed(3)}" y="${spot.y.toFixed(3)}" font-size="${size.toFixed(3)}" stroke-width="${(size * 0.3).toFixed(3)}" style="text-anchor:middle"><title>${esc(leg.route.name)}: ${Math.round(leg.km)} km — ${days(leg.walk)} on foot or ${days(leg.ride)} riding, a night's rest each stage</title>${text}</text>`,
    );
  }

  holder.innerHTML = out.join("");
  legLabelBoxes = placed;
}

function buildRegions() {
  layers.regions.innerHTML = FOCUS_REGIONS.map((region) => {
    const d = outlinePath([region.outline]);
    return `
      <g data-region="${region.id}">
        <path class="focus-extent ${region.id === "bactria" ? "is-bactria" : ""}" d="${d}" />
        <text class="focus-label" data-region-label="${region.id}"></text>
      </g>`;
  }).join("");
  renderRegionLabels();
}

/**
 * Region names sit in a fixed place but keep a constant on-screen size: they
 * are only useful at continental scale, so they bow out once the sites fill
 * the view.
 */
function renderRegionLabels() {
  const u = unitsPerPixel();
  const k = state.view.k;
  const size = (9 * u) / k;
  // The names are wider than the regions until the view is fairly close, so
  // they appear with the regional zoom buttons rather than the world view.
  const show = state.layers.regions && k >= 4 && k < 14;
  const view = viewBounds(0);
  const boxes = [];

  for (const region of FOCUS_REGIONS) {
    const node = layers.regions.querySelector(`[data-region-label="${region.id}"]`);
    if (!node) continue;
    if (!show) {
      node.textContent = "";
      continue;
    }
    const x = region.anchor[0] + 180;
    // Realm names have already claimed their places and outrank these
    // caption labels, so nudge up or down past them before giving up.
    const obstacles = [...boxes, ...realmLabelBoxes];
    // The stylesheet uppercases these names; measure the wide glyphs it draws.
    const caption = region.name.toUpperCase();
    let y = 90 - region.anchor[1];
    let box = labelBox(x, y, caption, size, "middle", 0.22);
    for (const shift of [-1.5, 1.5, -3, 3]) {
      if (!boxHits(box, obstacles, size * 0.3)) break;
      y = 90 - region.anchor[1] + shift * size;
      box = labelBox(x, y, caption, size, "middle", 0.22);
    }
    if (boxHits(box, obstacles, size * 0.6) || !boxWithin(box, view)) {
      node.textContent = "";
      continue;
    }
    node.setAttribute("x", x.toFixed(3));
    node.setAttribute("y", y.toFixed(3));
    node.setAttribute("font-size", size.toFixed(3));
    node.setAttribute("stroke-width", (size * 0.3).toFixed(3));
    if (node.textContent !== region.name) node.textContent = region.name;
    boxes.push(box);
  }
  regionLabelBoxes = boxes;
}

/* ------------------------------------------------------------------ *
 * view transform
 * ------------------------------------------------------------------ */

function unitsPerPixel() {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return 1;
  return Math.max(360 / rect.width, 180 / rect.height);
}

let dotsFrame = 0;
let textTimer = 0;

/** Markers are redrawn once per frame, however many wheel events arrive. */
function scheduleDots() {
  if (dotsFrame) return;
  dotsFrame = requestAnimationFrame(() => {
    dotsFrame = 0;
    renderMarkers();
  });
}

/**
 * Names, realm labels and route labels each run a collision check against every
 * other label on the map, which is the most expensive thing a zoom step can do.
 * They wait for the gesture to stop instead of running on every wheel notch;
 * until then the old names simply ride along with the transform.
 */
function scheduleText(delay = 130) {
  clearTimeout(textTimer);
  textTimer = setTimeout(() => {
    textTimer = 0;
    renderRealmLabels();
    renderRegionLabels();
    renderRoutes();
    renderLabels();
  }, delay);
}

/**
 * `mode` is how much of the map to rebuild:
 *   "pan"  move only — nothing is redrawn
 *   "zoom" move, redraw the dots this frame, defer the text
 *   "full" rebuild everything
 */
function applyView(mode = "full") {
  const { k, tx, ty } = state.view;
  world.setAttribute("transform", `translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(4)})`);

  // Basemap strokes are fixed in screen pixels by the stylesheet, so nothing
  // here has to be rewritten as the zoom changes.

  // At city scale the world layers are either a giant flat fill that covers the
  // plan or, in the case of the label and marker passes, enough raster work to
  // stall the renderer. CSS takes them out of the picture in one go.
  svg.classList.toggle("city-mode", k >= CITY_MIN_K);

  // SVG elements have no `hidden` IDL property, so toggle the attribute.
  if (layers.city) {
    const showCity = state.layers.plan && k >= CITY_MIN_K;
    if (showCity) layers.city.removeAttribute("hidden");
    else layers.city.setAttribute("hidden", "");
  }

  syncGazetteer();

  if (mode === "pan") return;
  if (mode === "zoom") {
    scheduleDots();
    scheduleText();
    return;
  }

  renderMarkers();
  renderRealmLabels();
  renderRegionLabels();
  renderRoutes();
  renderLabels();
}

/**
 * Sirkap's plan is stored in metres from its anchor, so it can be projected
 * the same way as every other layer: x = lon + 180, y = 90 - lat.
 */
function renderCityPlan() {
  if (!layers.city) return;
  const { anchor, surveyed, palace } = SIRKAP_PLAN;
  const mPerDegLat = 111320;
  const mPerDegLon = mPerDegLat * Math.cos((anchor.lat * Math.PI) / 180);
  const at = (x, y) =>
    `${(anchor.lon + 180 + x / mPerDegLon).toFixed(6)} ${(90 - anchor.lat - y / mPerDegLat).toFixed(6)}`;
  const rings = (list) =>
    list.map((ring) => `M${ring.map(([x, y]) => at(x, y)).join("L")}Z`).join("");
  layers.city.innerHTML =
    `<path class="city-wall" d="${rings(surveyed)}"></path>` +
    `<path class="city-palace" d="${rings(palace)}"></path>`;
}

function svgPoint(clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  const u = unitsPerPixel();
  const offsetX = (rect.width - 360 / u) / 2;
  const offsetY = (rect.height - 180 / u) / 2;
  return { x: (clientX - rect.left - offsetX) * u, y: (clientY - rect.top - offsetY) * u };
}

/**
 * The point on the map under a screen pixel, with the current pan and scale
 * undone. `zoomAt` works in these world coordinates, so passing it the raw
 * viewBox point from `svgPoint` anchored the zoom correctly only from the
 * untouched world view and let every later zoom slide away from the cursor.
 */
function worldPoint(clientX, clientY) {
  const p = svgPoint(clientX, clientY);
  return { x: (p.x - state.view.tx) / state.view.k, y: (p.y - state.view.ty) / state.view.k };
}

function clampPan() {
  const { k } = state.view;
  const margin = 60;
  state.view.tx = clamp(state.view.tx, 360 - 360 * k - margin, margin);
  state.view.ty = clamp(state.view.ty, 180 - 180 * k - margin, margin);
}

/** World coordinate at the middle of the viewport — what the + / − buttons zoom on. */
function viewCentre() {
  const rect = svg.getBoundingClientRect();
  const u = unitsPerPixel();
  const { k, tx, ty } = state.view;
  const ox = (rect.width - 360 / u) / 2;
  const oy = (rect.height - 180 / u) / 2;
  return { x: ((rect.width / 2 - ox) * u - tx) / k, y: ((rect.height / 2 - oy) * u - ty) / k };
}

/** One wheel notch, one pinch, one key: all arrive here as a factor. */
function wheelFactor(event) {
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
  // A trackpad pinch reaches the page as a ctrl-wheel with tiny deltas, so it
  // needs a much higher rate to move at a usable speed.
  const rate = event.ctrlKey ? 0.012 : 0.0045;
  return Math.exp(-event.deltaY * unit * rate);
}

function zoomAt(factor, point, mode = "full") {
  const k0 = state.view.k;
  const k1 = clamp(k0 * factor, MIN_K, MAX_K);
  if (k1 === k0) return;
  // Keep `point` under the cursor: screen = k * x + t, so t must move by
  // x * (k0 - k1). The old form only held while k0 was 1, which is why zooming
  // drifted sideways at every scale above the world view.
  state.view.tx += point.x * (k0 - k1);
  state.view.ty += point.y * (k0 - k1);
  state.view.k = k1;
  clampPan();
  applyView(mode);
  updateFocusButtons();
}

let flight = 0;
function flyTo(lon, lat, k, focusId) {
  const targetK = clamp(k, MIN_K, MAX_K);
  const target = {
    k: targetK,
    tx: 180 - (lon + 180) * targetK,
    ty: 90 - (90 - lat) * targetK,
  };
  const start = { ...state.view };
  const t0 = performance.now();
  const duration = 460;
  const id = ++flight;

  // A backgrounded tab pauses requestAnimationFrame; jump instead of hanging.
  if (document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    state.view = { ...target };
    if (focusId) state.focus = focusId;
    applyView();
    updateFocusButtons();
    return;
  }

  const finish = () => {
    if (id !== flight) return;
    state.view = { ...target };
    if (focusId) state.focus = focusId;
    applyView();
    updateFocusButtons();
  };

  let done = false;
  const step = (now) => {
    if (id !== flight) return;
    const t = clamp((now - t0) / duration, 0, 1);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    state.view.k = start.k * Math.pow(target.k / start.k, e);
    state.view.tx = start.tx + (target.tx - start.tx) * e;
    state.view.ty = start.ty + (target.ty - start.ty) * e;
    applyView("zoom");
    if (t < 1) requestAnimationFrame(step);
    else {
      done = true;
      finish();
    }
  };
  requestAnimationFrame(step);
  // If animation frames are throttled (a background tab, a paused panel), the
  // flight would otherwise never arrive: land it from a timer as a backstop.
  setTimeout(() => {
    if (!done) finish();
  }, duration + 220);
}

function resetView() {
  flight += 1;
  state.view = { k: 1, tx: 0, ty: 0 };
  state.focus = "world";
  applyView();
  updateFocusButtons();
}

/* ------------------------------------------------------------------ *
 * markers
 * ------------------------------------------------------------------ */

function markerRadius() {
  const u = unitsPerPixel();
  const k = state.view.k;
  // Screen pixels, converted into world units. Fixed, so a pin is exactly the
  // same size at every zoom level instead of growing with the map. Only the
  // world view trims them, where continents carry hundreds of them at once.
  const px = state.selected ? 4.4 : k < 2 ? 3 : 3.4;
  return (px * u) / k;
}

function shapeMarkup(shape, r, stroke) {
  const s = stroke.toFixed(3);
  switch (shape) {
    case "square":
      return `<rect class="shape-fill" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="${r * 0.18}" stroke-width="${s}" />`;
    case "diamond":
      return `<path class="shape-fill" d="M0 ${-r * 1.3}L${r * 1.3} 0L0 ${r * 1.3}L${-r * 1.3} 0Z" stroke-width="${s}" />`;
    case "triangle":
      return `<path class="shape-fill" d="M0 ${-r * 1.25}L${r * 1.15} ${r * 0.85}L${-r * 1.15} ${r * 0.85}Z" stroke-width="${s}" />`;
    case "cross":
      return `<path class="shape-fill" d="M${-r * 0.4} ${-r}H${r * 0.4}V${-r * 0.4}H${r}V${r * 0.4}H${r * 0.4}V${r}H${-r * 0.4}V${r * 0.4}H${-r}V${-r * 0.4}H${-r * 0.4}Z" stroke-width="${s}" />`;
    default:
      return `<circle class="shape-fill" cx="0" cy="0" r="${r}" stroke-width="${s}" />`;
  }
}

function renderMarkers() {
  const places = visiblePlaces();
  const r = markerRadius();
  const u = unitsPerPixel();
  const stroke = Math.max((1.2 * u) / state.view.k, 0.02);
  const hit = Math.max(r * 2, (9 * u) / state.view.k);
  const countSize = (7 * u) / state.view.k;

  layers.markers.innerHTML = places
    .map((place) => {
      const kind = KINDS[place.kind] || KINDS.city;
      const selected = state.selected === place.id;
      const counts =
        state.layers.counts && place.buildings.length
          ? `<text class="marker-count" x="${r + 1.4 * (u / state.view.k)}" y="0" font-size="${countSize.toFixed(3)}" stroke-width="${(countSize * 0.22).toFixed(3)}">${place.buildings.length}</text>`
          : "";
      return `
        <g class="marker ${selected ? "is-selected" : ""}" data-id="${place.id}" data-group="${place.layer}" transform="translate(${place.x.toFixed(3)} ${place.y.toFixed(3)})">
          ${selected ? `<circle class="halo" cx="0" cy="0" r="${r * 2.6}" stroke-width="${(1.1 * u) / state.view.k}" />` : ""}
          ${shapeMarkup(kind.shape, r, stroke)}
          <circle class="hit" cx="0" cy="0" r="${hit}" />
          ${counts}
        </g>`;
    })
    .join("");

  // Occupancy of the markers themselves, so labels never sit on a neighbour.
  markerBoxes = places.map((place) => ({
    x0: place.x - r * 1.15,
    x1: place.x + r * 1.15,
    y0: place.y - r * 1.15,
    y1: place.y + r * 1.15,
  }));

  layers.markers.setAttribute("aria-label", `${places.length} places shown`);
}

function labelCandidates() {
  const places = visiblePlaces();
  return places
    .map((place) => ({
      place,
      weight:
        (state.selected === place.id ? 100 : 0) +
        (isFocus(place) ? 4 : 0) +
        (place.kind === "capital" ? 6 : 0) +
        (place.kind === "city" ? 2 : 0) +
        place.buildings.length / 12,
    }))
    .sort((a, b) => b.weight - a.weight);
}

/**
 * Place names. Each candidate is offered four positions — above, below, right,
 * left — and takes the first that clears the markers, the realm names, the
 * region names and the labels already placed. Priority order decides who gets
 * the good slot; a label that finds no room is dropped rather than stacked.
 */
function renderLabels() {
  if (!state.layers.labels) {
    layers.labels.innerHTML = "";
    const legs = layers.routes.querySelector("#leg-labels");
    if (legs) legs.innerHTML = "";
    legLabelBoxes = [];
    return;
  }
  const u = unitsPerPixel();
  const k = state.view.k;
  const r = markerRadius();
  const view = viewBounds();
  const inView = (place) => inside(place, view);
  // At world scale the dots are three pixels wide and unreadable, so they are
  // not allowed to push names off the map; closer in, every dot is a boundary.
  const captions = [...realmLabelBoxes, ...regionLabelBoxes, ...routeLabelBoxes];
  const dots = k >= 1.5 ? markerBoxes : [];
  const placedBoxes = [];
  const out = [];

  for (const { place, weight } of labelCandidates()) {
    if (out.length >= MAX_LABELS) break;
    const selected = state.selected === place.id;
    if (!selected && !inView(place)) continue;

    // Who is named at this zoom: capitals first, then the focus regions and
    // cities, then every last hamlet once the view is close enough.
    let named;
    if (selected) named = true;
    else if (k >= 6) named = true;
    else if (k >= 2.6) named = isFocus(place) || weight >= 2;
    else if (k >= 1.3) named = isFocus(place) || place.kind === "capital";
    else named = place.kind === "capital";
    if (!named) continue;

    const size = (labelPx(place, selected) * u) / k;
    const gap = size * 0.4;
    const d = r + gap;
    // Four slots tight to the marker, then four pushed out diagonally so a
    // cluster of sites can still name several of its members.
    const variants = [
      { dx: 0, dy: -(d + size * 0.24), anchor: "middle" },
      { dx: 0, dy: d + size * 0.78, anchor: "middle" },
      { dx: d, dy: size * 0.34, anchor: "start" },
      { dx: -d, dy: size * 0.34, anchor: "end" },
      { dx: d * 1.5, dy: -d * 1.1, anchor: "start" },
      { dx: -d * 1.5, dy: -d * 1.1, anchor: "end" },
      { dx: d * 1.5, dy: d * 1.5, anchor: "start" },
      { dx: -d * 1.5, dy: d * 1.5, anchor: "end" },
    ];

    // A selected site is always named; its halo already marks the dot, so it
    // need not dodge its crowded neighbours.
    const obstacles = selected ? [...captions, ...placedBoxes] : [...captions, ...dots, ...placedBoxes];

    let placed = null;
    for (const variant of variants) {
      const x = place.x + variant.dx;
      const y = place.y + variant.dy;
      const box = labelBox(x, y, place.name, size, variant.anchor, 0, place.kind === "capital" || selected);
      if (boxHits(box, obstacles, size * 0.55)) continue;
      if (!boxWithin(box, view)) continue;
      placed = { ...variant, x, y, box };
      break;
    }
    if (!placed) continue;
    placedBoxes.push(placed.box);

    const cls = ["place-label"];
    if (place.kind === "capital") cls.push("is-capital");
    if (selected) cls.push("is-major");
    out.push(
      `<text class="${cls.join(" ")}" data-id="${esc(place.id)}" x="${placed.x.toFixed(3)}" y="${placed.y.toFixed(3)}" style="text-anchor:${placed.anchor}" font-size="${size.toFixed(3)}" stroke-width="${(size * 0.24).toFixed(3)}">${esc(place.name)}</text>`,
    );
  }
  layers.labels.innerHTML = out.join("");
  // Travel times take whatever space the place names left behind.
  renderLegLabels([...captions, ...placedBoxes], dots);
}

/* ------------------------------------------------------------------ *
 * gazetteer layer
 *
 * The downloaded inventories — Pleiades and EAMENA — are far too numerous
 * for SVG nodes (47,243 points), so they are painted on a canvas beneath the
 * labels. They are a separate tier from the atlas's own entries: a dot says
 * where a record is, what it is called and when, and nothing more.
 * ------------------------------------------------------------------ */

let GAZ = null;
let gazGrid = null;
let gazLastDraw = 0;
let gazTimer = 0;
const gazCanvas = $("#gazetteer");
const gazCtx = gazCanvas && gazCanvas.getContext("2d");
const GAZ_CELL = 0.25;

async function loadGazetteer() {
  const note = $("#gaz-note");
  try {
    const res = await fetch("./data/gazetteer.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    GAZ = await res.json();
    gazGrid = new Map();
    for (const point of GAZ.points) {
      const key = `${Math.floor(point[0] / GAZ_CELL)},${Math.floor(point[1] / GAZ_CELL)}`;
      const cell = gazGrid.get(key);
      if (cell) cell.push(point);
      else gazGrid.set(key, [point]);
    }
    if (note) {
      const counts = Object.values(GAZ.sources).map((s) => `${s.name} ${s.records.toLocaleString()}`);
      note.textContent = `Gazetteer: ${counts.join(" · ")}`;
    }
    drawGazetteer(true);
  } catch (err) {
    if (note) note.textContent = "Gazetteer: not loaded";
    console.warn("gazetteer unavailable", err.message);
  }
}

/** Map units to canvas pixels, honouring the letterboxing of the SVG viewBox. */
function gazOrigin() {
  const rect = svg.getBoundingClientRect();
  const u = unitsPerPixel();
  return { rect, u, ox: (rect.width - 360 / u) / 2, oy: (rect.height - 180 / u) / 2 };
}

/** The view the dots were last painted at, so the canvas can be moved by CSS. */
let gazPaint = null;

/**
 * 47,243 dots are far too many to repaint while the map is moving, so during a
 * gesture the already-painted canvas is transformed with the map and the dots
 * are repainted once, crisply, when it settles. Without this the dots visibly
 * slid behind the coastline on every drag.
 */
function syncGazetteer() {
  if (!gazCtx) return;
  const visible = state.layers.gazetteer && state.view.k <= GAZ_MAX_K;
  gazCanvas.style.display = visible ? "" : "none";
  if (!visible) return;
  const { rect, u } = gazOrigin();
  if (
    !gazPaint ||
    Math.abs(gazPaint.u - u) > 1e-9 ||
    Math.abs(gazPaint.w - rect.width) > 0.5 ||
    Math.abs(gazPaint.h - rect.height) > 0.5
  ) {
    scheduleGazetteerRepaint(true);
    return;
  }
  const { k, tx, ty } = state.view;
  const scale = k / gazPaint.k;
  const ox = (rect.width - 360 / u) / 2;
  const oy = (rect.height - 180 / u) / 2;
  const dx = (tx - gazPaint.tx * scale) / u;
  const dy = (ty - gazPaint.ty * scale) / u;
  gazCanvas.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
  gazCanvas.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${scale.toFixed(4)})`;
  scheduleGazetteerRepaint();
}

function scheduleGazetteerRepaint(immediate = false) {
  clearTimeout(gazTimer);
  gazTimer = setTimeout(() => {
    gazTimer = 0;
    drawGazetteer(true);
  }, immediate ? 0 : 140);
}

function drawGazetteer(force = false) {
  if (!gazCtx) return;
  if (state.view.k > GAZ_MAX_K) {
    gazCanvas.style.display = "none";
    return;
  }
  if (!force) {
    scheduleGazetteerRepaint();
    return;
  }
  gazLastDraw = performance.now();
  const { rect, u, ox, oy } = gazOrigin();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(rect.width * dpr);
  const h = Math.round(rect.height * dpr);
  if (gazCanvas.width !== w || gazCanvas.height !== h) {
    gazCanvas.width = w;
    gazCanvas.height = h;
  }
  gazCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  gazCtx.clearRect(0, 0, rect.width, rect.height);
  // The dots are about to be drawn in the current view, so the CSS offset that
  // was carrying the old painting is no longer needed.
  gazCanvas.style.transform = "none";
  gazPaint = null;
  if (!GAZ || !state.layers.gazetteer) return;

  const { k, tx, ty } = state.view;
  const year = state.year;
  const size = k >= 10 ? 2.1 : k >= 3 ? 1.4 : 1;
  // Two sources, told apart by tone rather than hue: Pleiades pale, EAMENA warm-free grey.
  const colours = { p: "rgba(232, 234, 236, 0.45)", e: "rgba(140, 145, 149, 0.75)" };
  let lastTag = null;

  for (const point of GAZ.points) {
    const from = point[2];
    const to = point[3];
    if (from != null && year < from) continue;
    if (to != null && year > to) continue;

    const x = ox + ((point[0] + 180) * k + tx) / u;
    if (x < -2 || x > rect.width + 2) continue;
    const y = oy + ((90 - point[1]) * k + ty) / u;
    if (y < -2 || y > rect.height + 2) continue;

    if (point[6] !== lastTag) {
      gazCtx.fillStyle = colours[point[6]] || "rgba(255, 255, 255, 0.5)";
      lastTag = point[6];
    }
    gazCtx.fillRect(x - size / 2, y - size / 2, size, size);
  }

  gazPaint = { k, tx, ty, u, w: rect.width, h: rect.height };
}

/** Nearest gazetteer record within about nine pixels of the cursor. */
function gazetteerAt(clientX, clientY) {
  if (!GAZ || !gazGrid || !state.layers.gazetteer) return null;
  const { rect, u, ox, oy } = gazOrigin();
  const { k, tx, ty } = state.view;
  const mx = (clientX - rect.left - ox) * u;
  const my = (clientY - rect.top - oy) * u;
  const lon = (mx - tx) / k - 180;
  const lat = 90 - (my - ty) / k;
  const tolerance = (9 * u) / k;
  const span = Math.max(1, Math.ceil(tolerance / GAZ_CELL));
  const ci = Math.floor(lon / GAZ_CELL);
  const cj = Math.floor(lat / GAZ_CELL);
  let best = null;
  let bestDistance = Infinity;

  for (let i = ci - span; i <= ci + span; i += 1) {
    for (let j = cj - span; j <= cj + span; j += 1) {
      const cell = gazGrid.get(`${i},${j}`);
      if (!cell) continue;
      for (const point of cell) {
        const dLon = (point[0] - lon) * Math.cos((lat * Math.PI) / 180);
        const distance = Math.hypot(dLon, point[1] - lat);
        if (distance < bestDistance && distance <= tolerance) {
          bestDistance = distance;
          best = point;
        }
      }
    }
  }
  return best;
}

function gazetteerTip(point) {
  const source = GAZ.sources[point[6]] || { name: "Gazetteer", licence: "" };
  const name = point[4] || "Unnamed heritage place";
  const recordId = point[7] ? `<span class="tip-id">${esc(point[7])}</span>` : "";
  const dates = point[2] != null || point[3] != null
    ? `${point[2] != null ? fmtYear(point[2]) : "?"} – ${point[3] != null ? fmtYear(point[3]) : "?"}`
    : "Date not recorded";
  return `
    <span class="tip-kicker">${esc(source.name)} · gazetteer record</span>
    <strong>${esc(name)}</strong>
    <span class="tip-range">${esc(dates)}${point[5] ? ` · ${esc(point[5])}` : ""}</span>
    ${recordId}
    <span class="tip-buildings">${esc(source.licence)}. A record, not an atlas entry.</span>`;
}

/* ------------------------------------------------------------------ *
 * sidebar
 * ------------------------------------------------------------------ */

function renderGroupChips() {
  const counts = PLACES.reduce((acc, p) => {
    acc[p.group] = (acc[p.group] || 0) + 1;
    return acc;
  }, {});
  $("#group-chips").innerHTML = GROUPS.map(
    (group) => `
      <button type="button" data-group="${group.id}" aria-pressed="${state.group === group.id}">
        ${esc(group.label)}${group.id === "all" ? "" : ` <span class="count">${counts[group.id] || 0}</span>`}
      </button>`,
  ).join("");
}

function sortPlaces(list) {
  return [...list].sort((a, b) => {
    const ga = GROUP_INDEX[a.group] ?? 99;
    const gb = GROUP_INDEX[b.group] ?? 99;
    if (ga !== gb) return ga - gb;
    return a.name.localeCompare(b.name);
  });
}

function renderResults(places) {
  const list = sortPlaces(places);
  $("#result-count").textContent = `${list.length} place${list.length === 1 ? "" : "s"}`;
  if (!list.length) {
    $("#results").innerHTML = `<li class="empty">No place matches these filters. Clear the search or widen the date.</li>`;
    return;
  }
  $("#results").innerHTML = list
    .map(
      (place) => `
      <li>
        <button type="button" data-id="${place.id}" class="${state.selected === place.id ? "is-active" : ""}">
          <span class="dot ${place.layer}"></span>
          <span class="name">
            ${esc(place.name)}
            <small>${esc(groupLabel(place.group))} · ${esc(rangeText(place))}</small>
          </span>
          <span class="n">${place.buildings.length || ""}</span>
        </button>
      </li>`,
    )
    .join("");
}

function renderAll() {
  const places = visiblePlaces();
  renderMarkers();
  renderLabels();
  renderResults(places);
}

/* ------------------------------------------------------------------ *
 * kingdoms & empires
 * ------------------------------------------------------------------ */

/** Coarse footprint of a realm, used only to draw the small ones on top. */
function realmArea(realm) {
  let area = 0;
  for (const ring of realm.outline) {
    let minLon = Infinity;
    let maxLon = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;
    for (const [lon, lat] of ring) {
      minLon = Math.min(minLon, lon);
      maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    }
    area += (maxLon - minLon) * (maxLat - minLat);
  }
  return area;
}

/** A realm is a polity by default; leagues, tribes and cultures are marked. */
const realmKind = (realm) => realm.kind || "polity";
const KIND_LABEL = { polity: "polity", league: "league", tribe: "tribe", culture: "culture" };

function activeRealms() {
  return KINGDOMS.filter(
    (realm) =>
      realm.from <= state.year &&
      state.year <= realm.to &&
      // Switching culture areas off leaves a strictly political map.
      (state.layers.cultures || realmKind(realm) !== "culture"),
  ).sort((a, b) => realmArea(b) - realmArea(a));
}

function renderKingdoms() {
  if (!geo) return;
  const realms = activeRealms();

  if (!state.layers.kingdoms) {
    layers.kingdoms.innerHTML = "";
    layers.realmLabels.innerHTML = "";
  } else {
    layers.kingdoms.innerHTML = realms
      .map(
        (realm) =>
          `<path class="realm${realmKind(realm) === "polity" ? "" : ` is-${realmKind(realm)}`}" style="--realm:${realm.color}" d="${outlinePath(realm.outline)}"><title>${esc(realm.name)} — ${KIND_LABEL[realmKind(realm)]} (${fmtYear(realm.from)} – ${fmtYear(realm.to)})</title></path>`,
      )
      .join("");

    renderRealmLabels(realms);
    renderRegionLabels();
  }

  renderRealmList(realms);
}

/** Realm names: the largest few at world scale, all of them that fit once zoomed in. */
function renderRealmLabels(realms = activeRealms()) {
  if (!state.layers.kingdoms) {
    layers.realmLabels.innerHTML = "";
    realmLabelBoxes = [];
    return;
  }
  const u = unitsPerPixel();
  const k = state.view.k;
  const size = (7.4 * u) / k;
  const largest = new Set(realms.slice(0, 5).map((realm) => realm.id));
  const view = viewBounds(60);
  const boxes = [];
  const out = [];

  for (const realm of realms) {
    if (k < 1.6 && !largest.has(realm.id)) continue;
    const x = realm.at[0] + 180;
    const anchorY = 90 - realm.at[1];
    if (!inside({ x, y: anchorY }, view)) continue;

    // Neighbours on the same latitude (Parthia and Kushan at world scale) are
    // separated by stepping one name above or below the other.
    const caption = realm.name.toUpperCase();
    let y = anchorY;
    let box = labelBox(x, y, caption, size, "middle", 0.16);
    for (const shift of [-1.2, 1.2, -2.4, 2.4]) {
      if (!boxHits(box, boxes, size * 0.45)) break;
      y = anchorY + shift * size;
      box = labelBox(x, y, caption, size, "middle", 0.16);
    }
    if (!boxWithin(box, view)) continue;
    // Realm names win over place names, but not over each other.
    if (boxHits(box, boxes, size * 0.45)) continue;
    boxes.push(box);
    out.push(
      `<text class="realm-label${realmKind(realm) === "culture" ? " is-culture" : ""}" style="--realm:${realm.color}" x="${x}" y="${y.toFixed(3)}" font-size="${size.toFixed(3)}" stroke-width="${(size * 0.26).toFixed(3)}">${esc(realm.name)}</text>`,
    );
  }
  layers.realmLabels.innerHTML = out.join("");
  realmLabelBoxes = boxes;
}

function renderRealmList(realms) {
  const tally = { polity: 0, league: 0, tribe: 0, culture: 0 };
  for (const realm of realms) tally[realmKind(realm)] += 1;
  const parts = [];
  if (tally.polity) parts.push(`${tally.polity} ${tally.polity === 1 ? "polity" : "polities"}`);
  if (tally.league) parts.push(`${tally.league} league${tally.league === 1 ? "" : "s"}`);
  if (tally.tribe) parts.push(`${tally.tribe} tribe${tally.tribe === 1 ? "" : "s"}`);
  if (tally.culture) parts.push(`${tally.culture} culture${tally.culture === 1 ? "" : "s"}`);
  $("#realm-count").textContent = parts.join(" · ") || "none";
  $("#realm-year").textContent = realms.length
    ? `Divided as of ${fmtYear(state.year)}.`
    : `No realm in the atlas is mapped for ${fmtYear(state.year)}.`;
  $("#realms").innerHTML = realms.length
    ? realms
        .map(
          (realm) => `
          <li>
            <button type="button" data-realm="${realm.id}">
              <span class="swatch" style="--sw:${realm.color}"></span>
              <span class="r-name">${esc(realm.name)}</span>
              <small>${esc(fmtYear(realm.from))}–${esc(fmtYear(realm.to))}${
                realmKind(realm) === "polity" ? "" : ` · ${KIND_LABEL[realmKind(realm)]}`
              }</small>
            </button>
          </li>`,
        )
        .join("")
    : `<li class="empty">No realm mapped for this year — try the slider, or the 4th century BCE.</li>`;
}

/* ------------------------------------------------------------------ *
 * detail panel
 * ------------------------------------------------------------------ */

function planMarkup(place) {
  const n = place.buildings.length;
  if (!n) return "";
  const R = 42;
  const dotR = n > 9 ? 9.5 : 11;
  const dots = place.buildings
    .map((building, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      const cx = 66 + Math.cos(a) * R;
      const cy = 66 + Math.sin(a) * R;
      return `
        <circle class="dot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${dotR}" />
        <text x="${cx.toFixed(1)}" y="${(cy + 0.5).toFixed(1)}" font-size="${n > 9 ? 6 : 7}">${i + 1}</text>`;
    })
    .join("");
  return `
    <div class="plan">
      <svg viewBox="0 0 132 132" role="img" aria-label="Schematic circle of ${n} recorded buildings; numbers match the list below.">
        <circle class="ring" cx="66" cy="66" r="${R}" />
        <circle class="ring" cx="66" cy="66" r="${R + 8}" />
        ${dots}
      </svg>
      <p>
        <strong>${n}</strong> recorded structure${n === 1 ? "" : "s"}, numbered to match the list.
        The ring is a reading aid, not a site plan: it says nothing about where each building stood.
      </p>
    </div>`;
}

function renderDetail(place) {
  if (!place) {
    detail.hidden = true;
    return;
  }
  const kind = KINDS[place.kind] || KINDS.city;
  const facts = [
    ["Lived in", rangeText(place)],
    ["Polity", place.polity],
    ["Today", place.modern],
    ["Coordinates", `${Math.abs(place.lat).toFixed(2)}° ${place.lat >= 0 ? "N" : "S"}, ${Math.abs(place.lon).toFixed(2)}° ${place.lon >= 0 ? "E" : "W"}`],
  ];

  const buildings = place.buildings
    .map(
      (building, i) => `
      <li>
        <span class="idx">${i + 1}</span>
        <div>
          <div class="b-name">${esc(building.n)}</div>
          <div class="b-meta"><span class="b-type">${esc(typeLabel(building.t))}</span> · ${esc(fmtYear(building.s))}</div>
          ${building.note ? `<div class="b-note">${esc(building.note)}</div>` : ""}
        </div>
      </li>`,
    )
    .join("");

  detailBody.innerHTML = `
    <p class="kicker ${place.layer}">${esc(groupLabel(place.group))} · ${esc(kind.label)}</p>
    <h2 id="detail-title">${esc(place.name)}</h2>
    ${place.also && place.also.length ? `<p class="also">also ${esc(place.also.join(" · "))}</p>` : ""}
    <p class="summary">${esc(place.summary)}</p>
    <dl class="facts">
      ${facts.map(([term, value]) => `<dt>${esc(term)}</dt><dd>${esc(value)}</dd>`).join("")}
    </dl>
    <div class="badges">
      ${place.unesco ? `<span class="badge unesco">World Heritage</span>` : ""}
      <span class="badge">${place.buildings.length} building${place.buildings.length === 1 ? "" : "s"}</span>
      ${isFocus(place) ? `<span class="badge">Focus region</span>` : ""}
    </div>
    ${planMarkup(place)}
    <h3>Buildings &amp; monuments</h3>
    ${buildings ? `<ol class="buildings">${buildings}</ol>` : `<p class="fine">No individual structures are recorded for this site in the atlas yet.</p>`}
    <div class="detail-actions">
      <button type="button" data-action="zoom">Zoom to site</button>
      ${place.wiki ? `<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(place.wiki.replace(/ /g, "_"))}" target="_blank" rel="noreferrer">Wikipedia ↗</a>` : ""}
    </div>`;

  detail.hidden = false;
  detail.scrollTop = 0;
}

function select(id, options = {}) {
  const place = BY_ID.get(id);
  if (!place) return;
  state.selected = place.id;
  renderDetail(place);
  renderAll();
  if (options.fly) {
    const zoom = isFocus(place) ? 32 : 16;
    flyTo(place.lon, place.lat, Math.max(state.view.k, zoom), state.focus);
  } else if (options.minZoom && state.view.k < 6) {
    flyTo(place.lon, place.lat, 10, state.focus);
  }
}

function clearSelection() {
  state.selected = null;
  detail.hidden = true;
  renderAll();
}

/* ------------------------------------------------------------------ *
 * controls
 * ------------------------------------------------------------------ */

function updateFocusButtons() {
  $$("#focus-buttons button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.view === state.focus));
  });
}

function buildFocusButtons() {
  $("#focus-buttons").innerHTML = Object.entries(VIEWS)
    .map(
      ([id, view]) =>
        `<button type="button" data-view="${id}" aria-pressed="${id === "world"}">${esc(view.label)}</button>`,
    )
    .join("");
}

function updateYearUi() {
  $("#year-label").textContent = fmtYear(state.year);
  const era = ERAS.find((e) => state.year >= e.from && state.year < e.to) || ERAS[ERAS.length - 1];
  $("#era-label").textContent = era.label;
  $("#time-note").textContent = state.useTime
    ? `Kingdoms and places as of ${fmtYear(state.year)}.`
    : `Kingdoms as of ${fmtYear(state.year)}; every place is shown.`;
}

/* ------------------------------------------------------------------ *
 * boot
 * ------------------------------------------------------------------ */

buildFocusButtons();
renderGroupChips();
updateYearUi();

try {
  geo = await fetch("./data/geo.json").then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  });
} catch (error) {
  console.warn("Basemap failed to load:", error);
  $("#map-hint").textContent = "Basemap unavailable — the points are still usable";
}

if (geo) {
  buildBasemap();
  buildRegions();
}

buildRoutes();

$('[data-stat="places"]').textContent = PLACES.length;
$('[data-stat="buildings"]').textContent = TOTAL_BUILDINGS;
$('[data-stat="focus"]').textContent = FOCUS_COUNT;

$("#sources-list").innerHTML = SOURCES.map(
  (source) =>
    `<li>${source.url ? `<a href="${esc(source.url)}" target="_blank" rel="noreferrer">${esc(source.label)}</a>` : esc(source.label)}</li>`,
).join("");

  applyView();
  renderKingdoms();
  renderCityPlan();
  renderAll();
loadGazetteer();

/* --- sidebar events --- */

$("#group-chips").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-group]");
  if (!button) return;
  state.group = button.dataset.group;
  renderGroupChips();
  renderAll();
});

$("#all-regions").addEventListener("click", () => {
  state.group = "all";
  renderGroupChips();
  renderAll();
});

$("#results").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (button) select(button.dataset.id, { fly: true });
});

$("#q").addEventListener("input", (event) => {
  state.q = event.target.value;
  renderAll();
});

$("#year").addEventListener("input", (event) => {
  state.year = Number(event.target.value);
  updateYearUi();
  renderAll();
  renderKingdoms();
  renderRoutes();
  drawGazetteer(true);
});

$("#use-time").addEventListener("change", (event) => {
  state.useTime = event.target.checked;
  updateYearUi();
  renderAll();
});

$$('input[data-layer]').forEach((input) => {
  input.addEventListener("change", () => {
    const key = input.dataset.layer;
    state.layers[key] = input.checked;
    if (key === "rivers") layers.hydro.style.display = input.checked ? "" : "none";
    if (key === "regions") {
      layers.regions.style.display = input.checked ? "" : "none";
      renderRegionLabels();
    }
    if (key === "kingdoms" || key === "cultures") renderKingdoms();
    if (key === "plan") applyView("pan");
    if (key === "rounded") {
      renderKingdoms();
      buildRegions();
    }
    if (key === "legs") renderAll();
    if (key === "gazetteer") drawGazetteer(true);
    if (key === "routes") renderRoutes();
    renderLabels();
    renderMarkers();
  });
});

$("#realms").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-realm]");
  if (!button) return;
  const realm = KINGDOMS.find((r) => r.id === button.dataset.realm);
  if (!realm) return;
  const [lon, lat] = realm.at;
  flyTo(lon, lat, 5.5, state.focus);
});

/* --- map events --- */

$("#focus-buttons").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-view]");
  if (!button) return;
  const view = VIEWS[button.dataset.view];
  if (!view) return;
  flyTo(view.lon, view.lat, view.k, button.dataset.view);
});

$("#zoom-in").addEventListener("click", () => zoomAt(2, viewCentre()));
$("#zoom-out").addEventListener("click", () => zoomAt(0.5, viewCentre()));
$("#zoom-world").addEventListener("click", resetView);

svg.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
    const point = worldPoint(event.clientX, event.clientY);
    zoomAt(wheelFactor(event), point, "zoom");
  },
  { passive: false },
);

let drag = null;
let dragged = false;

/** Two-finger pinch on touch screens; pointer events handle one finger only. */
let pinch = null;
const touchSpan = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
const touchMid = (t) => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });

svg.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 2) return;
    event.preventDefault();
    drag = null;
    pinch = { span: touchSpan(event.touches) };
  },
  { passive: false },
);

svg.addEventListener(
  "touchmove",
  (event) => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const span = touchSpan(event.touches);
    if (pinch.span > 0 && span > 0) {
      const mid = touchMid(event.touches);
      zoomAt(span / pinch.span, worldPoint(mid.x, mid.y), "zoom");
    }
    pinch.span = span;
  },
  { passive: false },
);

svg.addEventListener("touchend", (event) => {
  if (event.touches.length < 2) pinch = null;
});

svg.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  flight += 1;
  drag = { x: event.clientX, y: event.clientY };
  dragged = false;
  panDx = 0;
  panDy = 0;
  svg.classList.add("is-dragging");
  svg.setPointerCapture(event.pointerId);
});

// Pointer events arrive far faster than frames; accumulate them and move the
// map once per frame.
let panFrame = 0;
let panTimer = 0;
let panDx = 0;
let panDy = 0;

/**
 * A frame is the right cadence for a drag, but animation frames stop in a
 * background tab or an occluded panel — there a rAF-only pan looks dead until
 * the mouse is released. Whichever of the two arrives first does the move.
 */
function schedulePan() {
  if (panFrame || panTimer) return;
  panFrame = requestAnimationFrame(runPan);
  panTimer = setTimeout(runPan, 40);
}

function runPan() {
  if (!panFrame && !panTimer) return;
  cancelAnimationFrame(panFrame);
  clearTimeout(panTimer);
  panFrame = 0;
  panTimer = 0;
  flushPan();
}

function flushPan() {
  if (!panDx && !panDy) return;
  state.view.tx += panDx;
  state.view.ty += panDy;
  panDx = 0;
  panDy = 0;
  clampPan();
  applyView("pan");
}

svg.addEventListener("pointermove", (event) => {
  if (!drag) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (Math.abs(dx) + Math.abs(dy) > 2) dragged = true;
  drag = { x: event.clientX, y: event.clientY };
  const u = unitsPerPixel();
  panDx += dx * u;
  panDy += dy * u;
  schedulePan();
});

const endDrag = (event) => {
  if (!drag) return;
  if (panFrame || panTimer) {
    cancelAnimationFrame(panFrame);
    clearTimeout(panTimer);
    panFrame = 0;
    panTimer = 0;
  }
  flushPan();
  drag = null;
  svg.classList.remove("is-dragging");
  if (event.pointerId !== undefined && svg.hasPointerCapture?.(event.pointerId)) {
    svg.releasePointerCapture(event.pointerId);
  }
};
svg.addEventListener("pointerup", endDrag);
svg.addEventListener("pointercancel", endDrag);

svg.addEventListener("dblclick", (event) => {
  zoomAt(2.4, worldPoint(event.clientX, event.clientY));
});

// On the window, not the svg: the map is not focusable, so shortcuts attached
// to it only worked after clicking a marker.
window.addEventListener("keydown", (event) => {
  const typing = event.target.closest?.("input, textarea, select, [contenteditable]");
  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
  const step = 18 / state.view.k;
  if (event.key === "ArrowLeft") state.view.tx += step * unitsPerPixel();
  else if (event.key === "ArrowRight") state.view.tx -= step * unitsPerPixel();
  else if (event.key === "ArrowUp") state.view.ty += step * unitsPerPixel();
  else if (event.key === "ArrowDown") state.view.ty -= step * unitsPerPixel();
  else if (event.key === "+" || event.key === "=") return zoomAt(2, viewCentre());
  else if (event.key === "-" || event.key === "_") return zoomAt(0.5, viewCentre());
  else if (event.key === "0" || event.key === "Home") return resetView();
  else return;
  event.preventDefault();
  clampPan();
  applyView("pan");
});

/** Both the dot and its name open the entry, and both show the hover card. */
const hotTarget = (event) => event.target.closest(".marker, .place-label");

svg.addEventListener("pointerover", (event) => {
  const target = hotTarget(event);
  if (!target) return;
  const place = BY_ID.get(target.dataset.id);
  if (!place) return;
  tip.dataset.gaz = "";
  tip.innerHTML = tipContent(place);
  tip.hidden = false;
  placeTip(event.clientX, event.clientY);
});

svg.addEventListener("pointermove", (event) => {
  if (tip.hidden) return;
  placeTip(event.clientX, event.clientY);
});

svg.addEventListener("pointerout", (event) => {
  if (hotTarget(event)) tip.hidden = true;
});

/* Gazetteer dots sit on a canvas, so they are found by proximity, not by hit-testing nodes. */
svg.addEventListener("pointermove", (event) => {
  if (drag || hotTarget(event)) return;
  const hit = gazetteerAt(event.clientX, event.clientY);
  if (!hit) {
    if (tip.dataset.gaz === "1") {
      tip.hidden = true;
      tip.dataset.gaz = "";
    }
    return;
  }
  tip.dataset.gaz = "1";
  tip.innerHTML = gazetteerTip(hit);
  tip.hidden = false;
  placeTip(event.clientX, event.clientY);
});

svg.addEventListener("pointerleave", () => {
  if (tip.dataset.gaz === "1") {
    tip.hidden = true;
    tip.dataset.gaz = "";
  }
});

layers.markers.addEventListener("click", (event) => {
  const marker = event.target.closest(".marker");
  if (!marker) return;
  event.stopPropagation();
  select(marker.dataset.id, { minZoom: true });
});

layers.labels.addEventListener("click", (event) => {
  const label = event.target.closest(".place-label");
  if (!label || dragged) return;
  event.stopPropagation();
  tip.hidden = true;
  select(label.dataset.id, { minZoom: true });
});

svg.addEventListener("click", (event) => {
  if (event.target.closest(".marker")) return;
  if (dragged) return;
  clearSelection();
});

$("#detail-close").addEventListener("click", clearSelection);

detailBody.addEventListener("click", (event) => {
  const button = event.target.closest('[data-action="zoom"]');
  if (!button || !state.selected) return;
  const place = BY_ID.get(state.selected);
  if (place) flyTo(place.lon, place.lat, isFocus(place) ? 34 : 18, state.focus);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") clearSelection();
});

new ResizeObserver(() => {
  applyView("full");
  renderRegionLabels();
  renderKingdoms();
  renderRoutes();
  drawGazetteer(true);
}).observe(wrap);
