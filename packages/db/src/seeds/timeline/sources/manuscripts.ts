import { fromHistorical } from "../dates.js";
import type { TimelineBundle, TimelineRecord, TimelineSource } from "../types.js";

/**
 * MANUSCRIPT DEPOSITS, EARLY MAHĀYĀNA TEXTS, TRANSLATORS AND THE PLACES OF TRANSMISSION.
 *
 * The corridor graph had rulers, sites and gods but none of the things the transmission argument is
 * actually about: the manuscript deposits, the texts they witness, and the Parthian and Kushan
 * translators who carried them to Luoyang. These rows are those nodes. The edges between them
 * (witness_of, translated, active_at, found_at) are in curation/sets/60-corridor-evidence.ts.
 *
 * SOURCES.
 *  - Deposits: the table in the repository's own reference page
 *    `seeds/developer/pages/reference/gandharan-manuscript-finds.md` (deposit, date, contents,
 *    reported context, route to scholarship and its A–D provenance grade), which cites Salomon,
 *    Strauch, Baums, Brodie and DiSimone. Dates are that table's century ranges, turned into years.
 *  - Translators and texts: the English Wikipedia articles "An Shigao" and "Lokaksema (Buddhist
 *    monk)", read 2026-11-29 (CC BY-SA; facts restated). The list of Lokakṣema's translations is the
 *    set the article reports Zürcher as considering reasonably certain.
 *  - Places: the coordinates and spans already used by the atlas layer for the same places.
 *
 * A deposit's date is the date of the manuscripts, not of their burial or their composition, and a
 * text's date here is its earliest dated witness. Neither says where or when a text was composed.
 */
type Grade = "A" | "B" | "C" | "D";

interface Deposit {
  key: string;
  name: string;
  /** Historical years. */
  start: number;
  end: number;
  dateLabel: string;
  contents: string;
  context: string;
  route: string;
  grade: Grade;
  school?: string;
  place?: string;
  lat?: number;
  lon?: number;
}

const GRADE: Record<Grade, string> = {
  A: "recovered in a recorded excavation",
  B: "a named finder identified a real site that has been surveyed, not excavated",
  C: "the object documents its own deposition, but the site is lost",
  D: "dealer's account only",
};

