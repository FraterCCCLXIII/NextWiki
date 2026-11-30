import { fromHistorical, NOW_YEAR } from "../dates.js";
import type { TimelineRecord, TimelineRelation } from "../types.js";

/**
 * A tradition node for every lane of the `pantheons` dataset, and the tree that joins them.
 *
 * The deity graph (Interpretatio-Universalis) gives each deity a `tradition` string, which the
 * importer uses as the lane, but no entity for the tradition itself, so a deity could not be reached
 * from its tradition or a tradition from its parent. These records supply the missing nodes; the
 * importer then links every deity to the node of its lane (`member_of_tradition`).
 *
 * DATES are conventional scholarly ranges written from general knowledge, NOT taken from a cited
 * source: every record is `approx`, confidence "medium" or "low", and says so in `dateBasis`. They
 * are the span over which the tradition is attested as a living religion, in historical years
 * (negative = BCE); `null` end means still practised. Replace a range when a source is checked.
 *
 * EDGES. `branch_of` is a sectarian or historical branch of a named parent (Vajrayāna of Mahāyāna).
 * `descends_from` is looser: descent of a religious vocabulary with its language family (Greek
 * religion from Proto-Indo-European). It asserts inheritance of some names and motifs, not that the
 * whole religion derives from the parent, and carries a lower weight.
 */
type Row = {
  key: string;
  /** Lane names in the pantheons dataset that this tradition is the node for. */
  lanes: string[];
  name: string;
  from: number;
  to: number | null;
  region: string;
  confidence?: "medium" | "low";
  parent?: [key: string, type: "branch_of" | "descends_from"];
  summary: string;
};

