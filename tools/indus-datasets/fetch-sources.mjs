#!/usr/bin/env node
/**
 * Fetch the openly licensed Indus Civilization object records that a script
 * can legitimately take: The Met's collection API (CC0 for public-domain
 * objects) and Wikimedia Commons (per-file licences, recorded per file).
 *
 *   node tools/indus-datasets/fetch-sources.mjs [--only=met,commons,epachayan,mayig,evidence]
 *
 * Writes raw/met.json, raw/commons.json and raw/MANIFEST.json. Nothing here is
 * imported into the wiki. The CISI, ICIT and Mahadevan corpora are not
 * fetched: see SOURCES.md for why and for how they enter instead.
 *
 * Rules the import step must keep:
 *   - a record's licence travels with it, image by image;
 *   - nothing marked non-commercial or "all rights reserved" is re-hosted;
 *   - a seal identifier (CISI, ICIT, excavation number) is only written when a
 *     source states it, never inferred from a resemblance.
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(HERE, "raw");
const UA = "NextWiki-dataset-fetch/0.1 (research; https://github.com)";

const argv = process.argv.slice(2);
const onlyArg = argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.split("=")[1].split(",")) : null;
const want = (id) => !only || only.has(id);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i += 1) {
    const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
    if (res.ok) return res.json();
    if (res.status === 404) return null;
    await sleep(1000 * 2 ** i);
  }
  throw new Error(`GET ${url} failed after ${tries} tries`);
}

// ---------------------------------------------------------------- The Met --

const MET = "https://collectionapi.metmuseum.org/public/collection/v1.1"; // search
const MET_OBJ = "https://collectionapi.metmuseum.org/public/collection/v1/objects";
const MET_TERMS = ["Indus", "Harappan", "Harappa", "Mohenjo-daro", "Chanhu-daro", "Indus seal"];
const INDUS_RE = /indus|harapp|mohenjo|chanhu|lothal|kalibangan|dholavira/i;

async function fetchMet() {
  const ids = new Set();
  for (const q of MET_TERMS) {
    for (let offset = 0; ; offset += 100) {
      const page = await getJson(`${MET}/search?q=${encodeURIComponent(q)}&limit=100&offset=${offset}`);
      const got = page?.objectIDs ?? [];
      got.forEach((id) => ids.add(id));
      if (got.length < 100) break;
    }
  }
  const objects = [];
  for (const id of ids) {
    const o = await getJson(`${MET_OBJ}/${id}`);
    await sleep(80); // the API asks for <= 80 requests per second; stay far under
    if (!o) continue;
    // Match on culture and findspot only: a title match pulls in prints and
    // maps of the Indus river, which are not Indus Civilization objects.
    const haystack = [o.culture, o.period, o.region, o.subregion, o.locale, o.excavation].filter(Boolean).join(" ");
    if (!INDUS_RE.test(haystack)) continue;
    if (o.department && !/Ancient (Near Eastern|West Asian)|Asian Art/i.test(o.department)) continue;
    objects.push({
      source: "met",
      sourceId: String(o.objectID),
      accession: o.accessionNumber,
      title: o.title,
      objectName: o.objectName,
      culture: o.culture,
      period: o.period,
      date: o.objectDate,
      dateBegin: o.objectBeginDate,
      dateEnd: o.objectEndDate,
      medium: o.medium,
      dimensions: o.dimensions,
      findspot: [o.excavation, o.locale, o.subregion, o.region, o.country].filter(Boolean).join(", ") || null,
      creditLine: o.creditLine,
      url: o.objectURL,
      licence: o.isPublicDomain ? "CC0" : "rights reserved",
      images: o.isPublicDomain
        ? [o.primaryImage, ...(o.additionalImages ?? [])].filter(Boolean).map((u) => ({ url: u, licence: "CC0" }))
        : [],
    });
  }
  return objects;
}

// ------------------------------------------------------ Wikimedia Commons --

const COMMONS = "https://commons.wikimedia.org/w/api.php";
const COMMONS_ROOTS = [
  "Category:Indus civilization seals",
  "Category:Indus civilization seal impressions",
  "Category:Indus script tablets",
  "Category:Pashupati seal",
  "Category:Indus Valley cylinder seals",
  "Category:Unicorns on seals of the Indus Valley Civilization",
];
const MAX_DEPTH = 3;

async function categoryMembers(title) {
  const out = [];
  let cont = {};
  do {
    const qs = new URLSearchParams({
      action: "query",
      list: "categorymembers",
      cmtitle: title,
      cmtype: "file|subcat",
      cmlimit: "500",
      format: "json",
      ...cont,
    });
    const d = await getJson(`${COMMONS}?${qs}`);
    out.push(...(d?.query?.categorymembers ?? []));
    cont = d?.continue ?? null;
  } while (cont);
  return out;
}

async function fetchCommons() {
  const files = new Map(); // title -> categories it was reached through
  const seen = new Set();
  const queue = COMMONS_ROOTS.map((t) => [t, 0]);
  while (queue.length) {
    const [cat, depth] = queue.shift();
    if (seen.has(cat)) continue;
    seen.add(cat);
    for (const m of await categoryMembers(cat)) {
      if (m.ns === 14 && depth < MAX_DEPTH) queue.push([m.title, depth + 1]);
      if (m.ns === 6) files.set(m.title, [...(files.get(m.title) ?? []), cat]);
    }
  }

  const titles = [...files.keys()];
  const records = [];
  for (let i = 0; i < titles.length; i += 50) {
    const qs = new URLSearchParams({
      action: "query",
      prop: "imageinfo",
      iiprop: "url|size|mime|extmetadata",
      iiurlwidth: "1024",
      titles: titles.slice(i, i + 50).join("|"),
      format: "json",
    });
    const d = await getJson(`${COMMONS}?${qs}`);
    for (const p of Object.values(d?.query?.pages ?? {})) {
      const ii = p.imageinfo?.[0];
      if (!ii) continue;
      const m = ii.extmetadata ?? {};
      const val = (k) => m[k]?.value?.replace(/<[^>]+>/g, "").trim() || null;
      records.push({
        source: "commons",
        sourceId: p.title,
        title: p.title.replace(/^File:/, ""),
        description: val("ImageDescription"),
        date: val("DateTimeOriginal"),
        artist: val("Artist"),
        credit: val("Credit"),
        licence: val("LicenseShortName"),
        licenceUrl: val("LicenseUrl"),
        attributionRequired: val("AttributionRequired") === "true",
        categories: files.get(p.title),
        url: ii.descriptionurl,
        images: [{ url: ii.url.split("?")[0], thumb: ii.thumburl?.split("?")[0], width: ii.width, height: ii.height, mime: ii.mime, licence: val("LicenseShortName") }],
      });
    }
    await sleep(200);
  }
  return records;
}

// ------------------------------------------------- GitHub transcriptions --
//
// Pinned to a commit so a re-run reproduces the same rows. Bump the sha
// deliberately, and re-check LICENSE-DATA when you do.

const EPACHAYAN = { repo: "epachayan/indus-script", sha: "5c14a01f44296a01256a34e7e5e5e9fd82d9a67f", licence: "CC-BY-4.0" };
const MAYIG = { repo: "mayig/indus-valley-script-corpus", sha: "ad2f1e218a34b8c33c57de0d6cb8d99272765bbb", licence: "MIT" };
const rawUrl = (r, p) => `https://raw.githubusercontent.com/${r.repo}/${r.sha}/${p.split("/").map(encodeURIComponent).join("/")}`;

async function getText(url) {
  for (let i = 0; i < 4; i += 1) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return res.text();
    await sleep(1000 * 2 ** i);
  }
  throw new Error(`GET ${url} failed`);
}

/** Minimal RFC-4180 parser, same behaviour as tools/build-atlas-gazetteer.mjs. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length > 1 || r[0]).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

/** Mackay 1938 and Marshall 1931 seal tables, CC BY 4.0 transcriptions of public-domain reports. */
async function fetchEpachayan() {
  const files = {
    mackay: "outputs/mackay_seal_table.csv",
    marshall: "outputs/marshall_seal_table_transcribed.csv",
    findspots: "outputs/findspots_mackay.csv",
  };
  const out = { source: EPACHAYAN, attribution: 'Nitin Stephen Koshy, "Indus script: seal catalogues and text-structure analysis" (2026), CC BY 4.0' };
  for (const [k, p] of Object.entries(files)) out[k] = parseCsv(await getText(rawUrl(EPACHAYAN, p)));
  return out;
}