export const DEPOSITS: Deposit[] = [
  { key: "library-of-congress-gandhara-scroll", name: "Library of Congress Gandhāra scroll", start: -100, end: 100, dateLabel: "1st c. BCE – 1st c. CE", contents: "One near-complete birch-bark scroll, the Bahubuddhasūtra, 75–80% preserved.", context: "Said to have been interred in a terracotta pot in a stupa; the claim is traceable to the seller.", route: "Purchased 2003 from a British antiquities dealer.", grade: "D" },
  { key: "british-library-kharosthi-scrolls", name: "British Library Kharoṣṭhī scrolls", start: 1, end: 100, dateLabel: "1st c. CE", contents: "29 birch-bark scrolls and fragments, including Dharmapada-type material.", context: "Pots inscribed in Kharoṣṭhī and dedicated to the Dharmaguptaka school; findspot unknown.", route: "Bought 1994 through the collector Robert Senior.", grade: "C", school: "Dharmaguptaka" },
  { key: "bajaur-collection", name: "Bajaur collection", start: 1, end: 200, dateLabel: "1st–2nd c. CE", contents: "19 birch-bark scrolls: sūtra, vinaya, scholastic texts, stotras, a rakṣā, Mahāyāna texts, a loan contract and a Sanskrit rājanīti in Kharoṣṭhī.", context: "Reportedly in a square chamber of stone slabs in a cell of the monastery called Mahal, at Mian Kili on the Dir–Bajaur border.", route: "Finder's statement recorded by Nasim Khan; Strauch 2008 catalogue.", grade: "B", place: "Mian Kili, Dir–Bajaur border, Pakistan" },
  { key: "split-collection", name: "Split collection", start: 1, end: 200, dateLabel: "1st–2nd c. CE", contents: "16 or more birch-bark scrolls by at least seven scribes, including a Gāndhārī Prajñāpāramitā.", context: "None; named for having surfaced in instalments.", route: "Market.", grade: "D" },
  { key: "islamabad-museum-gandhari-collection", name: "Islamabad Museum Gāndhārī collection", start: 1, end: 300, dateLabel: "1st–3rd c. CE", contents: "50–60 scrolls and fragments, the largest Gāndhārī collection known.", context: "None recorded.", route: "Surfaced on the market; donated to the Islamabad Museum on 26 December 2022.", grade: "D" },
  { key: "senior-collection", name: "Senior collection", start: 140, end: 140, dateLabel: "c. 140 CE", contents: "24 birch-bark scrolls, largely by a single scribe.", context: "Inscribed pot and lid recording that the scrolls were established in a stupa by Rohaṇa, son of Maśumatra, in year 12; probably near Haḍḍa.", route: "Market; conserved at the British Library in 1999.", grade: "C" },
  { key: "khotan-dharmapada", name: "Khotan Dharmapada (Dutreuil de Rhins manuscript)", start: 90, end: 300, dateLabel: "end of 1st – 3rd c. CE", contents: "Gāndhārī Dharmapada on birch bark.", context: "Acquired near Khotan by the Dutreuil de Rhins mission in 1892; the reference page gives a stupa at Farhād Beg.", route: "Mission purchase; divided between Paris and St Petersburg.", grade: "B", place: "Near Khotan, Xinjiang" },
  { key: "schoyen-bamiyan-manuscripts", name: "Schøyen collection (Bamiyan manuscripts)", start: 101, end: 800, dateLabel: "2nd–8th c. CE", contents: "Hundreds of palm-leaf and birch-bark fragments in several scripts.", context: "Said to come from a cave near Bamiyan dug by villagers in 1993–95; never located archaeologically.", route: "Private collection; acquisition history contested.", grade: "D" },
  { key: "bactrian-documents", name: "Bactrian documents", start: 301, end: 800, dateLabel: "4th–8th c. CE", contents: "About 150 legal and administrative documents on leather and parchment, some with Buddhist content.", context: "Reportedly from a cave in the mountains of northern Afghanistan.", route: "Market, from the 1990s; edited by Sims-Williams.", grade: "D" },
  { key: "gilgit-manuscripts", name: "Gilgit manuscripts (Naupur)", start: 401, end: 600, dateLabel: "5th–6th c. CE", contents: "Four complete manuscripts and fragments on birch bark and one on palm leaf: Saṃghāṭasūtra, Saddharmapuṇḍarīka, vinaya.", context: "Circular chamber of a two-storey building at Naupur, with complete manuscripts under the central pillar; probably not a stupa.", route: "Found by cowherds in 1931; excavated by Kaul Shastri in August 1938.", grade: "A", place: "Naupur, Gilgit, Pakistan" },
  { key: "mes-aynak-manuscripts", name: "Mes Aynak manuscripts", start: 501, end: 700, dateLabel: "6th–7th c. CE", contents: "Birch-bark folios: Maitreyavyākaraṇa, Bahubuddhāvadāna verses, Saddharmapuṇḍarīkasūtra, Aṣṭasāhasrikāprajñāpāramitā and unidentified texts.", context: "Monastic site excavated from 2009; fragments from occupation and chapel contexts.", route: "Excavation, published in part (DiSimone 2023).", grade: "A", place: "Mes Aynak, Logar, Afghanistan", lat: 34.35, lon: 69.36 },
];

interface Other {
  key: string;
  name: string;
  type: "text" | "translator" | "place";
  lane: string;
  start: number;
  end?: number;
  startMin?: number;
  startMax?: number;
  approx?: boolean;
  dateBasis: string;
  summary: string;
  region: string;
  lat?: number;
  lon?: number;
  wiki?: string;
  data?: Record<string, unknown>;
}

