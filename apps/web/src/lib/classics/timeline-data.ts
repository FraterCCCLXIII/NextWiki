// Dated works of the Greek tragedy, epic and cult-text corpus.
// Years are astronomical-style integers: negative for BC, positive for AD.
// `from`/`to` give the span; equal values mean a fixed date, a wide span means
// the date is a range (composition window, or an uncertain attribution).
//
// `href` is where the work is actually described: its own catalogue entry where
// the catalogue has one (anchors are the rehype-slug ids of the seed page's
// headings), otherwise the inventory page or the page for its text group.

export type WorkKind =
  | "tragedy"
  | "epic"
  | "hymn"
  | "prophecy"
  | "cult"
  | "aegean"
  | "mesopotamia"
  | "levant"
  | "egypt"
  | "vedic";

export interface TimelineWork {
  id: string;
  title: string;
  author: string;
  kind: WorkKind;
  from: number;
  to: number;
  href: string;
}

export const KIND_LABEL: Record<WorkKind, string> = {
  tragedy: "Tragedy",
  epic: "Epic and didactic",
  hymn: "Hymns",
  prophecy: "Prophecy",
  cult: "Cult and philosophy",
  aegean: "Aegean (Linear A/B)",
  mesopotamia: "Mesopotamian",
  levant: "Levant and Anatolia",
  egypt: "Egyptian",
  vedic: "Vedic",
};

export const CATALOGUE = "/reference/greek-tragedies-and-epics-catalogue";
export const LIST = "/reference/greek-tragedies-and-epics";
const MYSTERY = "/reference/greek-mystery-cult-texts";
const BEFORE = "/reference/before-homer";
const AEGEAN = `${BEFORE}#1-the-aegean-before-homer-linear-b`;
const SUMER = `${BEFORE}#2-sumerian`;
const AKKAD = `${BEFORE}#3-akkadian`;
const LEVANT = `${BEFORE}#4-the-levant-and-anatolia`;
const EGYPT = `${BEFORE}#5-egypt`;
const VEDIC = `${BEFORE}#6-vedic-india`;
const SIBYL = "/reference/sibylline-books-and-oracles";

/** Catalogue entry anchor. */
const c = (slug: string) => `${CATALOGUE}#${slug}`;

