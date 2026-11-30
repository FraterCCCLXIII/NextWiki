#!/usr/bin/env tsx
/**
 * Phase 5: imports the Gandhāra corpus dossiers (the nine `.md` files in the Desktop folder) as wiki
 * pages under `reference/gandhara-*`, so the prose the entities were built from is readable and
 * editable in the wiki rather than stranded outside it.
 *
 *   pnpm --filter @repo/db exec tsx scripts/import-gandhara-dossiers.ts <corpus-dir> [--publish]
 *
 * <corpus-dir> is the Gandhāra folder itself. Pages are created UNPUBLISHED by default: an import of
 * nine research dossiers is a draft for an editor to review, and publishing is a separate decision.
 * `--publish` creates them published.
 *
 * Idempotent by path: a page that already exists is left alone (its content may have been edited in
 * the wiki), and only its absence is reported. `rendered_html` is left empty on purpose — the page
 * route renders and stores it on first view.
 */
import fs from "node:fs";
import path from "node:path";
import { eq } from "drizzle-orm";
import { db } from "../src/index.js";
import { wikiPageRevisions, wikiPages } from "../src/schema/index.js";
import { ensureImportUser } from "../src/seeds/kosmo/util.js";

const args = process.argv.slice(2);
const publish = args.includes("--publish");
const corpusDir = args.find((a) => !a.startsWith("--"));
if (!corpusDir || !fs.existsSync(corpusDir)) {
  console.error("usage: import-gandhara-dossiers.ts <corpus-dir> [--publish]");
  process.exit(1);
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const files = fs.readdirSync(corpusDir).filter((f) => f.endsWith(".md")).sort();
const userId = await ensureImportUser(db);

let created = 0;
let skipped = 0;
for (const file of files) {
  const raw = fs.readFileSync(path.join(corpusDir, file), "utf8");
  const heading = raw.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const title = (heading ?? file.replace(/\.md$/, "").replace(/[_-]+/g, " ")).slice(0, 200);
  const path_ = `reference/gandhara-${slug(file.replace(/\.md$/, ""))}`;

  const [existing] = await db.select({ id: wikiPages.id }).from(wikiPages).where(eq(wikiPages.path, path_)).limit(1);
  if (existing) {
    console.log(`  exists  ${path_}`);
    skipped++;
    continue;
  }
  await db.transaction(async (tx) => {
    const [page] = await tx
      .insert(wikiPages)
      .values({
        path: path_,
        title,
        content: raw,
        editorType: "markdown",
        isPublished: publish,
        createdById: userId,
        updatedById: userId,
      })
      .returning();
    if (!page) throw new Error(`failed to create ${path_}`);
    await tx.insert(wikiPageRevisions).values({
      pageId: page.id,
      content: raw,
      title,
      path: path_,
      editorType: "markdown",
      isPublished: publish,
      revisionType: "created",
      changeSummary: `Imported from the Gandhāra corpus (${file})`,
      createdById: userId,
    });
  });
  console.log(`  created ${path_}`);
  created++;
}

console.log(`dossiers ${files.length}, created ${created} (${publish ? "published" : "draft"}), already present ${skipped}`);
