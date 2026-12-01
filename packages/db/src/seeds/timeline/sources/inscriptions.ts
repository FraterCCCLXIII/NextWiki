import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineSource } from "../types.js";

/**
 * INSCRIPTIONS AND INSCRIBED RELIQUARIES OF THE GANDHĀRA–BACTRIA CORRIDOR.
 *
 * The corridor's rulers, sites and deities were imported from the Gandhāra corpus, but the objects
 * that actually tie a named donor to a dated Buddhist act — the Kharoṣṭhī reliquaries, copper plates
 * and the Kandahar edicts — were not entities, so no ruler could be linked to a donation. These rows
 * are those objects. Donor, school and findspot links are asserted in
 * curation/sets/60-corridor-evidence.ts, each with the inscription's own wording as basis.
 *
 * SOURCES. Every fact below was read on 2026-11-29 from the English Wikipedia article named in
 * `wiki` (CC BY-SA; facts restated, text not copied), which in turn cites Baums 2012, "Catalog and
 * Revised Texts and Translations of Gandharan Reliquary Inscriptions", for the readings. Nothing was
 * taken from memory: an inscription that could not be confirmed in a fetched article is listed in
 * SKIPPED, not imported.
 *
 * DATES. Years are historical here (negative = BCE) and converted on load.
 *  - An inscription dated in the Azes era carries `era: ["Azes", year]`. The year is converted with
 *    the epoch 47/46 BCE (Falk and Bennett 2009; "Azes era" article), i.e. CE = year − 47. The older
 *    equation with the Vikrama era (57 BCE) gives a date ten years earlier and is kept as `startMin`,
 *    because several of the articles still quote it (the Bajaur casket as 5–6 CE, the Rukhuṇa
 *    reliquary as 16 CE, Kalawan as 77 CE).
 *  - A date the source gives only as a range is stored as `startMin`/`startMax` with `approx`, and
 *    `dateBasis` says how the single year was chosen. That year is a placement, not a finding.
 *
 * FINDSPOT. `findspot` grades how the object reached scholarship: "excavated" (recorded excavation),
 * "reported" (a named findspot, not excavated), "unknown" (market or lost context). Coordinates are
 * given only for "excavated" and "reported" objects and are the article's own.
 */
const AZES_EPOCH = 47;
const AZES_OLD_EPOCH = 57;

interface Row {
  key: string;
  name: string;
  type: "inscription" | "reliquary";
  /** Historical year (negative = BCE). */
  start: number;
  end?: number;
  startMin?: number;
  startMax?: number;
  approx?: boolean;
  /** [era name, year in that era] when the inscription dates itself. */
  era?: [string, number];
  dateBasis: string;
  summary: string;
  /** Named donors or issuers, as the inscription gives them. */
  donors?: string[];
  /** People the text honours or names without making them donors. */
  names?: string[];
  school?: string;
  script: string;
  language: string;
  findspot: "excavated" | "reported" | "unknown";
  place?: string;
  holding?: string;
  lat?: number;
  lon?: number;
  wiki: string;
  catalogue?: string;
  confidence: "high" | "medium" | "low";
}

const azes = (year: number) => ({ start: year - AZES_EPOCH, startMin: year - AZES_OLD_EPOCH, startMax: year - AZES_EPOCH + 1, era: ["Azes", year] as [string, number] });
const AZES_BASIS = "dated in the Azes era; converted with the epoch 47/46 BCE (Falk and Bennett 2009), with the older 57 BCE equation as the lower bound";