export const OTHERS: Other[] = [
  // ---- translators ----
  { key: "an-shigao", name: "An Shigao", type: "translator", lane: "Buddhist transmission: translators", start: 148, end: 180, approx: true, dateBasis: "the article gives 'fl. c. 148–180 CE' and his arrival at Luoyang in 148", summary: "The earliest known translator of Indian Buddhist texts into Chinese, by tradition a Parthian prince. He settled at Luoyang in 148 CE. His translations are closest to the Sarvāstivāda school.", region: "East Asia", wiki: "An Shigao", data: { origin: "Parthia (Anxi)", school: "Sarvāstivāda (affiliation of the translations)" } },
  { key: "lokaksema", name: "Lokakṣema", type: "translator", lane: "Buddhist transmission: translators", start: 147, end: 189, approx: true, dateBasis: "the article gives 'flourished 147–189' and dates his translations at Luoyang to 178–189", summary: "Kushan (Yuezhi) monk who reached Luoyang late in the reign of Emperor Huan and translated Mahāyāna sūtras into Chinese between 178 and 189, among the first translations of Mahāyāna texts into any language.", region: "East Asia", wiki: "Lokaksema (Buddhist monk)", data: { origin: "Kushan / Yuezhi", translationWindow: "178–189 CE" } },
  // ---- texts, dated by earliest dated witness ----
  { key: "astasahasrika-prajnaparamita", name: "Aṣṭasāhasrikā Prajñāpāramitā", type: "text", lane: "Buddhist texts: early Mahāyāna", start: 100, startMin: 47, startMax: 147, approx: true, dateBasis: "earliest witness: the Split collection's Gāndhārī manuscript, radiocarbon range 47–147 CE (Falk and Karashima 2012). This dates the bark, not the composition; the year is the middle of the range", summary: "The Perfection of Wisdom in 8,000 lines. Its earliest witness is a Gāndhārī birch-bark manuscript; Lokakṣema translated it into Chinese (T224) between 178 and 189.", region: "South Asia", data: { taisho: "T224", witnesses: ["Split collection (Gāndhārī, 47–147 CE)", "Lokakṣema T224 (178–189 CE)", "Mes Aynak (6th–7th c.)"] } },
  { key: "pratyutpanna-samadhi-sutra", name: "Pratyutpanna Samādhi Sūtra", type: "text", lane: "Buddhist texts: early Mahāyāna", start: 179, approx: true, dateBasis: "earliest dated witness: Lokakṣema's Chinese translation (T418), 179 CE; Kharoṣṭhī fragments are assigned palaeographically to the 1st–2nd century", summary: "Sūtra on the meditation in which one encounters the Buddhas of the present, whose Chinese version of 179 CE describes encountering Amitābha. Translated by Lokakṣema (T418).", region: "South Asia", data: { taisho: "T418" } },
  { key: "aksobhyavyuha", name: "Akṣobhyavyūha", type: "text", lane: "Buddhist texts: early Mahāyāna", start: 180, startMin: 178, startMax: 189, approx: true, dateBasis: "earliest dated witness: Lokakṣema's Chinese translation (T313), made between 178 and 189", summary: "Sūtra describing the vows of the Buddha Akṣobhya and his eastern field Abhirati. Translated by Lokakṣema (T313).", region: "South Asia", data: { taisho: "T313" } },
  // ---- places ----
  { key: "old-kandahar", name: "Old Kandahar (Alexandria in Arachosia)", type: "place", lane: "Buddhist transmission: places", start: -330, approx: true, dateBasis: "the Old Kandahar article gives Alexander's foundation in 330 BCE, on what may be an older Achaemenid fortress; no end date is asserted", summary: "The old city of Kandahar, chief town of Arachosia, where two of Ashoka's inscriptions were found: one in Greek and Aramaic, one in Greek alone.", region: "Central Asia", lat: 31.6022, lon: 65.6589, wiki: "Old Kandahar" },
  { key: "luoyang-han-translation-centre", name: "Luoyang (Han capital)", type: "place", lane: "Buddhist transmission: places", start: 148, end: 189, dateBasis: "the window in which An Shigao and Lokakṣema worked there, per their articles; the city itself is far older", summary: "The Eastern Han capital, where An Shigao settled in 148 CE and Lokakṣema translated Mahāyāna sūtras from 178 to 189. The first centre of Buddhist translation into Chinese.", region: "East Asia", lat: 34.62, lon: 112.45, wiki: "Luoyang" },
  { key: "khotan-kingdom", name: "Khotan (kingdom)", type: "place", lane: "Buddhist transmission: places", start: -300, end: 1006, approx: true, dateBasis: "the Kingdom of Khotan article's infobox: c. 300 BC – 1006", summary: "Iranian-speaking Buddhist kingdom on the southern Silk Road. Its first-century coins carry Chinese and Gāndhārī legends, and a Gāndhārī Dharmapada was acquired there in 1892.", region: "Central Asia", lat: 37.11, lon: 79.93, wiki: "Kingdom of Khotan" },
];