/** CISI sign transcriptions (Parpola sign numbers), one JSON file per object. */
async function fetchMayig() {
  const tree = await getJson(`https://api.github.com/repos/${MAYIG.repo}/git/trees/${MAYIG.sha}?recursive=1`);
  const paths = tree.tree.filter((t) => t.type === "blob" && /^corpus\/.+\.json$/.test(t.path)).map((t) => t.path);
  const objects = [];
  for (let i = 0; i < paths.length; i += 16) {
    const batch = await Promise.all(paths.slice(i, i + 16).map(async (p) => ({ path: p, sides: JSON.parse(await getText(rawUrl(MAYIG, p))) })));
    objects.push(...batch);
  }
  return { source: MAYIG, attribution: "Michael Carlson, Indus Valley Script corpus (CISI digitization), MIT", objects };
}

// ------------------------------------------------------ match evidence --
//
// Used only to rank candidate CISI matches for a person to check against the
// printed CISI volumes (tools/build-indus-candidates.ts). Nothing from these
// files is copied into a published record.
//   - indus-website SQL dump: GPL-3.0. Kept in raw/ (git-ignored), never published.
//   - Koshy photo codings: CC BY 4.0, sign counts read from Mackay's plates.

const YAJNADEVAM = { repo: "yajnadevam/indus-website", sha: "2434249618b1e74de3f26d28b90dfde093c3dd94", licence: "GPL-3.0" };

