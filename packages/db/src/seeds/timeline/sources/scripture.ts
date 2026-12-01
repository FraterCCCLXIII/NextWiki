import { fileURLToPath, pathToFileURL } from "node:url";
import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation, TimelineSource } from "../types.js";

/**
 * Biblical and para-biblical books: the Hebrew Bible, the deuterocanon, the New Testament, the Old
 * and New Testament apocrypha, the gnostic and condemned texts and the Ethiopian canon, as charted on
 * the Bible page (`apps/web/src/lib/classics/bible-data.ts` and `bible-extra-data.ts`).
 *
 * Each book becomes a `text` dated by its composition window (start = early bound, both bounds kept),
 * with language, genre, place of composition and the earliest surviving witness in `data`. Each of
 * the eight canon groups becomes an undated node, and every book is `part_of` its group. Dates and
 * witnesses are the chart's own; nothing is added here.
 */
const ROOT = new URL("../../../../../../", import.meta.url);
const DATASET = "scripture";
const LABEL = "Biblical & para-biblical books";

interface Book { id: string; title: string; canon: string; language: string; genre: string; location: string; from: number; to: number; witness: string; witnessYear: number }

const source: TimelineSource = {
  id: "scripture",
  label: LABEL,
  trustTier: "tertiary",
  async load(): Promise<TimelineBundle> {
    const main = (await import(pathToFileURL(fileURLToPath(new URL("apps/web/src/lib/classics/bible-data.ts", ROOT))).href)) as { BOOKS: Book[]; CANON_LABEL: Record<string, string> };
    const extra = (await import(pathToFileURL(fileURLToPath(new URL("apps/web/src/lib/classics/bible-extra-data.ts", ROOT))).href)) as { EXTRA_BOOKS: Book[] };
    const records: TimelineRecord[] = [];
    const relations: TimelineRelation[] = [];
    const skipped: NonNullable<TimelineBundle["skipped"]> = [];
    const seen = new Set<string>();
    const canons = new Map<string, number>();
    for (const b of [...main.BOOKS, ...extra.EXTRA_BOOKS]) {
      if (seen.has(b.id)) { skipped.push({ ref: `scripture:${b.id}`, reason: "duplicate id" }); continue; }
      seen.add(b.id);
      const start = fromHistorical(b.from);
      const end = fromHistorical(b.to);
      canons.set(b.canon, (canons.get(b.canon) ?? 0) + 1);
      records.push({
        key: `book-${b.id}`, dataset: DATASET, datasetLabel: LABEL, kind: end > start ? "period" : "event", type: "text", name: b.title,
        start, end: end > start ? end : undefined, startMin: end > start ? start : undefined, startMax: end > start ? end : undefined, approx: true,
        lane: `${main.CANON_LABEL[b.canon] ?? b.canon}`, region: b.location === "Unassigned" ? undefined : b.location, confidence: "medium", rank: b.canon === "ot" || b.canon === "nt" ? 0.5 : 0.3,
        sources: ["/bible (composition and witness chart)"],
        data: { canon: b.canon, language: b.language, genre: b.genre, place: b.location, witness: b.witness, witnessYear: fromHistorical(b.witnessYear), dateNote: "composition window as charted; the start is its early bound" },
      });
      relations.push({ from: `${DATASET}:book-${b.id}`, to: `${DATASET}:canon-${b.canon}`, type: "part_of", cat: "other" });
    }
    for (const [canon, n] of canons) {
      records.push({
        key: `canon-${canon}`, dataset: DATASET, datasetLabel: LABEL, kind: "period", type: "text", name: main.CANON_LABEL[canon] ?? canon, undated: true,
        lane: "Canons and collections", confidence: "medium", rank: 0.5, sources: ["/bible (composition and witness chart)"], data: { collection: true, books: n },
      });
    }
    return { records, relations, skipped };
  },
};

export default source;
