import type { IndusObject, IndusText, ProvenanceGrade, Sourced } from "~/lib/indus/types";

/**
 * Styled scrollbar for every scrolling box on the Indus pages. Webkit rules
 * first; `scrollbar-width`/`scrollbar-color` only where webkit pseudo-elements
 * are unsupported, because setting `scrollbar-color` switches the webkit rules
 * off in current Chrome.
 */
export const SCROLL =
  "[&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent " +
  "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--color-scrollbar-thumb)] " +
  "supports-[not_selector(::-webkit-scrollbar)]:[scrollbar-width:thin] " +
  "supports-[not_selector(::-webkit-scrollbar)]:[scrollbar-color:var(--color-scrollbar-thumb)_transparent]";

export const ID_LABEL: Record<string, string> = {
  cisi: "CISI",
  icit: "ICIT",
  mahadevan: "IM77",
  excavation: "Field no.",
  report: "Report",
  accession: "Accession",
};

const STATUS_STYLE: Record<Sourced<string>["status"], string> = {
  stated: "border-border-dark text-text-primary",
  reported: "border-border-default text-text-secondary",
  unverified: "border-dashed border-amber-500/70 text-amber-700 dark:text-amber-300",
};

export const STATUS_HELP: Record<Sourced<string>["status"], string> = {
  stated: "printed in the cited source",
  reported: "from a transcription or secondary source; not yet checked against the printed page",
  unverified: "seen once; must be checked before it is cited",
};

/** One identifier, its kind, and how far it can be trusted. */
export function IdChip({ kind, id }: { kind: string; id: Sourced<string> }) {
  return (
    <span
      title={`${ID_LABEL[kind] ?? kind} — ${id.status}: ${STATUS_HELP[id.status]}`}
      className={`inline-flex items-baseline gap-1 whitespace-nowrap rounded border px-1.5 py-px text-xs ${STATUS_STYLE[id.status]}`}
    >
      <span className="text-[10px] uppercase tracking-wide opacity-70">{ID_LABEL[kind] ?? kind}</span>
      <span className="font-mono">{id.value}</span>
      {id.status === "unverified" && <span aria-label="unverified">?</span>}
    </span>
  );
}

/** The identifiers worth showing in a table row, most useful first. */
export function IdChips({ ids }: { ids: IndusObject["ids"] }) {
  const order = ["cisi", "excavation", "report", "accession", "icit", "mahadevan"] as const;
  const present = order.filter((k) => ids[k]);
  if (!present.length) return <span className="text-text-tertiary">—</span>;
  return (
    <span className="flex flex-wrap gap-1">
      {present.map((k) => (
        <IdChip key={k} kind={k} id={ids[k]!} />
      ))}
    </span>
  );
}

const GRADE_STYLE: Record<ProvenanceGrade, string> = {
  A: "bg-emerald-600/15 text-emerald-800 dark:text-emerald-300",
  B: "bg-sky-600/15 text-sky-800 dark:text-sky-300",
  C: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  D: "bg-rose-600/15 text-rose-800 dark:text-rose-300",
};

export function GradeBadge({ grade, title }: { grade: ProvenanceGrade; title?: string }) {
  return (
    <span
      title={title}
      className={`inline-flex h-5 w-5 items-center justify-center rounded text-xs font-semibold ${GRADE_STYLE[grade]}`}
    >
      {grade}
    </span>
  );
}

/**
 * A text as a row of sign numbers. Shown in the order the source records it;
 * the arrow says which way it reads.
 */
export function SignSequence({ text, compact = false }: { text: IndusText; compact?: boolean }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-0.5">
      {!compact && (
        <span className="mr-1 text-xs text-text-secondary" title={`reads ${text.direction}`}>
          {text.direction === "rtl" ? "←" : text.direction === "ltr" ? "→" : "↔"}
        </span>
      )}
      {text.signs.map((s, i) => (
        <span
          key={i}
          className="rounded bg-background-level2 px-1 font-mono text-[11px] leading-5 text-text-primary"
        >
          {s}
        </span>
      ))}
    </span>
  );
}
