#!/usr/bin/env node
// Rebuilds corpus/ from scratch: Greek and English texts of the tragedy, epic and
// hymnic corpus, plus two OCR'd public-domain translations that exist nowhere else.
//
// One run:  node tools/ingest-perseus.mjs
//
// Sources
//   - PerseusDL/canonical-greekLit  (TEI XML, Greek + some English, CC BY-SA 4.0)
//   - OpenGreekAndLatin/First1KGreek (TEI XML, Greek, CC BY-SA 4.0)
//   - archive.org OCR of public-domain scans (Terry 1899; Seaton 1912)
//
// Output: corpus/<slug>.{grc,eng}.txt, one line per verse line, notes and apparatus
// removed, plus corpus/manifest.json with provenance for every file.

import fs from "node:fs/promises";
import path from "node:path";

const REPOS = {
  perseus: "https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data",
  f1k: "https://raw.githubusercontent.com/OpenGreekAndLatin/First1KGreek/master/data",
};
const OUT = path.resolve("corpus");
const UA = {
  "User-Agent": "nextwiki-corpus-ingest/1.0 (https://github.com/barisgit/nextwiki)",
};

// Edition suffixes as they appear in filenames: <base>.<suffix>.xml
const GREEK = {
  perseus: ["perseus-grc2", "perseus-grc1", "perseus-grc3"],
  f1k: ["1st1K-grc1", "1st1K-grc2"],
};
const ENGLISH = {
  perseus: ["perseus-eng3", "perseus-eng2", "perseus-eng4", "perseus-eng1"],
  f1k: ["1st1K-eng1", "1st1K-eng2"],
};

// [slug, title, author, dir, file-base, repo]
const WORKS = [
  ["aeschylus-suppliants", "Suppliants", "Aeschylus", "tlg0085/tlg001"],
  ["aeschylus-persians", "Persians", "Aeschylus", "tlg0085/tlg002"],
  ["aeschylus-prometheus-bound", "Prometheus Bound", "Aeschylus", "tlg0085/tlg003"],
  ["aeschylus-seven-against-thebes", "Seven Against Thebes", "Aeschylus", "tlg0085/tlg004"],
  ["aeschylus-agamemnon", "Agamemnon", "Aeschylus", "tlg0085/tlg005"],
  ["aeschylus-libation-bearers", "Libation Bearers", "Aeschylus", "tlg0085/tlg006"],
  ["aeschylus-eumenides", "Eumenides", "Aeschylus", "tlg0085/tlg007"],
  ["sophocles-trachiniae", "Women of Trachis", "Sophocles", "tlg0011/tlg001"],
  ["sophocles-antigone", "Antigone", "Sophocles", "tlg0011/tlg002"],
  ["sophocles-ajax", "Ajax", "Sophocles", "tlg0011/tlg003"],
  ["sophocles-oedipus-tyrannus", "Oedipus the King", "Sophocles", "tlg0011/tlg004"],
  ["sophocles-electra", "Electra", "Sophocles", "tlg0011/tlg005"],
  ["sophocles-philoctetes", "Philoctetes", "Sophocles", "tlg0011/tlg006"],
  ["sophocles-oedipus-colonus", "Oedipus at Colonus", "Sophocles", "tlg0011/tlg007"],
  ["euripides-cyclops", "Cyclops", "Euripides", "tlg0006/tlg001"],
  ["euripides-alcestis", "Alcestis", "Euripides", "tlg0006/tlg002"],
  ["euripides-medea", "Medea", "Euripides", "tlg0006/tlg003"],
  ["euripides-heracleidae", "Children of Heracles", "Euripides", "tlg0006/tlg004"],
  ["euripides-hippolytus", "Hippolytus", "Euripides", "tlg0006/tlg005"],
  ["euripides-andromache", "Andromache", "Euripides", "tlg0006/tlg006"],
  ["euripides-hecuba", "Hecuba", "Euripides", "tlg0006/tlg007"],
  ["euripides-suppliants", "Suppliants", "Euripides", "tlg0006/tlg008"],
  ["euripides-heracles", "Heracles", "Euripides", "tlg0006/tlg009"],
  ["euripides-ion", "Ion", "Euripides", "tlg0006/tlg010"],
  ["euripides-trojan-women", "Trojan Women", "Euripides", "tlg0006/tlg011"],
  ["euripides-electra", "Electra", "Euripides", "tlg0006/tlg012"],
  ["euripides-iphigenia-tauris", "Iphigenia in Tauris", "Euripides", "tlg0006/tlg013"],
  ["euripides-helen", "Helen", "Euripides", "tlg0006/tlg014"],
  ["euripides-phoenissae", "Phoenician Women", "Euripides", "tlg0006/tlg015"],
  ["euripides-orestes", "Orestes", "Euripides", "tlg0006/tlg016"],
  ["euripides-bacchae", "Bacchae", "Euripides", "tlg0006/tlg017"],
  ["euripides-iphigenia-aulis", "Iphigenia in Aulis", "Euripides", "tlg0006/tlg018"],
  ["euripides-rhesus", "Rhesus", "Euripides", "tlg0006/tlg019"],
  ["homer-iliad", "Iliad", "Homer", "tlg0012/tlg001"],
  ["homer-odyssey", "Odyssey", "Homer", "tlg0012/tlg002"],
  ["hesiod-theogony", "Theogony", "Hesiod", "tlg0020/tlg001"],
  ["hesiod-works-and-days", "Works and Days", "Hesiod", "tlg0020/tlg002"],
  ["hesiod-shield", "Shield of Heracles", "Hesiod", "tlg0020/tlg003"],
  ["apollonius-argonautica", "Argonautica", "Apollonius of Rhodes", "tlg0001/tlg001"],
  ["nonnus-dionysiaca", "Dionysiaca", "Nonnus of Panopolis", "tlg2045/tlg001"],
  // Tryphiodorus is digitised; Quintus, Nicander, Colluthus, Aratus, Oppian and
  // Musaeus are not: tlg0645 is Justin Martyr, tlg0648 is Onasander, and
  // tlg0657 is Nicander's fragments rather than the Theriaca.
  ["tryphiodorus-sack-of-ilion", "Sack of Ilion", "Tryphiodorus", "tlg0647/tlg001"],
  // Homeric Hymns: 2 is the Hymn to Demeter, catalogued above under its own title
  ["homeric-hymn-demeter", "Homeric Hymn to Demeter", "Homeric Hymns", "tlg0013/tlg002"],
  ...hymns(),
];

