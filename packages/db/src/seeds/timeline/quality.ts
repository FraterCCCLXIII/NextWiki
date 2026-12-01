import type { TimelineBundle, TimelineRecord, TimelineSource } from "./types.js";
import type { ValidationReport } from "./import.js";

export type TimelineQualityIssue = {
  ref: string;
  severity: "error" | "warning";
  reason: string;
};

const KNOWN_CONFIDENCE = new Set([
  "high",
  "medium",
  "low",
  "speculative",
  "extension",
  "in source",
  "in-source",
  "interpretive",
]);

const isWeakTier = (source: TimelineSource) =>
  source.trustTier === "tertiary" || source.trustTier === "generated";

function recordRef(record: TimelineRecord): string {
  return `${record.dataset}:${record.key}`;
}

/**
 * Checks provenance and relation integrity without changing the import data.
 * These checks are warnings by default and become seed-blocking errors with
 * `run.ts --strict`.
 */
export function qualityIssues(
  source: TimelineSource,
  bundle: TimelineBundle,
  report: ValidationReport,
): TimelineQualityIssue[] {
  const issues: TimelineQualityIssue[] = [];
  const requireSources = source.quality?.requireSources ?? true;
  const requireConfidence = source.quality?.requireConfidence ?? isWeakTier(source);

  for (const record of report.valid) {
    const ref = recordRef(record);
    const sources = record.sources?.filter((value): value is string => typeof value === "string").map((value) => value.trim()).filter(Boolean) ?? [];
    if (requireSources && sources.length === 0) {
      issues.push({ ref, severity: "error", reason: "missing provenance source" });
    }
    if (requireConfidence && !record.confidence?.trim()) {
      issues.push({ ref, severity: "error", reason: "missing evidence confidence" });
    }
    if (record.confidence && !KNOWN_CONFIDENCE.has(record.confidence.trim().toLowerCase())) {
      issues.push({ ref, severity: "warning", reason: `unknown confidence "${record.confidence}"` });
    }
  }

  const validRefs = new Set(report.valid.map(recordRef));
  for (const relation of bundle.relations ?? []) {
    if (!validRefs.has(relation.from) || !validRefs.has(relation.to)) {
      issues.push({
        ref: `${relation.from} -> ${relation.to}`,
        severity: "error",
        reason: "relation endpoint is not present in the valid record set",
      });
    }
  }

  return issues;
}
