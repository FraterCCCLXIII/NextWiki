/**
 * Regenerates the seeded wiki page `reference/bible-timeline` from the same data
 * the two /bible charts render (bible-data.ts + bible-extra-data.ts), so the prose
 * tables and the charts cannot drift apart.
 *
 *   pnpm gen:bible-page
 *   pnpm db:page:update reference/bible-timeline     # push it into the database
 *
 * Run through `pnpm -F @repo/db exec tsx` (see the root package.json scripts):
 * tsx is a dependency of @repo/db, and these imports reach into apps/web sources.
 */
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { BOOKS, CANON_LABEL, type BibleBook, type Canon } from "../apps/web/src/lib/classics/bible-data";
import { EXTRA_BOOKS } from "../apps/web/src/lib/classics/bible-extra-data";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(
  repoRoot,
  "packages/db/src/seeds/developer/pages/reference/bible-timeline.md",
);

/** 50 -> "50 AD", -950 -> "950 BC". */
const year = (n: number) => (n < 0 ? `${-n} BC` : `${n} AD`);

/** A composition window: a single year stays single, a range keeps its dash. */
const span = (b: BibleBook) => (b.from === b.to ? year(b.from) : `${year(b.from)} – ${year(b.to)}`);

/** Earliest composition first, then alphabetical, so regeneration is stable. */
const byDate = (a: BibleBook, b: BibleBook) => a.from - b.from || a.title.localeCompare(b.title);

const canonBooks = BOOKS.filter((b) => b.canon === "ot" || b.canon === "deut" || b.canon === "nt");
const canonCount = (canon: Canon) => canonBooks.filter((b) => b.canon === canon).length;

const sections: { canon: Canon; heading: string; intro: string }[] = [
  {
    canon: "otapoc",
    heading: "Old Testament apocrypha and pseudepigrapha",
    intro: `Second Temple literature that was read and copied but not kept in the Hebrew canon: the Enoch
corpus, Jubilees, the Testaments, the Apocalypses, and the Story of Ahikar — a wisdom narrative
older than most of the Hebrew Bible that left its fingerprints on Tobit.`,
  },
  {
    canon: "ntapoc",
    heading: "New Testament apocrypha and early church orders",
    intro: `Gospels, acts, apocalypses and letters that circulated alongside the canonical books, plus the
church orders that regulated worship before the canon closed.`,
  },
  {
    canon: "gnostic",
    heading: "Gnostic writings",
    intro: `Mostly the Nag Hammadi library, buried around AD 350 and not read again until 1945, together with
the teachers — Basilides, Valentinus, Heracleon — whose works survive only as quotations in the
writers who refuted them.`,
  },
  {
    canon: "heresy",
    heading: "Condemned as heretical",
    intro: `Texts whose survival is itself an accident: Marcion's Gospel, Arius's *Thalia*, Mani's *Kephalaia*,
the Mandaean scriptures, Priscillian, Pelagius, Nestorius, Evagrius, Origen, the Cathars — and the
Waldensian and Lollard works that carried dissent into the later Middle Ages.`,
  },
  {
    canon: "ethiopian",
    heading: "Ethiopian canon",
    intro: `Ethiopia kept books the rest of Christianity lost and wrote its own. The Ge'ez versions of 1 Enoch
and Jubilees are the only complete texts of either, which is why those two are catalogued with the
pseudepigrapha above rather than here: the composition date belongs with the Qumran fragments, the
survival with Ethiopia.`,
  },
];

const canonTable = [
  "| Text | Group | Language | Genre | Place | Composed | First attested | Witness |",
  "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ...canonBooks
    .slice()
    .sort(byDate)
    .map(
      (b) =>
        `| ${b.title} | ${CANON_LABEL[b.canon]} | ${b.language} | ${b.genre} | ${b.location} | ${span(
          b,
        )} | ${year(b.witnessYear)} | ${b.witness} |`,
    ),
].join("\n");

