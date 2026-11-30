/**
 * Indus concordance — hand-confirmed links between catalogue records.
 *
 * The merge (tools/build-indus-catalogue.ts) joins two records on its own
 * only when they share an identical identifier (the same Mackay number, the
 * same field number, the same CISI number). Everything else goes through this
 * file: one entry per physical object, naming the records that describe it,
 * and the printed source where the link was checked.
 *
 * How an entry gets here:
 *   1. `pnpm gen:indus-candidates` ranks possible CISI matches for each Mackay
 *      and Marshall seal (size, material, sign count, iconography) into
 *      tools/indus-datasets/raw/review/candidates.md.
 *   2. Someone checks a candidate against the printed CISI page, where each
 *      seal's excavation number is given.
 *   3. They add an entry below with `ref` = the CISI volume and the page.
 *
 * A candidate that has not been checked against the printed page never goes
 * here, however good its evidence looks.
 */

import type { Sourced } from "./types";

export interface ConcordanceLink {
  /** Record ids (curated `indus-…-0001` or draft `indus-…-mackay-0420`) that are one object. */
  records: string[];
  /** A CISI number to assign to the merged object, with where it was read. */
  cisi?: Sourced<string>;
  /** How the link was established, in words: "CISI 1 p. 158 prints DK 5175 for M-304". */
  basis: string;
  checkedBy?: string;
  checkedOn?: string; // ISO date
}

export const CONCORDANCE: ConcordanceLink[] = [
  // Empty on purpose: nothing has been checked against a printed CISI volume yet.
  // The Pashupati seal (Mackay 420 = DK 5175) is linked to its curated record
  // automatically, through the shared Mackay number. Its CISI number M-304 stays
  // "unverified" in seed.ts until someone reads CISI vol. 1.
];
