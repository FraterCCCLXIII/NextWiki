import {
  REGIONS,
  SCRIPTS,
  PHONEMES,
  GROUPS,
  ATTRIBUTE_ROWS,
  DOMAIN,
  SOURCES,
  PRESETS,
} from "./data/scripts.js";

/* ------------------------------------------------------------------ *
 * state & helpers
 * ------------------------------------------------------------------ */

const state = {
  selected: new Set(SCRIPTS.map((s) => s.id)),
  group: "all",
  drawerTrigger: null,
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const fmtYear = (year) => (year < 0 ? `${-year} BCE` : `${year} CE`);
const rangeText = (script) =>
  `c. ${fmtYear(script.dates.from)} – ${fmtYear(script.dates.to)}${script.dates.continues ? " →" : ""}`;

const scriptsInPlay = () => SCRIPTS.filter((s) => state.selected.has(s.id));

const regionLabel = (script) =>
  REGIONS.filter((r) => script.regions.includes(r.id))
    .map((r) => r.name)
    .join(" · ");

/* ------------------------------------------------------------------ *
 * hero
 * ------------------------------------------------------------------ */

function renderHero() {
  const from = Math.min(...SCRIPTS.map((s) => s.dates.from));
  const to = Math.max(...SCRIPTS.map((s) => s.dates.to));
  const letters = SCRIPTS.reduce((n, s) => n + Object.keys(s.letters).length, 0);

  $('[data-stat="scripts"]').textContent = SCRIPTS.length;
  $('[data-stat="regions"]').textContent = REGIONS.length;
  $('[data-stat="span"]').textContent = `${fmtYear(from)} – ${fmtYear(to)}`;
  $('[data-stat="letters"]').textContent = letters;

  $("#glyph-band").innerHTML = SCRIPTS.map(
    (s) => `<div class="band-line" style="--accent:${s.color};--font-script:${s.font}">${s.sample}</div>`,
  ).join("");
}

/* ------------------------------------------------------------------ *
 * script cards
 * ------------------------------------------------------------------ */

function renderCards() {
  const grid = $("#script-cards");
  grid.innerHTML = SCRIPTS.map((s) => {
    const on = state.selected.has(s.id);
    return `
      <div class="script-card" role="button" tabindex="0" data-id="${s.id}" aria-pressed="${on}"
           style="--accent:${s.color};--font-script:${s.font}">
        <div class="card-top">
          <span class="tag">${esc(regionLabel(s))}</span>
          <span class="state">${on ? "In comparison" : "Hidden"}</span>
        </div>
        <h3>${esc(s.name)}</h3>
        <p class="native" aria-hidden="true">${esc(s.sample)}</p>
        <p class="summary">${esc(s.summary)}</p>
        <dl class="mini">
          <div><dt>In use</dt><dd>${rangeText(s)}</dd></div>
          <div><dt>Direction</dt><dd>${esc(s.direction)}</dd></div>
          <div><dt>Shape</dt><dd>${esc(s.typeShort)}</dd></div>
        </dl>
      </div>`;
  }).join("");

  const toggle = (card) => {
    const id = card.dataset.id;
    if (state.selected.has(id)) state.selected.delete(id);
    else state.selected.add(id);
    renderCards();
    renderMatrix();
    renderGlyphTable();
    renderStudio();
  };

  $$(".script-card", grid).forEach((card) => {
    card.addEventListener("click", () => toggle(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle(card);
      }
    });
  });
}

/* ------------------------------------------------------------------ *
 * comparison matrix
 * ------------------------------------------------------------------ */

function renderMatrix() {
  const table = $("#matrix");
  const scripts = scriptsInPlay();

  if (!scripts.length) {
    table.innerHTML = `<tbody><tr><td class="table-empty">Choose at least one script above to compare.</td></tr></tbody>`;
    return;
  }

  const head = scripts
    .map(
      (s) => `
      <th scope="col" style="--accent:${s.color}">
        ${esc(s.name)}
        <span class="th-sub">${esc(s.language)}</span>
      </th>`,
    )
    .join("");

  const body = ATTRIBUTE_ROWS.map((row) => {
    const cells = scripts
      .map((s) => {
        const value = s.attrs[row.key];
        return value
          ? `<td>${esc(value)}</td>`
          : `<td class="empty-cell">—</td>`;
      })
      .join("");
    return `<tr><th scope="row">${esc(row.label)}</th>${cells}</tr>`;
  }).join("");

  table.innerHTML = `
    <thead><tr><th scope="col" class="corner">Feature</th>${head}</tr></thead>
    <tbody>${body}</tbody>`;
}