function hymns() {
  const titles = {
    "001": "to Dionysus", "003": "to Apollo", "004": "to Hermes", "005": "to Aphrodite",
    "006": "to Aphrodite", "007": "to Dionysus", "008": "to Ares", "009": "to Artemis",
    "010": "to Aphrodite", "011": "to Athena", "012": "to Hera", "013": "to Demeter",
    "014": "to the Mother of the Gods", "015": "to Heracles", "016": "to Asclepius",
    "017": "to the Dioscuri", "018": "to Hermes", "019": "to Pan", "020": "to Hephaestus",
    "021": "to Apollo", "022": "to Poseidon", "023": "to Zeus", "024": "to Hestia",
    "025": "to the Muses and Apollo", "026": "to Dionysus", "027": "to Artemis",
    "028": "to Athena", "029": "to Hestia", "030": "to Earth", "031": "to Helios",
    "032": "to Selene", "033": "to the Dioscuri",
  };
  return Object.entries(titles).map(([n, t]) => [
    `homeric-hymn-${Number(n)}`,
    `Homeric Hymn ${Number(n)} ${t}`,
    "Homeric Hymns",
    `tlg0013/tlg${n}`,
  ]);
}

// OCR extras: fetched, then cleaned by the same rules every run.
const EXTRAS = [
  {
    slug: "sibylline-oracles",
    title: "Sibylline Oracles",
    author: "Jewish and Christian authors (as the Sibyls)",
    language: "eng",
    url: "https://archive.org/download/sibyllineoracles00unse/sibyllineoracles00unse_djvu.txt",
    note:
      "Terry, trans., 1899 (2nd ed.). OCR of the scanned book, public domain; cover plates, running heads and page numbers stripped.",
    startAt: /PREFACE/i,
    dropHeads: [/^\s*\d{0,3}\s*(&|§)?\s*THE SIBYLLINE ORACLES\.?\s*$/i],
    dropGreekLines: false,
  },
  {
    slug: "apollonius-argonautica",
    title: "Argonautica",
    author: "Apollonius of Rhodes",
    language: "eng",
    url: "https://archive.org/download/argonautica00apoluoft/argonautica00apoluoft_djvu.txt",
    note:
      "Seaton, trans., 1912. OCR of a bilingual scan, public domain: facing Greek, front matter, running heads and page numbers removed.",
    startAt: /THE ARGONAUTICA, BOOK I\b/,
    dropHeads: [/^(THE ARGONAUTICA,? BOOK [IVX]+\.?|THE ARGONAUTICA\.?)$/i],
    dropGreekLines: true,
  },
  {
    slug: "orphic-hymnoi",
    title: "Orphic Hymns",
    author: "Orpheus (attributed)",
    language: "grc",
    mode: "wikisource",
    api: "https://el.wikisource.org/w/api.php",
    index: "Ορφικοί ύμνοι",
    url: "https://el.wikisource.org/wiki/Ορφικοί_ύμνοι",
    note: "Greek text of the 87 hymns from the index page and its subpages on Greek Wikisource; page order preserved.",
  },
  {
    slug: "sibylline-oracles",
    title: "Sibylline Oracles (Greek)",
    author: "Jewish and Christian authors (as the Sibyls)",
    language: "grc",
    mode: "wikisource",
    api: "https://el.wikisource.org/w/api.php",
    pages: [
      "Χρησμοί Σιβυλλιακοί/Πρόλογος",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Α",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Β",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Γ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Δ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Ε",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο ΣΤ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Ζ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Η",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Θ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο Ι",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο ΙΑ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο ΙΒ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο ΙΓ",
      "Χρησμοί Σιβυλλιακοί/Βιβλίο ΙΔ",
      "Χρησμοί Σιβυλλιακοί/Αβέβαια",
    ],
    url: "https://el.wikisource.org/wiki/Χρησμοί_Σιβυλλιακοί",
    note: "Greek text of the 14 books and the doubtful fragments, one subpage per book on Greek Wikisource; verse numbers remain inline as published.",
  },
];