const ROWS: Row[] = [
  // ---- the Indo-European and Indo-Iranian trunk ----
  { key: "pie", lanes: ["Proto-Indo-European"], name: "Proto-Indo-European religion", from: -4500, to: -2500, region: "Pontic-Caspian Steppe", confidence: "low", summary: "The religion reconstructed for speakers of Proto-Indo-European from cognate divine names, poetic formulae and shared myths in the daughter traditions. It is a reconstruction: no text or sanctuary attests it directly." },
  { key: "indo-iranian", lanes: [], name: "Indo-Iranian religion", from: -2100, to: -1500, region: "Central Asia", confidence: "low", parent: ["pie", "descends_from"], summary: "The common religious inheritance of the Indo-Aryan and Iranian peoples before their separation, reconstructed from what the Rigveda and the Avesta share: Mitra/Mithra, Yama/Yima, soma/haoma, the fire cult and the ṛta/aša concept of order. Often associated with the Sintashta and Andronovo horizons." },
  { key: "vedic", lanes: ["Vedic"], name: "Vedic religion", from: -1500, to: -500, region: "South Asia", parent: ["indo-iranian", "branch_of"], summary: "The sacrificial religion of the Vedas, from the composition of the Rigveda to the late Vedic period, when it passes into the Upanishadic and early Hindu traditions." },
  { key: "iranian", lanes: ["Iranian"], name: "Iranian religion (Avestan and Zoroastrian)", from: -1200, to: null, region: "Iran", parent: ["indo-iranian", "branch_of"], summary: "The religion of the Avesta and its continuation as Zoroastrianism, together with the wider Iranian divine world (yazatas, Mithra, Anahita) in which it stands. The date of Zarathustra is disputed; the lower bound here is the conventional date of the Old Avestan texts." },
  { key: "scythian", lanes: ["Scythian"], name: "Scythian religion", from: -900, to: -200, region: "Eurasian Steppe", confidence: "low", parent: ["indo-iranian", "descends_from"], summary: "The religion of the Iranian-speaking steppe nomads, known chiefly from Herodotus' list of Scythian gods and from kurgan burials." },
  { key: "hindu", lanes: ["Hindu"], name: "Hinduism", from: -500, to: null, region: "South Asia", parent: ["vedic", "descends_from"], summary: "The epic, Puranic and devotional traditions of India that grew out of late Vedic religion: Vaishnava, Shaiva and Shakta worship and their philosophies." },
  // ---- Buddhism ----
  { key: "buddhism", lanes: [], name: "Buddhism", from: -450, to: null, region: "South Asia", summary: "The teaching of the Buddha and the traditions that descend from it. The Buddha's dates are disputed; the lower bound follows the short chronology that places his death around 400 BCE." },
  { key: "indian-buddhist", lanes: ["Indian Buddhist"], name: "Indian Buddhism", from: -450, to: 1200, region: "South Asia", parent: ["buddhism", "branch_of"], summary: "Buddhism in the Indian subcontinent, from the early community through the Nikāya schools to the monastic universities, ending with their destruction around 1200." },
  { key: "mahayana", lanes: ["Mahāyāna"], name: "Mahāyāna Buddhism", from: -100, to: null, region: "South Asia", parent: ["buddhism", "branch_of"], summary: "The 'Great Vehicle': the bodhisattva path and its sūtra literature, emerging in India around the turn of the era and carried through Gandhāra and Central Asia to East Asia." },
  { key: "vajrayana", lanes: ["Vajrayāna"], name: "Vajrayāna Buddhism", from: 500, to: null, region: "South Asia", parent: ["mahayana", "branch_of"], summary: "Tantric Buddhism, developing within Indian Mahāyāna from about the sixth century and surviving chiefly in the Tibetan and Japanese (Shingon) traditions." },
  { key: "tibetan-buddhist", lanes: ["Tibetan Buddhist"], name: "Tibetan Buddhism", from: 600, to: null, region: "Tibet", parent: ["vajrayana", "branch_of"], summary: "Buddhism as established in Tibet from the seventh-century imperial period onward." },
  { key: "chinese-buddhist", lanes: ["Chinese Buddhist"], name: "Chinese Buddhism", from: 65, to: null, region: "East Asia", parent: ["mahayana", "branch_of"], summary: "Buddhism in China, first attested at the Han court in the first century CE and transmitted largely along the Central Asian routes." },
  { key: "korean-buddhist", lanes: ["Korean Buddhist"], name: "Korean Buddhism", from: 372, to: null, region: "Korea", parent: ["chinese-buddhist", "branch_of"], summary: "Buddhism in Korea, dated traditionally from its introduction to Goguryeo in 372." },
  { key: "japanese-buddhist", lanes: ["Japanese Buddhist"], name: "Japanese Buddhism", from: 552, to: null, region: "Japan", parent: ["chinese-buddhist", "branch_of"], summary: "Buddhism in Japan, dated traditionally from its introduction from Baekje in 552 (or 538)." },
  { key: "sea-buddhist", lanes: ["Southeast Asian Buddhist"], name: "Southeast Asian Buddhism", from: -250, to: null, region: "Southeast Asia", confidence: "low", parent: ["buddhism", "branch_of"], summary: "Buddhism in Southeast Asia, predominantly Theravāda. The lower bound is the traditional date of the Ashokan missions; archaeological evidence begins some centuries later." },
  { key: "folk-buddhist", lanes: ["Folk Buddhist"], name: "Folk Buddhism", from: 200, to: null, region: "East Asia", confidence: "low", parent: ["buddhism", "branch_of"], summary: "Popular Buddhist cults and the local deities absorbed into them, outside the scholastic schools." },
  // ---- other Indo-European branches ----
  { key: "anatolian", lanes: ["Anatolian"], name: "Anatolian religion (Hittite, Luwian, Hurrian)", from: -2000, to: -500, region: "Anatolia", parent: ["pie", "descends_from"], summary: "The religions of Bronze Age Anatolia. Hittite and Luwian belong to the earliest attested Indo-European branch; the state cult also absorbed Hattian and Hurrian gods, which are not Indo-European." },
  { key: "greek", lanes: ["Greek"], name: "Greek religion", from: -800, to: 400, region: "Greece", parent: ["pie", "descends_from"], summary: "The polytheism of the Greek cities from the Archaic period to the closing of the temples in late antiquity. Its Mycenaean antecedents are attested from about 1400 BCE." },
  { key: "roman", lanes: ["Roman"], name: "Roman religion", from: -700, to: 400, region: "Italy/Roman world", parent: ["pie", "descends_from"], summary: "The public and domestic cults of Rome, from the regal period to the end of state support for the traditional rites under Theodosius." },
  { key: "celtic", lanes: ["Celtic"], name: "Celtic religion", from: -800, to: 500, region: "Western Europe", parent: ["pie", "descends_from"], summary: "The religion of the Celtic-speaking peoples, known from Iron Age archaeology, Roman-period inscriptions and the later Irish and Welsh literary tradition." },
  { key: "germanic", lanes: ["Germanic/Norse", "Germanic"], name: "Germanic and Norse religion", from: 1, to: 1200, region: "Northern Europe", parent: ["pie", "descends_from"], summary: "The religion of the Germanic peoples, from the Roman-period accounts to the conversion of Scandinavia; most of the mythology survives in thirteenth-century Icelandic sources." },
  { key: "slavic", lanes: ["Slavic"], name: "Slavic religion", from: 500, to: 1200, region: "Eastern Europe", confidence: "low", parent: ["pie", "descends_from"], summary: "The pre-Christian religion of the Slavs, known from a few medieval chronicles and later folklore." },
  { key: "baltic", lanes: ["Baltic"], name: "Baltic religion", from: 500, to: 1500, region: "Baltic", confidence: "low", parent: ["pie", "descends_from"], summary: "The pre-Christian religion of the Lithuanians, Latvians and Old Prussians, the last in Europe to be converted; recorded mainly in folksong and late medieval reports." },
  { key: "armenian", lanes: ["Armenian"], name: "Armenian religion", from: -600, to: 301, region: "Caucasus", parent: ["pie", "descends_from"], summary: "The pre-Christian religion of Armenia, an Indo-European inheritance heavily overlaid with Iranian (Aramazd, Mihr, Anahit, Vahagn) and Hellenistic cults, ending with the conversion traditionally dated 301." },
  { key: "phrygian", lanes: ["Phrygian"], name: "Phrygian religion", from: -1200, to: -300, region: "Anatolia", confidence: "low", parent: ["pie", "descends_from"], summary: "The religion of the Phrygians of central Anatolia, centred on the Mother (Matar / Cybele)." },
  { key: "tocharian", lanes: ["Tocharian"], name: "Tocharian religion", from: 400, to: 900, region: "Central Asia", confidence: "low", parent: ["pie", "descends_from"], summary: "The religion of the Tocharian speakers of the northern Tarim basin. The surviving texts are almost all Buddhist; a pre-Buddhist layer is inferred from vocabulary such as ñäkte 'god'. The range is that of the manuscripts." },
  // ---- neighbours of the corridor ----
  { key: "mesopotamian", lanes: ["Mesopotamian"], name: "Mesopotamian religion", from: -3500, to: 100, region: "Mesopotamia", summary: "The religion of Sumer, Akkad, Babylonia and Assyria, from the Uruk period to the last cuneiform temple texts." },
  { key: "egyptian", lanes: ["Egyptian"], name: "Egyptian religion", from: -3100, to: 550, region: "Egypt", summary: "The religion of pharaonic Egypt and its Ptolemaic and Roman continuation, to the closing of the temple of Philae." },
  { key: "canaanite", lanes: ["Canaanite"], name: "Canaanite religion", from: -2000, to: -500, region: "Middle East", parent: undefined, summary: "The religion of the Bronze and Iron Age Levant, known best from the Ugaritic texts." },
  { key: "levantine", lanes: ["Levantine"], name: "Levantine religion (Phoenician, Aramean, Syrian)", from: -1200, to: 600, region: "Middle East", parent: ["canaanite", "descends_from"], summary: "The Iron Age and Hellenistic-Roman cults of Phoenicia and Syria that continue the Canaanite tradition." },
  { key: "israelite", lanes: ["Early Israelite"], name: "Early Israelite religion", from: -1200, to: -586, region: "Middle East", parent: ["canaanite", "descends_from"], summary: "The religion of Israel and Judah before the Babylonian exile." },
  { key: "second-temple", lanes: ["Second Temple Jewish"], name: "Second Temple Judaism", from: -516, to: 70, region: "Middle East", parent: ["israelite", "descends_from"], summary: "Judaism from the rebuilding of the Temple under Persian rule to its destruction by Rome; the period of the apocalyptic literature and of close contact with Iranian and Hellenistic thought." },
  { key: "rabbinic", lanes: ["Rabbinic Judaism"], name: "Rabbinic Judaism", from: 70, to: null, region: "Middle East", parent: ["second-temple", "descends_from"], summary: "Judaism as reshaped around the oral Torah after the destruction of the Temple." },
  { key: "christian", lanes: ["Christian"], name: "Christianity", from: 30, to: null, region: "Mediterranean", parent: ["second-temple", "descends_from"], summary: "The religion that grew from the first-century Jesus movement." },
  { key: "gnostic", lanes: ["Gnostic Esoteric"], name: "Gnosticism", from: 100, to: 400, region: "Mediterranean", confidence: "low", summary: "The second- to fourth-century movements teaching salvation by knowledge, attested in the Nag Hammadi library and the heresiologists." },
  { key: "mandaean", lanes: ["Mandaean"], name: "Mandaeism", from: 100, to: null, region: "Mesopotamia", confidence: "low", summary: "The baptising gnostic religion of southern Mesopotamia. Its origins are disputed; the lower bound is conventional." },
  { key: "arabian", lanes: ["Pre-Islamic Arabian"], name: "Pre-Islamic Arabian religion", from: -800, to: 630, region: "Middle East", summary: "The polytheism of Arabia before Islam." },
  { key: "islam", lanes: ["Islam"], name: "Islam", from: 610, to: null, region: "Middle East", summary: "The religion founded on the revelation to Muhammad, dated from 610." },
  { key: "urartian", lanes: ["Urartian"], name: "Urartian religion", from: -860, to: -590, region: "Caucasus", summary: "The state religion of the kingdom of Urartu around Lake Van, headed by Ḫaldi." },
  { key: "etruscan", lanes: ["Etruscan"], name: "Etruscan religion", from: -900, to: -100, region: "Italy/Roman world", summary: "The religion of the Etruscans, known for its revealed books of divination." },
  { key: "finno-ugric", lanes: ["Finno-Ugric"], name: "Finno-Ugric (Uralic) religion", from: -1200, to: 1900, region: "Northern Europe", confidence: "low", summary: "The traditional religions of the Uralic-speaking peoples. The lower bound is a convention for Proto-Finno-Ugric; the evidence is medieval and later." },
  { key: "central-asian", lanes: ["Central Asian"], name: "Central Asian steppe religion (Tengrism)", from: -300, to: null, region: "Central Asia", confidence: "low", summary: "The sky-god religion and shamanic practice of the Turkic and Mongol steppe peoples, first described for the Xiongnu." },
  { key: "chinese", lanes: ["Chinese"], name: "Chinese religion", from: -1600, to: null, region: "East Asia", summary: "Chinese ancestral, state and popular religion, attested from the Shang oracle bones." },
  { key: "shinto", lanes: ["Japanese"], name: "Shinto", from: 300, to: null, region: "Japan", confidence: "low", summary: "The kami worship of Japan; the mythology was written down in the early eighth century." },
  // ---- outside Eurasia: nodes only, so every lane has one ----
  { key: "sikh", lanes: ["Sikh"], name: "Sikhism", from: 1469, to: null, region: "South Asia", summary: "The religion founded by Guru Nanak in the Punjab." },
  { key: "bahai", lanes: ["Baháʼí"], name: "Baháʼí Faith", from: 1844, to: null, region: "Iran", summary: "The religion that grew from the Bábí movement of 1844." },
  { key: "maori", lanes: ["Māori"], name: "Māori religion", from: 1250, to: null, region: "Oceania", confidence: "low", summary: "The traditional religion of the Māori, dated from the settlement of Aotearoa." },
  { key: "kongo", lanes: ["Kongo"], name: "Kongo religion", from: 1390, to: null, region: "Africa", confidence: "low", summary: "The traditional religion of the Kongo people, dated from the founding of the kingdom." },
  { key: "zulu", lanes: ["Zulu"], name: "Zulu religion", from: 1700, to: null, region: "Africa", confidence: "low", summary: "The traditional religion of the Zulu." },
  { key: "bakuba", lanes: ["Bakuba"], name: "Kuba religion", from: 1625, to: null, region: "Africa", confidence: "low", summary: "The traditional religion of the Kuba kingdom." },
  { key: "inca", lanes: ["Inca"], name: "Inca religion", from: 1200, to: 1572, region: "Americas", summary: "The state religion of the Inca, to the fall of Vilcabamba." },
  { key: "aztec", lanes: ["Aztec"], name: "Aztec religion", from: 1300, to: 1521, region: "Americas", summary: "The religion of the Mexica, to the fall of Tenochtitlan." },
  { key: "ojibwe", lanes: ["Ojibwe"], name: "Ojibwe religion", from: 1600, to: null, region: "Americas", confidence: "low", summary: "The traditional religion of the Ojibwe; the lower bound is that of the earliest European reports." },
];

