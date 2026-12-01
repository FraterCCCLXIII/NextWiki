import { SAME_AS, type CurationLink, type CurationSet } from "../types.js";

/**
 * THE CLASSICS CORPUS TO THE DEITY GRAPH. Reviewed pairs only.
 *
 *   portrays   a speaking part in a play -> the deity it puts on stage. The speaker label is the
 *              god's Greek name as the edition prints it; the target is the Greek deity of that name.
 *   same_as    two spellings of one speaker across editions (Aeschylus prints Κλυταιμήστρα, Sophocles
 *              and Euripides Κλυταιμνήστρα). The more frequent spelling is kept as the preferred row.
 *
 * Mortal characters (Orestes, Antigone) have no counterpart in the graph and are left alone.
 */
const C = "tl-classics-character-";
const G = "tl-pantheons-greek-";

/** [speaker key, speaker label, deity slug, deity name] */
const GODS: [string, string, string, string][] = [
  ["athena", "Ἀθήνα", `${G}athena`, "Athena"],
  ["apollon", "Ἀπόλλων", `${G}apollo`, "Apollo"],
  ["ermes", "Ἑρμῆς", `${G}hermes`, "Hermes"],
  ["ephaistos", "Ἥφαιστος", `${G}hephaestus`, "Hephaestus"],
  ["aphrodite", "Ἀφροδίτη", `${G}aphrodite`, "Aphrodite"],
  ["artemis", "Ἄρτεμις", `${G}artemis`, "Artemis"],
  ["poseidon", "Ποσειδῶν", `${G}poseidon`, "Poseidon"],
  ["dionysos", "Διόνυσος", `${G}dionysus`, "Dionysus"],
  ["erakles", "Ἡρακλῆς", `${G}heracles`, "Heracles"],
];

/** [variant key, variant label, preferred key, preferred label, basis] */
const SPELLINGS: [string, string, string, string, string][] = [
  ["klytaimnestra", "Κλυταιμνήστρα", "klytaimestra", "Κλυταιμήστρα", "Clytemnestra, spelled with and without the nu in different editions"],
  ["dioskoroi", "Διόσκοροι", "dioskoyroi", "Διόσκουροι", "the Dioscuri, Attic and common spelling"],
  ["meneleos", "Μενελέως", "menelaos", "Μενέλαος", "Menelaus, Attic and epic form of the name"],
];

const set: CurationSet = {
  id: "classics",
  label: "Classics corpus: gods on stage to the deity graph, and spelling variants of one speaker",
  async load() {
    const links: CurationLink[] = [];
    for (const [k, label, deity, deityName] of GODS)
      links.push({ type: "portrays", cat: "theological", from: `${C}${k}`, fromName: label, to: deity, toName: deityName, basis: `the speaker label ${label} is the Greek name of ${deityName}` });
    for (const [vk, , pk, pLabel, basis] of SPELLINGS)
      if (vk !== pk) links.push({ type: SAME_AS, from: `${C}${vk}`, to: `${C}${pk}`, toName: pLabel, basis });
    return { links };
  },
};
export default set;