function teiToText(xml) {
  const text = xml
    .replace(/<teiHeader[\s\S]*?<\/teiHeader>/g, "")
    .replace(/<note\b[\s\S]*?<\/note>/g, "")
    .replace(/<head\b[\s\S]*?<\/head>/g, "")
    .replace(/<milestone[^>]*>/g, "")
    .replace(/<lb[^>]*>/g, "\n")
    .replace(/<l\b[^>]*>/g, "\n")
    .replace(/<p\b[^>]*>/g, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&");
  return text
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length > 0)
    .join("\n");
}

function cleanOcr(raw, opts) {
  const greek = (s) => (s.match(/[\u0370-\u03FF\u1F00-\u1FFF]/g) || []).length;
  const latin = (s) => (s.match(/[A-Za-z]/g) || []).length;
  let lines = raw
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length > 0 && !/^\d{1,4}$/.test(l));
  const start = lines.findIndex((l) => opts.startAt.test(l));
  if (start > 0) lines = lines.slice(start);
  lines = lines.filter((l) => !opts.dropHeads.some((re) => re.test(l)));
  if (opts.dropGreekLines) lines = lines.filter((l) => greek(l) <= latin(l));
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

async function tryFetch(url) {
  const res = await fetch(url, { redirect: "follow", headers: UA });
  if (!res.ok) return null;
  const body = await res.text();
  if (body.startsWith("404") || body.length < 500) return null;
  return body;
}

async function fetchEdition(repo, dir, base, candidates) {
  for (const c of candidates) {
    const file = `${base}.${c}.xml`;
    const xml = await tryFetch(`${REPOS[repo]}/${dir}/${file}`);
    if (xml) return { file, xml };
  }
  return null;
}