/* ------------------------------------------------------------------ *
 * sound correspondence table
 * ------------------------------------------------------------------ */

function renderFilters() {
  const wrap = $("#sound-filters");
  wrap.innerHTML = GROUPS.map(
    (g) =>
      `<button class="chip" type="button" data-group="${g.id}" aria-pressed="${state.group === g.id}">${esc(
        g.label,
      )}</button>`,
  ).join("");

  $$(".chip", wrap).forEach((chip) => {
    chip.addEventListener("click", () => {
      state.group = chip.dataset.group;
      renderFilters();
      renderGlyphTable();
    });
  });
}

function renderGlyphTable() {
  const table = $("#glyph-table");
  const scripts = scriptsInPlay();

  if (!scripts.length) {
    table.innerHTML = `<tbody><tr><td class="table-empty">Choose at least one script above to compare signs.</td></tr></tbody>`;
    return;
  }

  const rows = PHONEMES.filter((p) => state.group === "all" || p.group === state.group);

  const head = scripts
    .map(
      (s) => `
      <th scope="col" style="--accent:${s.color};--font-script:${s.font}">
        ${esc(s.name)}
        <span class="th-sub">${esc(s.language)}</span>
      </th>`,
    )
    .join("");

  const body = rows
    .map((phoneme) => {
      const cells = scripts
        .map((s) => {
          const letter = s.letters[phoneme.id];
          if (!letter) return `<td><span class="glyph-gap">${esc(s.gapLabel || "—")}</span></td>`;
          return `
            <td>
              <button class="glyph-btn" type="button"
                      style="--font-script:${s.font};--accent:${s.color}"
                      data-script="${s.id}" data-phoneme="${phoneme.id}"
                      aria-label="${esc(s.name)} ${esc(letter.name)} — open letter details">
                <span aria-hidden="true">${letter.glyph}</span>
                ${letter.approx ? '<span class="dot" aria-hidden="true"></span>' : ""}
              </button>
            </td>`;
        })
        .join("");
      return `<tr>
        <th scope="row"><span class="phon">${esc(phoneme.label)}</span><span class="ipa">/${esc(phoneme.ipa)}/</span></th>
        ${cells}
      </tr>`;
    })
    .join("");

  table.innerHTML = `
    <thead><tr><th scope="col" class="corner">Sound</th>${head}</tr></thead>
    <tbody>${body}</tbody>`;

  $$(".glyph-btn", table).forEach((button) => {
    button.addEventListener("click", () => openDrawer(button.dataset.script, button.dataset.phoneme, button));
  });
}

/* ------------------------------------------------------------------ *
 * letter drawer
 * ------------------------------------------------------------------ */

function openDrawer(scriptId, phonemeId, trigger) {
  const script = SCRIPTS.find((s) => s.id === scriptId);
  const phoneme = PHONEMES.find((p) => p.id === phonemeId);
  const letter = script && script.letters[phonemeId];
  if (!script || !phoneme || !letter) return;

  state.drawerTrigger = trigger || null;

  const others = SCRIPTS.filter((s) => s.id !== script.id && s.letters[phonemeId])
    .map(
      (s) => `
      <button class="also-row" type="button" data-script="${s.id}" data-phoneme="${phonemeId}"
              style="--font-script:${s.font}">
        <span class="g" aria-hidden="true">${s.letters[phonemeId].glyph}</span>
        <span>${esc(s.name)} · ${esc(s.letters[phonemeId].name)}</span>
      </button>`,
    )
    .join("");

  $("#drawer-body").innerHTML = `
    <p class="kicker" style="--accent:${script.color}">${esc(script.name)} · ${esc(phoneme.label)}</p>
    <h2 id="drawer-title">${esc(letter.name)}</h2>
    <p class="big-glyph" style="--font-script:${script.font}" aria-hidden="true">${letter.glyph}</p>
    <dl>
      <div><dt>Script</dt><dd>${esc(script.name)} (${esc(regionLabel(script))})</dd></div>
      <div><dt>Sound</dt><dd>${esc(phoneme.label)} &nbsp; <span class="ipa">/${esc(phoneme.ipa)}/</span></dd></div>
      <div><dt>Unicode</dt><dd>${esc(letter.unicode)}</dd></div>
      <div><dt>Match</dt><dd>${letter.approx ? "Nearest letter, not an exact equivalent" : "Direct equivalent"}</dd></div>
    </dl>
    ${letter.note ? `<p class="note">${esc(letter.note)}</p>` : ""}
    ${
      others
        ? `<div class="also"><h3>The same sound elsewhere</h3>${others}</div>`
        : ""
    }`;

  $$("#drawer-body .also-row").forEach((row) => {
    row.addEventListener("click", () => openDrawer(row.dataset.script, row.dataset.phoneme, state.drawerTrigger));
  });

  const drawer = $("#drawer");
  drawer.hidden = false;
  $("#drawer-scrim").hidden = false;
  $("#drawer-close").focus();
}

