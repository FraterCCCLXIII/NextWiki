# Gandhāra corpus — diff and ingest plan

Started 2026-11-28. Purpose: work out what of the Desktop research corpus is genuinely new
before any of it is imported, and which view it belongs in.

Source corpus: `~/Desktop/Organize/chatgpt recent work/Gandhara` (42 files, 56 MB), extracted
read-only to a temp directory for this diff. Phase 1 is built, imported and audited against the live
timeline database: 74 corridor records, merged into the `royals` dataset; see the phase list for what
it could not cover.

## How the diff was made

Every record on both sides was reduced to a normalised name (lower-cased, diacritics stripped,
parentheticals split off, punctuation dropped) and compared against what the repository already
holds. A name match only counts as a duplicate when the reign or date agrees within tolerance
(100 years, or 250 where the source flags the date approximate). Three cases are kept separate
because they are the ones that silently corrupt a re-import:

- **numeral split** — `Kanishka II` against `Kanishka`. Two rulers, not one.
- **place split** — `Sarnath Dharmarajika` against `Dharmarajika Stupa (Taxila)`. Two monuments.
- **date conflict** — same name, dates further apart than tolerance. One of the two is wrong.

Existing material compared against:

| What | Where | Size |
|---|---|---|
| Royal houses and monarchs | `tools/timeline-royals/index.mjs` | 665 houses, 3,939 monarchs |
| Stupas | `tools/timeline-stupas.mjs` | 249 rows |
| Religious sites | `tools/timeline-sites/index.mjs` | 6,443 rows |
| Timeline build | `apps/web/public/timeline/timeline.json` | 2,875 items, 835 pantheon |
| Atlas layer | `apps/web/public/atlas/data/gandhara-bactria.js` | 64 places, all with coordinates |

## Headline

| Dataset | Rows | Already held | Name variant | Numeral/place split | Date conflict | **Genuinely new** | Ambiguous |
|---|---|---|---|---|---|---|---|
| Rulers (`gandhara_bactria_atlas`) | 91 | 29 | 4 | 1 | 0 | **44** | 13 |
| Royal lineages (`buddhist_royal_atlas`) | 70 | 17 | 2 | 1 | 1 | **43** | 6 |
| Stupas (`stupa_atlas`) | 47 | 8 | 7 | 0 | 4 | **11** | 15 |
| Pantheon traditions | 15 | 0 | 0 | 0 | 0 | **14** | 1 |
| Pantheon deities | 60 | 17 | 0 | 0 | 0 | **40** | 3 |

Two adjustments to those counts, made by hand after reading the verdicts:

- Of the four "variant" rulers, `Kanishka I` and `Gondophares I` are true duplicates; `Kanishka II`
  and `Kanishka III` are new (the existing corpus holds one Kanishka).
- Reconciling the ruler rows row by row (91 rows) gives the number the module actually emits:
  **19 already held by `royals` + 10 held by another dataset (`world-history`, or
  `csv-comparative-myths`/`golden-chain`) + 2 true duplicates (`Kanishka I`, `Gondophares I`) + 1
  merged pair (`Demetrius I` appears twice, once for Bactria and once for the Indo-Greek campaigns)
  = 59 records**. Of those 59, 50 are cleanly new, 6 were flagged by the name matcher and read by
  hand as different people, and 3 are numeral splits against a held name (`Kanishka II`,
  `Kanishka III`, `Vasudeva II`).
- The ten "held elsewhere" rulers were invisible to the name matcher, which only compared against
  `royals`. They showed up when the import ran for real and every `tl-` dataset was audited by name
  and date: Diodotus I and II, Euthydemus I and II, Demetrius I, Antimachus I, Pantaleon, Agathocles,
  Apollodotus I, Archebius.
- Kidarites and Alchon Huns are the exception among name matches: `wikidata` holds Kidarites 301–477
  and `world-history` holds Alchon Huns from 381 with no end, while the corpus gives 350–470 and
  420–570. Same name, different span, so both are imported as their own records and the in-corridor
  lineages stay at 15. Only the ten rulers above are dropped on a name match.
- The existing pantheon graph matched 17 deities by name and is a superset where it overlaps
  (`Mitra`, `Varuna`, `Indra`, `Yama`, `Mithra`, `Ahura Mazda`, `Vayu`, `Verethragna`, `Tir`, `Nana`,
  `Heracles`, `Serapis`, `Hārītī`, `Mithras`), so those need claims merged into the existing entity,
  not a new row.

