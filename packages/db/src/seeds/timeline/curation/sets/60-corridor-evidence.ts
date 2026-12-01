import type { CurationLink, CurationPatch, CurationSet } from "../types.js";

/**
 * THE EVIDENCE LAYER OF THE CORRIDOR: who gave what, to which school, where it was found, and how
 * the texts travelled.
 *
 * Links the `inscriptions` and `manuscripts` datasets to the rulers, sites and schools the timeline
 * already holds. 40-corridor-sites.ts links a ruler to a SITE; this set links a ruler to the dated
 * OBJECT that names the ruler, which is the evidence for the site link and exists even when the
 * findspot is lost. The basis of every line restates the inscription's own wording as translated in
 * the article each inscription row cites.
 *
 *   patron_of        donor -> the reliquary or inscription the donor established. Weight 1 for the
 *                    named principal donor, lower for a co-donor.
 *   issuer_of        ruler -> an edict issued in the ruler's name.
 *   named_in         person -> an inscription that honours or names them without making them donor.
 *   dated_in_reign   ruler -> an inscription dated by that ruler's reign or regnal year.
 *   previous_owner   person -> an object they owned before its rededication.
 *   names_school     inscription or deposit -> the monastic school (nikāya) its text names.
 *   found_at         object -> the site or city where it was found.
 *   witness_of       manuscript deposit -> a text it contains.
 *   translated       translator -> a text.
 *   active_at        translator -> the place they worked.
 *   same_as          an older one-line row for the same person -> the fuller row added here.
 */
const I = "tl-inscriptions-";
const M = "tl-manuscripts-";
const R = "tl-royals-";
const SCHOOL = "tl-csv-buddhism-dharma-early-buddhist-schools-ddc744-r";
const SARVASTIVADA: [string, string] = [`${SCHOOL}15`, "Sarvāstivāda"];
const MAHASAMGHIKA: [string, string] = [`${SCHOOL}19`, "Mahāsāṃghika"];
const KASYAPIYA: [string, string] = [`${SCHOOL}12`, "Kāśyapīya"];
const DHARMAGUPTAKA: [string, string] = [`${SCHOOL}14`, "Dharmaguptaka"];

const INDRAVARMA: [string, string] = [`${R}indravarma-apraca`, "Indravarma"];
const VIJAYAMITRA: [string, string] = [`${R}vijayamitra-apraca`, "Vijayamitra"];
const RUKHUNA: [string, string] = [`${R}lineage-rukh`, "Rukhuṇā"];
const KHARAHOSTES: [string, string] = [`${R}kharahostes-saka`, "Kharahostes"];
const PATIKA: [string, string] = [`${R}patika-kusulaka-saka`, "Patika Kusulaka"];
const ASHOKA: [string, string] = [`${R}in-maurya-ashoka`, "Ashoka"];

const BAJAUR: [string, string] = [`${I}bajaur-casket-of-indravarma`, "Bajaur casket of Indravarma"];
const SILVER: [string, string] = [`${I}silver-reliquary-of-indravarma`, "Silver reliquary of Indravarma"];
const RUKH_REL: [string, string] = [`${I}rukhuna-reliquary`, "Rukhuṇa reliquary"];
const SHINKOT: [string, string] = [`${I}shinkot-casket`, "Shinkot casket"];
const SATRULEKA: [string, string] = [`${I}reliquary-of-satruleka`, "Reliquary of the satrap Śatruleka"];
const ARIASRAVA: [string, string] = [`${I}reliquary-of-ariasrava`, "Reliquary of Ariaśrava"];
const SENAVARMA_LEAF: [string, string] = [`${I}gold-leaf-of-senavarma`, "Gold leaf inscription of Seṇavarma"];
const PLATE: [string, string] = [`${I}taxila-copper-plate-of-patika`, "Taxila copper plate of Patika"];
const LION: [string, string] = [`${I}mathura-lion-capital`, "Mathura lion capital"];
const KALAWAN: [string, string] = [`${I}kalawan-copper-plate`, "Kalawan copper plate"];
const CASKET: [string, string] = [`${I}kanishka-casket`, "Kanishka casket"];
const WARDAK: [string, string] = [`${I}wardak-vase`, "Wardak vase"];
const BIMARAN: [string, string] = [`${I}bimaran-casket`, "Bimaran casket"];
const TAKHT: [string, string] = [`${I}takht-i-bahi-inscription-of-gondophares`, "Takht-i-Bahi inscription of Gondophares"];
const KANDAHAR_BI: [string, string] = [`${I}kandahar-bilingual-rock-inscription`, "Kandahar Bilingual Rock Inscription"];
const KANDAHAR_GR: [string, string] = [`${I}kandahar-greek-edicts-of-ashoka`, "Kandahar Greek Edicts of Ashoka"];

