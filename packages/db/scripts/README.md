# NextWiki Scripts

This directory contains utility scripts for setting up and managing your NextWiki development environment.

## Database Setup Scripts

### `setup-db.ts` (TypeScript)

A TypeScript script that creates a PostgreSQL database in Docker and configures your `.env` file with the connection string.

```bash
# Run with npm script
pnpm run db:setup

# Or directly
tsx scripts/setup-db.ts
```

### `setup-db.sh` (Bash)

A bash script that does the same as the TypeScript version but for users who prefer shell scripts.
Note: This script as of now does not migrate or seed the database.

```bash
# Make sure it's executable first (only needed once)
chmod +x scripts/setup-db.sh

# Run the script
./scripts/setup-db.sh
```

## Dataset Generators

### `gen-gandhara-royals.mjs`

Writes `src/seeds/timeline/sources/_gandhara-royals-data.ts` from the Desktop research corpus. It
takes the corpus directory as its argument — the extracted `all_royal_lines_research_files.zip`,
which holds `gandhara_bactria_atlas/` and `buddhist_royal_atlas/` — and never writes to it. The
diff verdicts against what the timeline already holds are maps at the top of the script, so
regenerating with them is byte-identical; edit the maps, not the generated file. The output has no
dataset of its own: `_gandhara-royals.ts` folds it into the `royals` dataset, so re-seed with
`pnpm db:seed:timeline --only royals`.

```bash
mkdir -p /tmp/gandhara
unzip -q ~/Desktop/Organize/"chatgpt recent work"/Gandhara/all_royal_lines_research_files.zip -d /tmp/gandhara
node packages/db/scripts/gen-gandhara-royals.mjs /tmp/gandhara
```

### `gen-gandhara-sites.mjs`

Writes `src/seeds/timeline/sources/_gandhara-sites-data.ts`: the 64 places of the in-repo atlas layer
(`apps/web/public/atlas/data/gandhara-bactria.js`) plus the corpus stupa atlas. Its argument is the
extracted `stupa_atlas_latest_*.zip`, which must contain `stupa_reconstruction/stupas.json`. As with
the royals generator, the verdicts are maps at the top of the script: `STUPA_PICK` for the rows the
timeline does not already carry and `STUPA_VERDICT` for every other corpus stupa. The script refuses
to write unless those sets cover all 47 corpus rows exactly once. Each place gets `country`, `form`
and `dateLabel` derived from the atlas `modern` string, `kind` and occupation window. The output has
no dataset of its own: `_gandhara-sites.ts` splits it, places into `sites` and stupas into `stupas`,
so re-seed with `pnpm db:seed:timeline --only sites,stupas`.

```bash
unzip -q -o ~/Desktop/Organize/"chatgpt recent work"/Gandhara/stupa_atlas_latest_2026-11-12.zip -d /tmp/gd-stupa
node packages/db/scripts/gen-gandhara-sites.mjs /tmp/gd-stupa
```

### `gen-gandhara-pantheon.mjs`

Writes `src/seeds/timeline/sources/_gandhara-pantheon-data.ts` from the corpus
`hindu-kush-pantheon-atlas/atlas.json`. Its argument is the extracted zip's top directory. The atlas
dates its material in prose only, so every record is written **undated** — imported for citation and
article work, but with no `time_start` and no place on the timeline; the 19 deity names the timeline
already holds are in `HELD`, so a regeneration never re-creates one. The output has no dataset of its
own:
`_gandhara-pantheon.ts` appends it to `pantheons`, so re-seed with
`pnpm db:seed:timeline --only pantheons`.

```bash
unzip -q -o ~/Desktop/Organize/"chatgpt recent work"/Gandhara/hindu-kush-pantheon-atlas.zip -d /tmp/gd-pantheon
node packages/db/scripts/gen-gandhara-pantheon.mjs /tmp/gd-pantheon/hindu-kush-pantheon-atlas
```

### `_gandhara-sources.ts`

The corpus's 11 declared source keys (`sco`, `neelis`, `bigr`, the five Iranica entries, `gandhari`,
`baums`, `oxus`), registered in `kosmo_sources` at the end of every timeline seed as
`gandhara:<key>` with publisher, licence and retrieval date. The same pass links each corridor
ruler's `time_start`/`time_end` claim to the keys its row cites. Titles and URLs come from
`_gandhara-royals-data.ts`; only the licence metadata lives here, and the module throws if the two
lists drift apart.

### `check-gandhara-atlas.ts`

Phase 4 guard. The map layer (`apps/web/public/atlas/data/gandhara-bactria.js`) is the source the
corridor site entities were generated from, so it is the one place they can drift. The check asserts
the other direction: every atlas place resolves to an entity or to a row that already holds it, none
is claimed twice, and the emitted points still match the layer. Exits 1 on a problem.

```bash
pnpm --filter @repo/db exec tsx scripts/check-gandhara-atlas.ts
```

### `import-gandhara-dossiers.ts`

Phase 5. Imports the corpus's nine `.md` dossiers as `reference/gandhara-*` wiki pages, idempotent by
path (a page that exists is left alone, so wiki edits survive a re-run). Pages are created as
unpublished drafts; `--publish` creates them published. `rendered_html` is left empty — the page route
renders it on first view.

```bash
pnpm --filter @repo/db exec tsx scripts/import-gandhara-dossiers.ts \
  ~/Desktop/Organize/"chatgpt recent work"/Gandhara            # drafts
```

### `resolve-gandhara-ids.mjs`

Resolves each atlas `wiki` title (and the named corpus stupas) to a Wikidata QID, a Pleiades id where
one exists and coordinates, writing `gandhara-site-ids.json`. That cache is committed so the site
generator runs offline and a regeneration is byte-identical; run this only to refresh an id. It needs
the network. `--dry` prints without writing. A QID whose article coordinates sit far from the atlas
point is rejected in the generator's `REJECT_ID` map rather than accepted silently.

```bash
node packages/db/scripts/resolve-gandhara-ids.mjs
```

## What These Scripts Do

1. Check if Docker is installed and running
2. Create a PostgreSQL container for NextWiki if it doesn't exist
3. Start the container if it exists but isn't running
4. Create or update your `.env` file with the database connection string

## Container Details

The scripts create a Docker container with the following configuration:

- **Container Name**: nextwiki-postgres
- **PostgreSQL User**: nextwiki
- **PostgreSQL Password**: nextwiki_password
- **Database Name**: nextwiki
- **Port**: 5432 (standard PostgreSQL port)

## After Running the Script

After the script completes successfully, you should:

1. Run database migrations: `npm run db:migrate`
2. Start the NextWiki application: `npm run dev`

## Managing the Container

- **Stop the container**: `docker stop nextwiki-postgres`
- **Start the container**: `docker start nextwiki-postgres`
- **Remove the container**: `docker rm nextwiki-postgres` (only do this if you want to reset everything)
- **View container logs**: `docker logs nextwiki-postgres`