## What is genuinely new

### 1. The Indo-Greek, Indo-Scythian and Indo-Parthian kings

The largest real gap. `tools/timeline-royals/index.mjs` contains **no** mention of Bactria, Gandhāra,
Indo-Greek, Menander, Maues, Azes, Euthydemus, Eucratides, Apollodotus, Hermaeus, Rajuvula or
Sodasa. What it does hold for the corridor is the neighbouring frame only: 21 Seleucid reigns in the
window, 9 Mauryan, the Arsacid houses, and `Monarchs of Kushan Empire` (30–232 CE).

Genuinely new (50): Later Mauryan successors · Eucratides I · Eucratides II · Heliocles I · Plato ·
Apollodotus II · Antimachus II · Menander I · Agathocleia · Strato I · Zoilus I · Lysias · Antialcidas ·
Philoxenus · Diomedes · Hermaeus · Hippostratus · Dionysios · Zoilus II · Strato II · Strato III ·
Maues / Moga · Machene ·
Artemidoros · Spalahores · Spalagadames · Spalirises · Azilises · Azes · Posthumous Azes issuers ·
Liaka Kusulaka · Patika Kusulaka · Kharahostes · Hajatriasa · Zeionises · Rajuvula · Sodasa ·
Vijayamitra · Indravasu · Royal women and donors (Apraca inscriptions) · Senavarman ·
Oḍi rulers and relatives · Abdagases I · Orthagnes · Pacores · Aspavarma · Yuezhi five xihou ·
Vima Taktu · Vasishka · Peroz Kushanshah (disputed dating).

Five of these are not persons and cannot carry a reign bar: `Later Mauryan successors`,
`Royal women and donors (Apraca inscriptions)`, `Oḍi rulers and relatives (inscribed)`,
`Yuezhi five xihou principalities`, `Posthumous Azes coin issuers`. They need a group kind or they
will render as a single king ruling an inscription.

Ten more rows only looked like duplicates. The name matcher flagged them because an existing entity
shares a name token, and each is a different person or subject: `Diodotus I` (not Diodotus Tryphon),
`Pantaleon` (not St. Pantaleon's Church), `Apollodotus I` (not Apollo), `Demetrius I` (not Demetrius
II Aetolicus), `Vonones` (not Vonones I of Parthia), `Vishnuvarma` (not Vishnu), `Indravarma` (not
Indravarman II), `Sases` (distinct from Gondophares), `Ardashir Kushanshah` (not Ardashir I) and
`Amyntas` (not Amyntas IV of Macedon). Keeping them is also required: three of the corpus
relationships end at Vonones, Vishnuvarma and Indravarma.

### 2. The site layer for the whole corridor is missing, not just the new stupas

The stupa atlas adds only 11 genuinely new stupas (`Vaishali relic stupa`, `Sanchi Stupa 1`,
`Bodh Gaya railing stupa`, `Kanaganahalli`, `Kesiya`, `Manikyala`, `Mirpur Khas`, `Paharpur Somapura`,
`Phra Pathommachedi`, `Rato Machhendranath chortens`, `Great Stupa of Universal Compassion`), but the
check behind that number found something larger.

Searching the 6,443-row site corpus for the corridor returns nothing: no `Takht-i-Bahi` (Gandhāra), no
`Jamal Garhi`, no `Shah-ji-ki-Dheri`, no `Manikyala`, no `Bhir Mound`, no `Sirkap`, no `Butkara`, no
`Bāmiyān`, no `Mes Aynak`, no `Begram`, no `Bactra`, no `Ai Khanoum`, no `Termez`. The only hit in the
whole corridor is `Surkh Kotal`. The sites dataset covers the world and skips precisely the region
this corpus is about.

So the repository's only structured Gandhāra geography is the 64-place atlas layer — a presentation
module under `public/atlas/data/`, invisible to the timeline, the entity API and the wiki. That is
the most valuable thing in the Desktop folder, and it is currently the least connected.

Correction, 2026-11-29: the corridor is not quite absent. A diff against every dataset rather than
`sites` alone found 28 of the 64 places already held — 15 as full `stupas` rows and 10 as one-line
`temples` CSV rows with placeholder years and no coordinates. Phase 2's numbers (36 new places, 6 new
stupas) and the exact split are in the phase list below.