function closeDrawer() {
  const drawer = $("#drawer");
  if (drawer.hidden) return;
  drawer.hidden = true;
  $("#drawer-scrim").hidden = true;
  if (state.drawerTrigger) state.drawerTrigger.focus();
  state.drawerTrigger = null;
}

/* ------------------------------------------------------------------ *
 * transliteration studio
 * ------------------------------------------------------------------ */

const VOWEL_IDS = new Set(["a", "i", "u", "e", "o"]);
const LONG_KEY = { a: "ā", i: "ī", u: "ū" };
const BASE = {
  a: "a",
  i: "i",
  u: "u",
  e: "e",
  o: "o",
  k: "k",
  g: "g",
  c: "c",
  j: "j",
  t: "t",
  d: "d",
  n: "n",
  p: "p",
  b: "b",
  m: "m",
  y: "y",
  r: "r",
  l: "l",
  v: "v",
  w: "v",
  s: "s",
  h: "h",
  z: "z",
  ṅ: "ṅ",
  ñ: "ñ",
  ṭ: "ṭ",
  ḍ: "ḍ",
  ṇ: "ṇ",
  ś: "ś",
  ṣ: "ṣ",
  ā: "a",
  ī: "i",
  ū: "u",
};
const LONG = new Set(["ā", "ī", "ū"]);
const DIGRAPHS = ["kh", "gh", "ch", "jh", "ṭh", "ḍh", "th", "dh", "ph", "bh"];

function tokenize(raw) {
  const source = raw.toLowerCase().normalize("NFC");
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) {
      tokens.push({ kind: "space" });
      i += 1;
      continue;
    }
    if (/[^a-zāīūṅñṭḍṇśṣ]/.test(ch)) {
      i += 1;
      continue;
    }

    let id = null;
    let length = 1;
    for (const digraph of DIGRAPHS) {
      if (source.startsWith(digraph, i)) {
        id = digraph;
        length = 2;
        break;
      }
    }
    if (!id) id = BASE[ch] || null;
    if (!id) {
      i += length;
      continue;
    }

    tokens.push({
      kind: VOWEL_IDS.has(id) ? "vowel" : "consonant",
      id,
      long: length === 1 && LONG.has(ch),
    });
    i += length;
  }
  return tokens;
}

function renderAbugida(script, tokens) {
  const { signs, independent, virama } = script.render;
  let out = "";
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.kind === "space") {
      out += " ";
      continue;
    }

    if (token.kind === "vowel") {
      const key = token.long ? LONG_KEY[token.id] : token.id;
      out += independent[key] || independent[token.id] || "";
      continue;
    }

    const letter = script.letters[token.id];
    if (!letter) continue;
    out += letter.glyph;

    const next = tokens[i + 1];
    if (next && next.kind === "vowel") {
      const key = next.long ? LONG_KEY[next.id] : next.id;
      out += signs[key] ?? signs[next.id] ?? "";
      i += 1;
    } else {
      out += virama;
    }
  }
  return out;
}

function renderAlphabet(script, tokens) {
  let out = "";
  for (const token of tokens) {
    if (token.kind === "space") {
      out += " ";
      continue;
    }
    const letter = script.letters[token.id];
    if (letter) out += letter.glyph;
  }
  return out;
}

function renderWord(script, tokens) {
  return script.render && script.render.type === "abugida"
    ? renderAbugida(script, tokens)
    : renderAlphabet(script, tokens);
}

const STUDIO_NOTES = {
  abugida: "Consonants carry an inherent -a; a cluster takes the virama.",
  aramaic: "An abjad: only aleph, waw and yodh can carry a vowel.",
  greek: "Long vowels are not distinguished; /u/ is written ου.",
};

