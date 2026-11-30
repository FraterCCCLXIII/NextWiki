import type { Db } from "../../kosmo/util.js";
import type { TimelineRelation } from "../types.js";

/**
 * The curation layer: reviewed statements about timeline entities that no single source file makes.
 *
 * WHY IT EXISTS. `purgeDataset` deletes a dataset's entities before every re-import, and
 * `kosmo_claims` cascades on both subject and object. A link written straight into the database
 * between two datasets is therefore destroyed the next time EITHER dataset is re-seeded, and a field
 * edited on an entity is overwritten by the source row. Curation lives in files under ./sets and is
 * re-applied at the end of every seed run (and on its own with `pnpm db:curate:timeline`), so the
 * files are the record and the database is a rebuildable projection of them.
 *
 * ADDRESSING. Everything is addressed by entity slug (`tl-<dataset>-<key>`), never by numeric id:
 * ids change on every reseed, slugs do not. Some datasets key rows by position (the CSV layers use
 * `<file>-<hash>-r<row>`), so a slug can come to mean a different row when its source file is edited.
 * Hand-written entries therefore carry the entity's expected name; a mismatch is reported as drift and
 * the entry is skipped rather than applied to the wrong row.
 */

/** A reviewed relation between two entities. Written as a `timeline:<type>` claim. */
export interface CurationLink {
  /** Relation type without the `timeline:` prefix, e.g. same_as, member_of_tradition, patron_of. */
  type: string;
  cat?: TimelineRelation["cat"];
  from: string;
  /** Expected name of `from`; when given, a different name in the database is drift. */
  fromName?: string;
  to: string;
  toName?: string;
  /** Why this is asserted: the evidence or the rule. Stored on the claim. Required. */
  basis: string;
  weight?: number;
}

/** A reviewed correction or completion of an entity's own fields. */
export interface CurationPatch {
  slug: string;
  /** Expected name; when given, a different name in the database is drift. */
  name?: string;
  basis: string;
  set: {
    type?: string;
    summary?: string;
    region?: string;
    confidence?: string;
    /** Astronomical years. Setting `start` puts an undated entity on the timeline. */
    start?: number;
    end?: number | null;
    startMin?: number;
    startMax?: number;
    approx?: boolean;
    /** Merged into `data` key by key; `null` removes a key. */
    data?: Record<string, unknown>;
    /** Appended to `data.sources` (deduplicated). */
    addSources?: string[];
  };
}

export interface CurationOutput {
  links?: CurationLink[];
  patches?: CurationPatch[];
}

/**
 * One reviewed unit of curation. `load` may read the database (a rule such as "every deity in lane X
 * belongs to tradition Y" is recomputed on each run, so it also covers rows added later) but must not
 * write to it; only apply.ts writes.
 */
export interface CurationSet {
  id: string;
  label: string;
  load(db: Db): Promise<CurationOutput>;
}

/**
 * IDENTITY. `same_as` says two entities are the same real-world thing recorded by two datasets (or
 * twice by one). Convention: `from` is the secondary row and `to` the preferred one — the row with
 * the better dates, sources or external id — so a consumer that wants one node per thing keeps `to`.
 * The relation is otherwise symmetric and transitive; consumers should treat it as undirected.
 * Nothing is merged or deleted: both rows keep their own provenance.
 */
export const SAME_AS = "same_as";
