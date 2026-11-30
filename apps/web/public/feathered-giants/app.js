(() => {
  const DATA_URL = "data/giants.json";
  const GROUP_LABEL = {
    "non-avian-dinosaur": "Dinosaur",
    "giant-bird": "Giant bird",
    pterosaur: "Pterosaur",
  };
  const FEATHER_LABEL = {
    direct: "Feathers preserved",
    "quill-knobs": "Quill knobs on bone",
    inferred: "Inferred from relatives",
    pycnofibres: "Hair-like pycnofibres (not feathers)",
  };
  const PX_PER_M = 40;
  const HUMAN_M = 1.75;
  const METRIC_LABEL = { height_m: "standing height", length_m: "body length", wingspan_m: "wingspan" };
  const tagClass = (g) => (g === "non-avian-dinosaur" ? "dino" : g === "pterosaur" ? "ptero" : "bird");

  const state = { items: [], group: "all", region: "", query: "", sort: "length", metric: "height_m" };

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Generic bird silhouette, used when no 2D image file is present yet.
  // Simple group-specific silhouettes, all drawn inside the 240x180 viewBox.
  // Shape is the only thing these show; size is shown by the to-scale bars.
  function silhouette(item) {
    const label = `aria-label="${esc(item.name)} placeholder silhouette"`;
    const ground = `<line x1="20" y1="166" x2="220" y2="166" stroke="var(--border)" stroke-width="2"/>`;
    let shape;
    if (item.group === "pterosaur") {
      shape = `<g fill="${"var(--accent)"}" opacity="0.85">
        <path d="M118 88 L28 52 L40 96 L118 104 Z"/>
        <path d="M122 88 L212 52 L200 96 L122 104 Z"/>
        <ellipse cx="120" cy="100" rx="20" ry="11"/>
        <path d="M134 94 L168 66" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/>
        <path d="M164 62 L192 56 L166 72 Z"/>
        <path d="M112 110 L108 150 M126 110 L130 150" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
      </g>`;
    } else if (item.group === "non-avian-dinosaur") {
      shape = `<g fill="var(--dino)" opacity="0.85">
        <path d="M70 92 Q40 96 22 118" stroke="var(--dino)" stroke-width="12" fill="none" stroke-linecap="round"/>
        <ellipse cx="108" cy="84" rx="42" ry="22" transform="rotate(-12 108 84)"/>
        <path d="M138 74 Q152 50 158 40" stroke="var(--dino)" stroke-width="14" fill="none" stroke-linecap="round"/>
        <ellipse cx="170" cy="36" rx="20" ry="11"/>
        <path d="M100 100 L94 150 M124 100 L130 150" stroke="var(--dino)" stroke-width="9" stroke-linecap="round"/>
        <path d="M86 150 L100 150 M124 150 L138 150" stroke="var(--dino)" stroke-width="5" stroke-linecap="round"/>
      </g>`;
    } else {
      shape = `<g fill="var(--bird)" opacity="0.85">
        <ellipse cx="108" cy="92" rx="50" ry="24" transform="rotate(-8 108 92)"/>
        <path d="M58 90 L26 80 L36 98 Z"/>
        <path d="M144 84 Q156 56 164 44" stroke="var(--bird)" stroke-width="11" fill="none" stroke-linecap="round"/>
        <ellipse cx="172" cy="38" rx="13" ry="10"/>
        <path d="M184 36 L206 42 L184 46 Z"/>
        <path d="M100 110 L96 150 M122 110 L126 150" stroke="var(--bird)" stroke-width="6" stroke-linecap="round"/>
      </g>`;
    }
    return `<svg viewBox="0 0 240 180" role="img" ${label}>${shape}${ground}</svg>`;
  }

  function imageOrPlaceholder(item, cls) {
    const src = esc(item.image);
    const fallback = encodeURIComponent(silhouette(item));
    // onerror swaps in the silhouette when the image file is not there yet.
    return `<img class="${cls}" src="${src}" alt="${esc(item.name)}" loading="lazy"
      onerror="this.outerHTML=decodeURIComponent('${fallback}')">`;
  }

  function fmtSize(item) {
    const parts = [];
    if (item.length_m != null) parts.push(`${item.length_m} m long`);
    if (item.height_m != null) parts.push(`${item.height_m} m tall`);
    if (item.wingspan_m != null) parts.push(`${item.wingspan_m} m wingspan`);
    if (item.mass_kg != null) parts.push(`~${Number(item.mass_kg).toLocaleString()} kg`);
    return parts.join(", ") || "Unknown";
  }

  function fmtAge(item) {
    return item.age_ma != null ? `~${item.age_ma} Ma (${item.period})` : item.period;
  }

  function matches(item) {
    if (state.group !== "all" && item.group !== state.group) return false;
    if (state.region && item.region !== state.region) return false;
    if (state.query) {
      const q = state.query.toLowerCase();
      const hay = [item.name, item.common_name, item.locality, item.country, item.region, item.clade]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function sortItems(list) {
    const by = {
      length: (a, b) => (b.wingspan_m ?? b.length_m ?? b.height_m ?? 0) - (a.wingspan_m ?? a.length_m ?? a.height_m ?? 0),
      mass: (a, b) => (b.mass_kg ?? 0) - (a.mass_kg ?? 0),
      age: (a, b) => (b.age_ma ?? 0) - (a.age_ma ?? 0),
      name: (a, b) => a.name.localeCompare(b.name),
    };
    return [...list].sort(by[state.sort]);
  }

  // Bars at true scale: PX_PER_M pixels per metre, for the chosen measure.
  function renderScale() {
    const metric = state.metric;
    const withValue = state.items
      .filter((i) => i[metric] != null)
      .sort((a, b) => b[metric] - a[metric]);
    const missing = state.items.filter((i) => i[metric] == null).map((i) => i.name);
    const maxPx = Math.max(...withValue.map((i) => i[metric] * PX_PER_M), HUMAN_M * PX_PER_M);
    $("#scale").innerHTML =
      withValue
        .map(
          (i) => `
        <div class="row">
          <div class="name">${esc(i.name)}<small>${esc(i.common_name)}</small></div>
          <div style="display:flex;align-items:center;min-width:${maxPx}px">
            <div class="bar ${tagClass(i.group)}" style="width:${i[metric] * PX_PER_M}px"></div>
            <span class="val">${i[metric]} m</span>
          </div>
        </div>`
        )
        .join("") +
      `<div class="row"><div class="name"><small>Human reference</small></div>
         <div style="display:flex;align-items:center"><div style="width:${HUMAN_M * PX_PER_M}px;height:22px;border:1px dashed var(--text);box-sizing:border-box"></div><span class="val">1.75 m</span></div></div>`;
    $("#scale-missing").textContent = missing.length
      ? `No ${METRIC_LABEL[metric]} recorded for: ${missing.join(", ")}.`
      : "";
  }

  function renderGrid() {
    const list = sortItems(state.items.filter(matches));
    $("#count").textContent = `${list.length} of ${state.items.length} shown`;
    $("#grid").innerHTML = list.length
      ? list
          .map(
            (item) => `
        <button class="card" data-id="${esc(item.id)}" aria-label="Details for ${esc(item.name)}">
          <div class="thumb">${imageOrPlaceholder(item, "")}</div>
          <div class="body">
            <span class="tag ${tagClass(item.group)}">${GROUP_LABEL[item.group]}</span>
            <h3>${esc(item.name)}</h3>
            <div class="sub">${esc(item.common_name)}</div>
            <div class="sub">${esc(item.locality)}, ${esc(item.country)}</div>
            <div class="sub">${esc(fmtSize(item))}</div>
            <div class="sub">${esc(fmtAge(item))}</div>
          </div>
        </button>`
          )
          .join("")
      : `<p class="muted">No matches. Try clearing a filter.</p>`;
    renderMap(list);
  }

  function renderMap(list) {
    const W = 800, H = 400;
    const x = (lon) => ((lon + 180) / 360) * W;
    const y = (lat) => ((90 - lat) / 180) * H;
    let grid = "";
    for (let lon = -180; lon <= 180; lon += 30) grid += `<line class="grid-line" x1="${x(lon)}" y1="0" x2="${x(lon)}" y2="${H}"/>`;
    for (let lat = -90; lat <= 90; lat += 30) grid += `<line class="grid-line" x1="0" y1="${y(lat)}" x2="${W}" y2="${y(lat)}"/>`;
    const pins = list
      .map((item) => {
        const color = item.group === "non-avian-dinosaur" ? "var(--dino)" : "var(--bird)";
        // Labels are hover-only: printed labels overlap where localities cluster.
        return `<g class="pin" data-id="${esc(item.id)}" tabindex="0" role="button" aria-label="${esc(item.name)}">
          <title>${esc(item.name)} (${esc(item.locality)})</title>
          <circle cx="${x(item.lon)}" cy="${y(item.lat)}" r="6" fill="${color}" opacity="0.9"/>
        </g>`;
      })
      .join("");
    $("#map").innerHTML = `<rect width="${W}" height="${H}" fill="var(--bg)" stroke="var(--border)"/>
      ${grid}
      <text class="axis" x="6" y="14">90°N</text><text class="axis" x="6" y="${H - 6}">90°S</text>
      ${pins}`;
  }

  function openDetail(id) {
    const item = state.items.find((i) => i.id === id);
    if (!item) return;
    const rows = [
      ["Group", GROUP_LABEL[item.group]],
      ["Clade", item.clade],
      ["Age", fmtAge(item)],
      ["Region", item.region],
      ["Country", item.country],
      ["Locality", item.locality],
      ["Approx. coordinates", `${item.lat}, ${item.lon}`],
      ["Length", item.length_m != null ? `${item.length_m} m` : "Not applicable / unknown"],
      ["Height", item.height_m != null ? `${item.height_m} m` : "Unknown"],
      ["Mass", item.mass_kg != null ? `~${Number(item.mass_kg).toLocaleString()} kg` : "Unknown"],
      ["Feathering", `${FEATHER_LABEL[item.feathering.level] ?? item.feathering.level}. ${item.feathering.notes}`],
      ["Population", item.population ?? "Not recoverable from fossils"],
      ["Known range", item.range],
      ["Sources", item.sources],
    ];
    $("#detail-body").innerHTML = `
      <div class="hero">${imageOrPlaceholder(item, "")}</div>
      <h2>${esc(item.name)}</h2>
      <div class="sub muted">${esc(item.common_name)}</div>
      <p>${esc(item.description)}</p>
      <table>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>`;
    $("#detail").hidden = false;
    $("#close").focus();
    mountModel(item);
  }

  let disposeViewer = null;

  // Mounts the three.js model for an entry, if one was downloaded.
  async function mountModel(item) {
    const meta = state.models && state.models[item.id];
    if (!meta) return;
    const hero = document.querySelector("#detail-body .hero");
    if (!hero) return;
    hero.innerHTML = `<div class="viewer3d" aria-label="3D model of ${esc(item.name)}"></div>`;
    const el = hero.querySelector(".viewer3d");
    const attr = document.createElement("p");
    attr.className = "attr";
    attr.innerHTML = `3D model: <a href="${esc(meta.source)}" target="_blank" rel="noopener">${esc(meta.name)}</a> by ${esc(meta.author)} (${esc(meta.license)}). Drag to rotate.`;
    hero.insertAdjacentElement("afterend", attr);
    try {
      const { mountViewer } = await import("./viewer.js?v=16");
      if (disposeViewer) disposeViewer();
      disposeViewer = mountViewer(el, meta.file, () => {
        hero.innerHTML = imageOrPlaceholder(item, "");
      });
    } catch (err) {
      hero.innerHTML = imageOrPlaceholder(item, "");
    }
  }

  function closeDetail() {
    if (disposeViewer) {
      disposeViewer();
      disposeViewer = null;
    }
    $("#detail").hidden = true;
  }

  function bind() {
    $("#search").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderGrid();
    });
    $("#region").addEventListener("change", (e) => {
      state.region = e.target.value;
      renderGrid();
    });
    $("#sort").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });
    $("#metric").addEventListener("change", (e) => {
      state.metric = e.target.value;
      renderScale();
    });
    document.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        document.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.group = btn.dataset.group;
        renderGrid();
      })
    );
    $("#grid").addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (card) openDetail(card.dataset.id);
    });
    $("#map").addEventListener("click", (e) => {
      const pin = e.target.closest(".pin");
      if (pin) openDetail(pin.dataset.id);
    });
    $("#map").addEventListener("keydown", (e) => {
      const pin = e.target.closest(".pin");
      if (pin && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openDetail(pin.dataset.id);
      }
    });
    $("#close").addEventListener("click", closeDetail);
    $("#detail").addEventListener("click", (e) => {
      if (e.target.id === "detail") closeDetail();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDetail();
    });
  }

  async function init() {
    try {
      const res = await fetch(DATA_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.items = data.items;
      try {
        const mres = await fetch("models/manifest.json");
        if (mres.ok) state.models = await mres.json();
      } catch (e) {
        state.models = {};
      }
    } catch (err) {
      $("#grid").innerHTML = `<p class="muted">Could not load ${DATA_URL}: ${esc(err.message)}</p>`;
      return;
    }
    const regions = [...new Set(state.items.map((i) => i.region))].sort();
    $("#region").insertAdjacentHTML(
      "beforeend",
      regions.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join("")
    );
    bind();
    renderGrid();
    renderScale();
  }

  init();
})();
