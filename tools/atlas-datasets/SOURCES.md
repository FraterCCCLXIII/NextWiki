# Source register

Every inventory investigated for the atlas, what happened to it, and — for the
ones not taken — exactly why. Compiled 16 November 2026 against live endpoints;
`raw/access-report.json` records the status code each restricted host returned
on the last run, so this document can be checked rather than believed.

Status vocabulary:

- **fetched** — bulk download succeeded without credentials; data is in `raw/`.
- **partial** — some data is public, the rest needs an account, agreement or a
  request.
- **not added** — reachable, but there is no bulk export to take.
- **offline** — the service is not currently serving anything.
- **print only** — the data exists as a book, not as data.

| # | Source | Publisher | Licence | Volume | Status | Local |
|---|---|---|---|---|---|---|
| 1 | Pleiades | ISAW (NYU) / AWMC (UNC) | CC BY 3.0 | 41,480 places | fetched | `raw/pleiades/` |
| 2 | EAMENA (Zenodo) | EAMENA project | CC BY 4.0 | 21 records | fetched | `raw/eamena/` |
| 3 | EAMENA data repo | EAMENA project | none stated | 40 GeoJSON files | fetched | `raw/eamena-data/` |
| 4 | EAMENA live database | EAMENA (Arches) | user agreement | ~300,000 records | not added | — |
| 5 | CAAL (Arches) | UCL Institute of Archaeology | mixed | 79,596 sites claimed | offline | — |
| 6 | CAAL archive / figshare | UCL | rights-dependent | 277,593 files; 22 figshare items | partial | — |
| 7 | DAFA carte archéologique | DAFA, Kabul/Paris | not published | ~5,000 sites | not added | — |
| 8 | Chronocarto (Ball gazetteer map) | AOROC / Chronocarto | not stated | 2,500 sites | not added | — |
| 9 | Afghan Heritage Mapping Partnership | U. Chicago | not published | nationwide GIS | not added | — |
| 10 | DoAM / Afghan Institute of Archaeology | Kabul | not public | unknown | not added | — |
| 11 | KP Directorate of Archaeology | Govt. of Khyber Pakhtunkhwa | not published as data | unknown | not added | — |
| 12 | Ball, *Archaeological Gazetteer of Afghanistan* (2nd ed., 2019) | W. Ball | © author/publisher | ~2,500 sites | print only | — |

## 1. Pleiades — fetched

The gazetteer of the ancient Mediterranean and Near East: 41,480 place
resources in release 4.1 (28 May 2025). Downloaded from the daily dumps at
`atlantides.org`:

| File | Rows | Size |
|---|---|---|
| `pleiades-places-latest.csv.gz` | 42,537 | 6.8 MB |
| `pleiades-locations-latest.csv.gz` | 45,465 | 39.5 MB |
| `pleiades-names-latest.csv.gz` | 44,542 | 3.9 MB |

The `places` table carries `title`, `description`, `reprLat`/`reprLong`,
`minDate`/`maxDate`, `featureTypes`, `timePeriods` and `path` — enough to build
a dated gazetteer layer without touching any other source.

*Not added:* the full JSON dump (`pleiades-places-latest.json.gz`, 136 MB
compressed) — the three CSV tables carry the same fields and are a quarter of
the size. The GitHub release `v4.1` has **zero binary assets** (checked via the
API: tarball only), so GitHub is not a download route despite appearing to be.

## 2. EAMENA published datasets — fetched

The Zenodo community `eamena` holds 21 records. Fifteen files were taken
(11 MB), holding **13,494 heritage features**:

| Dataset | Features |
|---|---|
| Mapping the archaeological landscapes of the western Nafud | 8,560 |
| Caravanserais and qanat networks in Khorasan | 1,963 |
| Sistan, part 1 — heritage places | 1,668 |
| TAPI pipeline corridor, Afghanistan (EAMENA–Iconem) | 595 |
| Desert kites of the eastern Nafud | 398 |
| Mlacd Bani Walid, Libya | 224 |
| Lefakat, south of Benghazi | 30 |
| Sistan grid squares | 25 |
| Wadi Naqqat monastic heritage places | 14 |
| Gaza strip, destruction of the landscape | 10 |
| A lost campaign | 7 |
| EAMENA grid / grid contour | 27,561 cells |

*Not added from this community, and why:*

- `Wadi Naqqat_photographs.zip` — **725 MB of photographs**, not site data.
- Four PDFs (Jordan climate-policy recommendations in Arabic and English, a
  concept note, a TAPI heritage impact assessment, a workshop flyer) —
  documents, not records.
- `eamena-quick-pin-1.0.0.zip` — a QGIS plugin (GPL-3.0), not data.
- The 27,561-cell sampling grid is fetched but is a survey frame, not sites; it
  must never be counted as heritage places.

## 3. EAMENA data repository — fetched, with a caveat

`github.com/eamena-project/eamena-data` (31.7 MB tarball, 84 MB extracted, last
push 14 November 2025). It is the project's own working repository: a
`published_data/urls.tsv` index of its Zenodo DOIs, `reference_data/` with
controlled vocabularies and country lists, and `working_data/` with 40 GeoJSON
files of heritage places aggregated per year and per grid square.

The largest of these, `working_data/hp_by_gs_nb/year_2003/eamena-hps-2023.geojson`,
holds **25,920 features — but they are grid squares, not places**: every feature
carries only `square` and `nb_hp`, a count of heritage places in that cell.
Useful as a density surface, useless as a gazetteer, and not to be drawn as
sites. (An earlier draft of this document called them heritage places; that was
wrong.)

