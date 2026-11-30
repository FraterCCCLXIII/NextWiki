# Atlas datasets

Raw copies of the archaeological inventories behind the atlas. Nothing here is
imported yet — the atlas still runs on the hand-written files in
`apps/web/public/atlas/data`. This directory exists so the upstream data can be
inspected before a decision is made about what to bring in.

**The full register of sources — what was fetched, what was not, and why — is in
[SOURCES.md](SOURCES.md).** That is the document to read; this file is only the
quickstart.

```
node tools/atlas-datasets/fetch-sources.mjs            # fetch everything that is open
node tools/atlas-datasets/fetch-sources.mjs --force    # re-download
node tools/atlas-datasets/fetch-sources.mjs --only=eamena,pleiades
```

| Source | Status | Local | Licence |
|---|---|---|---|
| Pleiades | fetched | 3 CSV tables, 49 MB gz | CC BY 3.0 |
| EAMENA published datasets (Zenodo) | fetched | 15 files, 11 MB | CC BY 4.0 |
| EAMENA data repository (GitHub) | fetched, analysis only | 84 MB, 40 GeoJSON | none stated |
| EAMENA live database | not added | — | user agreement |
| CAAL | offline | — | mixed |
| DAFA, Chronocarto, AHMP, DoAM, KP, Ball 2019 | not added | — | not published |

## On the map

`node tools/build-atlas-gazetteer.mjs` reads `raw/` and writes
`apps/web/public/atlas/data/gazetteer.json` — 47,243 points (34,932 Pleiades,
12,311 EAMENA), 33,261 of them dated. The atlas draws them on a canvas under the
labels as small dots, filters them with the year slider, and shows a record's
name, dates and licence on hover. They are deliberately a separate tier from the
curated entries: no buildings, no prose, and clicking one does not open a
drawer. EAMENA grid squares are excluded at build time — they are a survey
frame, not places.

- `sources.json` — machine-readable record of every source and its access route.
- `raw/` — downloaded data, ignored by git.
- `raw/MANIFEST.json` — URL, bytes, SHA-256 and licence for each file taken.
- `raw/access-report.json` — status code returned by each restricted host.

Two rules that the import step must not break: publish only the CC BY sources,
and never increase the positional precision a source publishes.