const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
const FINDS_PAGE = "reference/gandharan-manuscript-finds (NextWiki reference page; cites Salomon, Strauch, Baums, Brodie, DiSimone)";

const source: TimelineSource = {
  id: "manuscripts",
  label: "Corridor manuscripts, texts and translators",
  license: "Deposit table from the repository's reference page; other facts restated from English Wikipedia (CC BY-SA 4.0)",
  trustTier: "tertiary",
  async load(): Promise<TimelineBundle> {
    const records: TimelineRecord[] = [];
    for (const d of DEPOSITS) {
      const rec: TimelineRecord = {
        key: d.key,
        dataset: "manuscripts",
        datasetLabel: "Corridor manuscripts, texts and translators",
        kind: d.end !== d.start ? "period" : "event",
        type: "manuscript",
        name: d.name,
        summary: `${d.contents} ${d.context}`,
        start: fromHistorical(d.start),
        approx: true,
        lane: "Manuscripts: Gandhāra & Bactria",
        region: "South Asia",
        confidence: d.grade === "A" ? "high" : d.grade === "D" ? "low" : "medium",
        sources: [FINDS_PAGE],
        rank: 0.5,
        data: { corpus: "gandhara", dateLabel: d.dateLabel, dateBasis: "date of the manuscripts as given in the reference page, not of their deposition", contents: d.contents, context: d.context, route: d.route, provenanceGrade: d.grade, provenance: GRADE[d.grade], school: d.school, place: d.place },
      };
      if (d.end !== d.start) rec.end = fromHistorical(d.end);
      if (d.lat != null && d.lon != null) { rec.lat = d.lat; rec.lon = d.lon; }
      records.push(rec);
    }
    for (const o of OTHERS) {
      const rec: TimelineRecord = {
        key: o.key,
        dataset: "manuscripts",
        datasetLabel: "Corridor manuscripts, texts and translators",
        kind: o.end != null ? "period" : "event",
        type: o.type,
        name: o.name,
        summary: o.summary,
        start: fromHistorical(o.start),
        lane: o.lane,
        region: o.region,
        confidence: "medium",
        sources: o.wiki ? [wikiUrl(o.wiki)] : ["Falk and Karashima 2012; Harrison, Lenz and Salomon (as cited in the corpus dossiers)"],
        externalIds: o.wiki ? [{ scheme: "wikipedia", value: o.wiki, url: wikiUrl(o.wiki) }] : undefined,
        rank: 0.5,
        data: { corpus: "gandhara", dateBasis: o.dateBasis, ...o.data },
      };
      if (o.end != null) rec.end = fromHistorical(o.end);
      if (o.startMin != null) rec.startMin = fromHistorical(o.startMin);
      if (o.startMax != null) rec.startMax = fromHistorical(o.startMax);
      if (o.approx) rec.approx = true;
      if (o.lat != null && o.lon != null) { rec.lat = o.lat; rec.lon = o.lon; }
      records.push(rec);
    }
    return { records };
  },
};

export default source;