/** Tokenise one INSERT ... VALUES list; quoted strings may hold commas and parentheses. */
function insertRows(sql, table) {
  const start = new RegExp(`INSERT INTO ${table}\\b[^V]*VALUES`).exec(sql);
  if (!start) return [];
  const rows = [];
  let row = [], tok = "", q = null, depth = 0;
  for (let i = start.index + start[0].length; i < sql.length; i += 1) {
    const c = sql[i];
    if (q) {
      if (c === "\\") { tok += sql[i + 1]; i += 1; }
      else if (c === q && sql[i + 1] === q) { tok += q; i += 1; }
      else if (c === q) q = null;
      else tok += c;
    } else if (c === "'" || c === '"') q = c;
    else if (c === "(") { depth += 1; row = []; tok = ""; }
    else if (c === ")") { row.push(tok.trim()); rows.push(row); depth -= 1; tok = ""; }
    else if (c === "," && depth) { row.push(tok.trim()); tok = ""; }
    else if (c === ";" && !depth) break;
    else if (depth) tok += c;
  }
  return rows;
}

async function fetchEvidence() {
  const sql = await getText(rawUrl(YAJNADEVAM, "population-script.sql"));
  const sites = Object.fromEntries(insertRows(sql, "SITE").map((r) => [r[0], r[1]]));
  const icon = Object.fromEntries(insertRows(sql, "ICONOGRAPHY").map((r) => [r[0], r[1]]));
  const signCount = {};
  for (const r of insertRows(sql, "GLYPHSEQUENCE")) signCount[r[0]] = (signCount[r[0]] ?? 0) + 1;
  const num = (x) => (x && x !== "NULL" && Number(x) > 0 ? Number(x) : null);
  const seals = insertRows(sql, "SEAL").map((r) => ({
    cisi: r[3],
    site: sites[r[1]] ?? r[1],
    material: r[2] === "NULL" ? null : r[2],
    museum: r[4] === "NULL" ? null : r[4],
    widthMm: num(r[5]),
    heightMm: num(r[6]),
    thicknessMm: num(r[7]),
    iconography: icon[r[0]] ?? null,
    signCount: signCount[r[0]] ?? 0,
  }));
  const photoCodings = parseCsv(await getText(rawUrl(EPACHAYAN, "transcriptions/mackay1938_plates/photo_codings.csv")));
  return {
    note: "Match evidence only. indus-website data is GPL-3.0: do not copy into published records.",
    sources: [YAJNADEVAM, { ...EPACHAYAN, path: "transcriptions/mackay1938_plates/photo_codings.csv" }],
    seals,
    photoCodings,
  };
}

// -------------------------------------------------------------------- run --

await mkdir(RAW, { recursive: true });
const manifestPath = path.join(RAW, "MANIFEST.json");
const manifest = await readFile(manifestPath, "utf8").then(JSON.parse).catch(() => ({ files: [] }));
manifest.fetchedAt = new Date().toISOString();

const count = (r) => (Array.isArray(r) ? r.length : r.objects?.length ?? r.seals?.length ?? (r.mackay?.length ?? 0) + (r.marshall?.length ?? 0));

for (const [id, fn] of [["met", fetchMet], ["commons", fetchCommons], ["epachayan", fetchEpachayan], ["mayig", fetchMayig], ["evidence", fetchEvidence]]) {
  if (!want(id)) continue;
  process.stdout.write(`${id}: fetching… `);
  const records = await fn();
  const body = JSON.stringify(records, null, 2);
  await writeFile(path.join(RAW, `${id}.json`), body);
  manifest.files = manifest.files.filter((f) => f.source !== id);
  manifest.files.push({
    source: id,
    file: `raw/${id}.json`,
    records: count(records),
    bytes: Buffer.byteLength(body),
    sha256: createHash("sha256").update(body).digest("hex"),
  });
  console.log(`${count(records)} records`);
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2));
