// Eurasian Temples — static page generator.
//
//   node build.mjs
//
// Reads data/temples.json (the single source of truth), data/land.geojson
// (Natural Earth 1:110m land, vendored) and blueprints/*.svg, then writes
// index.html and temples/<slug>.html. No dependencies, no network.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");
const data = JSON.parse(read("data/temples.json"));
const temples = data.temples;
const here = (p) => join(root, p);

/* ------------------------------------------------------------------ helpers */

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const pad = (n) => String(n).padStart(2, "0");

const compass = (lat, lon) => {
  const ns = lat >= 0 ? "N" : "S";
  const ew = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}° ${ns}, ${Math.abs(lon).toFixed(4)}° ${ew}`;
};

/* ------------------------------------------------------------------- locator */

const MAP = { lon0: 2, lon1: 148, lat0: 62, lat1: -12, width: 900, pad: 26 };
const px = (MAP.width - MAP.pad * 2) / (MAP.lon1 - MAP.lon0);
const py = px * 1.06;
const mapInnerH = (MAP.lat0 - MAP.lat1) * py;
const mapH = Math.round(mapInnerH + MAP.pad * 2);
const project = ([lon, lat]) => [
  MAP.pad + (lon - MAP.lon0) * px,
  MAP.pad + (MAP.lat0 - lat) * py,
];

function landPaths() {
  const geo = JSON.parse(read("data/land.geojson"));
  const out = [];

  const ring = (coords) => {
    const pts = coords.map(project);
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const w = Math.max(...xs) - Math.min(...xs);
    const h = Math.max(...ys) - Math.min(...ys);
    if (w < 4 && h < 4) return null; // islets below legibility
    if (Math.max(...xs) < -40 || Math.min(...xs) > MAP.width + 40) return null;
    return (
      pts
        .map(
          ([x, y], i) =>
            `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`,
        )
        .join("") + "Z"
    );
  };

  for (const feature of geo.features) {
    const g = feature.geometry;
    const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    for (const poly of polys) {
      const d = ring(poly[0]);
      if (d) out.push(d);
    }
  }
  return out.join(" ");
}

function locator() {
  const land = landPaths();
  const graticule = [];

  for (let lon = 20; lon < MAP.lon1; lon += 20) {
    const [x] = project([lon, 0]);
    graticule.push(
      `<line x1="${x.toFixed(1)}" y1="${MAP.pad}" x2="${x.toFixed(1)}" y2="${mapH - MAP.pad}"/>`,
      `<text x="${x.toFixed(1)}" y="${mapH - MAP.pad + 13}" text-anchor="middle">${lon}°E</text>`,
    );
  }
  for (let lat = 0; lat < MAP.lat0; lat += 20) {
    const [, y] = project([0, lat]);
    graticule.push(
      `<line x1="${MAP.pad}" y1="${y.toFixed(1)}" x2="${MAP.width - MAP.pad}" y2="${y.toFixed(1)}"/>`,
      `<text x="${MAP.pad - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end">${lat}°N</text>`,
    );
  }
  const [, javaY] = project([0, MAP.lat1 + 4]);
  graticule.push(
    `<text x="${MAP.pad - 7}" y="${(javaY + 3).toFixed(1)}" text-anchor="end">4°S</text>`,
  );
  graticule.push(
    `<line x1="${MAP.pad}" y1="${javaY.toFixed(1)}" x2="${MAP.width - MAP.pad}" y2="${javaY.toFixed(1)}"/>`,
  );

  // Eleusis and Ephesus are 9 px apart at this scale, so labels face outward.
  const labelLeft = new Set(["eleusis", "horyuji"]);

  const pins = temples
    .map((t, i) => {
      const [x, y] = project(t.coordinates);
      const anchor = labelLeft.has(t.slug) ? "end" : "start";
      const dx = anchor === "end" ? -13 : 13;
      return `<a href="temples/${t.slug}.html" class="pin">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/>
        <circle class="core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2"/>
        <text x="${(x + dx).toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="${anchor}" class="pin-name">${esc(t.name)}</text>
        <text x="${x.toFixed(1)}" y="${(y - 13).toFixed(1)}" text-anchor="middle" class="pin-no">${pad(i + 1)}</text>
      </a>`;
    })
    .join("\n");

  return `<svg viewBox="0 0 ${MAP.width} ${mapH}" role="img" aria-label="Locator map of the six temples across Eurasia">
    <style>
      .sea{fill:#0b0d0e}
      .land{fill:#191b1c;stroke:#333738;stroke-width:.7}
      .grat line{stroke:#ffffff;stroke-opacity:.055;stroke-width:.7}
      .grat text{fill:#5d5a53;font:9px ui-monospace,Menlo,monospace;letter-spacing:.06em}
      .pin circle{fill:none;stroke:#bf5a37;stroke-opacity:.55;stroke-width:1}
      .pin .core{fill:#bf5a37;stroke:none}
      .pin .pin-name{fill:#9a9388;font:11px "Helvetica Neue",Arial,sans-serif;letter-spacing:.04em}
      .pin .pin-no{fill:#bf5a37;font:9px ui-monospace,Menlo,monospace}
      .pin:hover .pin-name{fill:#efe6d5}
      .pin:hover .core{fill:#e08a5f}
      .frame{fill:none;stroke:#ffffff;stroke-opacity:.1}
    </style>
    <rect class="sea" width="${MAP.width}" height="${mapH}" rx="2"/>
    <g class="grat">${graticule.join("")}</g>
    <path class="land" d="${land}"/>
    <g>${pins}</g>
    <rect class="frame" x=".5" y=".5" width="${MAP.width - 1}" height="${mapH - 1}"/>
  </svg>`;
}

/* --------------------------------------------------- reconstruction viewport */

// A ghost axonometric of the recorded footprint: the slot where the three.js
// scene will mount. Deliberately abstract — it shows massing, not architecture.
function axo(plan, slug) {
  const [w, d] = plan;
  const scale = 168 / Math.max(w, d);
  const W = w * scale;
  const D = d * scale;
  const c30 = Math.cos(Math.PI / 6);
  const s30 = 0.5;
  const cx = 210;
  const cy = 196;
  const iso = (x, y, z) => [
    cx + (x - y) * c30,
    cy + (x + y) * s30 - z,
  ];
  const tiers = [
    { inset: 0, h: 26 },
    { inset: Math.min(W, D) * 0.12, h: 34 },
    { inset: Math.min(W, D) * 0.26, h: 22 },
  ];

  const parts = [];
  let z = 0;
  for (const [i, tier] of tiers.entries()) {
    const x0 = tier.inset;
    const y0 = tier.inset * (D / W);
    const x1 = W - x0;
    const y1 = D - y0;
    const corners = [
      iso(x0, y0, z),
      iso(x1, y0, z),
      iso(x1, y1, z),
      iso(x0, y1, z),
    ];
    const top = corners.map((_, k) =>
      k === 0
        ? iso(x0, y0, z + tier.h)
        : k === 1
          ? iso(x1, y0, z + tier.h)
          : k === 2
            ? iso(x1, y1, z + tier.h)
            : iso(x0, y1, z + tier.h),
    );
    const poly = (pts, cls) =>
      `<polygon class="${cls}" points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ")}"/>`;

    parts.push(poly(corners, i === 0 ? "accent" : "solid"));
    parts.push(poly(top, "solid"));
    for (let k = 0; k < 4; k++) {
      parts.push(
        `<line class="solid" x1="${corners[k][0].toFixed(1)}" y1="${corners[k][1].toFixed(1)}" x2="${top[k][0].toFixed(1)}" y2="${top[k][1].toFixed(1)}"/>`,
      );
    }
    z += tier.h;
  }

  const baseL = iso(0, 0, 0);
  const baseR = iso(W, D, 0);
  return `<svg class="viewport__axo" viewBox="0 0 420 300" role="img" aria-label="Placeholder axonometric massing for the pending three.js reconstruction">
    ${parts.join("\n    ")}
    <line class="axis" x1="${baseL[0] - 26}" y1="${baseL[1] + 26}" x2="${baseR[0] + 26}" y2="${baseR[1] - 26}"/>
    <text x="210" y="286" text-anchor="middle" fill="rgba(239,230,213,.35)" font-family="ui-monospace,Menlo,monospace" font-size="9" letter-spacing="1">${esc(slug.toUpperCase())} · MASSING GHOST</text>
  </svg>`;
}

/* ------------------------------------------------------------------- pieces */

const glyph = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 20h18L12 3Zm0 4.6L17.6 17H6.4L12 7.6Z" fill="currentColor"/><path d="M12 10.5v3.4M12 15.6v.6" stroke="#0a0a0b" stroke-width="1.1"/></svg>`;

function topbar(prefix, current = "") {
  return `<div class="topbar">
  <div class="topbar__inner">
    <a class="brand" href="${prefix}index.html">${glyph}<span>Eurasian Temples</span></a>
    <nav class="topbar__nav" aria-label="Sections">
      <a href="${prefix}index.html#temples">Temples</a>
      <a href="${prefix}index.html#programme">Reconstruction</a>
      <a href="${prefix}index.html#about">About</a>
    </nav>
  </div>
</div>`;
}

function footer(prefix) {
  return `<footer class="site">
  <div class="wrap" style="display: flex; flex-wrap: wrap; gap: 0.5rem 1.8rem; justify-content: space-between;">
    <span>Eurasian Temples · ${temples.length} records · metadata schema v1</span>
    <span>Plates are interpretive reconstructions, not photographs. Plans are schematic and not to survey.</span>
    <a href="${prefix}index.html">All temples</a>
  </div>
</footer>`;
}

/* -------------------------------------------------------------------- index */

function card(t, i) {
  return `<article class="card">
  <div class="card__plate">
    <a href="temples/${t.slug}.html" aria-label="Read ${esc(t.name)}">
      <img src="assets/${t.plate}" alt="${esc(t.plateCaption)}" width="1184" height="880" loading="${i < 2 ? "eager" : "lazy"}" />
    </a>
    <span class="card__no">${pad(i + 1)}</span>
  </div>
  <div class="card__body">
    <p class="card__kicker">${esc(t.region)}</p>
    <h3><a href="temples/${t.slug}.html">${esc(t.name)}</a></h3>
    <p>${esc(t.blurb)}</p>
    <div class="card__foot">
      <span>${esc(t.era)}</span>
      <a href="temples/${t.slug}.html">Article →</a>
    </div>
  </div>
</article>`;
}

function indexPage() {
  const legend = temples
    .map(
      (t, i) => `<li>
        <a href="temples/${t.slug}.html"><span>${esc(t.name)}</span></a>
        <em>${esc(t.country)}</em>
      </li>`,
    )
    .join("\n");

  const total = temples.length;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Eurasian Temples — image, plan, model</title>
<meta name="description" content="A working atlas of temples across Eurasia: an article, a ground plan and a metadata brief for a three-dimensional reconstruction at each site." />
<link rel="stylesheet" href="assets/site.css" />
</head>
<body>
${topbar("")}

<header class="masthead">
  <div class="wrap">
    <p class="eyebrow">Atlas · ${total} records</p>
    <h1>Eurasian <span>Temples</span></h1>
    <p class="standfirst">${esc(data.intro)}</p>
    <div class="masthead__meta">
      <span>${total} sanctuaries</span>
      <span>Five countries</span>
      <span>c. 9500 BC – AD 1150</span>
      <span>Article · plan · model brief</span>
    </div>
  </div>
</header>

<main>
  <section class="section" id="locator">
    <div class="wrap">
      <div class="section__head">
        <h2>The set</h2>
        <p class="section__note">Positions from site coordinates · plate carrée</p>
      </div>
      <p class="lede">One landmass, eleven thousand years, six buildings that each solved the same problem — how to make a house for something larger than the people who built it. Pick a site from the map or the list; each has its own article, plan and model brief.</p>
      <div class="locator">
        <div class="locator__map">${locator()}</div>
        <div class="locator__legend">
          <p style="margin: 0 0 0.2rem; letter-spacing: 0.16em; text-transform: uppercase; font-size: 0.6rem; color: var(--muted-2);">Selected sites</p>
          <ol>${legend}</ol>
          <p style="margin: 0; line-height: 1.55;">Land drawn from Natural Earth 1:110m. The map is a locator, not a survey.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="temples">
    <div class="wrap">
      <div class="section__head">
        <h2>Temples</h2>
        <p class="section__note">${total} articles · ${total} plans</p>
      </div>
      <div class="cards">
        ${temples.map(card).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section" id="programme">
    <div class="wrap">
      <div class="section__head">
        <h2>Reconstruction programme</h2>
        <p class="section__note">Stage 02 pending</p>
      </div>
      <div class="prose">
        <p>Every article ends at the same place: a viewport with a ghost massing and a written brief. The intent is that each temple page becomes a three.js scene, built from the same record that already drives its metadata table and its plan — so the model is an argument about the evidence, not a decorative extra.</p>
        <p>The brief fixes the things a model needs and a paragraph cannot hold: the footprint in metres, the module that repeats, the axis of approach, the materials, the levels of detail, and the questions that are still open. Anything uncertain is listed as a question rather than modelled as a fact.</p>
      </div>
      <dl class="programme">
        <div>
          <dt>I · RECORD</dt>
          <dd>Coordinates, dates, dedication, typology, dimensions and present state — one JSON record per temple, versioned with the page.</dd>
        </div>
        <div>
          <dt>II · PLAN</dt>
          <dd>A drawn ground plan with a numbered key, at a stated scale and with its own caveats. Schematic: it is an interpretation, not a survey.</dd>
        </div>
        <div>
          <dt>III · MASSING</dt>
          <dd>Footprint and tiers extruded as a ghost axonometric, used to check the brief against the plan before any detail is modelled.</dd>
        </div>
        <div>
          <dt>IV · SCENE</dt>
          <dd>WebGL reconstruction in three.js, with geometry, materials and camera driven by the record. This is the stage still to be built.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="section" id="about">
    <div class="wrap">
      <div class="section__head">
        <h2>About this atlas</h2>
        <p class="section__note">Working prototype</p>
      </div>
      <div class="prose">
        <p>The plates are reconstruction drawings generated for this project, not photographs of the sites as they are today. They describe a plausible state of each building at a chosen moment; the moment is named in the caption. The plans are drawn from published descriptions and dimensions at schematic scale, with the key set out beside each drawing so that every line can be argued with.</p>
        <p>Each article carries its own metadata record: region, coordinates, culture, dates, dedication, typology, ground plan, orientation, present state and heritage status. That record is the contract between the article and the eventual model. When the two disagree, the record wins.</p>
      </div>
    </div>
  </section>
</main>

${footer("")}
<script src="assets/site.js" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------- temple */

function keyList(t) {
  return t.key
    .map(
      (k) => `<div class="keyitem" data-n="${k.n}" tabindex="0">
        <span class="keyitem__n">${pad(k.n)}</span>
        <span><span class="keyitem__label">${esc(k.label)}</span><span class="keyitem__note">${esc(k.note)}</span></span>
      </div>`,
    )
    .join("\n        ");
}

function sections(t) {
  return t.sections
    .map(
      (s, i) => `<h2 class="section-title"><span>${pad(i + 1)}</span>${esc(s.heading)}</h2>
      ${s.body.map((p) => `<p>${esc(p)}</p>`).join("\n      ")}`,
    )
    .join("\n\n      ");
}

function specRows(t) {
  const m = t.model;
  return [
    ["Status", m.status],
    ["Footprint", m.footprint],
    ["Module", m.module],
    ["Axis", m.axis],
    ["Materials", m.materials.join(" · ")],
    ["Levels of detail", m.lod.join(" → ")],
  ]
    .map(
      ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`,
    )
    .join("\n    ");
}

function templePage(t, i) {
  const prev = temples[(i - 1 + temples.length) % temples.length];
  const next = temples[(i + 1) % temples.length];
  const blueprint = read(t.blueprint);
  const specJson = JSON.stringify({
    slug: t.slug,
    name: t.name,
    coordinates: t.coordinates,
    plan: t.model.plan,
    model: t.model,
    blueprint: t.blueprint,
    plate: `assets/${t.plate}`,
  });

  const meta = t.meta
    .map(
      ([k, v]) =>
        `<dt>${esc(k)}</dt><dd${k === "Coordinates" ? ' class="numeric"' : ""}>${esc(v)}</dd>`,
    )
    .join("\n        ");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(t.name)} — Eurasian Temples</title>
<meta name="description" content="${esc(t.summary)}" />
<link rel="stylesheet" href="../assets/site.css" />
</head>
<body>
${topbar("../", t.slug)}

<header class="masthead">
  <div class="wrap">
    <p class="eyebrow">${esc(t.region)} · ${esc(t.culture)} · Record ${pad(i + 1)}/${pad(temples.length)}</p>
    <h1>${esc(t.name)}</h1>
    <p class="standfirst">${esc(t.summary)}</p>
    <div class="masthead__meta">
      <span>${esc(t.era)}</span>
      <span>${esc(t.typology)}</span>
      <span>${esc(compass(t.coordinates[0], t.coordinates[1]))}</span>
      <span>Plan ${pad(i + 1)} · Model ${esc(t.model.status.toLowerCase())}</span>
    </div>
  </div>
</header>

<main class="wrap">
  <div class="article">
    <div class="article__main">
      <figure class="plate">
        <img src="../assets/${t.plate}" alt="${esc(t.plateCaption)}" width="1184" height="880" />
        <figcaption>
          <b>Plate ${pad(i + 1)} · ${esc(t.name)}</b>
          <span>${esc(t.plateCaption)} Reconstruction drawing, not a photograph.</span>
        </figcaption>
      </figure>

      ${sections(t)}

      <h2 class="section-title"><span>Plan</span>Ground plan</h2>
      <div class="blueprint">
        <div class="blueprint__head">
          <span><b>Plan ${pad(i + 1)}</b> · ${esc(t.fullName)}</span>
          <span>Schematic · not a survey · hover a key to trace it</span>
        </div>
        <div class="blueprint__drawing">
${blueprint.trim()}
        </div>
        <div class="blueprint__key">
        ${keyList(t)}
        </div>
      </div>

      <h2 class="section-title"><span>Model</span>Three.js reconstruction</h2>
      <div class="recon" data-slug="${t.slug}">
        <div class="recon__head">
          <span><b>Viewport</b> · reserved for the WebGL scene</span>
          <span class="pill">${esc(t.model.status)}</span>
        </div>
        <div class="viewport" id="scene-${t.slug}">
          <div class="viewport__frame" aria-hidden="true"></div>
          <span class="viewport__tag">SCENE 0${i + 1}</span>
          <span class="viewport__note">no geometry loaded · massing ghost only</span>
          ${axo(t.model.plan, t.slug)}
        </div>
        <dl class="spec">
    ${specRows(t)}
        </dl>
        <div class="open">
          <h3>Open questions for the model</h3>
          <ul>
            ${t.model.openQuestions.map((q) => `<li>${esc(q)}</li>`).join("\n            ")}
          </ul>
        </div>
      </div>

      <p style="margin-top: 2rem; font-family: var(--sans); font-size: 0.72rem; letter-spacing: 0.04em; color: var(--muted-2); max-width: 40rem;">
        The record above is embedded with this page. When the three.js scene is added, it should read
        <code style="font-family: var(--mono); font-size: 0.72rem;">EurasianTemples.spec("${t.slug}")</code>
        rather than restating dimensions in the scene file.
      </p>
    </div>

    <aside class="rail">
      <h2>Metadata</h2>
      <dl>
        ${meta}
      </dl>
      <p style="font-family: var(--sans); font-size: 0.62rem; letter-spacing: 0.06em; color: var(--muted-2); line-height: 1.6; margin: 1.1rem 0 0;">
        Schema v1 · figures approximate · uncertain values are marked in the text and listed as open questions.
      </p>
    </aside>
  </div>
</main>

<nav class="pager" aria-label="Temples">
  <a href="${prev.slug}.html"><span>← Previous · ${pad(((i - 1 + temples.length) % temples.length) + 1)}</span><b>${esc(prev.name)}</b></a>
  <a href="${next.slug}.html"><span>Next · ${pad(((i + 1) % temples.length) + 1)} →</span><b>${esc(next.name)}</b></a>
</nav>

${footer("../")}

<script type="application/json" id="temple-spec">${specJson.replace(/</g, "\\u003c")}</script>
<script src="../assets/site.js" defer></script>
</body>
</html>
`;
}

/* --------------------------------------------------------------------- write */

mkdirSync(here("temples"), { recursive: true });
writeFileSync(here("index.html"), indexPage());

temples.forEach((t, i) => {
  writeFileSync(here(join("temples", `${t.slug}.html`)), templePage(t, i));
});

console.log(
  `built index.html + ${temples.length} temple pages (${temples.map((t) => t.slug).join(", ")})`,
);