### 3. Tradition-level religion, and the Kafir/Kalasha pantheon

The existing 835-item pantheon graph is deity-level. It has no tradition node, so all 15 traditions
are new. More substantively, 40 of the 60 deities are new to the corpus, and they cluster in two
groups it has nothing for:

- Kalasha/Kafir (15): Dezau, Dezalik, Mahandeo, Balumain, Sajigor, Waren, Indr, Munjem Malek,
  Jestak, Jestan, Suchi, Varoti, Jach, Sorizan, Goshidai…
- Bactrian/Kushan (12): Miiro, Oesho, Mao, Orlagno, Shaoreoro, Manaobago, Ashaeixsho, Mozdooano,
  Boddo, Weshparkar, Nana, Nila — plus Imra, Moni, Gish, Bagisht, Disani, Nirmali in the neighbouring sets.

The Bactrian group is the coin-iconography material that the dossiers argue about, so it is worth
more as entities with claims than as atlas entries.

### 4. Conflicts to settle before importing

These are cases where the corpus disagrees with what is held. Importing either side blindly makes one
of them silently wrong:

| New record | Existing record | Difference |
|---|---|---|
| Butkara I [−130] | Butkara I (atlas) | 120 years |
| Kyaiktiyo Pagoda [700] | Kyaiktiyo Pagoda (Golden Rock) | 1,200 years — almost certainly different date bases (shrine vs boulder legend) |
| Ratnagiri stupas [800] | Ratnagiri Stupas | 200 years |
| Wat Phra That Hariphunchai [1200] | Wat Phra That Hariphunchai | 303 years |
| Vasumitra [20] | Vasumitra | 151 years |
| Sarnath Dharmarajika [−245] | Dharmarajika Stupa (Taxila) [−240] | two distinct monuments 5 years apart in date; the existing row is Taxila's |

## Scope creep in the lineage file

`buddhist_royal_atlas/royal_lineages.csv` is not a Gandhāra file. It runs from the Śākya clan to
1077 CE and includes Khotanese foundation legend and Viśa kings, Kashmiri rulers (Kallara, Jayapala,
Anandapala), Pala Bengal (Gopala I, Dharmapala, Devapala, Mahipala I, Ramapala), the Kushano-Sasanians,
Kidarites and Alchon Huns. Importing it wholesale would put Khotan and Bengal in a Gandhāra lane.
Either cut it at the corridor or file the eastern material under its own lanes.

## Already held — do not re-import

Rulers (19), held by `royals`: Seleucus I Nicator, Antiochus I Soter, Antiochus II Theos,
Seleucus II Callinicus, Chandragupta Maurya, Bindusara, Ashoka, Dasharatha Maurya, Samprati,
Kujula Kadphises, Vima Kadphises, Huvishka, Vasudeva I, Ardashir I, Shapur I, Hormizd I, Bahram I,
Bahram II, Narseh.

Rulers (10), held by another dataset and found by the live audit: Diodotus I, Diodotus II,
Euthydemus I, Euthydemus II, Demetrius I, Antimachus I, Pantaleon, Agathocles, Apollodotus I
(`world-history`; also `csv-comparative-myths` and `golden-chain`), Archebius
(`csv-comparative-myths`, `golden-chain`).

Stupas (8 exact + 7 by name variant): Sanchi 2 and 3, Bharhut, Dhamek, Shwedagon, Borobudur,
Pha That Luang, Chorten Kora; Piprahwa, Lauriya Nandangarh, Amaravati, Nagarjunakonda, Nalanda,
Boudhanath, Mingalazedi.

Lineages (15): Suddhodana, Darius I, Chandragupta, Bindusara, Ashoka, Kujula Kadphises,
Vima Kadphises, Huvishka, Vasudeva I, Songtsen Gampo, Trisong Detsen, Ralpacan, Gopala I,
Dharmapala, Devapala. `Cyrus II` against the held `Cyrus I` is a numeral split, not a duplicate.
Kidarites (`wikidata`) and Alchon Huns (`world-history`) share a name with held rows but not a date
range, so they are imported as their own records rather than skipped.

## Source keys

