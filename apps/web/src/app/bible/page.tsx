import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "~/components/layout/MainLayout";
import { BibleTimeline } from "~/components/classics/BibleTimeline";
import { BOOKS, CANON_LABEL, LOCATIONS, type BibleBook } from "~/lib/classics/bible-data";
import { EXTRA_BOOKS } from "~/lib/classics/bible-extra-data";
import { yearLabel, yearSpan } from "~/lib/classics/years";

export const metadata: Metadata = {
  title: "Timeline · Books of the Bible",
  description:
    "Every book of the Bible, with the apocrypha, the gnostic library and the condemned texts, plotted by place, date and earliest surviving witness.",
};

function lanes(books: BibleBook[]) {
  return LOCATIONS.map((location) => ({
    location,
    books: books.filter((b) => b.location === location).sort((a, p) => a.from - p.from),
  })).filter((l) => l.books.length > 0);
}

const anchor = (prefix: string, location: string) =>
  `${prefix}-${location.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

function BookTables({ books, prefix }: { books: BibleBook[]; prefix: string }) {
  return (
    <div className="space-y-8">
      {lanes(books).map((lane) => (
        <div key={lane.location} className="space-y-2">
          <h3 id={anchor(prefix, lane.location)} className="scroll-mt-20 text-lg font-medium">
            {lane.location}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border-default text-left text-xs uppercase tracking-wide text-text-secondary">
                  <th className="py-2 pr-4 font-medium">Text</th>
                  <th className="py-2 pr-4 font-medium">Group</th>
                  <th className="py-2 pr-4 font-medium">Language</th>
                  <th className="py-2 pr-4 font-medium">Genre</th>
                  <th className="py-2 pr-4 font-medium">Composed</th>
                  <th className="py-2 pr-4 font-medium">First attested</th>
                  <th className="py-2 font-medium">Witness</th>
                </tr>
              </thead>
              <tbody>
                {lane.books.map((book) => (
                  <tr key={book.id} className="border-b border-border-default/50">
                    <td className="py-1.5 pr-4 font-medium">{book.title}</td>
                    <td className="py-1.5 pr-4 text-text-secondary">{CANON_LABEL[book.canon]}</td>
                    <td className="py-1.5 pr-4 text-text-secondary">{book.language}</td>
                    <td className="py-1.5 pr-4 text-text-secondary">{book.genre}</td>
                    <td className="py-1.5 pr-4 whitespace-nowrap text-text-secondary">
                      {yearSpan(book.from, book.to)}
                    </td>
                    <td className="py-1.5 pr-4 whitespace-nowrap text-text-secondary">
                      {yearLabel(book.witnessYear)}
                    </td>
                    <td className="py-1.5 text-text-secondary">{book.witness}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

const count = (canon: BibleBook["canon"]) => EXTRA_BOOKS.filter((b) => b.canon === canon).length;

export default function BiblePage() {
  const otCount = BOOKS.filter((b) => b.canon === "ot").length;
  const deutCount = BOOKS.filter((b) => b.canon === "deut").length;
  const ntCount = BOOKS.filter((b) => b.canon === "nt").length;

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-10 p-4 md:p-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Books of the Bible</h1>
          <p className="max-w-3xl text-text-secondary">
            {BOOKS.length} books in the canon — {otCount} of the Hebrew Bible, {deutCount}{" "}
            deuterocanonical, {ntCount} of the New Testament — and {EXTRA_BOOKS.length} more outside
            it: the Old Testament pseudepigrapha, the New Testament apocrypha, the Nag Hammadi library
            and the texts the churches condemned. Grouped by the place they were written, with the
            composition window as a bar and the earliest surviving manuscript as a tick.
          </p>
          <p className="max-w-3xl text-sm text-text-secondary">
            Dates are the mainstream scholarly ranges, not traditional attributions; where authorship
            and place are contested the dominant position is used and the range is widened rather than
            resolved. &ldquo;First attested&rdquo; means the earliest surviving physical witness — a
            Qumran manuscript, a papyrus, a codex, or a medieval copy — not the date of writing. New
            Testament places are the traditional places of writing.
          </p>
          <p className="flex flex-wrap gap-4 text-sm">
            <Link href="/timeline" className="text-text-primary underline underline-offset-4">
              Timeline of Greek and Near Eastern texts
            </Link>
            <Link href="/reference/before-homer" className="text-text-primary underline underline-offset-4">
              Everything before Homer
            </Link>
            <Link href="/reference/greek-mystery-cult-texts" className="text-text-primary underline underline-offset-4">
              Greek mystery cult texts
            </Link>
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">The canon</h2>
          <BibleTimeline
            books={BOOKS}
            canons={["ot", "deut", "nt"]}
            minYear={-1000}
            maxYear={400}
            ariaLabel="Timeline of the canonical books of the Bible, 1000 BC to AD 400, with the earliest surviving manuscript witness for each"
          />
          <h2 className="pt-4 text-2xl font-semibold">Metadata by place</h2>
          <BookTables books={BOOKS} prefix="canon" />
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Outside the canon</h2>
          <p className="max-w-3xl text-text-secondary">
            {EXTRA_BOOKS.length} texts that were read, copied, argued over and mostly not kept:{" "}
            {count("otapoc")} Old Testament pseudepigrapha, {count("ntapoc")} New Testament apocrypha
            and early church orders, {count("gnostic")} gnostic writings (nearly all of Nag Hammadi),{" "}
            {count("heresy")} texts condemned as heretical — from Marcion and Arius to Mani, the
            Mandaeans and the Cathars — and {count("ethiopian")} Ethiopian works, including the books
            of the Ge'ez canon that exist nowhere else.
          </p>
          <p className="max-w-3xl text-sm text-text-secondary">
            The second axis runs to AD 1700 because that is when some of these texts first surface in
            any copy at all: the Nag Hammadi codices were buried around AD 350 and not read again
            until 1945, and the Mandaean scriptures survive only in late manuscripts. The Ethiopian
            canon preserves more than any other church — 81 books, including 1 Enoch and Jubilees,
            whose Ge'ez versions are the only complete texts of either. Where a work is
            known solely from quotations in its opponents, the witness says so — the chart is then
            measuring the refutation, not the text.
          </p>
          <BibleTimeline
            books={EXTRA_BOOKS}
            canons={["otapoc", "ntapoc", "gnostic", "heresy", "ethiopian"]}
            minYear={-400}
            maxYear={1700}
            ariaLabel="Timeline of the apocrypha, pseudepigrapha, gnostic writings and condemned texts, with the earliest surviving witness for each"
          />
          <h2 className="pt-4 text-2xl font-semibold">Metadata by place</h2>
          <BookTables books={EXTRA_BOOKS} prefix="outside" />
        </section>
      </div>
    </MainLayout>
  );
}
