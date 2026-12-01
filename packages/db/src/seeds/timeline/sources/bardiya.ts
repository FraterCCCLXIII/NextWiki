import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readCsv } from "./_csv.js";
import { cleanText, parseDateText } from "../dates.js";
import { bardiyaLane } from "../normalize.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation, TimelineSource } from "../types.js";

/**
 * Achaemenid / Bardiya timeline (Messiah repo). Column 0 is the BCE period, column 1 the
 * region/group (used as the lane), column 2 the event, then significance, key figures, notes.
 */
const DATASET = "bardiya";
const LABEL = "Bardiya & Achaemenid";
const FILE = "Messiah/docs/appendices/achaemenid-bardiya-timeline.csv";
const LINKS_FILE = fileURLToPath(new URL("../../../../../../tools/timeline-links.mjs", import.meta.url));

const trunc = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const source: TimelineSource = {
  id: "bardiya",
  label: LABEL,
  trustTier: "tertiary",
  quality: { requireConfidence: false },
  async load({ root }) {
    const rows = readCsv(path.join(root, FILE));
    const records: TimelineRecord[] = [];
    const skipped: NonNullable<TimelineBundle["skipped"]> = [];

    rows.slice(1).forEach((r, i) => {
      const n = i + 1;
      const when = cleanText(r[0]);
      const ref = `${FILE}:row ${n}`;
      const parsed = parseDateText(when, "BCE");
      if (!parsed) return void skipped.push({ ref, reason: `unparseable period "${when}"` });

      const ev = cleanText(r[2]);
      const region = cleanText(r[1]) || "Bardiya";
      const span = parsed.end != null ? parsed.end - parsed.start : 0;
      const kind: "event" | "period" = parsed.end != null && span > 60 ? "period" : "event";
      const significance = cleanText(r[3]);
      const keyFigures = cleanText(r[4]);
      const researchNotes = cleanText(r[5]);
      const summary = [
        ev,
        significance && `Significance: ${significance}`,
        keyFigures && `Key figures: ${keyFigures}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      records.push({
        key: `bardiya-${i}`,
        dataset: DATASET,
        datasetLabel: LABEL,
        kind,
        name: trunc(ev || region, 90),
        summary: summary || undefined,
        start: parsed.start,
        end: parsed.end,
        approx: parsed.approx || undefined,
        lane: bardiyaLane(region),
        region,
        sources: [FILE],
        rank: kind === "period" ? Math.min(1, 0.5 + 0.3 * Math.min(1, span / 2000)) : 0.3,
        data: {
          dateText: when,
          reviewStatus: "under-research",
          sourceBasis: "tertiary source with uncited interpretive notes",
          researchNotes: researchNotes || undefined,
        },
      });
    });

    const linkModule = (await import(pathToFileURL(LINKS_FILE).href)) as {
      LINKS?: { from: string; to: string; type: string; cat: TimelineRelation["cat"]; basis?: string; source?: string }[];
    };
    const present = new Set(records.map((record) => record.key));
    const relations = (linkModule.LINKS ?? [])
      .filter((link) => link.from.startsWith("bardiya-") && link.to.startsWith("bardiya-"))
      .filter((link) => present.has(link.from) && present.has(link.to))
      .map((link) => ({
        from: `${DATASET}:${link.from}`,
        to: `${DATASET}:${link.to}`,
        type: link.type,
        cat: link.cat,
        basis: link.basis,
        sources: link.source ? [link.source] : undefined,
      }));
    return { records, relations, skipped };
  },
};

export default source;