The ruler records cite 10 source keys — `sco`, `neelis`, `bigr`, `iranica_kushan`, `iranica_indoscyth`,
`baums`, `gandhari`, `iranica_rabatak`, `iranica_vima`, `iranica_kushanshah` — declared with titles and
URLs in the atlas's own `sources` array (11 entries; `oxus` is declared but unused). None of them exist
in `packages/db/src/seeds/kosmo/sources-registry.ts`, which is an astronomy/space registry and not the
gate: timeline modules register their own sources.

The 11 are now registered by `src/seeds/timeline/sources/_gandhara-sources.ts`, called at the end of
`run.ts`. Each row is keyed `gandhara:<key>` (so a generic corpus id cannot collide with another
dataset) and carries the corpus title and URL, a publisher, a licence and the retrieval date. Licences
were read from the publishers, not assumed: BIGR and SCO are ODC-ODbL, the ANS catalogue datasets;
Iranica, Neelis, Baums and the unused `oxus` are all-rights-reserved, cited only; gandhari.org states
no licence, which is recorded as such. The same pass points each corridor ruler's
`time_start`/`time_end` claim at the keys its row cites (`data.sourceKeys`), so a date credit resolves
to a licensed source instead of only the generic `timeline-royals` row.

## Phases

1. **Corridor rulers — built, imported and merged into `royals` 2026-11-28.** Rulers plus the
   in-corridor lineages, written into the `royals` dataset instead of a dataset of their own: 59
   ruler records + 15 lineage-only records (74 total), in `Monarchs: South Asia` (54), `Monarchs:
   Central Asia` (15) and `Monarchs: Middle East` (5). They were first imported as a separate
   `gandhara-royals` dataset with 18 `Rulers:` lanes; that dataset, its lane taxa and its source row
   were deleted when the merge landed, so a king now appears once. `_gandhara-royals.ts` builds the
   records and `royals.ts` appends them, so one seed run writes one dataset.

   The corpus rows and diff verdicts live in `_gandhara-royals-data.ts`, so the module does **not**
   use `dedupe: true` (that path queries the database) and the verdicts survive without one.
   `pnpm db:seed:timeline --only royals --check` reports `records 4678/4678, relations 9930, years
   -4000..2026`.

   Relationships: 15 corpus edges, 11 wholly inside the corridor, plus Kujula → Vima Taktu, Vima
   Taktu → Vima Kadphises and Gondophares I → Abdagases I, which the merge recovered by resolving the
   end held by `royals` to that dataset's record (`HELD_BY_ROYALS` in `_gandhara-royals.ts`). The
   fourth, Vima Kadphises → Kanishka I, was already among the royals links, so 14 are written. The
   Rabatak chain is also stored as `data.rabatakChain` on Vima Taktu.

   **Confirmed against the database.** `DATABASE_URL` points at `localhost:5434`, served by the
   `nextwiki-postgres` container. The merged import wrote 4678 entities and 9930 relation claims, 74
   of the entities and 14 of the claims from the corpus; no corridor name collides with a `royals`
   row inside the dataset. An audit of all 84 ruler rows it started with found the ten duplicates
   above, which moved into `SKIPPED`; the two lineage names that also matched (Kidarites, Alchon Huns)
   stayed as records because their spans differ. `SKIPPED` (69 entries) lists only rows that could not
   be used — held elsewhere, duplicates, one date conflict — because the four edges it used to report
   as unresolvable are now written; the 18 out-of-corridor rows are a scope decision and are not
   reported as coverage gaps.