*Caveat that matters:* the repository declares **no licence**, and
`working_data` is analytical scratch space rather than a published dataset.
It is fine for local exploration and for measuring what an import would look
like; it is **not** something to redistribute, publish or attribute as an open
dataset. Only the Zenodo releases carry a clear CC BY 4.0.

## 4. EAMENA live database — not added

`database.eamena.org` runs on Arches and holds on the order of 300,000 records.
The export endpoint answers **302 to a login** (recorded in
`raw/access-report.json`). Even with an account, the public access tier
withholds coordinates, the map zoom and condition assessments by policy, on the
grounds that publishing precise locations of unexcavated sites invites looting.
Research access is granted by application and agreement, with the citation
plugin (which pushes a search result to Zenodo as GeoJSON) as the intended
export path.

To obtain it: apply for Research Access, agree to the user terms, export the
subset of interest through the citation plugin. Nothing here can automate that,
and it should not be automated — the access tier is the point.

## 5. CAAL — offline

`uclcaal.org/database` links to the Arches v7 instance at `data.uclcaal.org`,
which returned **404 on `/`, `/en/`, `/api/`, `/api/search/export_results`,
`/api/resources` and `/search`** on the last check. The site itself still says
"the Arches database is under construction". CAAL's own figures: "over 55,000
sites" on the database page, and 79,596 in their December 2022 roundup
(36,207 from archives, 43,389 from remote sensing).

If the instance returns, Arches exports search results as CSV, SHP, Excel and
GeoJSON — but only when the administrator enables export for the resource type,
so a bulk pull is not guaranteed.

## 6. CAAL archive and figshare — partial, not added

The digitised archive is 277,593 scanned files in 12,412 folders (over 12 TB on
UCL Research Data storage); the project states that 28 GB is publicly available
through a portal. That is document scans, not a site table. UCL's figshare
instance returns **22 items** for "Central Asian Archaeological Landscapes" —
individual monument records, photographs and posters, one per site. They could
be harvested one by one, but they are not a coordinate table and would need
geocoding from their own text. Not added; noted as a future route if the Arches
instance stays down.

## 7. DAFA — not added

The Carte Archéologique de l'Afghanistan (launched 2014) has recorded roughly
5,000 sites, about 1,300 of them known before 1979. There is **no public
dataset**. The DAFA's own published position is that the archaeological map can
only be used under strict protocols precisely so that it does not feed illegal
excavation. The agency's fieldwork has been suspended since August 2021 and its
database is held in Paris and Kabul.

## 8. Chronocarto — not added

Chronocarto (AOROC) publishes an online map of the ~2,500 entries in Ball's
gazetteer, with the author's agreement. The page exposes **no GeoJSON, KML, WFS
or WMS endpoint** — the only script on it is analytics. It is a web map, so
there is nothing to fetch without scraping rendered tiles, which is neither
reliable nor respectful of the arrangement under which it was published.

## 9–11. AHMP, DoAM, KP Directorate — not added

- **Afghan Heritage Mapping Partnership** (University of Chicago) built a
  nationwide GIS of sites and trained staff at the Afghan Institute of
  Archaeology, where the data and the GIS laboratory remain. No download.
- **DoAM / Afghan Institute of Archaeology** holds the national register
  in-country. Not published, and not publishable from outside.
- **KP Directorate of Archaeology and Museums** publishes site lists as web
  pages and PDFs. No API, no bulk export.

## 12. Ball's Gazetteer — print only

*Archaeological Gazetteer of Afghanistan* (2nd ed., 2019, ~2,500 entries with
approximate coordinates, Palaeolithic to Timurid) is the published synthesis
behind both the DAFA map and the Chronocarto viewer. It is a copyrighted book.
Entries may be cited, not bulk-extracted.

## How the downloaded data reaches the map

`node tools/build-atlas-gazetteer.mjs` reads `raw/` and writes
`apps/web/public/atlas/data/gazetteer.json`: **47,243 points**, 34,932 from
Pleiades and 12,311 from the EAMENA published datasets, of which 33,261 carry a
date range. Coordinates are rounded before writing — 3 decimals (~110 m) for
Pleiades, 4 (~11 m) for EAMENA — so the map can only lose precision, never add
it. Pleiades places without a representative point (7,602 of them, including the
`unlocated` type) are dropped rather than guessed at.

The atlas paints them on a canvas beneath the labels rather than as 47,000 SVG
nodes, filters them with the year slider, and names them on hover with source
and licence. They are explicitly not atlas entries: no building lists, no
summaries, no drawer. The EAMENA grid squares are excluded at build time.

## Rules this register implies

1. **Only CC BY material can be published.** Pleiades (CC BY 3.0) and the
   EAMENA Zenodo releases (CC BY 4.0) qualify, with attribution on every record.
2. **The EAMENA working data is for analysis only** until its status is cleared
   with the project — no publishing, no redistribution.
3. **Never raise precision.** If a source publishes a site to 1 km, the atlas
   must not place it to 100 m; several of these sources deliberately fuzz
   locations.
4. **Never present a survey grid as a site.** The 27,561-cell EAMENA grid and
   CAAL's grid squares are frames, not places.

## Refresh

```
node tools/atlas-datasets/fetch-sources.mjs          # all sources
node tools/atlas-datasets/fetch-sources.mjs --force  # re-download everything
node tools/atlas-datasets/fetch-sources.mjs --only=eamena,pleiades
```

`raw/MANIFEST.json` records URL, bytes, SHA-256, licence and Zenodo record id
for every file taken; `raw/access-report.json` records what the restricted
hosts answered. Both are regenerated on each run.
