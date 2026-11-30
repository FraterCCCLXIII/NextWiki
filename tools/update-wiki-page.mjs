/**
 * Pushes edited seed markdown into an existing `wiki_pages` row.
 *
 * The wiki route serves `rendered_html` whenever `rendered_html_updated_at > updated_at`,
 * so changing only the content leaves a stale render in place (a duplicated title, an old
 * table). This clears the cached HTML as well, so the next request re-renders.
 *
 *   DATABASE_URL=postgres://user@localhost:5432/nextwiki \
 *     pnpm db:page:update reference/bible-timeline reference/before-homer
 *
 * Arguments are page paths under packages/db/src/seeds/developer/pages/, or explicit
 * .md file paths. Rows are never inserted: run the seeder first (`pnpm db:seed`).
 *
 * `pg` is a dependency of @repo/db, which is where the seeder talks to the database;
 * createRequire looks for it there rather than adding a second copy at the repo root.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const seedRoot = resolve(repoRoot, "packages/db/src/seeds/developer/pages");
const { Client } = createRequire(resolve(repoRoot, "packages/db/package.json"))("pg");

/** Minimal frontmatter reader: the seed files use flat `key: value` lines only. */
function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, content: raw };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    data[line.slice(0, separator).trim()] = line
      .slice(separator + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return { data, content: raw.slice(match[0].length) };
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("usage: pnpm db:page:update <page-path|file.md> [...more]");
  console.error("   eg: pnpm db:page:update reference/bible-timeline");
  process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("DATABASE_URL is not set.");
  console.error(
    "   eg: DATABASE_URL=postgres://user@localhost:5432/nextwiki pnpm db:page:update reference/bible-timeline",
  );
  process.exit(1);
}

const client = new Client({ connectionString });
await client.connect();

let failed = 0;
try {
  for (const arg of args) {
    const file = isAbsolute(arg) || arg.endsWith(".md") ? resolve(arg) : resolve(seedRoot, `${arg}.md`);

    let source;
    try {
      source = parseFrontmatter(readFileSync(file, "utf8"));
    } catch (error) {
      console.error(`✗ ${arg}: cannot read ${file} (${error.message})`);
      failed++;
      continue;
    }

    const path = (source.data.path ?? arg).replace(/^\/+/, "");
    const title = source.data.title ?? null;

    const { rowCount } = await client.query(
      `UPDATE wiki_pages
          SET content = $2,
              title = COALESCE($3, title),
              updated_at = now(),
              rendered_html = NULL,
              rendered_html_updated_at = NULL
        WHERE path = $1`,
      [path, source.content, title],
    );

    if (rowCount === 0) {
      console.error(`✗ ${path}: no such page — run the seeder first (pnpm db:seed)`);
      failed++;
    } else {
      console.log(`✓ ${path}: content updated, cached render cleared`);
    }
  }
} finally {
  await client.end();
}

if (failed > 0) {
  console.error(`${failed} page(s) not updated.`);
  process.exit(1);
}
