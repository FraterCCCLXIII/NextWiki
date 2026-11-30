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
| `vocabulary.ts` | Controlled `type` and `region` lists |
| `sets/*.ts` | One reviewed unit each, applied in file-name order |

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
