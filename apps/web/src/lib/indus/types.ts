/**
 * Indus Civilization object database — record shapes.
 *
 * One record per physical object (a seal, a sealing, a tablet, an inscribed
 * pot), not per image and not per text. A seal and the modern impression made
 * from it are one object with two image views. An ancient sealing (a clay
 * impression found in the ground) is its own object, linked to its seal if the
 * matrix is known.
 *
 * Every identifier carries the source that states it. Seal numbers are the
 * join key between corpora that disagree on scope and sign lists, so a number
 * that was inferred from a look-alike photo poisons every concordance built on
 * it. Leave a field null rather than guess.
 *
 * Plan and source register: docs/indus-database-plan.md,
 * tools/indus-datasets/SOURCES.md.
 */

/** Concordance keys. A record may have none, some, or all of them. */
export interface IndusIdentifiers {
  /** Corpus of Indus Seals and Inscriptions, e.g. "M-304", "H-182", "L-21". Site letter + number. */
  cisi?: Sourced<string>;
  /** Interactive Corpus of Indus Texts (Wells & Fuls), text id. */
  icit?: Sourced<string>;
  /** Mahadevan 1977 concordance text number (IM77). */
  mahadevan?: Sourced<string>;
  /** Field / excavation number as published, e.g. "DK 5175", "HM 2010". */
  excavation?: Sourced<string>;
  /** Number in the primary excavation report, e.g. Mackay 1938 pl. XCIV no. 420. */
  report?: Sourced<string>;
  /** Holding museum's accession number. */
  accession?: Sourced<string>;
  /** Wikidata item, when one exists. */
  wikidata?: string;
}

/** A value plus where it was read. `ref` is a key into IndusReference. */
export interface Sourced<T> {
  value: T;
  ref: string;
  /** "stated" = the source prints it; "reported" = a secondary source cites it; "unverified" = seen once, needs a check against the primary. */
  status: "stated" | "reported" | "unverified";
}

export type IndusObjectType =
  | "stamp-seal"
  | "cylinder-seal"
  | "sealing" // ancient clay impression
  | "tablet" // moulded / incised terracotta or faience tablet
  | "copper-tablet"
  | "bangle"
  | "pottery-inscription"
  | "graffito"
  | "ivory-rod"
  | "signboard"
  | "sculpture"
  | "figurine"
  | "bead"
  | "vessel"
  | "other";

/** Kenoyer's Harappa phases are the most widely used; record the source's own label too. */
export type HarappanPhase =
  | "early-food-producing" // Mehrgarh, c. 7000–5500 BCE
  | "regionalization" // Early Harappan / Ravi–Kot Diji, c. 5500–2600 BCE
  | "integration" // Mature Harappan, c. 2600–1900 BCE
  | "localization" // Late Harappan, c. 1900–1300 BCE
  | "unknown";

/** The motif in the main field of a seal. Free text in `fieldMotifNote` for the rest. */
export type FieldMotif =
  | "unicorn"
  | "short-horned-bull"
  | "zebu"
  | "elephant"
  | "rhinoceros"
  | "tiger"
  | "buffalo"
  | "gharial"
  | "goat-antelope"
  | "composite-animal"
  | "multi-headed-animal"
  | "seated-figure" // the "Pashupati" / "proto-Śiva" group
  | "deity-in-tree" // e.g. the "divine adoration" seal
  | "figure-with-tigers" // "Master of Animals"
  | "swastika"
  | "geometric"
  | "script-only"
  | "other";

export interface IndusImage {
  url: string;
  /** Local copy under public/indus/, only for licences that allow re-hosting. */
  localPath?: string;
  view: "obverse" | "reverse" | "impression" | "side" | "drawing" | "in-situ" | "display";
  licence: string; // SPDX-ish: "CC0", "CC-BY-4.0", "CC-BY-SA-3.0", "PD", "GODL-India"
  credit: string;
  sourceUrl: string;
}

