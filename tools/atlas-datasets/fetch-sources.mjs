#!/usr/bin/env node
/**
 * Fetch the open archaeological inventories that sit behind the atlas.
 *
 * The atlas data is hand-written; this script only brings the raw upstream
 * datasets down to disk so they can be inspected before anything is imported.
 * It never writes into apps/web/public/atlas/data.
 *
 *   node tools/atlas-datasets/fetch-sources.mjs [--force] [--only=pleiades,eamena]
 *
 * Each download is recorded in raw/MANIFEST.json with its URL, size, checksum
 * and licence. Files already on disk with the right size are skipped unless
 * --force is passed. Probes of restricted sources are recorded in
 * raw/access-report.json so the blocked routes stay visible.
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, stat, readdir } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const RAW = path.join(HERE, "raw");
const MANIFEST = path.join(RAW, "MANIFEST.json");
const ACCESS = path.join(RAW, "access-report.json");

const argv = process.argv.slice(2);
const force = argv.includes("--force");
const onlyArg = argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? new Set(onlyArg.split("=")[1].split(",").map((s) => s.trim())) : null;

/** The 725 MB photo archive is imagery, not site data: skip it by default. */
const SKIP_PATTERNS = [/Wadi Naqqat_photographs/i, /^eamena-quick-pin/i, /\.jpg$/i, /\.pdf$/i];
const MAX_BYTES = 60 * 1000 * 1000;

const sourcesPath = path.join(HERE, "sources.json");

const log = (...args) => console.log(...args);
const kb = (n) => `${(n / 1e6).toFixed(2)} MB`;

function safeName(name) {
  return name.replace(/\//g, "__").replace(/[^\w.\-]+/g, "_");
}

async function sha256(file) {
  const hash = createHash("sha256");
  const buf = await readFile(file);
  hash.update(buf);
  return hash.digest("hex");
}

async function sizeOf(file) {
  try {
    return (await stat(file)).size;
  } catch {
    return -1;
  }
}

async function download(url, dest, { expectBytes } = {}) {
  const existing = await sizeOf(dest);
  if (!force && existing > 0 && (expectBytes == null || existing === expectBytes)) {
    log(`  = ${path.relative(HERE, dest)} (${kb(existing)}, already present)`);
    return { bytes: existing, skipped: true };
  }

  const res = await fetch(url, { redirect: "follow", headers: { "user-agent": "nextwiki-atlas-datasets/1.0" } });
  if (!res.ok || !res.body) throw new Error(`HTTP ${res.status} for ${url}`);

  const total = Number(res.headers.get("content-length") || 0);
  await mkdir(path.dirname(dest), { recursive: true });
  const tmp = `${dest}.part`;
  await pipeline(Readable.fromWeb(res.body), createWriteStream(tmp));

  const got = await sizeOf(tmp);
  if (total && got !== total) {
    throw new Error(`short read: got ${got} of ${total} bytes from ${url}`);
  }
  const { rename } = await import("node:fs/promises");
  await rename(tmp, dest);
  const bytes = await sizeOf(dest);
  log(`  + ${path.relative(HERE, dest)} (${kb(bytes)})`);
  return { bytes };
}

/* ------------------------------------------------------------------ *
 * access probes
 * ------------------------------------------------------------------ */

async function probe(entry) {
  const url = entry.probe;
  if (!url) {
    log("  no probe URL recorded");
    return { id: entry.id, url: null, status: null, verdict: "no probe URL in sources.json" };
  }
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "nextwiki-atlas-datasets/1.0" } });
    return {
      id: entry.id,
      url,
      status: res.status,
      location: res.headers.get("location") || null,
      verdict:
        res.status >= 200 && res.status < 300
          ? "reachable — check manually whether it returns data or an application shell"
          : res.status >= 300 && res.status < 400
            ? "redirected, almost certainly to a login or locale"
            : "not serving",
    };
  } catch (err) {
    return { id: entry.id, url, status: null, error: String(err.message || err) };
  }
}

/* ------------------------------------------------------------------ *
 * source fetchers
 * ------------------------------------------------------------------ */

async function fetchDirect(entry, manifest) {
  for (const file of entry.files) {
    const dest = path.join(RAW, entry.id, file.name);
    const { bytes, skipped } = await download(file.url, dest);
    manifest.push({
      source: entry.id,
      licence: entry.licence,
      url: file.url,
      path: path.relative(HERE, dest),
      bytes,
      sha256: skipped ? await sha256(dest) : await sha256(dest),
      skipped,
      fetchedAt: new Date().toISOString(),
    });
  }
}

