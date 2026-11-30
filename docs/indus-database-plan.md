# Indus Civilization database — plan

Started 2026-11-25. Goal: a wiki catalogue of every Indus seal, sealing, tablet
and inscribed object, plus the sites, the sign lists and the decipherment
attempts, with images wherever the licence allows.

## What's in place

| Piece | Path |
|---|---|
| Record shapes (object, site, text, image, reference, decipherment project) | `apps/web/src/lib/indus/types.ts` |
| Starter data: 10 sites, 4 objects, 12 projects, 21 references | `apps/web/src/lib/indus/seed.ts` |
| Fetcher for the open sources (Met CC0, Wikimedia Commons, Koshy and Carlson repos at pinned commits) | `tools/indus-datasets/fetch-sources.mjs` → `raw/` (git-ignored) |
| Source register: what exists, licences, access routes | `tools/indus-datasets/SOURCES.md` |
| Draft records: 709 Mackay + 560 Marshall + 179 CISI (Mohenjo-daro) | `apps/web/src/lib/indus/data/*.json`, built by `pnpm gen:indus-drafts` (`tools/build-indus-drafts.ts`) |
| Email draft to RMRL asking for IM77 permission and an export | `docs/indus-outreach/rmrl-im77-request.md` (not sent) |
| Merged catalogue: one record per object (1,451 from 1,452 inputs) | `apps/web/src/lib/indus/data/catalogue.json`, built by `pnpm gen:indus-catalogue` |
| Hand-confirmed links between records (empty until someone checks CISI in print) | `apps/web/src/lib/indus/concordance.ts` |
| CISI candidate review queue (git-ignored) | `pnpm gen:indus-candidates` → `tools/indus-datasets/raw/review/candidates.md` |

## Core design decisions

- **One record per physical object.** A seal and its modern impression share a record. An ancient clay sealing gets its own record.
- **CISI number is the main join key.** ICIT, Mahadevan, excavation and museum numbers are kept alongside it, each with its source and a `stated / reported / unverified` status.
- **Provenance is graded A–D**, on the same scale as `reference/gandharan-manuscript-finds`. Unprovenanced museum seals (most collections outside South Asia) are kept but clearly marked.
- **Sign sequences are stored per sign list**, never converted between lists.
- **Images:** re-host only CC0 / PD / CC BY / CC BY-SA / GODL. Link everything else.

## Phases

1. **Open data in** (now possible). Import `raw/met.json` and `raw/commons.json` into draft records. Match Commons files to objects by hand.
2. **IM77 concordance.** On hold until RMRL replies. The texts sit behind sign-in with no licence.
   Meanwhile the open drafts are in (Mackay, Marshall, CISI M-1 to M-184).
   **Merge step: built.** Records join automatically only on an identical identifier
   (Mackay no., field no., CISI no., accession no.). 27 identifiers that repeat inside one
   catalogue are refused as keys and listed in `raw/review/merge-report.md`. Mackay and
   Marshall share no field numbers, so they are different seals and never merge with each
   other. Everything else waits for a confirmed link in `concordance.ts`.

   **Review queue.** The candidate queue ranks CISI matches for 883 Mackay/Marshall seals:
   8 strong, 351 possible (2–5 candidates), 524 with too many candidates. The evidence is face
   size, material, the sign count on Mackay's plates, and iconography. A reviewer checks the
   strong and possible ones against the printed CISI page (it gives each excavation number) and
   adds the link. This is the bulk of phase 3, made faster.
3. **CISI transcription.** Work through vols 1, 2 and 3.1–3.3 by site, filling the object list and confirming every `unverified` number. This is the step that makes the list complete. It's slow, manual work that needs library access to the volumes.
4. **ICIT concordance.** Request research access from Andreas Fuls. ICIT ties CISI, IM77 and excavation numbers together and covers newer finds.
5. **Post-2010 finds** from excavation reports (Rakhigarhi, Dholavira, Farmana, Kanmer, Sanauli, plus Gulf and Central Asian contact sites).
6. **Wiki surfaces.** A `reference/indus-seals` catalogue page, per-motif pages (the seated-figure / "Pashupati" group first), a sign-list browser, a decipherment-claims page graded by standing, and site dots on the atlas.

## Open questions

- Should the catalogue live as TS data files (like `/timeline` and `/bible`) or move into the database? At 5,000+ objects with sign sequences, a DB table plus a seed import is probably better.
- Should we contact HARP (harappa.com) and Penn for image permissions now, or after phase 3?