/**
 * The text on the object, per sign list. Lists disagree on segmentation, so
 * each is kept separately — never converted from one to another automatically.
 * Sequences are written in the direction the source uses (usually right to
 * left as read on the impression) and `direction` says which.
 */
export interface IndusText {
  signList: "mahadevan-1977" | "parpola-1982" | "parpola-1994" | "wells-icit" | "fuls-2022" | "other";
  signs: string[]; // sign numbers as strings, "?" for an illegible sign, "[...]" for a break
  direction: "rtl" | "ltr" | "boustrophedon" | "unknown";
  side?: "a" | "b" | "c" | "d" | "e" | "f";
  ref: string;
}

/**
 * How secure the find-spot is. Same scale as the Gandhāran manuscripts page
 * so the two catalogues can be read together.
 *   A — recorded excavation with locus/stratum
 *   B — site known, context not recorded
 *   C — attributed to a site by a dealer or old label only
 *   D — no provenance; market or private collection
 */
export type ProvenanceGrade = "A" | "B" | "C" | "D";

export interface IndusObject {
  /**
   * Stable wiki id. Curated records: "indus-" + site slug + "-" + running
   * number ("indus-mohenjo-daro-0001"). Imported drafts are namespaced by the
   * catalogue they came from until merged ("indus-mohenjo-daro-mackay-0420",
   * "indus-mohenjo-daro-cisi-m-0004"), because the same seal can appear in
   * Mackay, Marshall and CISI before anyone has matched them.
   */
  id: string;
  /** Where an imported draft came from. Absent on hand-curated records. */
  origin?: { dataset: string; row: string };
  /** Set by the merge: every curated or draft record folded into this one, highest precedence first. */
  mergedFrom?: { id: string; dataset: string; row?: string }[];
  /** Set by the merge: fields on which the merged sources disagree. Nothing is silently overwritten. */
  conflicts?: { field: string; values: { value: string; from: string }[] }[];
  name: string; // conventional name if it has one ("Pashupati seal"), else a description
  type: IndusObjectType;
  ids: IndusIdentifiers;
  site: string | null; // slug in sites.ts
  findContext?: string; // area, block, house, locus, depth — as published
  provenance: ProvenanceGrade;
  phase: HarappanPhase;
  dateNote?: string; // the source's own dating, quoted
  material?: string;
  dimensionsMm?: { h?: number; w?: number; d?: number };
  fieldMotif?: FieldMotif;
  fieldMotifNote?: string;
  texts: IndusText[];
  holder?: { institution: string; city: string };
  images: IndusImage[];
  refs: string[];
  /** Wiki pages that discuss this object. */
  pages?: string[];
  /** What still needs checking before this record can be cited. */
  todo?: string[];
}

export interface IndusSite {
  slug: string;
  name: string;
  altNames?: string[];
  country: "PK" | "IN" | "AF" | "IR" | "IQ" | "BH" | "AE" | "OM" | "KW" | "TM" | "UZ" | "SY" | "other";
  /** Rounded to 3 decimals (~110 m), as the atlas does. */
  lat: number;
  lon: number;
  /** CISI site letter, where CISI assigns one. */
  cisiPrefix?: string;
  excavations: { by: string; years: string; ref?: string }[];
  /** Out-of-region find-spots of Indus-type objects (Mesopotamia, the Gulf, Central Asia). */
  contact?: boolean;
}

export interface IndusReference {
  key: string;
  citation: string;
  url?: string;
  /** Open = full text free to read. */
  access: "open" | "library" | "restricted" | "print";
}

/** A decipherment proposal or computational study. */
export interface DeciphermentProject {
  slug: string;
  name: string;
  people: string[];
  years: string;
  hypothesis:
    | "dravidian"
    | "indo-aryan"
    | "munda-austroasiatic"
    | "other-language"
    | "non-linguistic"
    | "logo-syllabic-unspecified"
    | "statistical-only";
  corpus: string; // which corpus / sign list it worked from
  standing: "peer-reviewed" | "monograph" | "preprint" | "self-published" | "press-only";
  summary: string;
  refs: string[];
}