function renderStudio() {
  const input = $("#studio-input");
  const tokens = tokenize(input.value);
  const scripts = scriptsInPlay();
  const out = $("#studio-output");

  if (!scripts.length) {
    out.innerHTML = `<p class="table-empty">Choose at least one script above to write with.</p>`;
    return;
  }

  out.innerHTML = scripts
    .map((s) => {
      const text = renderWord(s, tokens);
      const note = s.render ? STUDIO_NOTES.abugida : STUDIO_NOTES[s.id] || "";
      const rtl = s.direction === "Right to left";
      return `
        <article class="studio-card" style="--accent:${s.color};--font-script:${s.font}">
          <header><strong>${esc(s.name)}</strong><span>${esc(rtl ? "← RTL" : "LTR →")}</span></header>
          <p class="rendered ${rtl ? "rlt" : ""}" dir="${rtl ? "rtl" : "ltr"}">${
            text.trim() ? esc(text) : '<span class="none">nothing to write — no letters for this input</span>'
          }</p>
          <p class="studio-note">${esc(note)}</p>
        </article>`;
    })
    .join("");
}

function initStudio() {
  const presets = $("#studio-presets");
  presets.innerHTML = PRESETS.map(
    (word) => `<button class="chip" type="button" data-word="${esc(word)}">${esc(word)}</button>`,
  ).join("");

  $$(".chip", presets).forEach((chip) => {
    chip.addEventListener("click", () => {
      $("#studio-input").value = chip.dataset.word;
      renderStudio();
    });
  });

  $("#studio-input").addEventListener("input", renderStudio);
  renderStudio();
}

/* ------------------------------------------------------------------ *
 * timeline
 * ------------------------------------------------------------------ */

function renderTimeline() {
  const [start, end] = DOMAIN;
  const span = end - start;
  const pct = (year) => ((year - start) / span) * 100;

  const ticks = [-600, -400, -200, 0, 200, 400, 600, 800];

  const lanes = [
    { id: "both", name: "Both regions", sub: "cross-frontier" },
    ...REGIONS.map((r) => ({ id: r.id, name: r.name, sub: r.short })),
  ]
    .map((lane) => ({
      ...lane,
      scripts: SCRIPTS.filter((s) => (s.regions.length > 1 ? "both" : s.regions[0]) === lane.id),
    }))
    .filter((lane) => lane.scripts.length);

  const rows = lanes
    .map(
      (lane) => `
      <div class="tl-region">${esc(lane.name)} <small>${esc(lane.sub)}</small></div>
      ${lane.scripts
        .map((s) => {
          const left = pct(s.dates.from);
          const width = Math.max(pct(s.dates.to) - left, 1.4);
          const label = `${s.name}: ${rangeText(s)}`;
          return `
            <div class="tl-row" style="--accent:${s.color}">
              <span class="tl-name"><i aria-hidden="true"></i>${esc(s.name)}</span>
              <div class="tl-track">
                <div class="tl-bar ${s.dates.continues ? "continues" : ""}"
                     style="left:${left.toFixed(2)}%;width:${width.toFixed(2)}%"
                     title="${esc(label)}">
                  ${width > 19 ? `<span>${esc(rangeText(s))}</span>` : ""}
                </div>
              </div>
            </div>`;
        })
        .join("")}`,
    )
    .join("");

  $("#timeline-chart").innerHTML = `
    <div class="tl-axis-row">
      <span></span>
      <div class="tl-axis" aria-hidden="true">
        ${ticks
          .map(
            (year) =>
              `<span class="tl-tick" style="left:${pct(year).toFixed(2)}%">${year < 0 ? `${-year} BCE` : `${year} CE`}</span>`,
          )
          .join("")}
        <span class="tl-ticks-line"></span>
      </div>
    </div>
    <div class="tl-stack">
      <div class="tl-grid" aria-hidden="true">
        ${ticks.map((year) => `<span style="left:${pct(year).toFixed(2)}%"></span>`).join("")}
      </div>
      ${rows}
    </div>
    <div class="tl-foot">
      <span>Attested use in Gandhāra and Bactria, c. 600 BCE – 800 CE.</span>
      <span>A fading bar means the tradition continued past the frame.</span>
    </div>`;
}

/* ------------------------------------------------------------------ *
 * sources
 * ------------------------------------------------------------------ */

function renderSources() {
  $("#sources-list").innerHTML = SOURCES.map(
    (source) => `
      <li>
        <cite>${esc(source.author)}</cite>
        ${esc(source.title)}. <span>${esc(source.pub)}</span>
        ${source.url ? ` — <a href="${esc(source.url)}" target="_blank" rel="noreferrer">${esc(source.url.replace(/^https?:\/\//, ""))}</a>` : ""}
      </li>`,
  ).join("");
}

/* ------------------------------------------------------------------ *
 * boot
 * ------------------------------------------------------------------ */

renderHero();
renderCards();
renderFilters();
renderMatrix();
renderGlyphTable();
initStudio();
renderTimeline();
renderSources();

$("#drawer-close").addEventListener("click", closeDrawer);
$("#drawer-scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});
