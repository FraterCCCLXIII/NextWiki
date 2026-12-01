import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation, TimelineSource } from "../types.js";

/**
 * The classics corpus: the dated works shown on the Classics timeline (Greek tragedy, epic, hymns,
 * oracles and cult texts, and the older Aegean, Mesopotamian, Levantine, Egyptian and Vedic texts),
 * their authors, and the speaking parts of the 33 plays whose text is in /corpus.
 *
 * WHY. The works lived only in the web app's chart data and the plays only as text files, so nothing
 * in the graph could cite Homer, the Bacchae or the Enuma Elish. Three kinds of entity come out:
 *
 *   text        one per work in `apps/web/src/lib/classics/timeline-data.ts` (dates as given there)
 *   figure      one per named author of a tragedy or epic. Undated: the chart data gives no lifetimes.
 *               A work marked "(disputed)" or "(attributed)" is linked with the weaker `attributed_to`.
 *               Collective or anonymous credits ("Orphic community", "Anonymous", a language name for
 *               the pre-Homeric texts) are kept on the work as `data.author` and get no entity.
 *   character   one per distinct speaker name in `corpus/characters.json`, in Greek as the edition
 *               prints it, with `character_in` to each play. Generic parts (chorus, messenger, herald,
 *               servant, nurse, tutor, watchman, child) are counted on the play and get no entity.
 *
 * Deities among the characters are tied to the deity graph in curation, not here.
 */
const ROOT = new URL("../../../../../../", import.meta.url);
const WORKS_FILE = fileURLToPath(new URL("apps/web/src/lib/classics/timeline-data.ts", ROOT));
const CAST_FILE = fileURLToPath(new URL("corpus/characters.json", ROOT));
const MANIFEST_FILE = fileURLToPath(new URL("corpus/manifest.json", ROOT));
const DATASET = "classics";
const LABEL = "Classics corpus";

interface Work { id: string; title: string; author: string; kind: string; from: number; to: number; href: string }
interface Cast { slug: string; title: string; author: string; source: string; cast: { name: string; speeches: number }[] }
interface ManifestWork { slug: string; title: string; author: string; urn?: string; greek?: { lines?: number; source?: string }; english?: { source?: string } }

const PERSON_KINDS = new Set(["tragedy", "epic"]);
const COLLECTIVE = /anonymous|community|archive|authors|courts/i;
/** Parts that name a role, not a person. Matched on the accent-stripped start of the speaker label. */
const GENERIC = /^(χορος|ημιχ)|^(αγγελος|εξαγγελος|κηρυξ|θεραπων|θεραπαινα|τροφος|παιδαγωγος|φυλαξ|πρεσβυς|πρεσβυτης|παις|παιδες|οικετης|ιερευς|ιερεια|ποιμην|βουκολος|αυτουργος|βασιλευς|εμπορος|ξενος|προφητις|γραυς|φρυξ|ηνιοχος|προπομποι)(-|$)/u;

const norm = (s: string) => s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
/** Plain Latin key for a Greek speaker label, so the entity slug is readable and stable. */
const GREEK: Record<string, string> = { α: "a", β: "b", γ: "g", δ: "d", ε: "e", ζ: "z", η: "e", θ: "th", ι: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "y", φ: "ph", χ: "ch", ψ: "ps", ω: "o" };
const latinKey = (s: string) => norm(s).replace(/[α-ω]/g, (c) => GREEK[c] ?? c);
const bareAuthor = (a: string) => a.replace(/\s*\((disputed|attributed)\)\s*$/i, "").trim();