2. **Corridor sites and stupas — built, imported and audited 2026-11-29.** The 64 atlas places
   and the corpus stupa atlas, written into the datasets that already own them (`sites` and `stupas`)
   rather than a `gandhara-sites` of their own, so a mound appears once.

   The diff against a live dump of all 57,830 `tl-*` entities moved this well away from the phase-0
   estimate. Only **36 places are new**. The other 28 are already in the timeline, and most of them
   were invisible to the sites-only search because they live in `stupas` (15: Jaulian, Mohra Muradu,
   Bhamala, Mankiala, Aziz Dheri, Butkara, Shingardar, Amluk-dara, Hadda, Mes Aynak, Kanishka stupa,
   Guldara, Sphola, Kunala, Sahr-i-Bahlol, Ranigat) or in the thin `temples` CSV (10: Sirkap,
   Takht-i-Bahi, Jamal Garhi, Shahbaz Garhi, Ai-Khanoum, Bamiyan, Dharmarajika, Jandial, Barikot,
   Termez), plus Surkh Kotal in `sites` and Kabul in `wb-kosmographica-vol2`. Each is listed in the
   generated `SKIPPED` with the dataset and slug that holds it.

   Of the stupas, only **6 are new** (Kesiya, Mirpur Khas, Paharpur Somapura, Phra Pathommachedi, Rato
   Machhendranath chortens, Great Stupa of Universal Compassion). The plan's list of 11 was a name-only
   diff: Vaishali, Sanchi 1, Bodh Gaya, Kanaganahalli and Manikyala all have rows already, under names
   the matcher did not join (`Great Stupa of Sanchi (Stupa 1)`, `Kanganhalli (Kanaganahalli) Stupa`,
   `Mankiala Stupa`).

   External ids: 73 Wikipedia titles were resolved through the Wikipedia and Wikidata APIs
   (`scripts/resolve-gandhara-ids.mjs`, cached in `scripts/gandhara-site-ids.json` so regeneration is
   offline). 57 resolved to a QID and 21 of those also carry a Pleiades id; 16 of the 36 new places
   have a Wikidata id and 9 have a Pleiades one. The ids are not trusted blindly: each resolved
   article's coordinates were compared with the atlas point, which rejected six QIDs (Gumbat, Asota,
   Tapa Shotor, Ajina Tepe, Shortugai, Julian) because the article sits 35–205 km away — the reason is
   kept in `data.idNote` instead of importing a wrong id. Rato Machhendranath's title resolves to the
   saint, not the Patan chortens, and is rejected the same way. Seventeen minor mounds have no English
   article at all; they keep the corpus name and no id.

   `--check` reported `sites 6145/6145` (6,109 + 36) and `stupas 247/247` (241 + 6), with 334 and 8
   dedupe drops — the same numbers as before this change, so no corridor row was lost to dedupe. The
   import then wrote 6,145 sites and 247 stupas. Place lanes are the existing `Dharmic`, `Greco-Roman`,
   `Iranian` and `Prehistoric/unknown` `: sites` families; stupas use `Buddhist stupas: <country>`.

   Correction, 2026-11-29: those six rejections were the atlas being wrong, not Wikidata. Each was
   re-checked against the Wikipedia article and its coordinates. Four points were moved in the layer
   (Gumbat to the Kandag valley stupa, 34.690/72.185, title `Gumbat Stupa`; Tapa Shotor to Hadda,
   34.366/70.469; Ajina Tepe to the Vakhsh valley in Tajikistan, 37.798/68.854; Shortugai to Darqad in
   Takhar, 37.325/69.525) and all four now carry their QID. Two places were removed: `Julian` is the
   Jaulian monastery under an older spelling, already present as `jaulian`, and no source lists an
   Ashokan edict at Asota (the Major Rock Edicts in Pakistan are Shahbazgarhi and Mansehra only). The
   layer is now 62 places, 34 of them new to `sites`; `REJECT_ID` is empty. The matching curation
   entries (the Julian `same_as`, the Asota `inscription_at`, the Ajina Tepe patch) were dropped. The
   database still holds the old rows until `sites` is reseeded.

   Two gaps in this phase were closed after the import. First, the ten held `temples` rows got their
   atlas point: `mergeHeldAtlas` in `_gandhara-sites.ts` runs after every import and fills `data.lat`
   and `data.lon` plus a `data.gandharaAtlas` block where they are null, without touching a row that
   already has a point. Second, four more ids came from a Wikidata name search with the same 25 km
   gate (Butkara, Amluk-dara, Sapalli Tepe, Bhallar stupa), taking the cache to 61 of 73 titles
   resolved and 18 of the 36 new places with a Wikidata id.

   That gap is closed: `mergeHeldAtlas` fills the ten `temples` rows with the atlas point and the
   occupation window, and updates their date claims to match. Every corpus row now has a verdict.
   The 47-row stupa atlas is covered exactly once: 6 imported here and 41 in the generated `SKIPPED`,
   each naming the dataset that already holds it — or, for the generic `Bodhnath-style Nepal
   chortens` row, why it is not a single monument. The generator refuses to write unless the two sets
   are disjoint and together cover all 47, so a corpus release cannot silently drop a row. The 36 new
   places also carry `country`, `form` and `dateLabel`: the country is read from the atlas `modern`
   string, the form from its `kind`, and the label from its occupation window, so a corridor site row
   answers the same fields as a stupa row.

   Two of the six stupas had a point where the corpus gives a span. Kesiya (`Early centuries CE;
   uncertain`) is now 1–300 CE, and Rato Machhendranath (`date varies`, sortYear 1650) is a 1600–1700
   window. Both keep the corpus line in `data.dateLabel` and state how the range was read in
   `data.dateBasis`, so the span is visible as a reading rather than a sourced foundation date.