async function ingestWork([slug, title, author, dir, repo = "perseus"]) {
  const base = dir.split("/").join(".");
  const [grc, eng, cts] = await Promise.all([
    fetchEdition(repo, dir, base, GREEK[repo]),
    fetchEdition(repo, dir, base, ENGLISH[repo]),
    tryFetch(`${REPOS[repo]}/${dir}/__cts__.xml`),
  ]);
  // The catalogue title is recorded so a wrong URN is visible in the manifest
  // rather than shipped under the wrong name.
  const ctsTitle = cts?.match(/<ti:title[^>]*>([^<]+)</)?.[1]?.trim() ?? null;
  const entry = { slug, title, author, urn: base, ctsTitle, greek: null, english: null };
  for (const [kind, hit] of [["greek", grc], ["english", eng]]) {
    if (!hit) continue;
    const text = teiToText(hit.xml);
    await fs.writeFile(path.join(OUT, `${slug}.${kind === "greek" ? "grc" : "eng"}.txt`), text + "\n");
    entry[kind] = {
      file: `${slug}.${kind === "greek" ? "grc" : "eng"}.txt`,
      source: `${REPOS[repo]}/${dir}/${hit.file}`,
      lines: text.split("\n").length,
      words: text.split(/\s+/).length,
      bytes: Buffer.byteLength(text),
    };
  }
  return entry;
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<\/?(p|div|li|h[1-6]|tr|table|blockquote)[^>]*>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .split("\n")
    .map((s) => s.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

async function wikisourceText(x) {
  let pages = x.pages;
  if (!pages) {
    const r = await fetch(
      `${x.api}?action=parse&page=${encodeURIComponent(x.index)}&prop=wikitext&format=json&formatversion=2`,
      { headers: UA },
    );
    const j = await r.json();
    const wt = j.parse?.wikitext ?? "";
    const seen = new Set();
    pages = [...wt.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)]
      .map((m) => m[1].trim())
      // Subpages are listed under the monotonic spelling even though the index
      // page title is polytonic, so match on the subpage separator, not the prefix.
      .filter((t) => t.includes("/") && !t.includes(":") && !seen.has(t) && seen.add(t));
  }
  const parts = [];
  for (const t of pages) {
    const u = `${x.api}?action=parse&page=${encodeURIComponent(t)}&prop=text&format=json&formatversion=2`;
    const r = await fetch(u, { headers: UA });
    const body = await r.text();
    let j;
    try {
      j = JSON.parse(body);
    } catch {
      throw new Error(`wikisource non-JSON for "${t}": ${body.slice(0, 80)}`);
    }
    await new Promise((res) => setTimeout(res, 250));
    const txt = htmlToText(j.parse?.text ?? "");
    if (txt) parts.push(txt);
  }
  return parts.length ? parts.join("\n\n") : null;
}

async function ingestExtra(x) {
  let text;
  if (x.mode === "wikisource") {
    text = await wikisourceText(x);
    if (!text) return { slug: x.slug, title: x.title, author: x.author, error: "no pages fetched" };
  } else {
    const res = await fetch(x.url, { redirect: "follow", headers: UA });
    if (!res.ok) return { slug: x.slug, title: x.title, author: x.author, error: `HTTP ${res.status}` };
    text = cleanOcr(await res.text(), x);
  }
  await fs.writeFile(path.join(OUT, `${x.slug}.${x.language}.txt`), text + "\n");
  return {
    slug: x.slug,
    title: x.title,
    author: x.author,
    language: x.language,
    source: x.url,
    note: x.note,
    lines: text.split("\n").length,
    words: text.split(/\s+/).length,
    bytes: Buffer.byteLength(text),
  };
}

async function pool(items, limit, worker) {
  const results = [];
  let i = 0;
  const runners = Array.from({ length: limit }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });

  const works = await pool(WORKS, 6, async (w) => {
    try {
      return await ingestWork(w);
    } catch (err) {
      return { slug: w[0], title: w[1], author: w[2], urn: w[3], error: String(err) };
    }
  });
  const extras = await pool(EXTRAS, 2, ingestExtra);

  const sum = (list, k) => list.reduce((a, e) => a + (e[k] ?? 0), 0);
  const manifest = {
    generatedAt: new Date().toISOString(),
    sources: {
      perseus: { repository: "https://github.com/PerseusDL/canonical-greekLit", license: "CC BY-SA 4.0" },
      first1kgreek: { repository: "https://github.com/OpenGreekAndLatin/First1KGreek", license: "CC BY-SA 4.0" },
      archive: { repository: "https://archive.org", license: "public domain translations, OCR" },
      format:
        "Plain text extracted from TEI XML, one line per verse line, notes and apparatus removed. OCR extras cleaned as described per entry.",
    },
    totals: {
      works: works.length,
      greek: works.filter((w) => w.greek).length,
      english: works.filter((w) => w.english).length,
      greekLines: sum(works.map((w) => w.greek ?? {}), "lines"),
      englishLines: sum(works.map((w) => w.english ?? {}), "lines"),
      bytes: works.reduce((a, w) => a + (w.greek?.bytes ?? 0) + (w.english?.bytes ?? 0), 0),
      extras: extras.length,
      extrasLines: sum(extras, "lines"),
      extrasWords: sum(extras, "words"),
      extrasBytes: sum(extras, "bytes"),
    },
    works,
    extras,
  };
  await fs.writeFile(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));

  console.log(
    JSON.stringify(
      {
        ...manifest.totals,
        missingGreek: works.filter((w) => !w.greek).map((w) => w.slug),
        missingEnglish: works.filter((w) => !w.english).map((w) => w.slug),
        errors: [...works, ...extras].filter((e) => e.error).map((e) => e.slug),
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