const LOKAKSEMA: [string, string] = [`${M}lokaksema`, "Lokakṣema"];
const AN_SHIGAO: [string, string] = [`${M}an-shigao`, "An Shigao"];
const ASTA: [string, string] = [`${M}astasahasrika-prajnaparamita`, "Aṣṭasāhasrikā Prajñāpāramitā"];
const LUOYANG: [string, string] = [`${M}luoyang-han-translation-centre`, "Luoyang (Han capital)"];
const OLD_KANDAHAR: [string, string] = [`${M}old-kandahar`, "Old Kandahar (Alexandria in Arachosia)"];

type Row = [from: [string, string], type: string, to: [string, string], basis: string, weight?: number];

const ROWS: Row[] = [
  // ---- Apraca kings of Bajaur ----
  [INDRAVARMA, "patron_of", BAJAUR, "'Prince Indravarma, son of the Apracarāja, establishes this relic of the Fortunate One Śākyamuni', year 63 of Azes", 1],
  [RUKHUNA, "patron_of", BAJAUR, "Indravarma 'produces Brahmā-merit along with his mother Rukhuṇaka ... wife of the Apracarāja'", 0.6],
  [[`${R}vishnuvarma-apraca`, "Vishnuvarma"], "named_in", BAJAUR, "the relic is established 'for the worship of his father Viṣṇuvarma, the Apracarāja'"],
  [[`${R}lineage-vaga`, "Vaga"], "named_in", BAJAUR, "'his brother Vaga the General is worshipped'"],
  [VIJAYAMITRA, "named_in", BAJAUR, "'Vijayamitra the Apracarāja' is worshipped as the reigning king"],
  [INDRAVARMA, "patron_of", SILVER, "'the prince Indravarma, with his wife, here these relics establishes in his personal stupa'", 1],
  [KHARAHOSTES, "previous_owner", SILVER, "the goblet's first inscription is 'of the son of the great satrap, the yagu king, Kharahostes'; Indravarma rededicated it as a reliquary"],
  [[`${R}lineage-visp`, "Viśpavarma"], "named_in", SILVER, "'General Viśpavarma and Śiśireṇa, the general's wife, are honoured'; Indravarma is called his son"],
  [[`${R}indravasu-apraca`, "Indravasu"], "named_in", SILVER, "'Indravasu, king of Apraca, and Vasumitra ... are honoured'"],
  [VIJAYAMITRA, "named_in", SILVER, "'Vijayamitra, the Avaca king, together with his wife, is honoured'"],
  [RUKHUNA, "patron_of", RUKH_REL, "'a stupa was established by Rukhuṇā, wife of the Apracarāja'", 1],
  [VIJAYAMITRA, "patron_of", RUKH_REL, "the stupa is established by Rukhuṇā 'along with Vijayamitra the Apracarāja'", 0.8],
  [INDRAVARMA, "patron_of", RUKH_REL, "the stupa is established 'along with ... Indravarma the General'", 0.6],
  [VIJAYAMITRA, "dated_in_reign", RUKH_REL, "'in the twenty-seventh year in the rule of Lord Vijayamitra the Apracarāja'"],
  [VIJAYAMITRA, "patron_of", SHINKOT, "'this relic of the Fortunate One, Śākyamuni ... was dedicated by Vijayamitra the Apracarāja', in his fifth year", 1],
  [[`${R}menander-i-indogreek`, "Menander I"], "dated_in_reign", SHINKOT, "the lid inscription is dated 'in the reign of the Maharaja Minadra'"],
  [VIJAYAMITRA, "named_in", SATRULEKA, "Śatruleka calls himself 'maternal nephew to the Apracarāja' and worships 'the Lord Vijayamitra Apracarāja'"],
  [INDRAVARMA, "named_in", SATRULEKA, "'Indravarma the General, Ruler of Gandhāra', is worshipped"],
  [[`${R}aspavarma-indoparthian`, "Aspavarma"], "dated_in_reign", ARIASRAVA, "'in the reign of General Aśpavarma, son of Indravarma'"],
  [[`${R}abdagases-i-indoparthian`, "Abdagases I"], "dated_in_reign", ARIASRAVA, "'in the reign of Gondophares' nephew Avakaśa'"],
  // ---- Oḍi kings of Swat ----
  [[`${R}senavarman-odi`, "Senavarman"], "patron_of", SENAVARMA_LEAF, "Seṇavarma, son of Ajidaseṇa, rebuilt the Ekaüḍa stupa after lightning destroyed it and established relics there", 1],
  [[`${R}wd-q560157`, "Kujula Kadphises"], "named_in", SENAVARMA_LEAF, "the text honours 'the Kushan suzerain Kujula Kadphises and his son Sadaṣkaṇa'"],
  // ---- Saka satraps ----
  [PATIKA, "patron_of", PLATE, "the plate records the dedication of a relic of the Buddha Śākyamuni to a monastery by Patika, son of Liaka Kusulaka", 1],
  [[`${R}liaka-kusulaka-saka`, "Liaka Kusulaka"], "named_in", PLATE, "named as Patika's father and as satrap of Chukhsa"],
  [[`${R}maues-moga-saka`, "Maues / Moga"], "dated_in_reign", PLATE, "dated 'in the year 78 of king Moga'; whether this is a regnal year or an era of Maues is not settled", 0.6],
  [[`${R}rajuvula-mathura`, "Rajuvula"], "named_in", LION, "the stupa and relic are the gift of Ayasia Kamuia, 'chief queen of the Great Satrap Rajuvula'; the queen is the donor, not the satrap"],
  [[`${R}sodasa-mathura`, "Sodasa"], "named_in", LION, "the capital names Sodasa, son of Rajuvula, in its genealogy of the satraps of Mathura"],
  [KHARAHOSTES, "named_in", LION, "the donor queen is 'daughter of the young king Kharahostes'; the article notes a second Kharaostes at Mathura is possible", 0.7],
  [PATIKA, "named_in", LION, "inscription G names 'the Great Satrap Kusulaka Patika'"],
  [KHARAHOSTES, "named_in", BIMARAN, "the coins in the deposit are now attributed to Kharahostes or his son Mujatria, so the dedication falls in or just after his rule", 0.5],
  // ---- Indo-Parthian and Kushan ----
  [[`${R}wd-q1397542`, "Gondophares"], "dated_in_reign", TAKHT, "the inscription bears the name of Gondophares and is the fixed point for his reign"],
  [[`${R}wd-q312544`, "Kanishka"], "dated_in_reign", CASKET, "dated to the first year of Kanishka; the text names 'the monastery of Kanishka'"],
  [[`${R}wd-q1396420`, "Huvishka"], "dated_in_reign", WARDAK, "dated year 51; the text names Huvishka, Kanishka's successor"],
  // ---- Ashoka at Kandahar ----
  [ASHOKA, "issuer_of", KANDAHAR_BI, "edict of Ashoka in Greek and Aramaic, about his 8th regnal year"],
  [ASHOKA, "issuer_of", KANDAHAR_GR, "Greek text of Ashoka's Major Rock Edicts"],
  [KANDAHAR_BI, "found_at", OLD_KANDAHAR, "cut at Chehel Zina, the outcrop above Old Kandahar; found in 1958"],
  [KANDAHAR_GR, "found_at", OLD_KANDAHAR, "the slab was traced by French archaeologists to Old Kandahar"],
  // ---- schools named by the inscriptions ----
  [LION, "names_school", SARVASTIVADA, "inscription F names 'Budhila, a city-dweller and Sarvāstivāda monk'; the article reads the text as support of the Sarvāstivādins against the Mahāsāṃghikas"],
  [KALAWAN, "names_school", SARVASTIVADA, "records the enshrinement of relics 'as a gift to the Sarvastivadin School'"],
  [CASKET, "names_school", SARVASTIVADA, "'in the possession of the Sarvāstivādin teachers'"],
  [WARDAK, "names_school", MAHASAMGHIKA, "the inscription assigns Vagamarega's monastery to the Mahāsāṃghikas"],
  [SATRULEKA, "names_school", KASYAPIYA, "relics established 'for the acceptance of the Kāśyapīya monks'"],
  [[`${M}british-library-kharosthi-scrolls`, "British Library Kharoṣṭhī scrolls"], "names_school", DHARMAGUPTAKA, "the pots that held the scrolls are inscribed with a dedication to the Dharmaguptaka school"],
  // ---- findspots that are entities ----
  [KALAWAN, "found_at", ["tl-sites-kalawan", "Kalawan"], "found in a chaitya hall of the Kalawan monastery"],
  [CASKET, "found_at", ["tl-stupas-pakistan-kanishka-stupa-shah-ji-ki-dheri", "Kanishka Stupa (Shah-ji-ki-Dheri)"], "found in the deposit chamber under the stupa in the excavations of 1908–09"],
  [LION, "found_at", ["tl-sites-mathura", "Mathura"], "unearthed at the Saptarishi mound of Mathura in 1869"],
  [BIMARAN, "found_at", ["tl-stupas-afghanistan-bimaran-stupa", "Bimaran Stupa"], "removed from inside Stupa 2 at Bimaran by Charles Masson"],
  [TAKHT, "found_at", ["tl-temples-temples-8b82f5-r29", "Takht-i-Bahi"], "found at the Takht-i-Bahi monastery"],
  [[`${M}mes-aynak-manuscripts`, "Mes Aynak manuscripts"], "found_at", ["tl-stupas-afghanistan-mes-aynak", "Mes Aynak"], "excavated at the Mes Aynak monastic site from 2009"],
  [[`${M}gilgit-manuscripts`, "Gilgit manuscripts (Naupur)"], "found_at", ["tl-temples-temples-8b82f5-r43", "Gilgit"], "found at Naupur near Gilgit in 1931 and excavated in 1938"],
  [[`${M}schoyen-bamiyan-manuscripts`, "Schøyen collection (Bamiyan manuscripts)"], "found_at", ["tl-temples-temples-8b82f5-r41", "Bamiyan"], "said to come from a cave near Bamiyan; dealer's account, never located", 0.3],
  [[`${M}khotan-dharmapada`, "Khotan Dharmapada (Dutreuil de Rhins manuscript)"], "found_at", [`${M}khotan-kingdom`, "Khotan (kingdom)"], "acquired near Khotan by the Dutreuil de Rhins mission in 1892", 0.7],
  // ---- texts and their witnesses ----
  [[`${M}split-collection`, "Split collection"], "witness_of", ASTA, "the collection's Gāndhārī Prajñāpāramitā manuscript, radiocarbon range 47–147 CE (Falk and Karashima 2012)"],
  [[`${M}mes-aynak-manuscripts`, "Mes Aynak manuscripts"], "witness_of", ASTA, "the excavated folios include the Aṣṭasāhasrikāprajñāpāramitā"],
  [LOKAKSEMA, "translated", ASTA, "T224, among the translations Zürcher considers reasonably certain"],
  [LOKAKSEMA, "translated", [`${M}pratyutpanna-samadhi-sutra`, "Pratyutpanna Samādhi Sūtra"], "T418, among the translations Zürcher considers reasonably certain"],
  [LOKAKSEMA, "translated", [`${M}aksobhyavyuha`, "Akṣobhyavyūha"], "T313, among the translations Zürcher considers reasonably certain"],
  [LOKAKSEMA, "active_at", LUOYANG, "arrived in the Han capital Luoyang late in the reign of Emperor Huan; translated there from 178 to 189"],
  [AN_SHIGAO, "active_at", LUOYANG, "settled at the Han capital Luoyang in 148 CE"],
  [AN_SHIGAO, "names_school", SARVASTIVADA, "his translations 'are most closely affiliated with the Sarvāstivāda school'; an affiliation of the texts, not a statement by him", 0.6],
  // ---- one referent recorded twice ----
  [["tl-world-history-r1286c1797", "Lokaksema"], "same_as", LOKAKSEMA, "the same translator; the older row is a bare name with a single year"],
  [["tl-csv-military-political-east-asian-ancestors-0b5dcc-r16", "Lokaksema"], "same_as", LOKAKSEMA, "the same translator; the older row is a bare name with a single year"],
];