/**
 * How the Hindu Kush / Gandhāra corpus traditions (already in the dataset, keyed `gandhara-*`) join
 * the tree. `same_as` where the corpus tradition is the same thing as a lane tradition above.
 */
const CORPUS_EDGES: [from: string, type: string, to: string, cat: TimelineRelation["cat"], weight?: number][] = [
  ["gandhara-iranian", "same_as", "trad-iranian", "other"],
  ["gandhara-vedic", "same_as", "trad-vedic", "other"],
  ["gandhara-gandhara", "branch_of", "trad-indian-buddhist", "transmission"],
  ["gandhara-bactria", "descends_from", "trad-iranian", "influence", 0.6],
  ["gandhara-sogdia", "descends_from", "trad-iranian", "influence", 0.7],
  ["gandhara-roman", "branch_of", "trad-roman", "transmission"],
  ["gandhara-kashmir", "branch_of", "trad-hindu", "transmission"],
  ["gandhara-kalash", "descends_from", "trad-indo-iranian", "influence", 0.6],
  ["gandhara-kati", "descends_from", "trad-indo-iranian", "influence", 0.6],
  ["gandhara-prasun", "descends_from", "trad-indo-iranian", "influence", 0.6],
  ["gandhara-waigal", "descends_from", "trad-indo-iranian", "influence", 0.6],
];

