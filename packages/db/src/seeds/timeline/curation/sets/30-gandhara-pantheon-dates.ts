import { sql } from "drizzle-orm";
import type { CurationPatch, CurationSet } from "../types.js";

/**
 * DATE RANGES FOR THE UNDATED HINDU KUSH / GANDHĀRA PANTHEON ROWS.
 *
 * The corpus dates this material in prose only, so its 55 entities were imported with no year and
 * stayed off the timeline. Each range below is read from the row's own prose label (`data.period` on
 * a tradition, `data.dateLabel` on a deity) and nothing else, so the basis is the corpus's wording.
 *
 * What the range means: the window in which the figure is ATTESTED (coins struck, ethnography
 * recorded, text composed), not when the cult began. A Kalash god dated 1801–2026 is a god recorded
 * by ethnographers in those centuries; the corpus says nothing of its age, and neither does this.
 *
 * Historical years (negative = BCE); null end = living tradition. A label with no map entry is left
 * undated on purpose and reported by the label, never guessed.
 */
const NOW = 2026;
const h = (y: number) => (y < 0 ? y + 1 : y); // historical -> astronomical
type Range = { from: number; to: number | null; min?: number; max?: number; confidence?: string; note?: string };

const LABELS: Record<string, Range | null> = {
  "Especially 1st–4th centuries CE": { from: 1, to: 400 },
  "Especially 5th–8th centuries CE": { from: 401, to: 800 },
  "1st century BCE": { from: -100, to: -1 },
  "Manuscripts largely early centuries CE": { from: 1, to: 300, note: "the Gāndhārī manuscripts; some are dated a little earlier" },
  "First millennium BCE onward; older oral strata": { from: -1000, to: null, min: -1500, max: -600 },
  "Second–first millennia BCE; approximate textual strata": { from: -2000, to: -1 },
  "Ethnography: 19th–21st centuries": { from: 1801, to: null },
  "Recorded 1890–91; conversion 1895–96": { from: 1890, to: 1896 },
  "Historical; temple recorded in 1891": { from: 1891, to: 1896, note: "end taken from the conversion of Kafiristan in 1895–96, stated on the Kati rows" },
  "Before 1895–96; later recollections": { from: 1801, to: 1896, confidence: "low", note: "'before 1895–96' gives only an end; the start is the beginning of the century of record" },
  "Nīlamata: early medieval, dating debated": { from: 500, to: 900, min: 500, max: 800, confidence: "low" },
  "Historical survivals; modern ethnography": { from: 1801, to: null, confidence: "low" },
  "Modern Ismaili contexts; historical layers": { from: 1801, to: null, confidence: "low" },
  // The corpus says the research has not been done; there is nothing to read a range from.
  "Modern ethnographic research needed": null,
};

const set: CurationSet = {
  id: "gandhara-pantheon-dates",
  label: "Attestation ranges for the undated Gandhāra pantheon rows, from the corpus's own prose labels",
  async load(db) {
    const res = (await db.execute(sql`
      select slug, name, coalesce(data->>'dateLabel', data->>'period') as label
      from kosmo_entities where slug like 'tl-pantheons-gandhara-%' and time_start is null`)) as unknown;
    const rows = (Array.isArray(res) ? res : ((res as { rows?: unknown[] }).rows ?? [])) as { slug: string; name: string; label: string | null }[];
    const patches: CurationPatch[] = [];
    for (const r of rows) {
      const range = r.label ? LABELS[r.label] : undefined;
      if (range === null) continue; // deliberately undated
      if (!range) throw new Error(`gandhara-pantheon-dates: no range for label "${r.label}" on ${r.slug}; add it to LABELS (or map it to null)`);
      patches.push({
        slug: r.slug,
        basis: `corpus label "${r.label}"${range.note ? ` (${range.note})` : ""}; an attestation window, not an origin date`,
        set: {
          start: h(range.from),
          end: range.to == null ? NOW : h(range.to),
          startMin: range.min != null ? h(range.min) : undefined,
          startMax: range.max != null ? h(range.max) : undefined,
          approx: true,
          confidence: range.confidence,
          data: { dateBasis: `attestation window read from the corpus label "${r.label}"; not an origin date`, living: range.to == null || undefined },
        },
      });
    }
    return { patches };
  },
};
export default set;
