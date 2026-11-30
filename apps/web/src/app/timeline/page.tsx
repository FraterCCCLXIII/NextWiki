import type { Metadata } from "next";
import Link from "next/link";
import { MainLayout } from "~/components/layout/MainLayout";
import { TimelineGraph } from "~/components/classics/TimelineGraph";
import { WORKS, LIST } from "~/lib/classics/timeline-data";
import { yearLabel } from "~/lib/classics/years";

export const metadata: Metadata = {
  title: "Timeline · From Sumer to late antiquity",
  description:
    "A timeline graph of every dated work in the corpus, from the Instructions of Shuruppak to the Dionysiaca.",
};

export default function TimelinePage() {
  const dated = WORKS.length;
  const earliest = Math.min(...WORKS.map((w) => w.from));
  const latest = Math.max(...WORKS.map((w) => w.to));

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Timeline of the corpus
          </h1>
          <p className="max-w-3xl text-text-secondary">
            {dated} dated works, from the Sumerian <em>Instructions of Shuruppak</em> to the{" "}
            <em>Dionysiaca</em> — the Greek material begins at the <em>Iliad</em>, 1,850 years into the
            chart. Bars span the composition window where a work cannot be dated to a single year; a
            short bar means a fixed date, a long one means the date is a range. Click a bar to open the
            entry for that work.
          </p>
          <p className="flex flex-wrap gap-3 text-sm">
            <Link href={LIST} className="text-text-primary underline underline-offset-4">
              Chronological list
            </Link>
            <Link
              href="/reference/greek-tragedies-and-epics-catalogue"
              className="text-text-primary underline underline-offset-4"
            >
              Catalogue of the complete texts
            </Link>
            <Link
              href="/reference/characters-in-every-play"
              className="text-text-primary underline underline-offset-4"
            >
              Characters in every play
            </Link>
            <Link
              href="/reference/before-homer"
              className="text-text-primary underline underline-offset-4"
            >
              Everything before Homer
            </Link>
          </p>
          <p className="text-xs text-text-secondary">
            Span: {yearLabel(earliest)} – {yearLabel(latest)}
          </p>
        </header>

        <TimelineGraph />
      </div>
    </MainLayout>
  );
}