const extraTable = (canon: Canon) =>
  [
    "| Text | Language | Genre | Place | Composed | First attested | Witness |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...EXTRA_BOOKS.filter((b) => b.canon === canon)
      .slice()
      .sort(byDate)
      .map(
        (b) =>
          `| ${b.title} | ${b.language} | ${b.genre} | ${b.location} | ${span(b)} | ${year(
            b.witnessYear,
          )} | ${b.witness} |`,
      ),
  ].join("\n");

const total = BOOKS.length + EXTRA_BOOKS.length;
const today = new Date().toISOString().slice(0, 10);

const page = `---
path: reference/bible-timeline
title: The Biblical Canon on One Timeline
author: NextWiki Team
createdAt: 2026-11-17T00:00:00.000Z
updated: ${today}T00:00:00.000Z
tags: [bible, canon, apocrypha, pseudepigrapha, gnostic, nag-hammadi, dead-sea-scrolls, ethiopian, reference]
---

${total} texts: ${BOOKS.length} in the canon and ${EXTRA_BOOKS.length} outside it, from the
Hebrew Bible through the apocrypha, the Nag Hammadi library and the texts the churches condemned,
to the Ge'ez canon of Ethiopia.

This page is the written companion to the [two charts](/bible), and it is generated from the same
data, so the dates here and the bars there cannot drift apart. For the material that predates all of
it, see [What Came Before Homer](/reference/before-homer); for the Greek and Near Eastern corpus, see
[the corpus timeline](/timeline).

## How the two dates work

Each entry carries two dates, and the distance between them is the interesting part.

**Composed** is a range, not a point. Where a book was written over centuries — the Torah, Isaiah,
the Gilgamesh tradition — the range says so rather than picking a century. Where scholarship
disagrees, the dominant position is used and the range is widened instead of resolved.

**First attested** is the earliest surviving physical witness: a Qumran manuscript, a papyrus, a
great codex, or, for much of the apocrypha, a medieval copy. It is never the date of writing, and
for the Mandaean and Cathar material it is more than a millennium later.

Where a text survives only in quotations by its opponents, the witness column says so. The date is
then the date of the refutation, not of the text, and the chart is measuring the argument rather
than the book.

## The canon (${BOOKS.length} books)

${canonCount("ot")} of the Hebrew Bible, ${canonCount("deut")} deuterocanonical, ${canonCount(
  "nt",
)} of the New
Testament. The deuterocanonical books are listed separately because the canons disagree about
them: they are scripture in the Catholic and Orthodox churches, absent from the Protestant Bible,
and in Ethiopia several of them are counted as distinct books rather than additions.

${canonTable}

## Outside the canon (${EXTRA_BOOKS.length} texts)

${sections
  .map(
    (s) =>
      `### ${s.heading} (${EXTRA_BOOKS.filter((b) => b.canon === s.canon).length})\n\n${s.intro}\n\n${extraTable(
        s.canon,
      )}`,
  )
  .join("\n\n")}

## What is still missing

Honest limits, so the page does not oversell itself:

- **Lost without trace.** The Donatist and Bogomil churches left almost no texts of their own; where
  a work survives only as a title or a refutation, it is not listed.
- **Fragmentary teachers.** Basilides, Valentinus and Heracleon survive in quotations that amount to
  a few thousand words between them; the dates given are for the works, not the fragments.
- **One-line citations.** Irenaeus and Epiphanius preserve dozens of sayings from unnamed opponents
  that are not separately catalogued here — they belong to an appendix of quotations, not to a date
  axis.
- **Manuscript catalogues.** The documentary genres — letters, contracts, archives — are represented
  by their collections on the [corpus timeline](/timeline), not book by book.

## Related

- [Books of the Bible — the charts](/bible)
- [What Came Before Homer](/reference/before-homer)
- [Greek Tragedy and Epic](/reference/greek-tragedies-and-epics)
`;

writeFileSync(target, page, "utf8");

const count = (canon: Canon) => EXTRA_BOOKS.filter((b) => b.canon === canon).length;

console.log(`Wrote ${target.replace(`${repoRoot}/`, "")}`);
console.log(`  ${total} rows: ${BOOKS.length} in the canon, ${EXTRA_BOOKS.length} outside it`);
console.log(`  ${sections.map((s) => `${s.heading}: ${count(s.canon)}`).join(", ")}`);