export const WORKS: TimelineWork[] = [
  // Aeschylus
  { id: "aeschylus-persians", title: "Persians", author: "Aeschylus", kind: "tragedy", from: -472, to: -472, href: c("persians--472-bc-1076-lines") },
  { id: "aeschylus-seven", title: "Seven Against Thebes", author: "Aeschylus", kind: "tragedy", from: -467, to: -467, href: c("seven-against-thebes--467-bc-1084-lines") },
  { id: "aeschylus-suppliants", title: "Suppliants", author: "Aeschylus", kind: "tragedy", from: -463, to: -463, href: c("suppliants--c-463-bc-1073-lines") },
  { id: "aeschylus-agamemnon", title: "Agamemnon", author: "Aeschylus", kind: "tragedy", from: -458, to: -458, href: c("agamemnon--458-bc-1673-lines") },
  { id: "aeschylus-libation", title: "Libation Bearers", author: "Aeschylus", kind: "tragedy", from: -458, to: -458, href: c("libation-bearers--458-bc-1076-lines") },
  { id: "aeschylus-eumenides", title: "Eumenides", author: "Aeschylus", kind: "tragedy", from: -458, to: -458, href: c("eumenides--458-bc-1047-lines") },
  { id: "aeschylus-prometheus", title: "Prometheus Bound", author: "Aeschylus (disputed)", kind: "tragedy", from: -460, to: -430, href: c("prometheus-bound--c-460430-bc-1093-lines") },

  // Sophocles
  { id: "sophocles-ajax", title: "Ajax", author: "Sophocles", kind: "tragedy", from: -445, to: -445, href: c("ajax--c-445-bc-1420-lines") },
  { id: "sophocles-antigone", title: "Antigone", author: "Sophocles", kind: "tragedy", from: -442, to: -442, href: c("antigone--c-442-bc-1351-lines") },
  { id: "sophocles-trachiniae", title: "Women of Trachis", author: "Sophocles", kind: "tragedy", from: -450, to: -425, href: c("women-of-trachis--c-450425-bc-1278-lines") },
  { id: "sophocles-ot", title: "Oedipus the King", author: "Sophocles", kind: "tragedy", from: -429, to: -429, href: c("oedipus-the-king--c-429-bc-1530-lines") },
  { id: "sophocles-electra", title: "Electra", author: "Sophocles", kind: "tragedy", from: -420, to: -414, href: c("electra--c-420414-bc-1510-lines") },
  { id: "sophocles-philoctetes", title: "Philoctetes", author: "Sophocles", kind: "tragedy", from: -409, to: -409, href: c("philoctetes--409-bc-1471-lines") },
  { id: "sophocles-oc", title: "Oedipus at Colonus", author: "Sophocles", kind: "tragedy", from: -401, to: -401, href: c("oedipus-at-colonus--401-bc-1779-lines") },

  // Euripides
  { id: "euripides-cyclops", title: "Cyclops", author: "Euripides", kind: "tragedy", from: -440, to: -420, href: c("cyclops--satyr-play-709-lines") },
  { id: "euripides-alcestis", title: "Alcestis", author: "Euripides", kind: "tragedy", from: -438, to: -438, href: c("alcestis--438-bc-1163-lines") },
  { id: "euripides-medea", title: "Medea", author: "Euripides", kind: "tragedy", from: -431, to: -431, href: c("medea--431-bc-1419-lines") },
  { id: "euripides-heracleidae", title: "Children of Heracles", author: "Euripides", kind: "tragedy", from: -430, to: -430, href: c("children-of-heracles--c-430-bc-1055-lines") },
  { id: "euripides-hippolytus", title: "Hippolytus", author: "Euripides", kind: "tragedy", from: -428, to: -428, href: c("hippolytus--428-bc-1464-lines") },
  { id: "euripides-andromache", title: "Andromache", author: "Euripides", kind: "tragedy", from: -425, to: -425, href: c("andromache--c-425-bc-1285-lines") },
  { id: "euripides-hecuba", title: "Hecuba", author: "Euripides", kind: "tragedy", from: -424, to: -424, href: c("hecuba--c-424-bc-1295-lines") },
  { id: "euripides-suppliants", title: "Suppliants", author: "Euripides", kind: "tragedy", from: -423, to: -423, href: c("suppliants--c-423-bc-1223-lines") },
  { id: "euripides-electra", title: "Electra", author: "Euripides", kind: "tragedy", from: -420, to: -420, href: c("electra--c-420-bc-1359-lines") },
  { id: "euripides-heracles", title: "Heracles", author: "Euripides", kind: "tragedy", from: -416, to: -416, href: c("heracles--c-416-bc-1426-lines") },
  { id: "euripides-trojan-women", title: "Trojan Women", author: "Euripides", kind: "tragedy", from: -415, to: -415, href: c("trojan-women--415-bc-1332-lines") },
  { id: "euripides-it", title: "Iphigenia in Tauris", author: "Euripides", kind: "tragedy", from: -414, to: -414, href: c("iphigenia-in-tauris--c-414-bc-1499-lines") },
  { id: "euripides-ion", title: "Ion", author: "Euripides", kind: "tragedy", from: -413, to: -413, href: c("ion--c-413-bc-1622-lines") },
  { id: "euripides-helen", title: "Helen", author: "Euripides", kind: "tragedy", from: -412, to: -412, href: c("helen--412-bc-1692-lines") },
  { id: "euripides-phoenissae", title: "Phoenician Women", author: "Euripides", kind: "tragedy", from: -410, to: -410, href: c("phoenician-women--c-410-bc-1766-lines") },
  { id: "euripides-orestes", title: "Orestes", author: "Euripides", kind: "tragedy", from: -408, to: -408, href: c("orestes--408-bc-1692-lines") },
  { id: "euripides-bacchae", title: "Bacchae", author: "Euripides", kind: "tragedy", from: -405, to: -405, href: c("bacchae--405-bc-1392-lines") },
  { id: "euripides-ia", title: "Iphigenia in Aulis", author: "Euripides", kind: "tragedy", from: -405, to: -405, href: c("iphigenia-in-aulis--405-bc-1629-lines") },
  { id: "euripides-rhesus", title: "Rhesus", author: "Euripides (disputed)", kind: "tragedy", from: -450, to: -350, href: c("rhesus--5th4th-c-bc-996-lines") },

  // Epic and didactic
  { id: "homer-iliad", title: "Iliad", author: "Homer", kind: "epic", from: -750, to: -750, href: c("iliad--homer-c-750-bc-24-books-15693-lines") },
  { id: "homer-odyssey", title: "Odyssey", author: "Homer", kind: "epic", from: -725, to: -725, href: c("odyssey--homer-c-725-bc-24-books-12109-lines") },
  { id: "hesiod-theogony", title: "Theogony", author: "Hesiod", kind: "epic", from: -700, to: -700, href: c("theogony--hesiod-c-700-bc-1022-lines") },
  { id: "hesiod-works", title: "Works and Days", author: "Hesiod", kind: "epic", from: -700, to: -700, href: c("works-and-days--hesiod-c-700-bc-828-lines") },
  { id: "hesiod-shield", title: "Shield of Heracles", author: "Hesiod (attributed)", kind: "epic", from: -600, to: -600, href: LIST },
  { id: "apollonius", title: "Argonautica", author: "Apollonius of Rhodes", kind: "epic", from: -270, to: -270, href: c("argonautica--apollonius-of-rhodes-c-270-bc-4-books-5835-lines") },
  { id: "nonnus", title: "Dionysiaca", author: "Nonnus of Panopolis", kind: "epic", from: 450, to: 470, href: LIST },
  { id: "tryphiodorus", title: "Taking of Ilios", author: "Tryphiodorus", kind: "epic", from: 250, to: 350, href: LIST },

  // Hymns
  { id: "homeric-hymns", title: "Homeric Hymns", author: "Anonymous", kind: "hymn", from: -700, to: -500, href: LIST },
  { id: "hymn-demeter", title: "Hymn to Demeter", author: "Anonymous", kind: "hymn", from: -650, to: -650, href: LIST },

  // Prophecy
  { id: "sibylline-books", title: "Sibylline Books (Rome)", author: "Roman state archive", kind: "prophecy", from: -530, to: -83, href: SIBYL },
  { id: "sibylline-oracles", title: "Sibylline Oracles", author: "Jewish and Christian authors", kind: "prophecy", from: -200, to: 600, href: SIBYL },

  // Cult and philosophy
  { id: "derveni", title: "Derveni Papyrus", author: "Anonymous", kind: "cult", from: -400, to: -350, href: MYSTERY },
  { id: "orphic-hymns", title: "Orphic Hymns", author: "Orphic community", kind: "cult", from: 200, to: 300, href: MYSTERY },
  { id: "chaldean-oracles", title: "Chaldean Oracles", author: "Julian the Theurgist", kind: "cult", from: 150, to: 200, href: MYSTERY },
  { id: "corpus-hermeticum", title: "Corpus Hermeticum", author: "Hermetic authors", kind: "cult", from: 100, to: 300, href: MYSTERY },
  { id: "mithras-liturgy", title: "Mithras Liturgy", author: "Anonymous", kind: "cult", from: 300, to: 400, href: MYSTERY },

  // ---- Before Homer (see /reference/before-homer for the full inventory) ----

  // Aegean
  { id: "linear-a", title: "Linear A inscriptions", author: "Mycenaean Greek", kind: "aegean", from: -1800, to: -1450, href: AEGEAN },
  { id: "phaistos-disc", title: "Phaistos Disc", author: "Mycenaean Greek", kind: "aegean", from: -1700, to: -1700, href: AEGEAN },
  { id: "linear-b-knossos", title: "Linear B tablets (Knossos)", author: "Mycenaean Greek", kind: "aegean", from: -1400, to: -1200, href: AEGEAN },
  { id: "linear-b-pylos", title: "Linear B tablets (Pylos)", author: "Mycenaean Greek", kind: "aegean", from: -1200, to: -1200, href: AEGEAN },

  // Sumerian and Akkadian
  { id: "shuruppak", title: "Instructions of Shuruppak", author: "Sumerian", kind: "mesopotamia", from: -2600, to: -2600, href: SUMER },
  { id: "vulture-stele", title: "Vulture Stele of Eannatum", author: "Sumerian", kind: "mesopotamia", from: -2450, to: -2450, href: SUMER },
  { id: "urukagina", title: "Urukagina's reforms", author: "Sumerian", kind: "mesopotamia", from: -2350, to: -2350, href: SUMER },
  { id: "enheduanna", title: "Temple Hymns (Enheduanna)", author: "Sumerian", kind: "mesopotamia", from: -2300, to: -2300, href: SUMER },
  { id: "gudea", title: "Cylinders of Gudea", author: "Sumerian", kind: "mesopotamia", from: -2120, to: -2120, href: SUMER },
  { id: "gilgamesh-agga", title: "Gilgamesh and Agga", author: "Sumerian", kind: "mesopotamia", from: -2100, to: -2100, href: SUMER },
  { id: "lugalbanda", title: "Lugalbanda and the Anzud Bird", author: "Sumerian", kind: "mesopotamia", from: -2100, to: -2100, href: SUMER },
  { id: "enmerkar", title: "Enmerkar cycle", author: "Sumerian", kind: "mesopotamia", from: -2100, to: -2000, href: SUMER },
  { id: "sumerian-king-list", title: "Sumerian King List", author: "Sumerian", kind: "mesopotamia", from: -2100, to: -2100, href: SUMER },
  { id: "lament-for-ur", title: "Lament for Ur", author: "Sumerian", kind: "mesopotamia", from: -2000, to: -2000, href: SUMER },
  { id: "lugal-e", title: "Lugal-e (Ninurta)", author: "Sumerian", kind: "mesopotamia", from: -2000, to: -2000, href: SUMER },
  { id: "inanna-descent", title: "Inanna's Descent", author: "Sumerian", kind: "mesopotamia", from: -1900, to: -1900, href: SUMER },
  { id: "sumerian-school", title: "Proverbs and school texts", author: "Sumerian", kind: "mesopotamia", from: -1800, to: -1800, href: SUMER },
  { id: "atrahasis", title: "Atrahasis", author: "Akkadian", kind: "mesopotamia", from: -1700, to: -1700, href: AKKAD },
  { id: "ob-gilgamesh", title: "Old Babylonian Gilgamesh", author: "Akkadian", kind: "mesopotamia", from: -1800, to: -1800, href: AKKAD },
  { id: "hammurabi", title: "Code of Hammurabi", author: "Akkadian", kind: "mesopotamia", from: -1750, to: -1750, href: AKKAD },
  { id: "eridu-genesis", title: "Eridu Genesis", author: "Sumerian", kind: "mesopotamia", from: -1600, to: -1600, href: SUMER },
  { id: "counsels-of-wisdom", title: "Counsels of Wisdom", author: "Akkadian", kind: "mesopotamia", from: -1500, to: -1500, href: AKKAD },
  { id: "anzu", title: "Anzu", author: "Akkadian", kind: "mesopotamia", from: -1400, to: -1400, href: AKKAD },
  { id: "adapa", title: "Adapa", author: "Akkadian", kind: "mesopotamia", from: -1400, to: -1400, href: AKKAD },
  { id: "sb-gilgamesh", title: "Standard Babylonian Gilgamesh", author: "Akkadian", kind: "mesopotamia", from: -1200, to: -1200, href: AKKAD },
  { id: "enuma-elish", title: "Enuma Elish", author: "Akkadian", kind: "mesopotamia", from: -1100, to: -1100, href: AKKAD },
  { id: "ludlul", title: "Ludlul bel nemeqi", author: "Akkadian", kind: "mesopotamia", from: -1100, to: -1100, href: AKKAD },
  { id: "babylonian-theodicy", title: "Babylonian Theodicy", author: "Akkadian", kind: "mesopotamia", from: -1000, to: -1000, href: AKKAD },
  { id: "erra-ishum", title: "Erra and Ishum", author: "Akkadian", kind: "mesopotamia", from: -800, to: -800, href: AKKAD },

  // Levant and Anatolia
  { id: "ebla", title: "Ebla tablets", author: "Eblaite", kind: "levant", from: -2350, to: -2350, href: LEVANT },
  { id: "mari", title: "Mari letters", author: "Amorite", kind: "levant", from: -1800, to: -1800, href: LEVANT },
  { id: "hittite-laws", title: "Hittite Laws", author: "Hittite", kind: "levant", from: -1650, to: -1650, href: LEVANT },
  { id: "illuyanka", title: "Illuyanka", author: "Hittite", kind: "levant", from: -1600, to: -1600, href: LEVANT },
  { id: "hattusili-annals", title: "Annals of Hattusili I", author: "Hittite", kind: "levant", from: -1600, to: -1600, href: LEVANT },
  { id: "telepinu", title: "Telepinu myth", author: "Hittite", kind: "levant", from: -1500, to: -1500, href: LEVANT },
  { id: "baal-cycle", title: "Baal Cycle", author: "Ugaritic", kind: "levant", from: -1400, to: -1200, href: LEVANT },
  { id: "kirta", title: "Kirta", author: "Ugaritic", kind: "levant", from: -1400, to: -1400, href: LEVANT },
  { id: "aqhat", title: "Aqhat", author: "Ugaritic", kind: "levant", from: -1400, to: -1400, href: LEVANT },
  { id: "song-kumarbi", title: "Song of Kumarbi", author: "Hurrian and Hittite", kind: "levant", from: -1400, to: -1400, href: LEVANT },
  { id: "song-ullikummi", title: "Song of Ullikummi", author: "Hurrian and Hittite", kind: "levant", from: -1400, to: -1400, href: LEVANT },
  { id: "song-release", title: "Song of Release", author: "Hurrian and Hittite", kind: "levant", from: -1400, to: -1400, href: LEVANT },
  { id: "amarna", title: "Amarna letters", author: "Levantine courts", kind: "levant", from: -1350, to: -1350, href: LEVANT },
  { id: "hattusili-apology", title: "Apology of Hattusili III", author: "Hittite", kind: "levant", from: -1260, to: -1260, href: LEVANT },

  // Egypt
  { id: "palermo-stone", title: "Palermo Stone", author: "Egyptian", kind: "egypt", from: -2400, to: -2400, href: EGYPT },
  { id: "ptahhotep", title: "Instruction of Ptahhotep", author: "Egyptian", kind: "egypt", from: -2400, to: -2400, href: EGYPT },
  { id: "pyramid-texts", title: "Pyramid Texts", author: "Egyptian", kind: "egypt", from: -2350, to: -2200, href: EGYPT },
  { id: "weni", title: "Autobiography of Weni", author: "Egyptian", kind: "egypt", from: -2300, to: -2300, href: EGYPT },
  { id: "coffin-texts", title: "Coffin Texts", author: "Egyptian", kind: "egypt", from: -2050, to: -1750, href: EGYPT },
  { id: "merikare", title: "Instruction for Merikare", author: "Egyptian", kind: "egypt", from: -2050, to: -2050, href: EGYPT },
  { id: "ramesseum-drama", title: "Ramesseum Dramatic Papyrus", author: "Egyptian", kind: "egypt", from: -1950, to: -1950, href: EGYPT },
  { id: "heqanakht", title: "Heqanakht letters", author: "Egyptian", kind: "egypt", from: -1950, to: -1950, href: EGYPT },
  { id: "sinuhe", title: "Story of Sinuhe", author: "Egyptian", kind: "egypt", from: -1875, to: -1875, href: EGYPT },
  { id: "shipwrecked-sailor", title: "Shipwrecked Sailor", author: "Egyptian", kind: "egypt", from: -1900, to: -1900, href: EGYPT },
  { id: "eloquent-peasant", title: "Eloquent Peasant", author: "Egyptian", kind: "egypt", from: -1850, to: -1850, href: EGYPT },
  { id: "westcar", title: "Westcar Papyrus", author: "Egyptian", kind: "egypt", from: -1650, to: -1650, href: EGYPT },
  { id: "edwin-smith", title: "Edwin Smith Papyrus", author: "Egyptian", kind: "egypt", from: -1600, to: -1600, href: EGYPT },
  { id: "book-of-the-dead", title: "Book of the Dead", author: "Egyptian", kind: "egypt", from: -1550, to: -50, href: EGYPT },
  { id: "aten-hymn", title: "Great Hymn to the Aten", author: "Egyptian", kind: "egypt", from: -1350, to: -1350, href: EGYPT },
  { id: "leiden-hymns", title: "Leiden Hymns to Amun", author: "Egyptian", kind: "egypt", from: -1300, to: -1300, href: EGYPT },
  { id: "merneptah-stele", title: "Merneptah Stele", author: "Egyptian", kind: "egypt", from: -1208, to: -1208, href: EGYPT },
  { id: "turin-king-list", title: "Turin King List", author: "Egyptian", kind: "egypt", from: -1200, to: -1200, href: EGYPT },
  { id: "love-poems", title: "Chester Beatty love poems", author: "Egyptian", kind: "egypt", from: -1160, to: -1160, href: EGYPT },
  { id: "amenemope", title: "Instruction of Amenemope", author: "Egyptian", kind: "egypt", from: -1100, to: -1100, href: EGYPT },
  { id: "wenamun", title: "Report of Wenamun", author: "Egyptian", kind: "egypt", from: -1075, to: -1075, href: EGYPT },

  // Vedic
  { id: "rig-veda", title: "Rig Veda", author: "Vedic", kind: "vedic", from: -1500, to: -1200, href: VEDIC },
  { id: "samaveda", title: "Samaveda", author: "Vedic", kind: "vedic", from: -1200, to: -1000, href: VEDIC },
  { id: "yajurveda", title: "Yajurveda", author: "Vedic", kind: "vedic", from: -1200, to: -900, href: VEDIC },
  { id: "atharvaveda", title: "Atharvaveda", author: "Vedic", kind: "vedic", from: -1200, to: -900, href: VEDIC },
  { id: "brahmanas", title: "Brahmanas", author: "Vedic", kind: "vedic", from: -900, to: -700, href: VEDIC },
];
