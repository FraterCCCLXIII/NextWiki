import { sql } from "drizzle-orm";
import * as schema from "../../../schema/index.js";
import type { Db } from "../../kosmo/util.js";
import { SOURCES } from "./_gandhara-royals-data.js";

/**
 * The Gandhāra corpus's own source keys, registered in `kosmo_sources` so a credit can be rendered
 * from the claim instead of a bare key string.
 *
 * The corpus declares 11 keys in `gandhara_bactria_atlas/atlas.json`; `oxus` is declared there but
 * no record cites it. Titles and URLs come from that array (regenerated into
 * `_gandhara-royals-data.ts`), never re-typed here. Keys are namespaced `gandhara:<key>` so a
 * generic corpus id ("sco", "baums") cannot collide with another dataset's source row.
 *
 * Licence and publisher were read from each publisher's own site: the ANS numismatic catalogues
 * (BIGR, SCO) publish their data under ODC-ODbL; the rest are cited, not reproduced. `gandhari`
 * states no licence, which is recorded as such rather than guessed at.
 */
type Meta = {
  publisher: string;
  license: string;
  licenseUrl?: string;
  trustTier: "structured" | "tertiary";
};

const META: Record<string, Meta> = {
  iranica_indoscyth: {
    publisher: "Encyclopaedia Iranica Foundation",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  iranica_kushan: {
    publisher: "Encyclopaedia Iranica Foundation",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  iranica_rabatak: {
    publisher: "Encyclopaedia Iranica Foundation",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  iranica_vima: {
    publisher: "Encyclopaedia Iranica Foundation",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  iranica_kushanshah: {
    publisher: "Encyclopaedia Iranica Foundation",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  bigr: {
    publisher: "American Numismatic Society",
    license: "ODC-ODbL",
    licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/",
    trustTier: "structured",
  },
  sco: {
    publisher: "American Numismatic Society",
    license: "ODC-ODbL",
    licenseUrl: "https://opendatacommons.org/licenses/odbl/1-0/",
    trustTier: "structured",
  },
  gandhari: {
    publisher: "Stefan Baums & Andrew Glass",
    license: "Not stated on the site (cited, not reproduced)",
    trustTier: "tertiary",
  },
  neelis: {
    publisher: "Jason Neelis",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  baums: {
    publisher: "Stefan Baums",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
  oxus: {
    publisher: "Ashmolean Museum, Oxford",
    license: "All rights reserved (citation only)",
    trustTier: "tertiary",
  },
};

/** Prefixed key of a corpus source in `kosmo_sources`. */
export const CORRIDOR_SOURCE_PREFIX = "gandhara:";

export const CORRIDOR_SOURCE_KEYS = Object.keys(SOURCES);

/**
 * Writes one `kosmo_sources` row per corpus key and points each corridor date claim at the keys its
 * row cites (`data.sourceKeys`, written by `_gandhara-royals.ts`). Idempotent: both the row and the
 * claim link upsert on their identity, so a re-seed refreshes licence and provenance in place.
 */
export async function registerCorridorSources(
  db: Db
): Promise<{ sources: number; claims: number }> {
  const missing = CORRIDOR_SOURCE_KEYS.filter((key) => !META[key]);
  const extra = Object.keys(META).filter((key) => !(key in SOURCES));
  if (missing.length || extra.length) {
    throw new Error(
      `Corpus source metadata does not match the corpus: missing licence for ${missing.join(", ") || "none"}; unknown key ${extra.join(", ") || "none"}`
    );
  }

  const retrievedAt = new Date("2026-11-29T00:00:00Z");
  for (const key of CORRIDOR_SOURCE_KEYS) {
    const declared = SOURCES[key]!;
    const meta = META[key]!;
    const values = {
      key: `${CORRIDOR_SOURCE_PREFIX}${key}`,
      title: declared.title,
      url: declared.url,
      publisher: meta.publisher,
      license: meta.license,
      licenseUrl: meta.licenseUrl ?? null,
      retrievedAt,
      trustTier: meta.trustTier,
    };
    await db
      .insert(schema.kosmoSources)
      .values(values)
      .onConflictDoUpdate({ target: schema.kosmoSources.key, set: values });
  }

  // A date claim's primary source is the generic `timeline-royals` row; the corpus keys are the
  // additional, specific sources. Only time claims are linked, because those are the ones the
  // corpus row actually grounds.
  const linked = await db.execute(sql`
    insert into kosmo_claim_sources (claim_id, source_id, stance)
    select c.id, s.id, 'supports'
      from kosmo_entities e
      join kosmo_claims c
        on c.subject_id = e.id
       and c.predicate in ('time_start', 'time_end')
      cross join lateral jsonb_array_elements_text(
        coalesce(e.data -> 'sourceKeys', '[]'::jsonb)
      ) as cited(key)
      join kosmo_sources s
        on s.key = ${CORRIDOR_SOURCE_PREFIX} || cited.key
     where e.slug like 'tl-%'
       and e.data ->> 'corpus' = 'gandhara'
    on conflict do nothing
    returning claim_id`);
  const claims = Array.isArray(linked)
    ? linked.length
    : ((linked as { rowCount?: number }).rowCount ?? 0);

  return { sources: CORRIDOR_SOURCE_KEYS.length, claims };
}
