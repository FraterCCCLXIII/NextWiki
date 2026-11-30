import type { CurationLink, CurationSet } from "../types.js";

/**
 * RELATIONS BETWEEN DEITIES ACROSS THE CORRIDOR'S TRADITIONS.
 *
 * Each line restates a comparison that the Hindu Kush / Gandhāra corpus row itself makes in its
 * summary; the basis quotes or paraphrases that row. The predicate is chosen to be no stronger than
 * the corpus wording:
 *   linguistic_cognate            the names are held to be the same word
 *   probable_linguistic_cognate   the corpus says the name is "compared with" or "proposed"
 *   proposed_identification       an identification the corpus marks as uncertain
 *   syncretic_identification      the ancient evidence itself equates the two
 *   iconographic_diffusion        shared imagery, no claim about the name
 *   functional_parallel           a comparison of role, attributed to a named scholar where given
 */
const P = "tl-pantheons-";
const G = `${P}gandhara-`;
type Row = [from: string, fromName: string, type: string, cat: CurationLink["cat"], to: string, toName: string, basis: string, weight?: number];

const ROWS: Row[] = [
  // Kushan coin deities and their Iranian counterparts
  [`${G}bactria-miiro`, "Miiro", "syncretic_identification", "influence", `${P}iranian-mithra`, "Mithra", "corpus: 'a Kushan solar deity identified with Mithra through Bactrian legends and iconographic context'"],
  [`${G}bactria-orlagno`, "Orlagno", "probable_linguistic_cognate", "linguistic", `${P}iranian-verethragna`, "Verethragna", "corpus: 'the Kushan name compared with Iranian Verethragna / Wahrām'", 0.8],
  [`${G}bactria-oesho`, "Oesho", "probable_linguistic_cognate", "linguistic", `${P}iranian-vayu`, "Vayu", "corpus role: 'Vayu name / Shiva imagery; debated'", 0.6],
  [`${G}bactria-oesho`, "Oesho", "iconographic_diffusion", "influence", `${P}hindu-shiva`, "Shiva", "corpus: 'Shiva-like imagery' (bull, trident) on the Oesho coin type", 0.7],
  [`${G}bactria-ashaeixsho`, "Ashaeixsho", "proposed_identification", "linguistic", `${P}iranian-asha-vahishta`, "Asha Vahishta", "corpus: 'proposed to correspond to Ardwahišt / Asha Vahishta. The identification is not presented as certain'", 0.4],
  [`${G}bactria-manaobago`, "Manaobago", "proposed_identification", "linguistic", `${P}iranian-vohu-manah`, "Vohu Manah", "corpus: 'proposed to correspond to Wahman / Vohu Manah'; the cited overview qualifies it", 0.4],
  [`${G}bactria-shaoreoro`, "Shaoreoro", "proposed_identification", "linguistic", `${P}iranian-khshathra-vairya`, "Khshathra Vairya", "corpus: 'compared with Iranian Šahrewar / Khshathra Vairya'", 0.5],
  // Sogdia
  [`${G}sogdia-weshparkar`, "Weshparkar", "probable_linguistic_cognate", "linguistic", `${P}iranian-vayu`, "Vayu", "corpus role: 'Wind'; the Sogdian name continues the Avestan epithet of Vayu", 0.7],
  [`${G}sogdia-weshparkar`, "Weshparkar", "iconographic_diffusion", "influence", `${P}hindu-shiva`, "Shiva", "corpus: 'imagery can include features familiar from Shiva'", 0.7],
  // Commagene: the inscriptions name the synthesis themselves
  [`${G}commagene-apollo-mithra-helios-hermes`, "Apollo–Mithra–Helios–Hermes", "syncretic_identification", "influence", `${P}iranian-mithra`, "Mithra", "the Nemrut Dağ inscriptions of Antiochus I name the composite god"],
  [`${G}commagene-apollo-mithra-helios-hermes`, "Apollo–Mithra–Helios–Hermes", "syncretic_identification", "influence", `${P}greek-apollo`, "Apollo", "the Nemrut Dağ inscriptions of Antiochus I name the composite god"],
  [`${G}commagene-apollo-mithra-helios-hermes`, "Apollo–Mithra–Helios–Hermes", "syncretic_identification", "influence", `${P}greek-helios`, "Helios", "the Nemrut Dağ inscriptions of Antiochus I name the composite god"],
  [`${G}commagene-apollo-mithra-helios-hermes`, "Apollo–Mithra–Helios–Hermes", "syncretic_identification", "influence", `${P}greek-hermes`, "Hermes", "the Nemrut Dağ inscriptions of Antiochus I name the composite god"],
  // Roman mysteries
  [`${G}roman-sol`, "Sol", "syncretic_identification", "influence", `${P}roman-sol-invictus`, "Sol Invictus", "Sol of the Mithraic dedications ('Deo Soli Invicto Mithrae') and the Sol Invictus of the state cult", 0.7],
  // Kalash and Nuristani gods and the Vedic names they are compared with
  [`${G}kalash-indr`, "Indr", "linguistic_cognate", "linguistic", `${P}vedic-indra`, "Indra", "corpus role: 'Indra-related figure'; alias Indra. The corpus notes local function differs"],
  [`${G}kalash-sajigor`, "Sajigor", "functional_parallel", "parallel", `${P}vedic-indra`, "Indra", "corpus: 'Witzel compares the title Shura Verin and associated rain imagery with Indra; this is an attributed interpretation'", 0.5],
  [`${G}kati-gish`, "Gish", "functional_parallel", "parallel", `${P}vedic-indra`, "Indra", "corpus: 'comparisons with Indra concern heroic character and proposed linguistic relations'", 0.5],
  [`${G}kati-wushum`, "Wushum", "functional_parallel", "parallel", `${P}vedic-indra`, "Indra", "corpus: 'Witzel relates this figure to rain and Indra-like characteristics'", 0.4],
  [`${G}kati-imra`, "Imra", "linguistic_cognate", "linguistic", `${P}vedic-yama`, "Yama", "corpus: 'Strand connects Imro linguistically with Yama Rāja'; the creator role differs", 0.8],
  [`${G}waigal-yamrai`, "Yamrai", "linguistic_cognate", "linguistic", `${P}vedic-yama`, "Yama", "corpus: 'the Waigali creator name is compared with Imra / Yama Rāja'", 0.8],
  [`${G}waigal-yamrai`, "Yamrai", "linguistic_cognate", "linguistic", `${G}kati-imra`, "Imra", "corpus: 'compared with Imra / Yama Rāja'", 0.8],
  [`${G}prasun-mara`, "Mara", "functional_parallel", "parallel", `${G}kati-imra`, "Imra", "corpus: a regional supreme creator 'compared with Imra'", 0.6],
  [`${G}kalash-mahandeo`, "Mahandeo", "probable_linguistic_cognate", "linguistic", `${P}hindu-shiva`, "Shiva", "corpus: 'the name invites comparison with Mahādeva', an epithet of Shiva; the Kalash figure is described on its own terms", 0.5],
  [`${G}kati-nirmali`, "Nirmali", "functional_parallel", "parallel", `${G}kalash-dezalik`, "Dezalik", "corpus: 'compared with Kalash Dezalik in accounts of childbirth and protection'", 0.6],
];

const set: CurationSet = {
  id: "corridor-deity-relations",
  label: "Kushan, Sogdian, Kalash and Nuristani deities linked to their Iranian and Vedic counterparts",
  async load() {
    return { links: ROWS.map(([from, fromName, type, cat, to, toName, basis, weight]) => ({ from, fromName, type, cat, to, toName, basis, weight })) };
  },
};
export default set;
