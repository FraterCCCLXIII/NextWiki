# Indus Civilization — source register

What exists, what a script can take, and how each source enters the wiki.
Probed 2026-11-25. Run `node tools/indus-datasets/fetch-sources.mjs` to refresh `raw/`, then
`pnpm gen:indus-drafts` to rebuild the draft records.

## 1. Corpora: the "complete list"

No single open, machine-readable list of every Indus seal exists. The complete
list is assembled from four overlapping corpora, joined on seal number.

| Corpus | Scope | Numbering | Access | Role here |
|---|---|---|---|---|
| **CISI**, *Corpus of Indus Seals and Inscriptions* (Parpola et al.), vols 1 (India, 1987), 2 (Pakistan, 1991), 3.1 (2010), 3.2, 3.3 (Indo-Iranian borderlands, 2022); 3.4 still to come | Every seal and inscribed object, photographed obverse and impression | Site letter + number: `M-304`, `H-182`, `L-21`, `K-50`, `C-12` | Print only, about €220 a volume. Images are © the Finnish Academy and the ASI/DoAM | **Spine of the object list.** We transcribe the facts (number, site, type, motif, museum) by hand from the volumes. Facts are not copyrightable; the photographs are, so we don't reproduce them. |
| **ICIT**, Interactive Corpus of Indus Texts (Wells & Fuls) | 5,500+ texts with sign sequences, find-spots, concordance to CISI and excavation numbers | ICIT id | Online at indus.epigraphica.de, account by email request; it did not answer from here | **Sign sequences + concordance.** Ask Fuls for research access and permission to cite sequences; don't scrape. |
| **Fuls 2022**, *Corpus of Indus Inscriptions* | Same texts in print, by find-spot | ICIT / CISI / excavation no. | Print | Cross-check for ICIT. |
| **Mahadevan 1977 (IM77)** | 2,906 objects, 3,573 texts, 417 signs | IM77 text no. | indusscript.in (RMRL). Flutter app; texts are in Firestore behind Google sign-in; no licence stated. Only ~440 sign glyph images are public static assets | **On hold.** Permission and export requested (`docs/indus-outreach/rmrl-im77-request.md`). We don't query the Firestore directly, because that would get around the sign-in. |
| **Carlson CISI digitization** (mayig/indus-valley-script-corpus) | 179 Mohenjo-daro unicorn seals, M-1 to M-184 | CISI no.; Parpola 1982 signs | MIT | **Imported** as drafts: `apps/web/src/lib/indus/data/cisi-carlson.json` |
| **Koshy 2026** (epachayan/indus-script) | Mackay 1938 seal table (709 rows), Marshall 1931 seal table (560); AI-assisted transcriptions of public-domain reports, OCR-cross-checked | Mackay / Marshall no., field no. | CC BY 4.0 (data), MIT (code) | **Imported** as drafts: `mackay-1938.json`, `marshall-1931.json`. Its `concordance_m77_*` file derives from IM77 and is **not** used |
| **indus-website SQL dump** (yajnadevam/indus-website) | 2,543 CISI-numbered objects: material, museum, size, iconography, sign sequence | CISI no. | GPL-3.0 | **Match evidence only** (`raw/evidence.json`, git-ignored). Ranks CISI candidates in `pnpm gen:indus-candidates`. Nothing from it goes into published records. Its sign counts agree with Carlson's on 87% of 161 shared seals (99% within one sign). |
| joyboseroy/indus_decipher | G, M77 and CISI corpora | various | MIT on the repo, but its M77 file appears to be taken from indusscript.in | **Not used** until RMRL answers |

Gaps none of the four cover well: post-2010 excavations at Rakhigarhi,
Dholavira, Farmana, Kanmer and Sanauli. These come from the excavation
reports and *Indian Archaeology – A Review*, entered by hand.

## 2. Images and object metadata

| Source | What | Licence | Route | Status |
|---|---|---|---|---|
| **The Met** | 39 Indus-region objects, 7 stamp seals, 1 Indus bead from Nippur | CC0 (all 39 public domain) | API v1.1 search plus v1 objects (the old v1 search was retired 2026-10-01) | **fetched**, `raw/met.json` |
| **Wikimedia Commons** | 109 files under *Indus civilization seals*, *seal impressions*, *script tablets*, *Pashupati seal* and related categories (3 levels deep) | Per file: PD, CC0, CC BY, CC BY-SA, GODL-India | MediaWiki API | **fetched**, `raw/commons.json` |
| **Penn Museum** | Mohenjo-daro and Ur material | Open data, CC BY | Bulk download | not yet: website blocks scripted requests (403), use their data dump |
| **British Museum** | Mohenjo-daro, Harappa, Chanhu-daro seals | Images CC BY-NC-SA 4.0 | No API | **link only.** Non-commercial terms, so no re-hosting |
| **Smithsonian Open Access** | Small number of Indus objects | CC0 | API (needs api.data.gov key) | not yet |
| **Harappa.com** (HARP, Kenoyer & Meadow) | Largest photo archive of excavated seals and the HARP finds | All rights reserved | — | **link only.** Ask permission for specific images |
| **National Museum New Delhi / NVLI museum portal** | Pashupati seal and the Indian share of the 1947 division | Mixed; some GODL-India | Web | link, and use GODL images where marked |
| **National Museum of Pakistan, Mohenjo-daro Museum, Harappa Museum** | Pakistani share | Unclear | — | no digital catalogue, so CISI vol. 2 is the record |
| **Wikidata** | Few seal items | CC0 | SPARQL | create items for named seals as we go |

## 3. Decipherment and analysis

Tracked as `DeciphermentProject` records in `apps/web/src/lib/indus/seed.ts`,
each graded by `standing` (peer-reviewed / monograph / preprint /
self-published / press-only), so a viral claim never sits at the same weight
as a reviewed paper. Open datasets released with papers (Nair 2026 on arXiv;
Palaniappan & Adhikari 2017) can be imported once their licences are checked.

## Rules for the import step

1. A seal number is only written when a source prints it. Look-alike matches go in `todo`.
2. Licences travel per image. Only CC0, PD, CC BY, CC BY-SA and GODL images are re-hosted. NC and all-rights-reserved images are linked, never copied.
3. Each sign list stays separate (`IndusText.signList`). Never auto-convert Mahadevan numbers to Parpola or Wells numbers.
4. Filter Met records on `culture`. The `Indus region` findspot also returns Gandhāran, Graeco-Roman and Kushan pieces (49.40.8, 49.40.9, 1996.124.*).
5. GitHub sources are pinned to a commit in `fetch-sources.mjs`. Re-read the data licence when bumping the pin.