3. **Pantheon — built and imported 2026-11-29.** All 15 traditions and the 40 deities the graph did
   not hold, in the `pantheons` dataset, whose count went 708 → 763. The 19 name matches the timeline
   already carries (Indra, Yama, Vāyu, Verethragna, Tir, Nana, Heracles, Serapis, Hārītī, Buddha,
   Mithra/Mithras…) are not re-created: `mergeHeldDeities` puts a `member_of_tradition` claim onto the
   row that already exists, so the corpus membership arrives without a duplicate. Each new deity gets
   the same claim to its tradition — 40 new claims plus 19 onto held rows — which is the relation this
   corpus has that the existing graph lacks.

   **Every pantheon record is undated.** The atlas dates its material in prose, never in years, and
   the corpus gives no sourced start for any tradition. An earlier pass gave each tradition an
   editorial window read from that prose; that was an invention and was removed, because an unsourced
   year on a timeline reads as evidence. The pipeline now supports `undated` records: the entity is
   imported (citable, linkable, available for articles) but carries no `time_start`, no date claims
   and no place on the timeline until a source supplies a year. Nothing in this phase asserts a date.
   The importer also no longer sets `data.timeline` on such a record: the flag now means "has a place
   on the time axis", which is exactly what an undated entity lacks. The timeline view filters on
   `time_start`, not the flag, so this changes no view; it stops the flag from claiming otherwise.
4. **Atlas — guarded 2026-11-29.** The map layer is the source these entities were generated from,
   so the only drift risk is editing the layer without regenerating. `scripts/check-gandhara-atlas.ts`
   asserts the reverse direction — every one of the 64 places resolves to an entity or to a held row,
   no place is claimed twice, and each emitted point still matches the layer (currently 64 places,
   0 problems). Run it after touching the atlas file.
5. **Dossiers — imported 2026-11-29.** The nine corpus `.md` files are pages under
   `reference/gandhara-*` via `scripts/import-gandhara-dossiers.ts` (idempotent by path, so a page
   edited in the wiki is never overwritten). They are created **unpublished drafts**: the import is
   for review, and publishing nine research dossiers is an editorial decision, not a data one. Pass
   `--publish` to create them published. `rendered_html` is left empty by design — the page route
   renders and stores it on first view.

## State as of 2026-11-29

| Dataset | Corpus rows | In the timeline |
|---|---|---|
| `royals` | 74 records, 14 relations | imported (4,678 total) |
| `sites` | 36 atlas places | imported (6,145 total) |
| `stupas` | 6 corpus stupas | imported (247 total) |
| `pantheons` | 15 traditions, 40 deities, 59 claims — all undated | imported (763 total) |
| `temples` (held) | 10 atlas points + occupation windows | merged into the existing rows |
| `reference/gandhara-*` | 9 dossier pages | imported as unpublished drafts |

Of 171 corridor entities, the 116 dated ones are `kind in ('event','period')` with a `time_start`, so
they pass into the timeline view's query; the 55 pantheon entities are undated by decision and stay
off it. All five phases are now built, imported and checked.

## Evidence layer, added 2026-11-29

Two datasets and one curation set carry what the corpus itself did not: the dated objects that tie a
named donor to a Buddhist act, and the nodes of the transmission argument.

| What | Where | Size |
|---|---|---|
| `inscriptions` | `sources/inscriptions.ts` | 17 inscriptions and inscribed reliquaries, 260 BCE – 178 CE; 6 more listed as skipped with the reason |
| `manuscripts` | `sources/manuscripts.ts` | 11 manuscript deposits (with the A–D provenance grade of the reference page), 3 texts, 2 translators, 3 places |
| edges | `curation/sets/60-corridor-evidence.ts` | 62 links: `patron_of` 9, `named_in` 15, `dated_in_reign` 8, `names_school` 7, `found_at` 11, `translated` 3, `witness_of` 2, `issuer_of` 2, `active_at` 2, `previous_owner` 1, `same_as` 2 |

