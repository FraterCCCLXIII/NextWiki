# Cosmographica Collection Batches

This backlog is for evidence collection only. It does not authorize hypotheses, influence claims, identity merges, or inferred relationships.

## Operating Rules

- Add records as `reviewStatus: not-reviewed` and `assessment: unassessed`.
- Preserve each source's original date wording, calendar, uncertainty, language, and scope.
- Require a source reference for every factual record; prefer edition, page, line, catalogue, or excavation locator over a general URL.
- Store aliases as aliases. Do not merge people, places, polities, traditions, or texts without an explicit source-backed identity statement.
- Add only relationships explicitly stated by a source: `located_in`, `mentions`, `dated_by`, `attested_at`, `ruled_by`, `part_of`, or equivalent.
- Keep competing dates and descriptions as separate statements with separate provenance.
- Quarantine malformed records, unresolved endpoints, and source-free claims while allowing valid records in the same batch to proceed.

## Priority Batches

### 1. Taxila–Swat–Gandhara, 550–300 BCE

Collect sites, rulers, polities, inscriptions, coins, texts, excavation reports, and explicit place attestations. Preserve Gandhāra, Gandhari, Taxila, Takṣaśilā, Pushkalavati, and local spellings as distinct labels until sources establish equivalence.

### 2. Arachosia–Kandahar, 550–300 BCE

Collect Kandahar and Old Kandahar records, satrapal or administrative attestations, settlements, inscriptions, coins, ceramics, and excavation reports. This is currently the largest structured-data blank.

### 3. Bactria–Sogdiana, 550–250 BCE

Collect Bactra, Sogdian settlements, Achaemenid administration, Alexander-era records, coins, inscriptions, and Greco-Bactrian evidence. Preserve Bactria, Bactriana, Bāxtriš, and Greek/Latin forms as aliases rather than automatic merges.

### 4. Behistun and the Eastern Revolts, 522–519 BCE

Create standalone Source and Statement records for the inscription: language, transcription, translation, edition, lines, named people, places, and events. Attach claims to passage locators; do not treat later narratives as interchangeable with the inscription.

### 5. Achaemenid Eastern Provinces

Collect explicit attestations for Gandhāra, Arachosia, Bactria, Drangiana, Sattagydia, and neighboring administrative units. Record the source's geographic terminology exactly rather than normalizing “eastern provinces” into a modern region.

### 6. Mauryan Northwest, 322–185 BCE

Collect Chandragupta, Bindusara, and Ashoka records; Taxila and Kandahar material; edicts; inscriptions; sites; and administrative evidence. Preserve different date ranges and attribution traditions as competing statements.

### 7. Early Buddhist Archaeology, 300–100 BCE

Collect stupas, relic deposits, inscriptions, monastic sites, and dated artifacts. This batch records archaeological evidence only; it must not create links to earlier Achaemenid persons without explicit source evidence.

### 8. Regional Text and Inscription Catalogue

Catalogue Gandhari, Kharosthi, Aramaic, Old Persian, Greek, and early Brahmi records with language, script, edition, date, findspot, repository, and locator fields.

### 9. Alias and Place-Name Registry

Collect attested Iranian, Greek, Sanskrit, Prakrit, Gandhari, Aramaic, and modern spellings. Store alias type and source; do not infer that similar names identify the same entity.

### 10. Existing-Record Provenance Upgrade

Replace broad Wikipedia or file-level citations with author, title, edition, publication date, retrieval date, page/line locator, and source stance. Treat gap-fill rows as discovery leads until independently sourced.

## Batch Acceptance Criteria

- Every new record has a stable key, record type, original date text, and at least one source reference.
- Every source reference identifies the work or dataset and a locator when one exists.
- Every alias retains its source and does not silently merge entities.
- Every relation is explicitly source-attested and has resolvable endpoints.
- No record contains generated influence, continuity, identity, or religious-comparison claims.
- A batch report lists added records, skipped rows, unresolved matches, duplicate candidates, and source gaps.
- Re-running a batch is idempotent and does not overwrite competing statements.

## First Deliverable

Produce a collection manifest for Batch 1 with candidate records from existing local inputs, then enrich only those candidates with independent source and locator metadata. Do not promote the manifest itself to historical evidence.