/** Repository tarball: the project's own working data, small enough to mirror. */
async function fetchGithubArchive(entry, manifest) {
  const url = `https://codeload.github.com/${entry.repo}/tar.gz/refs/heads/${entry.branch || "main"}`;
  const dest = path.join(RAW, entry.id, `${entry.repo.split("/")[1]}-${entry.branch || "main"}.tar.gz`);
  const { bytes, skipped } = await download(url, dest);
  manifest.push({
    source: entry.id,
    licence: entry.licence,
    url,
    path: path.relative(HERE, dest),
    bytes,
    sha256: await sha256(dest),
    skipped,
    fetchedAt: new Date().toISOString(),
  });
}

async function fetchZenodoCommunity(entry, manifest) {
  const records = [];
  for (let page = 1; ; page += 1) {
    const url = `https://zenodo.org/api/records?communities=${entry.community}&size=25&page=${page}&sort=mostrecent`;
    const res = await fetch(url, { headers: { "user-agent": "nextwiki-atlas-datasets/1.0" } });
    if (!res.ok) throw new Error(`Zenodo listing failed: HTTP ${res.status}`);
    const body = await res.json();
    records.push(...body.hits.hits);
    if (records.length >= body.hits.total || body.hits.hits.length === 0) break;
  }
  log(`  ${records.length} published records in the ${entry.community} community`);

  for (const record of records) {
    for (const file of record.files || []) {
      const key = file.key;
      const skip = SKIP_PATTERNS.some((re) => re.test(key)) || file.size > MAX_BYTES;
      if (skip) {
        log(`  - ${key} (${kb(file.size)}) skipped: not site data or above the size cap`);
        manifest.push({
          source: entry.id,
          licence: record.metadata?.license?.id || entry.licence,
          url: file.links?.self || null,
          path: null,
          bytes: file.size,
          skipped: true,
          reason: file.size > MAX_BYTES ? "above size cap" : "not site data (imagery or document)",
          record: record.id,
          fetchedAt: new Date().toISOString(),
        });
        continue;
      }
      const dest = path.join(RAW, entry.id, `${record.id}__${safeName(key)}`);
      const { bytes, skipped } = await download(file.links.self, dest);
      manifest.push({
        source: entry.id,
        licence: record.metadata?.license?.id || entry.licence,
        url: file.links.self,
        path: path.relative(HERE, dest),
        bytes,
        sha256: await sha256(dest),
        skipped,
        record: record.id,
        title: record.metadata?.title || null,
        fetchedAt: new Date().toISOString(),
      });
    }
  }
}

/* ------------------------------------------------------------------ *
 * main
 * ------------------------------------------------------------------ */

async function main() {
  await mkdir(RAW, { recursive: true });
  const { sources } = JSON.parse(await readFile(sourcesPath, "utf8"));
  const manifest = [];
  const access = [];

  for (const entry of sources) {
    if (only && !only.has(entry.id)) continue;
    log(`\n${entry.id} — ${entry.name} [${entry.status}] ${entry.licence}`);

    if (entry.method === "direct") {
      await fetchDirect(entry, manifest);
    } else if (entry.method === "zenodo-community") {
      await fetchZenodoCommunity(entry, manifest);
    } else if (entry.method === "github-archive") {
      await fetchGithubArchive(entry, manifest);
    } else if (entry.method === "documented-only") {
      log(`  documented only: ${entry.route}`);
      access.push({ id: entry.id, name: entry.name, status_field: entry.status, route: entry.route, status: null });
    } else if (entry.method === "probe") {
      const result = await probe(entry);
      log(`  ${result.status ?? "ERR"} ${result.verdict ?? result.error}`);
      access.push({ ...result, name: entry.name, status_field: entry.status, route: entry.route });
    }
  }

  // Keep earlier manifest entries for sources not touched in this run.
  let previous = [];
  try {
    previous = JSON.parse(await readFile(MANIFEST, "utf8")).files || [];
  } catch {
    previous = [];
  }
  const touched = new Set(manifest.map((m) => m.source));
  const merged = [...previous.filter((m) => !touched.has(m.source)), ...manifest];

  await writeFile(MANIFEST, JSON.stringify({ updatedAt: new Date().toISOString(), files: merged }, null, 2));
  await writeFile(ACCESS, JSON.stringify({ updatedAt: new Date().toISOString(), probes: access }, null, 2));

  const dirs = await readdir(RAW);
  log(`\nraw/ now holds: ${dirs.filter((d) => d !== "MANIFEST.json" && d !== "access-report.json").join(", ") || "(nothing)"}`);
  log(`manifest: ${path.relative(process.cwd(), MANIFEST)} (${merged.length} entries)`);
}

main().catch((err) => {
  console.error("fetch failed:", err.message);
  process.exit(1);
});