export const ROWS: Row[] = [
  {
    key: "kandahar-bilingual-rock-inscription",
    name: "Kandahar Bilingual Rock Inscription",
    type: "inscription",
    start: -260,
    dateBasis: "the article dates it to about the 8th year of Ashoka's reign, 260 BCE",
    summary: "Edict of Ashoka in Greek and Aramaic, cut at Chehel Zina near Kandahar. It is among his earliest inscriptions and uses neither an Indian language nor an Indian script.",
    donors: ["Ashoka"],
    script: "Greek; Aramaic",
    language: "Greek; Aramaic",
    findspot: "excavated",
    place: "Chehel Zina, Kandahar, Afghanistan",
    lat: 31.6156,
    lon: 65.664,
    wiki: "Kandahar Bilingual Rock Inscription",
    catalogue: "KAI 279",
    confidence: "high",
  },
  {
    key: "kandahar-greek-edicts-of-ashoka",
    name: "Kandahar Greek Edicts of Ashoka",
    type: "inscription",
    start: -250,
    startMin: -260,
    startMax: -232,
    approx: true,
    dateBasis: "Major Rock Edicts in Greek, undated; placed inside Ashoka's reign after the Bilingual Inscription, which the article says precedes them",
    summary: "Portions of Ashoka's Major Rock Edicts in Greek on a limestone slab from Old Kandahar, found in 1963. The slab probably belonged to a building and may once have carried all fourteen edicts.",
    donors: ["Ashoka"],
    script: "Greek",
    language: "Greek",
    findspot: "reported",
    place: "Old Kandahar, Afghanistan",
    holding: "Kabul Museum (location unknown since the looting of 1992–94)",
    lat: 31.6025,
    lon: 65.6589,
    wiki: "Kandahar Greek Edicts of Ashoka",
    confidence: "medium",
  },
  {
    key: "shinkot-casket",
    name: "Shinkot casket",
    type: "reliquary",
    start: -150,
    startMin: -165,
    startMax: -130,
    end: 4,
    approx: true,
    dateBasis: "first inscription dated 'in the reign of the Maharaja Minadra' (Menander I, c. 165–130 BCE); rededicated in year 5 of Vijayamitra, whose accession the Rukhuṇa reliquary fixes at Azes 47, so about 4 CE",
    summary: "Steatite reliquary from Bajaur with two inscriptions: an earlier one dated in the reign of Menander I, and a later one in which the Apraca king Vijayamitra re-establishes the relic of Śākyamuni. Probably the oldest inscribed Buddhist relic casket from Gandhāra.",
    donors: ["Vijayamitra"],
    names: ["Menander I"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "reported",
    place: "Shinkot, Bajaur, Pakistan",
    lat: 34.66,
    lon: 71.5,
    wiki: "Shinkot casket",
    confidence: "medium",
  },
  {
    key: "swat-relic-vase-of-theodoros",
    name: "Swat relic vase of the meridarch Theodoros",
    type: "reliquary",
    start: -75,
    startMin: -100,
    startMax: -55,
    approx: true,
    dateBasis: "the article places Theodoros between 100 BCE and the end of Greek rule in Gandhāra in 55 BCE; the year is the middle of that range",
    summary: "Relic vase from a stupa in Swat whose Kharoṣṭhī text records that the meridarch Theodoros enshrined relics of the Lord Śākyamuni for the welfare of the many. A Greek official with a Greek title making a Buddhist relic deposit.",
    donors: ["Theodoros the meridarch"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "reported",
    place: "Swat, Pakistan",
    holding: "Lahore Museum",
    wiki: "Theodorus (meridarch)",
    catalogue: "CKI 32",
    confidence: "medium",
  },
  {
    key: "taxila-copper-plate-of-patika",
    name: "Taxila copper plate of Patika",
    type: "inscription",
    start: -6,
    startMin: -90,
    startMax: 6,
    approx: true,
    era: ["Maues (Moga)", 78],
    dateBasis: "dated year 78 of king Moga, an era of unknown epoch; the articles give 'between 90 and 6 BCE' and 'around 6 CE'. The year is the point where those two estimates meet, not a reading",
    summary: "Copper plate recording that the Indo-Scythian Patika, son of Liaka Kusulaka, satrap of Chukhsa, established a relic of the Buddha Śākyamuni and a monastery near Taxila. Also called the Moga inscription.",
    donors: ["Patika Kusulaka"],
    names: ["Liaka Kusulaka", "Maues"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "reported",
    place: "Taxila area, Pakistan",
    holding: "British Museum",
    wiki: "Taxila copper plate",
    confidence: "low",
  },
  {
    key: "silver-reliquary-of-indravarma",
    name: "Silver reliquary of Indravarma",
    type: "reliquary",
    start: -15,
    startMin: -30,
    startMax: 15,
    approx: true,
    dateBasis: "undated; the articles place it in the last decades of the 1st century BCE and before the Bajaur casket, because Indravarma's father Viśpavarma is still 'general', not king",
    summary: "Fluted silver goblet, first owned by the Indo-Scythian yabgu-king Kharahostes, then rededicated as a reliquary by the Apraca prince Indravarma in his own stupa. Its six inscriptions honour Viśpavarma, Indravasu and Vijayamitra.",
    donors: ["Indravarma"],
    names: ["Kharahostes", "Viśpavarma", "Indravasu", "Vijayamitra"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    place: "Presumed Bajaur; one article says Sirkap. No recorded findspot",
    wiki: "Silver Reliquary of Indravarman",
    confidence: "low",
  },
  {
    key: "bajaur-casket-of-indravarma",
    name: "Bajaur casket of Indravarma",
    type: "reliquary",
    ...azes(63),
    dateBasis: AZES_BASIS,
    summary: "Schist reliquary dated year 63 of Azes in which prince Indravarma, son of the Apraca king, establishes a relic of Śākyamuni with his mother Rukhuṇaka and his wives. The text says the relics were taken from a Mauryan-period stupa.",
    donors: ["Indravarma", "Rukhuṇaka"],
    names: ["Viṣṇuvarma", "Vaga", "Vijayamitra"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    place: "Bajaur area, Pakistan (attributed)",
    holding: "Metropolitan Museum of Art",
    wiki: "Bajaur casket",
    confidence: "medium",
  },
  {
    key: "rukhuna-reliquary",
    name: "Rukhuṇa reliquary",
    type: "reliquary",
    ...azes(73),
    dateBasis: `${AZES_BASIS}. The text gives three dates at once: year 27 of Vijayamitra, year 73 of Azes and year 201 of the Greeks`,
    summary: "Reliquary recording a stupa established by Rukhuṇa, wife of the Apraca king, together with king Vijayamitra and the general Indravarma. Its triple date ties the Azes era to the Yavana era.",
    donors: ["Rukhuṇa", "Vijayamitra", "Indravarma"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    place: "Bajaur area, Pakistan (attributed)",
    wiki: "Rukhuna reliquary",
    confidence: "medium",
  },
  {
    key: "reliquary-of-satruleka",
    name: "Reliquary of the satrap Śatruleka",
    type: "reliquary",
    ...azes(77),
    dateBasis: AZES_BASIS,
    summary: "Reliquary of the satrap Śatruleka, maternal nephew of the Apraca king, who established relics of Śākyamuni in the village Aṭhayi for the acceptance of the Kāśyapīya monks. It honours Vijayamitra and the general Indravarma.",
    donors: ["Śatruleka"],
    names: ["Vijayamitra", "Indravarma", "Rukhuṇaka"],
    school: "Kāśyapīya",
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    place: "Village Aṭhayi (unidentified)",
    wiki: "Apracharajas",
    confidence: "medium",
  },
  {
    key: "reliquary-of-ariasrava",
    name: "Reliquary of Ariaśrava",
    type: "reliquary",
    ...azes(98),
    dateBasis: AZES_BASIS,
    summary: "Relic dedication by a woman named Ariaśrava, dated year 98 of Azes, in the reign of Gondophares' nephew Abdagases and of the general Aśpavarma, son of Indravarma.",
    donors: ["Ariaśrava"],
    names: ["Abdagases I", "Aśpavarma"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    wiki: "Apracharajas",
    confidence: "medium",
  },
  {
    key: "gold-leaf-of-senavarma",
    name: "Gold leaf inscription of Seṇavarma",
    type: "inscription",
    start: 39,
    approx: true,
    dateBasis: "dated year 14 of Seṇavarma; the article reports Baums's date of 39 CE",
    summary: "The longest Oḍi inscription. King Seṇavarma of Swat records rebuilding the Ekaüḍa stupa after lightning destroyed it, gives his genealogy, and honours the Kushan suzerain Kujula Kadphises and his son Sadaṣkaṇa.",
    donors: ["Seṇavarma"],
    names: ["Kujula Kadphises", "Sadaṣkaṇa", "Ajidaseṇa", "Varmaseṇa"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "unknown",
    place: "Swat, Pakistan (Ekaüḍa stupa, unidentified)",
    wiki: "Odirajas",
    confidence: "medium",
  },
  {
    key: "mathura-lion-capital",
    name: "Mathura lion capital",
    type: "inscription",
    start: 5,
    startMin: 1,
    startMax: 10,
    approx: true,
    dateBasis: "the article dates it to the first decade of the 1st century CE; the year is the middle of that decade",
    summary: "Sandstone capital from Mathura with Kharoṣṭhī inscriptions recording the gift of a stupa with a relic of the Buddha by Ayasia Kamuia, chief queen of the satrap Rajuvula and daughter of Kharahostes. It names Sodasa and Patika and favours the Sarvāstivāda.",
    donors: ["Ayasia Kamuia, chief queen of Rajuvula"],
    names: ["Rajuvula", "Sodasa", "Kharahostes", "Patika Kusulaka"],
    school: "Sarvāstivāda",
    script: "Kharoṣṭhī",
    language: "Prakrit",
    findspot: "excavated",
    place: "Saptarishi mound, Mathura, India (1869)",
    holding: "British Museum",
    wiki: "Mathura lion capital",
    confidence: "high",
  },
  {
    key: "takht-i-bahi-inscription-of-gondophares",
    name: "Takht-i-Bahi inscription of Gondophares",
    type: "inscription",
    start: 46,
    approx: true,
    dateBasis: "the Gondophares article dates the inscription to 46 CE and derives his accession in 20 CE from it",
    summary: "Inscription at Takht-i-Bahi naming the Indo-Parthian king Gondophares. It is the fixed point for his reign and the earliest dated text from the monastery.",
    names: ["Gondophares"],
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "reported",
    place: "Takht-i-Bahi, Mardan, Pakistan",
    lat: 34.32,
    lon: 71.945,
    wiki: "Gondophares",
    confidence: "medium",
  },
  {
    key: "bimaran-casket",
    name: "Bimaran casket",
    type: "reliquary",
    start: 50,
    startMin: 1,
    startMax: 150,
    approx: true,
    dateBasis: "the article reports 0–15 CE (Fussman), 50–60 CE (British Museum) and a 2nd-century date on style; the British Museum date is used",
    summary: "Gold reliquary removed by Charles Masson from Stupa 2 at Bimaran near Jalalabad, with one of the earliest images of the Buddha. The coins found with it are now given to Kharahostes or his son Mujatria.",
    names: ["Kharahostes"],
    script: "Kharoṣṭhī (on the steatite container)",
    language: "Gāndhārī",
    findspot: "excavated",
    place: "Bimaran Stupa 2, Nangarhar, Afghanistan",
    holding: "British Museum",
    lat: 34.4585,
    lon: 70.3498,
    wiki: "Bimaran casket",
    confidence: "low",
  },
  {
    key: "kalawan-copper-plate",
    name: "Kalawan copper plate",
    type: "inscription",
    ...azes(134),
    dateBasis: AZES_BASIS,
    summary: "Inscription from a chaitya hall of the Kalawan monastery at Taxila, dated year 134 of Azes, recording the enshrinement of relics as a gift to the Sarvāstivāda school.",
    school: "Sarvāstivāda",
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "excavated",
    place: "Kalawan, Taxila, Pakistan",
    lat: 33.7278,
    lon: 72.8531,
    wiki: "Kalawan",
    confidence: "high",
  },
  {
    key: "kanishka-casket",
    name: "Kanishka casket",
    type: "reliquary",
    start: 127,
    dateBasis: "the article dates it to the first year of Kanishka's reign, 127 CE",
    summary: "Gilded copper reliquary found in 1908–09 in the deposit chamber under Kanishka's stupa at Shah-ji-ki-Dheri. Its Kharoṣṭhī text names Kanishka's monastery and places the gift in the possession of the Sarvāstivādin teachers.",
    names: ["Kanishka"],
    school: "Sarvāstivāda",
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "excavated",
    place: "Shah-ji-ki-Dheri, Peshawar, Pakistan",
    holding: "Peshawar Museum",
    lat: 34.0,
    lon: 71.592,
    wiki: "Kanishka casket",
    confidence: "high",
  },
  {
    key: "wardak-vase",
    name: "Wardak vase",
    type: "reliquary",
    start: 178,
    approx: true,
    era: ["Kanishka", 51],
    dateBasis: "dated year 51 of the Kanishka era; the article gives about 178 CE",
    summary: "Copper vase from a stupa relic deposit in Wardak, found for Charles Masson in 1836. Vagamarega, son of Kamagulya, establishes relics of Śākyamuni in his own monastery, which the text assigns to the Mahāsāṃghikas, in the reign of Huvishka.",
    donors: ["Vagamarega, son of Kamagulya"],
    names: ["Huvishka"],
    school: "Mahāsāṃghika",
    script: "Kharoṣṭhī",
    language: "Gāndhārī",
    findspot: "reported",
    place: "Wardak, Afghanistan",
    holding: "British Museum",
    lat: 34.1217,
    lon: 68.5006,
    wiki: "Wardak Vase",
    confidence: "high",
  },
];

/** Inscriptions known from the same articles that could not be imported, and why. */
export const SKIPPED: { ref: string; reason: string }[] = [
  { ref: "inscription:utara-stupa-tramana", reason: "undated in the article used (Apracharajas); Utarā's stupa in the region of Tramaṇa" },
  { ref: "inscription:utara-and-indravarma-relics", reason: "undated in the article used (Apracharajas)" },
  { ref: "inscription:indragivarma-spadi", reason: "undated in the article used (Apracharajas); prince Indragivarma, son of Vijayamitra, at Śpadi" },
  { ref: "inscription:ajidasena-year-4", reason: "named in the Odirajas article with Baums's date of 9 CE but no content; needs the catalogue entry" },
  { ref: "inscription:varmasena-year-5", reason: "named in the Odirajas article with Baums's date of 30 CE but no content; needs the catalogue entry" },
  { ref: "inscription:dharmarajika-silver-scroll", reason: "not confirmed in a fetched article; needs the catalogue entry" },
];

const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
const BAUMS = "Stefan Baums 2012, 'Catalog and Revised Texts and Translations of Gandharan Reliquary Inscriptions', in Jongeward, Errington, Salomon and Baums, Gandharan Buddhist Reliquaries (as cited by the article)";

const source: TimelineSource = {
  id: "inscriptions",
  label: "Corridor inscriptions and reliquaries",
  license: "Facts restated from English Wikipedia (CC BY-SA 4.0)",
  trustTier: "tertiary",
  async load(): Promise<TimelineBundle> {
    const records: TimelineRecord[] = ROWS.map((r) => {
      const rec: TimelineRecord = {
        key: r.key,
        dataset: "inscriptions",
        datasetLabel: "Corridor inscriptions and reliquaries",
        kind: r.end != null ? "period" : "event",
        type: r.type,
        name: r.name,
        summary: r.summary,
        start: fromHistorical(r.start),
        lane: "Inscriptions: Gandhāra & Bactria",
        region: "South Asia",
        confidence: r.confidence,
        sources: [wikiUrl(r.wiki), ...(r.type === "reliquary" || r.script.startsWith("Kharoṣṭhī") ? [BAUMS] : [])],
        externalIds: [{ scheme: "wikipedia", value: r.wiki, url: wikiUrl(r.wiki) }],
        rank: 0.5,
        data: {
          corpus: "gandhara",
          donors: r.donors,
          names: r.names,
          school: r.school,
          script: r.script,
          language: r.language,
          findspot: r.findspot,
          place: r.place,
          holding: r.holding,
          catalogue: r.catalogue,
          era: r.era ? { name: r.era[0], year: r.era[1] } : undefined,
          dateBasis: r.dateBasis,
        },
      };
      if (r.end != null) rec.end = fromHistorical(r.end);
      if (r.startMin != null) rec.startMin = fromHistorical(r.startMin);
      if (r.startMax != null) rec.startMax = fromHistorical(r.startMax);
      if (r.approx || r.era?.[0] === "Azes") rec.approx = true;
      if (r.lat != null && r.lon != null) { rec.lat = r.lat; rec.lon = r.lon; }
      return rec;
    });
    return { records, skipped: SKIPPED };
  },
};

export default source;
