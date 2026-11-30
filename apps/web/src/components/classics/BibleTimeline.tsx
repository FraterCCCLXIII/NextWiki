"use client";

import { useMemo, useState } from "react";
import { TimeLaneChart, type ChartLane } from "~/components/classics/TimeLaneChart";
import { CANON_LABEL, LOCATIONS, type Canon, type BibleBook } from "~/lib/classics/bible-data";
import { yearLabel, yearSpan } from "~/lib/classics/years";

// Literal class strings so Tailwind emits both themes.
const FILL: Record<Canon, string> = {
  ot: "fill-[#1d4ed8] dark:fill-[#7dd3fc]",
  deut: "fill-[#0f766e] dark:fill-[#5eead4]",
  nt: "fill-[#b45309] dark:fill-[#fbbf24]",
  otapoc: "fill-[#6d28d9] dark:fill-[#c4b5fd]",
  ntapoc: "fill-[#9a3412] dark:fill-[#fdba74]",
  gnostic: "fill-[#9d174d] dark:fill-[#f9a8d4]",
  heresy: "fill-[#3f6212] dark:fill-[#bef264]",
  ethiopian: "fill-[#334155] dark:fill-[#e2e8f0]",
};

const DOT: Record<Canon, string> = {
  ot: "bg-[#1d4ed8] dark:bg-[#7dd3fc]",
  deut: "bg-[#0f766e] dark:bg-[#5eead4]",
  nt: "bg-[#b45309] dark:bg-[#fbbf24]",
  otapoc: "bg-[#6d28d9] dark:bg-[#c4b5fd]",
  ntapoc: "bg-[#9a3412] dark:bg-[#fdba74]",
  gnostic: "bg-[#9d174d] dark:bg-[#f9a8d4]",
  heresy: "bg-[#3f6212] dark:bg-[#bef264]",
  ethiopian: "bg-[#334155] dark:bg-[#e2e8f0]",
};

interface Props {
  books: BibleBook[];
  canons: Canon[];
  minYear: number;
  maxYear: number;
  ariaLabel: string;
}

export function BibleTimeline({ books, canons, minYear, maxYear, ariaLabel }: Props) {
  const [on, setOn] = useState<Set<Canon>>(new Set(canons));

  const toggle = (canon: Canon) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(canon)) next.delete(canon);
      else next.add(canon);
      return next;
    });

  const lanes = useMemo<ChartLane[]>(
    () =>
      LOCATIONS.map((location) => ({
        label: location,
        items: books
          .filter((book) => book.location === location && on.has(book.canon))
          .sort((a, b) => a.from - b.from)
          .map((book) => ({
            id: book.id,
            label: book.title,
            from: book.from,
            to: book.to,
            fill: FILL[book.canon],
            marker: book.witnessYear,
            tooltip: `${book.title} — ${CANON_LABEL[book.canon]}, ${book.language}, ${book.genre}. Composed ${yearSpan(book.from, book.to)}. First attested ${book.witness}, ${yearLabel(book.witnessYear)}.`,
          })),
      })).filter((lane) => lane.items.length > 0),
    [books, on],
  );

  const shown = lanes.reduce((n, lane) => n + lane.items.length, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {canons.map((canon) => {
          const active = on.has(canon);
          return (
            <button
              key={canon}
              type="button"
              onClick={() => toggle(canon)}
              aria-pressed={active}
              className="flex items-center gap-2 rounded-full border border-border-default px-3 py-1 text-xs transition-colors hover:bg-background-level1"
              style={{ opacity: active ? 1 : 0.45 }}
            >
              <span aria-hidden className={`inline-block h-2.5 w-2.5 rounded-sm ${DOT[canon]}`} />
              {CANON_LABEL[canon]}
            </button>
          );
        })}
        <span className="ml-auto flex items-center gap-3 text-xs text-text-secondary">
          <span className="flex items-center gap-1">
            <span aria-hidden className="inline-block h-2 w-6 rounded-sm bg-current opacity-70" />
            composition
          </span>
          <span className="flex items-center gap-1">
            <span aria-hidden className="inline-block h-3 w-[2px] bg-current opacity-50" />
            first attestation
          </span>
          <span>{shown} texts</span>
        </span>
      </div>

      <TimeLaneChart lanes={lanes} minYear={minYear} maxYear={maxYear} ariaLabel={ariaLabel} labelWidth={250} />
    </div>
  );
}
