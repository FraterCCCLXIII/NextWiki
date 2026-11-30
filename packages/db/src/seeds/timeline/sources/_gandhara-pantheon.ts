import { eq, sql } from "drizzle-orm";
import * as schema from "../../../schema/index.js";
import { addClaim, chunk, inBatch, type Db } from "../../kosmo/util.js";
import type { TimelineBundle, TimelineRecord, TimelineRelation } from "../types.js";
import { DEITIES, HELD_DEITIES, SKIPPED, TRADITIONS } from "./_gandhara-pantheon-data.js";

/**
 * The Hindu Kush / Gandhāra pantheon corpus, written into the `pantheons` dataset so a deity appears
 * once. The nineteen names the Interpretatio-Universalis graph already carries are listed in
 * HELD_DEITIES: they are not re-created, and `mergeHeldDeities` puts the corpus's tradition
 * membership onto the row that already exists.
 *
 * Every record is UNDATED. The atlas dates its material in prose only ("Ethnography: 19th–21st
 * centuries", "Material evidence"), and the corpus gives no sourced year for any tradition, so the
 * entities are imported for citation and article work but carry no `time_start` and stay off the
 * timeline. A tradition can carry a relation without carrying a year.
 */
const DATASET = "pantheons";
const LABEL = "Pantheons & deities";

export function gandharaPantheon(): TimelineBundle {
  const records: TimelineRecord[] = [];
  const relations: TimelineRelation[] = [];
  const keys = new Set<string>();

  for (const t of TRADITIONS) {
    if (keys.has(t.key)) continue;
    keys.add(t.key);
    records.push({
      key: t.key,
      dataset: DATASET,
      datasetLabel: LABEL,
      kind: "period",
      type: "tradition",
      name: t.name,
      summary: t.summary,
      undated: true,
      lane: t.name,
      region: t.region,
      confidence: "low",
      sources: t.sources,
      rank: 0.35,
      data: {
        corpus: "gandhara",
        tradition: t.name,
        status: t.status,
        language: t.language,
        period: t.period,
        mithra: t.mithra,
        undated: true,
        dateBasis: "the corpus gives prose dates only; no year is asserted",
      },
    });
  }

  const traditionNames = new Map(TRADITIONS.map((t) => [t.key, t.name]));
  for (const d of DEITIES) {
    if (keys.has(d.key)) continue;
    keys.add(d.key);
    const rec: TimelineRecord = {
      key: d.key,
      dataset: DATASET,
      datasetLabel: LABEL,
      kind: "event",
      type: "deity",
      name: d.name,
      summary: d.summary,
      undated: true,
      lane: traditionNames.get(d.traditionKey) ?? d.traditionName,
      confidence: "low",
      sources: d.sources,
      rank: 0.35,
      data: {
        corpus: "gandhara",
        tradition: d.traditionName,
        deityKind: d.deityKind,
        role: d.role,
        aliases: d.aliases.length ? d.aliases : undefined,
        evidence: d.evidence,
        witness: d.witness,
        reference: d.reference,
        dateLabel: d.dateLabel,
        textStatus: d.textStatus,
        undated: true,
        dateBasis: "the corpus gives prose dates only; no year is asserted",
      },
    };
    if (d.aliases.length) rec.data!.alternateNames = d.aliases;
    records.push(rec);
    relations.push({ from: `${DATASET}:${d.key}`, to: `${DATASET}:${d.traditionKey}`, type: "member_of_tradition", cat: "theological" });
  }

  return { records, relations, skipped: SKIPPED };
}

/**
 * Puts the corpus tradition membership onto deities the timeline already holds, so the corpus data
 * is present on the existing row rather than in a duplicate. Adds one `member_of_tradition` claim per
 * held deity (idempotent: `addClaim` upserts on subject/predicate/object/value), and records the
 * corpus name on the entity's data. Returns the number of claims written.
 */
export async function mergeHeldDeities(db: Db): Promise<number> {
  if (!HELD_DEITIES.length) return 0;
  const slugs = [...HELD_DEITIES.map((h) => h.slug), ...TRADITIONS.map((t) => `tl-pantheons-${t.key}`)];
  const rows = await db
    .select({ id: schema.kosmoEntities.id, slug: schema.kosmoEntities.slug, sourceId: schema.kosmoEntities.sourceId })
    .from(schema.kosmoEntities)
    .where(sql`${schema.kosmoEntities.slug} in (${sql.join(slugs.map((s) => sql`${s}`), sql`, `)})`);
  const idOf = new Map(rows.map((r) => [r.slug, r.id]));

  let written = 0;
  for (const batch of chunk(HELD_DEITIES, 50)) {
    await inBatch(db, async (tx) => {
      for (const h of batch) {
        const subjectId = idOf.get(h.slug);
        const objectId = idOf.get(`tl-pantheons-${h.traditionKey}`);
        if (!subjectId || !objectId) continue;
        await addClaim(tx, {
          subjectId,
          predicate: "timeline:member_of_tradition",
          objectId,
          method: "verbatim",
          qualifiers: { cat: "theological", corpus: "gandhara" },
        });
        await tx
          .update(schema.kosmoEntities)
          .set({ data: sql`coalesce(${schema.kosmoEntities.data}, '{}'::jsonb) || jsonb_build_object('gandharaDeity', ${JSON.stringify({ name: h.name, tradition: h.tradition })}::jsonb)` })
          .where(eq(schema.kosmoEntities.id, subjectId));
        written++;
      }
    });
  }
  return written;
}