const source: TimelineSource = {
  id: "classics",
  label: LABEL,
  license: "Texts: Perseus and First1KGreek, CC BY-SA 4.0 (see corpus/manifest.json)",
  trustTier: "structured",
  async load(): Promise<TimelineBundle> {
    const { WORKS, KIND_LABEL } = (await import(pathToFileURL(WORKS_FILE).href)) as { WORKS: Work[]; KIND_LABEL: Record<string, string> };
    const casts = JSON.parse(fs.readFileSync(CAST_FILE, "utf8")) as Cast[];
    const manifest = (JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf8")) as { works: ManifestWork[] }).works;
    const records: TimelineRecord[] = [];
    const relations: TimelineRelation[] = [];
    const skipped: NonNullable<TimelineBundle["skipped"]> = [];

    // the corpus files and the chart use different ids for a work; author + title is what they share
    const workKey = (author: string, title: string) => `${norm(bareAuthor(author))}|${norm(title)}`;
    const byTitle = new Map(WORKS.map((w) => [workKey(w.author, w.title), w]));
    const manifestBy = new Map(manifest.map((m) => [workKey(m.author, m.title), m]));

    const authors = new Map<string, { name: string; works: number }>();
    for (const w of WORKS) {
      const name = bareAuthor(w.author);
      const person = PERSON_KINDS.has(w.kind) ? !COLLECTIVE.test(name) : !COLLECTIVE.test(name) && ["hymn", "prophecy", "cult"].includes(w.kind);
      const m = manifestBy.get(workKey(w.author, w.title));
      const start = fromHistorical(w.from);
      const end = fromHistorical(w.to);
      const rec: TimelineRecord = {
        key: `work-${w.id}`, dataset: DATASET, datasetLabel: LABEL, kind: end > start ? "period" : "event", type: "text",
        name: w.title, start, end: end > start ? end : undefined, approx: end > start || undefined,
        startMin: end > start ? start : undefined, startMax: end > start ? end : undefined,
        lane: `Classics: ${KIND_LABEL[w.kind] ?? w.kind}`, confidence: "medium", rank: PERSON_KINDS.has(w.kind) ? 0.5 : 0.35,
        sources: [`/timeline (classics chart): ${w.href}`, ...(m?.greek?.source ? [m.greek.source] : [])],
        data: { author: w.author, genre: w.kind, href: w.href, corpusSlug: m?.slug, greekLines: m?.greek?.lines, dateNote: end > start ? "the chart gives a composition window; the start is its early bound" : undefined },
      };
      if (m?.urn) rec.externalIds = [{ scheme: "cts-urn", value: `urn:cts:greekLit:${m.urn}` }];
      records.push(rec);
      if (person) {
        const k = norm(name);
        authors.set(k, { name, works: (authors.get(k)?.works ?? 0) + 1 });
        relations.push({ from: `${DATASET}:author-${k}`, to: `${DATASET}:work-${w.id}`, type: name === w.author ? "author_of" : "attributed_to", cat: "transmission", weight: name === w.author ? 1 : 0.5 });
      }
    }
    for (const [k, a] of authors) {
      records.push({
        key: `author-${k}`, dataset: DATASET, datasetLabel: LABEL, kind: "period", type: "figure", name: a.name, undated: true,
        lane: "Classics: authors", confidence: "medium", rank: Math.min(0.7, 0.3 + a.works / 30),
        sources: ["/timeline (classics chart)"], data: { role: "author", works: a.works },
      });
    }

    const chars = new Map<string, { name: string; plays: { work: string; speeches: number }[] }>();
    for (const c of casts) {
      const w = byTitle.get(workKey(c.author, c.title));
      if (!w) { skipped.push({ ref: `corpus:${c.slug}`, reason: "play is in corpus/characters.json but not on the classics chart" }); continue; }
      for (const part of c.cast) {
        if (GENERIC.test(norm(part.name))) continue;
        const k = latinKey(part.name);
        if (!k) continue;
        let ch = chars.get(k);
        if (!ch) { ch = { name: part.name, plays: [] }; chars.set(k, ch); }
        ch.plays.push({ work: w.id, speeches: part.speeches });
      }
    }
    for (const [k, ch] of chars) {
      records.push({
        key: `character-${k}`, dataset: DATASET, datasetLabel: LABEL, kind: "period", type: "character", name: ch.name, undated: true,
        lane: "Classics: characters", confidence: "high", rank: Math.min(0.5, 0.1 + ch.plays.length / 15),
        sources: ["corpus/characters.json (speaker labels of the Perseus Greek editions)"],
        data: { script: "grc", transliteration: k.replace(/-/g, " "), plays: ch.plays.length, speeches: ch.plays.reduce((n, p) => n + p.speeches, 0) },
      });
      for (const p of ch.plays) relations.push({ from: `${DATASET}:character-${k}`, to: `${DATASET}:work-${p.work}`, type: "character_in", cat: "other", weight: Math.min(1, 0.3 + p.speeches / 60) });
    }
    return { records, relations, skipped };
  },
};

export default source;
