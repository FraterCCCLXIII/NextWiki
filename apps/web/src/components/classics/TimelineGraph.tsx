"use client";

import { useMemo, useState } from "react";
import { TimeLaneChart, type ChartLane } from "~/components/classics/TimeLaneChart";
import { KIND_LABEL, WORKS, type WorkKind } from "~/lib/classics/timeline-data";
import { yearSpan } from "~/lib/classics/years";

const MIN_YEAR = -2700;
const MAX_YEAR = 700;

const KINDS: WorkKind[] = ["mesopotamia", "egypt", "levant", "vedic", "aegean", "epic", "tragedy", "hymn", "prophecy", "cult"];

// Literal class strings, so Tailwind emits both themes: deep on paper, bright on black.
const FILL: Record<WorkKind, string> = {
  tragedy: "fill-[#b45309] dark:fill-[#fbbf24]",
  epic: "fill-[#1d4ed8] dark:fill-[#7dd3fc]",
  hymn: "fill-[#047857] dark:fill-[#34d399]",
  prophecy: "fill-[#7c3aed] dark:fill-[#c084fc]",
  cult: "fill-[#be123c] dark:fill-[#fb7185]",
  aegean: "fill-[#475569] dark:fill-[#cbd5e1]",
  mesopotamia: "fill-[#92400e] dark:fill-[#fdba74]",
  levant: "fill-[#4d7c0f] dark:fill-[#a3e635]",
  egypt: "fill-[#0e7490] dark:fill-[#22d3ee]",
  vedic: "fill-[#9d174d] dark:fill-[#f9a8d4]",
};

const DOT: Record<WorkKind, string> = {
  tragedy: "bg-[#b45309] dark:bg-[#fbbf24]",
  epic: "bg-[#1d4ed8] dark:bg-[#7dd3fc]",
  hymn: "bg-[#047857] dark:bg-[#34d399]",
  prophecy: "bg-[#7c3aed] dark:bg-[#c084fc]",
  cult: "bg-[#be123c] dark:bg-[#fb7185]",
  aegean: "bg-[#475569] dark:bg-[#cbd5e1]",
  mesopotamia: "bg-[#92400e] dark:bg-[#fdba74]",
  levant: "bg-[#4d7c0f] dark:bg-[#a3e635]",
  egypt: "bg-[#0e7490] dark:bg-[#22d3ee]",
  vedic: "bg-[#9d174d] dark:bg-[#f9a8d4]",
};

export function TimelineGraph() {
  const [on, setOn] = useState<Set<WorkKind>>(new Set(KINDS));

  const toggle = (kind: WorkKind) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(kind)) next.delete(kind);
      else next.add(kind);
      return next;
    });

  // Lanes are authors, ordered by the earliest work each one contains.
  const lanes = useMemo<ChartLane[]>(() => {
    const byAuthor = new Map<string, typeof WORKS>();
    for (const work of WORKS) {
      if (!on.has(work.kind)) continue;
      byAuthor.set(work.author, [...(byAuthor.get(work.author) ?? []), work]);
    }
    return [...byAuthor.entries()]
      .map(([author, works]) => ({
        label: author,
        earliest: Math.min(...works.map((w) => w.from)),
        items: works
          .sort((a, b) => a.from - b.from)
          .map((work) => ({
            id: work.id,
            label: work.title,
            from: work.from,
            to: work.to,
            fill: FILL[work.kind],
            href: work.href,
            tooltip: `${work.title} — ${work.author} (${yearSpan(work.from, work.to)})`,
          })),
      }))
      .sort((a, b) => a.earliest - b.earliest)
      .map(({ label, items }) => ({ label, items }));
  }, [on]);

  const shown = lanes.reduce((n, lane) => n + lane.items.length, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {KINDS.map((kind) => {
          const active = on.has(kind);
          return (
            <button
              key={kind}
              type="button"
              onClick={() => toggle(kind)}
              aria-pressed={active}
              className="flex items-center gap-2 rounded-full border border-border-default px-3 py-1 text-xs transition-colors hover:bg-background-level1"
              style={{ opacity: active ? 1 : 0.45 }}
            >
              <span aria-hidden className={`inline-block h-2.5 w-2.5 rounded-sm ${DOT[kind]}`} />
              {KIND_LABEL[kind]}
            </button>
          );
        })}
        <span className="ml-auto text-xs text-text-secondary">{shown} works</span>
      </div>

      <TimeLaneChart
        lanes={lanes}
        minYear={MIN_YEAR}
        maxYear={MAX_YEAR}
        ariaLabel="Timeline of the Greek, Near Eastern and biblical-period texts, 2700 BC to AD 700"
      />
    </div>
  );
}