- Every inscription fact was read from a fetched Wikipedia article (named on the row), which cites
  Baums 2012 for the readings. Nothing was entered from memory; what could not be confirmed is in the
  module's `SKIPPED`. The gandhari.org catalogue was not scraped (no licence stated); the six skipped
  inscriptions need its entries.
- Azes-era dates use the epoch 47/46 BCE, with the older 57 BCE equation as `startMin`. That is why
  these rows sit ten years later than the dates several articles still quote.
- **Butkara is resolved.** 250 BCE and 130 BCE are two strata of one monument (GSt 1 with a coin of
  Chandragupta Maurya, GSt 2 with a coin of Menander I), not two opinions. The stupa row keeps its
  start, gains bounds of 268–150 BCE, and carries the four strata in `data.strata`.
- **Rounded dates are labelled, not fixed.** 32 of the 34 atlas-derived site rows start on a
  half-century; they now carry `datePrecision: "half-century"` and a `dateBasis` saying the year is an
  occupation estimate. The dated inscriptions are the corridor's only non-rounded anchors.
- Old Kandahar was added to the world map layer (`cities-asia-europe.js`) and as a place entity.
  Mathura, Merv, Luoyang and Khotan were already on the map. Mian Kili has no published coordinate
  and was not placed.

## Open questions

- Should the 64 atlas places become `kosmo_entities`, or stay a map-only layer? If the timeline is to
  show a site's occupation span, they have to be entities; if the map is the only view, a layer is enough.
- Group nodes (`Later Mauryan successors`, `Yuezhi five xihou`) — new entity kind, or skip until the
  constituent reigns are dated?
- Are the atlas `from`/`to` values adequate as a date basis, or does each site need its excavation
  dates? They are currently "occupation end, not end of the ruins" per the layer's own comment.
- Khotan, Kashmir and Pala lineages: fold into this module, or a separate eastern-frontiers one?

## Reproducing this

The diff needs no database. It reads the in-repo sources directly, and the dataset itself is
regenerated from the corpus rather than edited by hand:

```bash
mkdir -p /tmp/gandhara
unzip -q ~/Desktop/Organize/"chatgpt recent work"/Gandhara/all_royal_lines_research_files.zip -d /tmp/gandhara
node packages/db/scripts/gen-gandhara-royals.mjs /tmp/gandhara
```

The site layer runs the same way, from the stupa atlas zip plus the in-repo atlas layer:

```bash
unzip -q ~/Desktop/Organize/"chatgpt recent work"/Gandhara/stupa_atlas_latest_2026-11-12.zip -d /tmp/gd-stupa
node packages/db/scripts/resolve-gandhara-ids.mjs      # network; refreshes the id cache
node packages/db/scripts/gen-gandhara-sites.mjs /tmp/gd-stupa
ls -la packages/db/scripts/gandhara-site-ids.json       # the cache it reads back
```

The generator carries the hand-read verdicts as maps at its top (held by `royals`, held elsewhere,
needs-review, kept-alongside, out-of-corridor), so a regeneration is byte-identical. The existing
side of the diff reads the in-repo sources directly:

```bash
# existing side
node -e "import('./tools/timeline-royals/index.mjs').then(m=>console.log(m.HOUSES.length,m.MONARCHS.length))"
node -e "import('./tools/timeline-stupas.mjs').then(m=>console.log(m.ROWS.length))"
node -e "import('./tools/timeline-sites/index.mjs').then(m=>console.log(m.ROWS.length))"
node -e "import('./apps/web/public/atlas/data/gandhara-bactria.js').then(m=>console.log(m.PLACES.length))"
```

The `timeline.json` figures come from `apps/web/public/timeline/timeline.json`, built 2026-11-05 by
`tools/build-timeline-data.mjs`. If the database has been seeded since, it is authoritative and
`pnpm db:seed:timeline --check` is the confirmation step before phase 1.

Caveat on the method: this is a name-and-date diff, not an identity diff. It cannot tell that
`Maues` is also `Moga`, or that two spellings of a site are the same mound. The ambiguous buckets (13
rulers, 15 stupas) are exactly those cases and each needs a human read before import.
