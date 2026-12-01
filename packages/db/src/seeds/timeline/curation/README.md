# Timeline curation

Reviewed links and corrections that no single source file makes, kept in files so a reseed cannot
lose them.

**Why:** `pnpm db:seed:timeline` deletes a dataset's entities before re-importing it, and claims
cascade on both ends. A link or edit written straight into the database is gone the next time either
dataset is reseeded. Everything here is re-applied at the end of every seed run.

```bash
pnpm db:curate:timeline            # re-apply all sets (no reseed needed)
pnpm db:curate:timeline --check    # resolve and report, write nothing
pnpm db:curate:timeline --strict   # exit 1 if any entry could not be applied
```

| File | What it holds |
|---|---|
| `types.ts` | The contract: `CurationLink`, `CurationPatch`, `CurationSet`, and what `same_as` means |
| `apply.ts` | Undoes the previous run, then applies every set. Idempotent |
| `corridor.ts` | The corridor slice as a query (steppe to north India, 2000 BCE–800 CE) |
| `vocabulary.ts` | Controlled `type` and `region` lists. `canonicalType` is called by the importer for every record, so no dataset can write a free-text type; the source's own word is kept in `data.typeRaw` |
| `sets/*.ts` | One reviewed unit each, applied in file-name order |
| `sets/_graph.ts` | One read of every timeline entity, shared by the graph-wide rule sets (files starting `_` are not sets) |

Rules for a new set:

- Address entities by **slug**, never id. On a hand-written entry give the expected **name** too: CSV
  layers key rows by position, and a name mismatch is reported as drift instead of mis-linking.
- Every link and patch needs a **basis**: the evidence or the rule. It is stored on the claim.
- `same_as` is for one referent recorded twice. Two traditions' versions of a god are a relation
  (`syncretic_identification`, `linguistic_cognate`, …), not identity.
- New **entities** do not belong here. Add them to a source under `../sources/`; curation only links
  and corrects rows that exist.
- A set may read the database but must not write to it.

Curated claims carry the source `timeline-curation` and `qualifiers.curated = true`; a patched entity
keeps its pre-patch values in `data.curation.prev`.

## The sets

| Set | Scope | What it writes |
|---|---|---|
| `10-identity` | corridor | `same_as`: repeats, twin events, reviewed pairs |
| `12-graph-identity` | whole graph | `same_as`: exact repeats, World History cross-listings, shared Wikidata item, same name and year in two datasets |
| `20-deity-relations` | corridor | relations between deities that are not identity |
| `30-gandhara-pantheon-dates` | corridor | dates for the corpus pantheon |
| `40-corridor-sites` | corridor | `part_of`, `within_polity`, `patron_of`, `inscription_at` |
| `42-site-traditions` | whole graph | `site_of_tradition` for every site, stupa and temple; `in_family`; `branch_of` |
| `46-polities` | whole graph | belligerents to states held elsewhere (`same_as`) and to their rulers (`ruler_of`, `rulers_of`) |
| `48-discoveries` | whole graph | catalogue discovery event to the object discovered |
| `50-corridor-vocabulary` | corridor | type, region and corroborated confidence for the corridor CSV layers |
| `60-corridor-evidence` | corridor | inscriptions, manuscripts and translators to donors, schools and findspots |
| `62-classics` | classics | gods on stage to the deity graph; spelling variants |
| `70-mentions` | whole graph | `mentions`: an unstructured row to the ruler, conflict, site, deity, text or power it names |

**Rules versus reviewed lists.** A rule (every row with field X gets link Y) is recomputed from the
database on each run, so it covers rows added later and states its condition as the basis. A reviewed
list names both ends with their expected names. Prefer a rule where the source rows carry the fact;
keep a list for what only a reader can decide.

**`mentions` is not identity.** It says the row's words name the target, gated by date and by the
name being unambiguous. A row about the Roman Empire in 100 CE mentions it; it is not it.

**Where new edges should come from.** In order: (1) a relation the source rows already state, emitted
by the source module (`participant_in`, `author_of`, `part_of`); (2) a field on the row that names
another entity, turned into a link by a rule here; (3) a reviewed list. Free-text matching (`mentions`)
is the last resort and the only one that needs gates.