const CAT: Record<string, CurationLink["cat"]> = {
  patron_of: "influence",
  issuer_of: "influence",
  translated: "transmission",
  witness_of: "transmission",
  active_at: "transmission",
  names_school: "theological",
};

/**
 * Butkara I: the corpus stupa atlas gave 130 BCE and the stupa survey 250 BCE, and the ingest plan
 * listed the pair as an unresolved conflict. They are two strata of one monument, not two opinions
 * about one event.
 */
const PATCHES: CurationPatch[] = [
  {
    slug: "tl-stupas-pakistan-butkara-stupa",
    name: "Butkara Stupa",
    basis: "Faccenna's excavation: the oldest core (GSt 1) held a coin of Chandragupta Maurya and is dated to the Ashokan period; the second stratum (GSt 2) held a coin of Menander I and is the 2nd-century BCE enlargement with Hellenistic decoration; GSt 3 sits over a coin of Azes. The article also reports the view that the foundation itself is 2nd century BCE. So 250 BCE is the first stratum and 130 BCE the second",
    set: {
      startMin: -267,
      startMax: -149,
      approx: true,
      confidence: "medium",
      data: {
        dateBasis: "foundation dated by a single coin of Chandragupta Maurya in the oldest core (GSt 1); a 2nd-century BCE foundation is also held. The bounds run from Ashoka's accession to the Menander-period second stratum",
        strata: [
          { id: "GSt 1", evidence: "coin of Chandragupta Maurya", date: "Ashokan period, 3rd century BCE" },
          { id: "GSt 2", evidence: "coin of Menander I; Hellenistic architectural decoration", date: "2nd century BCE" },
          { id: "GSt 3", evidence: "coin of Azes under a plinth", date: "end of the 1st century BCE or beginning of the 1st century CE" },
          { id: "GSt 4", evidence: "late coins of Azes and coins of Kujula Kadphises", date: "1st century CE" },
        ],
      },
      addSources: ["https://en.wikipedia.org/wiki/Butkara_Stupa"],
    },
  },
];

const set: CurationSet = {
  id: "corridor-evidence",
  label: "Corridor inscriptions, manuscripts and translators: donors, schools, findspots and transmission",
  async load() {
    const links: CurationLink[] = ROWS.map(([from, type, to, basis, weight]) => ({
      type,
      cat: CAT[type] ?? "other",
      from: from[0],
      fromName: from[1],
      to: to[0],
      toName: to[1],
      basis,
      weight,
    }));
    return { links, patches: PATCHES };
  },
};
export default set;