const DATASET = "pantheons";
const LABEL = "Pantheons & deities";
export const TRADITION_LANE = "Religious traditions";
const keyOf = (k: string) => `trad-${k}`;

/** lane name -> record key of its tradition node */
export const LANE_TRADITION = new Map<string, string>(ROWS.flatMap((r) => r.lanes.map((l) => [l, keyOf(r.key)] as [string, string])));

export function pantheonTraditions(): { records: TimelineRecord[]; relations: TimelineRelation[] } {
  const records: TimelineRecord[] = ROWS.map((r) => ({
    key: keyOf(r.key),
    dataset: DATASET,
    datasetLabel: LABEL,
    kind: "period",
    type: "tradition",
    name: r.name,
    summary: r.summary,
    start: fromHistorical(r.from),
    end: r.to == null ? NOW_YEAR : fromHistorical(r.to),
    approx: true,
    // A tradition sits in the lane it is the node for, so it heads its own deities on the timeline.
    lane: r.lanes[0] ?? TRADITION_LANE,
    region: r.region,
    confidence: r.confidence ?? "medium",
    sources: ["packages/db/src/seeds/timeline/sources/_pantheon-traditions.ts"],
    rank: 0.7,
    data: {
      tradition: r.name,
      lanes: r.lanes,
      living: r.to == null || undefined,
      dateBasis: "conventional scholarly range, written from general knowledge; not checked against a cited source",
    },
  }));
  const relations: TimelineRelation[] = ROWS.filter((r) => r.parent).map((r) => ({
    from: `${DATASET}:${keyOf(r.key)}`,
    to: `${DATASET}:${keyOf(r.parent![0])}`,
    type: r.parent![1],
    cat: r.parent![1] === "branch_of" ? "transmission" : "influence",
    weight: r.parent![1] === "branch_of" ? 1 : 0.6,
  }));
  for (const [from, type, to, cat, weight] of CORPUS_EDGES) relations.push({ from: `${DATASET}:${from}`, to: `${DATASET}:${to}`, type, cat, weight });
  return { records, relations };
}
