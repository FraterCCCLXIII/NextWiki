#!/usr/bin/env node
// Extracts the speaking characters of each dramatic text from the Perseus TEI,
// in order of first speech, with a count of speech turns.
//
//   node tools/extract-characters.mjs   ->  corpus/characters.json
//
// English speaker labels are preferred (the translations tag speakers in
// English); the Greek edition is the fallback. Narrative works have no speaker
// markup at all, so they are reported with an empty cast rather than guessed.

import fs from "node:fs/promises";

const RAW = "https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/master/data";
const UA = { "User-Agent": "nextwiki-corpus-ingest/1.0 (https://github.com/barisgit/nextwiki)" };

const PLAYS = [
  ["aeschylus-persians", "Persians", "Aeschylus", "tlg0085/tlg002"],
  ["aeschylus-seven-against-thebes", "Seven Against Thebes", "Aeschylus", "tlg0085/tlg004"],
  ["aeschylus-suppliants", "Suppliants", "Aeschylus", "tlg0085/tlg001"],
  ["aeschylus-agamemnon", "Agamemnon", "Aeschylus", "tlg0085/tlg005"],
  ["aeschylus-libation-bearers", "Libation Bearers", "Aeschylus", "tlg0085/tlg006"],
  ["aeschylus-eumenides", "Eumenides", "Aeschylus", "tlg0085/tlg007"],
  ["aeschylus-prometheus-bound", "Prometheus Bound", "Aeschylus", "tlg0085/tlg003"],
  ["sophocles-ajax", "Ajax", "Sophocles", "tlg0011/tlg003"],
  ["sophocles-antigone", "Antigone", "Sophocles", "tlg0011/tlg002"],
  ["sophocles-trachiniae", "Women of Trachis", "Sophocles", "tlg0011/tlg001"],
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
];

async function get(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) return null;
  const body = await res.text();
  return body.startsWith("404") ? null : body;
}

// Speaker labels are sometimes followed by a stage direction in the same tag,
// and some editions repeat the label for every line of a speech.
function speakersFrom(xml) {
  const raw = [...xml.matchAll(/<speaker[^>]*>([\s\S]*?)<\/speaker>/g)]
    .map((m) => m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const order = [];
  const counts = new Map();
  for (const label of raw) {
    // Collapse "Χορός" / "Χορὸς" style variants and trailing punctuation.
    const name = label.replace(/[·.,;:]+$/g, "").trim();
    if (!counts.has(name)) {
      counts.set(name, 0);
      order.push(name);
    }
    counts.set(name, counts.get(name) + 1);
  }
  return order.map((name) => ({ name, speeches: counts.get(name) }));
}

async function main() {
  const out = [];
  for (const [slug, title, author, dir] of PLAYS) {
    const base = dir.split("/").join(".");
    // The Greek editions label speakers consistently; the English ones split the
    // chorus into (First)/(Second)/… and duplicate roles under variant spellings.
    let cast = [];
    let source = null;
    const grc = await get(`${RAW}/${dir}/${base}.perseus-grc2.xml`);
    if (grc) {
      cast = speakersFrom(grc);
      source = "perseus-grc2 (Greek)";
    }
    if (!cast.length) {
      for (const suffix of ["perseus-eng3", "perseus-eng2", "perseus-eng4", "perseus-eng1"]) {
        const xml = await get(`${RAW}/${dir}/${base}.${suffix}.xml`);
        if (!xml) continue;
        const c = speakersFrom(xml);
        if (c.length) {
          cast = c;
          source = `${suffix} (English)`;
          break;
        }
      }
    }
    out.push({ slug, title, author, source, cast });
    console.log(String(cast.length).padStart(3), title, source ?? "no source");
  }
  await fs.writeFile("corpus/characters.json", JSON.stringify(out, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
