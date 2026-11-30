/**
 * Rulers of Gandhāra, Bactria and the corridor, and the in-corridor royal lineages, written into the
 * `royals` dataset by _gandhara-royals.ts rather than as a dataset of their own.
 *
 * Generated on 2026-11-28 from the Desktop corpus, extracted read-only:
 *   gandhara_bactria_atlas/rulers.csv       91 rows
 *   gandhara_bactria_atlas/atlas.json       polities, sources, relationships
 *   buddhist_royal_atlas/royal_lineages.csv 70 rows
 *
 * Regenerate with `node packages/db/scripts/gen-gandhara-royals.mjs <corpus-dir>`, where <corpus-dir>
 * is all_royal_lines_research_files.zip extracted; the verdict maps in that script are hand-maintained.
 * The rows are kept in the repository rather than read from the corpus at load time so a re-import is
 * reproducible without the Desktop folder. The diff verdicts below are part of the data:
 * SKIPPED lists the rows that were wanted but could not be used; rows outside the corridor are
 * a scope decision, not a coverage gap, and are not listed.
 */

/** Declared by the corpus; "oxus" is declared there but no record cites it. */
export const SOURCES: Record<string, { title: string; url: string }> = {
    "iranica_indoscyth": {
      "title": "Robert C. Senior, Indo-Scythian Dynasty, Encyclopaedia Iranica",
      "url": "https://www.iranicaonline.org/articles/indo-scythian-dynasty-1/"
    },
    "iranica_kushan": {
      "title": "Kushan Dynasty I: Dynastic History, Encyclopaedia Iranica",
      "url": "https://www.iranicaonline.org/articles/kushan-dynasty-i-history/"
    },
    "iranica_rabatak": {
      "title": "Kushan Dynasty II: Inscriptions, Encyclopaedia Iranica",
      "url": "https://www.iranicaonline.org/articles/kushan-02-inscriptions/"
    },
    "iranica_vima": {
      "title": "Vima Kadphises, Encyclopaedia Iranica (2026)",
      "url": "https://www.iranicaonline.org/articles/kadphises-vima/"
    },
    "iranica_kushanshah": {
      "title": "Kushanshahs II: Coinage, Encyclopaedia Iranica",
      "url": "https://www.iranicaonline.org/articles/kushanshahs-02-coinage/"
    },
    "bigr": {
      "title": "American Numismatic Society: Coins of Bactrian and Indo-Greek Rulers",
      "url": "https://numismatics.org/bigr/"
    },
    "gandhari": {
      "title": "Gāndhārī Text Corpus",
      "url": "https://gandhari.org/"
    },
    "neelis": {
      "title": "Jason Neelis, Early Buddhist Transmission and Trade Networks (2011)",
      "url": "https://wiswo.org/books/_resources/book-reference-pdfs/Neelis-2011-Early%20Buddhist%20Transmission%20and%20Trade%20Networks.pdf"
    },
    "baums": {
      "title": "Stefan Baums, Gandharan Reliquary Inscriptions (2012)",
      "url": "https://stefanbaums.com/publications/baums_2012.pdf"
    },
    "sco": {
      "title": "Seleucid Coins Online, ANS",
      "url": "https://numismatics.org/sco/"
    },
    "oxus": {
      "title": "Oxford OXUS-INDUS / Indo-Greek numismatic research",
      "url": "https://www.ashmolean.org/"
    }
  };

export const POLITIES: Record<string, { id: string; name: string; family: string; start: number; end: number; regions: string[] }> = {
    "seleucid": {
      "id": "seleucid",
      "name": "Seleucid Empire",
      "family": "Hellenistic",
      "start": -312,
      "end": -245,
      "regions": [
        "bactria",
        "sogdiana",
        "arachosia",
        "sistan"
      ]
    },
    "maurya": {
      "id": "maurya",
      "name": "Maurya Empire",
      "family": "Indic",
      "start": -305,
      "end": -185,
      "regions": [
        "gandhara",
        "kapisa",
        "swat",
        "punjab",
        "arachosia"
      ]
    },
    "grecobactrian": {
      "id": "grecobactrian",
      "name": "Greco-Bactrian kingdoms",
      "family": "Hellenistic",
      "start": -255,
      "end": -125,
      "regions": [
        "bactria",
        "sogdiana"
      ]
    },
    "indogreek": {
      "id": "indogreek",
      "name": "Indo-Greek kingdoms",
      "family": "Hellenistic",
      "start": -190,
      "end": -10,
      "regions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ]
    },
    "yuezhi": {
      "id": "yuezhi",
      "name": "Yuezhi principalities",
      "family": "Central Asian",
      "start": -130,
      "end": 65,
      "regions": [
        "bactria",
        "sogdiana"
      ]
    },
    "saka": {
      "id": "saka",
      "name": "Indo-Scythian / Saka houses",
      "family": "Saka",
      "start": -110,
      "end": 80,
      "regions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ]
    },
    "indoparthian": {
      "id": "indoparthian",
      "name": "Indo-Parthian / Gondopharid",
      "family": "Iranian",
      "start": 15,
      "end": 100,
      "regions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ]
    },
    "apraca": {
      "id": "apraca",
      "name": "Apraca kings of Bajaur",
      "family": "Local",
      "start": -40,
      "end": 80,
      "regions": [
        "swat",
        "gandhara"
      ]
    },
    "odi": {
      "id": "odi",
      "name": "Oḍi rulers of Swat",
      "family": "Local",
      "start": 0,
      "end": 100,
      "regions": [
        "swat"
      ]
    },
    "mathura": {
      "id": "mathura",
      "name": "Northern Satraps of Mathura",
      "family": "Saka",
      "start": -30,
      "end": 90,
      "regions": [
        "punjab"
      ]
    },
    "kushan": {
      "id": "kushan",
      "name": "Kushan Empire",
      "family": "Kushan",
      "start": 40,
      "end": 300,
      "regions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ]
    },
    "sasanian": {
      "id": "sasanian",
      "name": "Sasanian Empire / eastern frontier",
      "family": "Sasanian",
      "start": 224,
      "end": 300,
      "regions": [
        "sistan",
        "arachosia",
        "bactria"
      ]
    },
    "kushanshahs": {
      "id": "kushanshahs",
      "name": "Kushano-Sasanian authorities",
      "family": "Sasanian",
      "start": 240,
      "end": 300,
      "regions": [
        "bactria",
        "kapisa",
        "gandhara"
      ]
    }
  };

export interface Person {
  key: string;
  name: string;
  /** Corpus polity id; absent on lineage-only rows. */
  polity?: string;
  start: number;
  end?: number;
  approx: boolean;
  region?: string;
  lane?: string;
  type: string;
  place?: string;
  note?: string;
  certainty?: string;
  /** How the row was classified against what the royals dataset holds. */
  verdict: "new" | "needs-review" | "numeral-split";
  diffNote?: string;
  sources: string[];
  data: Record<string, unknown>;
}

export const PEOPLE: Person[] = [
  {
    "key": "later_mauryan_successors_maurya",
    "name": "Later Mauryan successors",
    "polity": "maurya",
    "start": -215,
    "end": -185,
    "approx": true,
    "region": "South Asia",
    "type": "ruler-group",
    "verdict": "new",
    "sources": [
      "neelis"
    ],
    "data": {
      "polityFamily": "Indic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "maurya"
    },
    "lane": "Rulers: Maurya Empire"
  },
  {
    "key": "eucratides_i_grecobactrian",
    "name": "Eucratides I",
    "polity": "grecobactrian",
    "start": -171,
    "end": -145,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr",
      "iranica_kushan"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "bactria",
        "sogdiana"
      ],
      "dateStatus": "approximate",
      "polity": "grecobactrian"
    },
    "lane": "Rulers: Greco-Bactrian kingdoms"
  },
  {
    "key": "eucratides_ii_grecobactrian",
    "name": "Eucratides II",
    "polity": "grecobactrian",
    "start": -145,
    "end": -140,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr",
      "iranica_kushan"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "bactria",
        "sogdiana"
      ],
      "dateStatus": "approximate",
      "polity": "grecobactrian"
    },
    "lane": "Rulers: Greco-Bactrian kingdoms"
  },
  {
    "key": "heliocles_i_grecobactrian",
    "name": "Heliocles I",
    "polity": "grecobactrian",
    "start": -145,
    "end": -125,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr",
      "iranica_kushan"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "bactria",
        "sogdiana"
      ],
      "dateStatus": "approximate",
      "polity": "grecobactrian"
    },
    "lane": "Rulers: Greco-Bactrian kingdoms"
  },
  {
    "key": "plato_grecobactrian",
    "name": "Plato",
    "polity": "grecobactrian",
    "start": -145,
    "end": -140,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr",
      "iranica_kushan"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "bactria",
        "sogdiana"
      ],
      "dateStatus": "approximate",
      "polity": "grecobactrian"
    },
    "lane": "Rulers: Greco-Bactrian kingdoms"
  },
  {
    "key": "antimachus_ii_indogreek",
    "name": "Antimachus II",
    "polity": "indogreek",
    "start": -175,
    "end": -160,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "menander_i_indogreek",
    "name": "Menander I",
    "polity": "indogreek",
    "start": -165,
    "end": -130,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "agathocleia_indogreek",
    "name": "Agathocleia",
    "polity": "indogreek",
    "start": -130,
    "end": -110,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "strato_i_indogreek",
    "name": "Strato I",
    "polity": "indogreek",
    "start": -125,
    "end": -100,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "zoilus_i_indogreek",
    "name": "Zoilus I",
    "polity": "indogreek",
    "start": -130,
    "end": -120,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "lysias_indogreek",
    "name": "Lysias",
    "polity": "indogreek",
    "start": -120,
    "end": -110,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "antialcidas_indogreek",
    "name": "Antialcidas",
    "polity": "indogreek",
    "start": -115,
    "end": -95,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "philoxenus_indogreek",
    "name": "Philoxenus",
    "polity": "indogreek",
    "start": -100,
    "end": -95,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "diomedes_indogreek",
    "name": "Diomedes",
    "polity": "indogreek",
    "start": -95,
    "end": -90,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "amyntas_indogreek",
    "name": "Amyntas",
    "polity": "indogreek",
    "start": -95,
    "end": -80,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Amyntas IV of Macedon; Indo-Greek king, different person",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "hermaeus_indogreek",
    "name": "Hermaeus",
    "polity": "indogreek",
    "start": -90,
    "end": -70,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "hippostratus_indogreek",
    "name": "Hippostratus",
    "polity": "indogreek",
    "start": -65,
    "end": -55,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "apollodotus_ii_indogreek",
    "name": "Apollodotus II",
    "polity": "indogreek",
    "start": -80,
    "end": -65,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "dionysios_indogreek",
    "name": "Dionysios",
    "polity": "indogreek",
    "start": -60,
    "end": -50,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "zoilus_ii_indogreek",
    "name": "Zoilus II",
    "polity": "indogreek",
    "start": -55,
    "end": -35,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "strato_ii_indogreek",
    "name": "Strato II",
    "polity": "indogreek",
    "start": -25,
    "end": 10,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "strato_iii_indogreek",
    "name": "Strato III",
    "polity": "indogreek",
    "start": -10,
    "end": 10,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "bigr"
    ],
    "data": {
      "polityFamily": "Hellenistic",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "punjab",
        "swat",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "indogreek"
    },
    "lane": "Rulers: Indo-Greek kingdoms"
  },
  {
    "key": "maues___moga_saka",
    "name": "Maues / Moga",
    "polity": "saka",
    "start": -100,
    "end": -80,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "machene_saka",
    "name": "Machene",
    "polity": "saka",
    "start": -95,
    "end": -80,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "artemidoros__son_of_maues_saka",
    "name": "Artemidoros (son of Maues)",
    "polity": "saka",
    "start": -85,
    "end": -75,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "vonones_saka",
    "name": "Vonones",
    "polity": "saka",
    "start": -85,
    "end": -65,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Vonones I of Parthia; Saka ruler in Arachosia, different person",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "spalahores_saka",
    "name": "Spalahores",
    "polity": "saka",
    "start": -80,
    "end": -65,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "spalagadames_saka",
    "name": "Spalagadames",
    "polity": "saka",
    "start": -80,
    "end": -65,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "spalirises_saka",
    "name": "Spalirises",
    "polity": "saka",
    "start": -70,
    "end": -55,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "azilises_saka",
    "name": "Azilises",
    "polity": "saka",
    "start": -65,
    "end": -45,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "azes_saka",
    "name": "Azes",
    "polity": "saka",
    "start": -58,
    "end": -20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "posthumous_azes_coin_issuers_saka",
    "name": "Posthumous Azes coin issuers",
    "polity": "saka",
    "start": -20,
    "end": 40,
    "approx": true,
    "region": "South Asia",
    "type": "ruler-group",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "liaka_kusulaka_saka",
    "name": "Liaka Kusulaka",
    "polity": "saka",
    "start": -50,
    "end": -20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "patika_kusulaka_saka",
    "name": "Patika Kusulaka",
    "polity": "saka",
    "start": -25,
    "end": 20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "kharahostes_saka",
    "name": "Kharahostes",
    "polity": "saka",
    "start": -20,
    "end": 20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "hajatriasa_saka",
    "name": "Hajatriasa",
    "polity": "saka",
    "start": 0,
    "end": 30,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "zeionises_saka",
    "name": "Zeionises",
    "polity": "saka",
    "start": -20,
    "end": 10,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "gandhara",
        "kapisa",
        "sistan",
        "swat",
        "punjab",
        "arachosia"
      ],
      "dateStatus": "approximate",
      "polity": "saka"
    },
    "lane": "Rulers: Indo-Scythian / Saka houses"
  },
  {
    "key": "rajuvula_mathura",
    "name": "Rajuvula",
    "polity": "mathura",
    "start": -10,
    "end": 20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "gandhari",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "mathura"
    },
    "lane": "Rulers: Northern Satraps of Mathura"
  },
  {
    "key": "sodasa_mathura",
    "name": "Sodasa",
    "polity": "mathura",
    "start": 10,
    "end": 40,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "gandhari",
      "baums"
    ],
    "data": {
      "polityFamily": "Saka",
      "polityRegions": [
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "mathura"
    },
    "lane": "Rulers: Northern Satraps of Mathura"
  },
  {
    "key": "vishnuvarma_apraca",
    "name": "Vishnuvarma",
    "polity": "apraca",
    "start": -30,
    "end": 10,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Vishnu; Apraca ruler, different subject",
    "sources": [
      "baums",
      "gandhari",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "apraca"
    },
    "lane": "Rulers: Apraca kings of Bajaur"
  },
  {
    "key": "vijayamitra_apraca",
    "name": "Vijayamitra",
    "polity": "apraca",
    "start": -20,
    "end": 20,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "baums",
      "gandhari",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "apraca"
    },
    "lane": "Rulers: Apraca kings of Bajaur"
  },
  {
    "key": "indravarma_apraca",
    "name": "Indravarma",
    "polity": "apraca",
    "start": 0,
    "end": 50,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Indravarman II; Apraca prince, different person",
    "sources": [
      "baums",
      "gandhari",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "apraca"
    },
    "lane": "Rulers: Apraca kings of Bajaur"
  },
  {
    "key": "indravasu_apraca",
    "name": "Indravasu",
    "polity": "apraca",
    "start": 15,
    "end": 60,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "baums",
      "gandhari",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "apraca"
    },
    "lane": "Rulers: Apraca kings of Bajaur"
  },
  {
    "key": "royal_women_and_donors__apraca_inscriptions_apraca",
    "name": "Royal women and donors (Apraca inscriptions)",
    "polity": "apraca",
    "start": -15,
    "end": 65,
    "approx": true,
    "region": "South Asia",
    "type": "ruler-group",
    "verdict": "new",
    "sources": [
      "baums",
      "gandhari",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "apraca"
    },
    "lane": "Rulers: Apraca kings of Bajaur"
  },
  {
    "key": "senavarman_odi",
    "name": "Senavarman",
    "polity": "odi",
    "start": 10,
    "end": 70,
    "approx": true,
    "region": "South Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "baums",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat"
      ],
      "dateStatus": "approximate",
      "polity": "odi"
    },
    "lane": "Rulers: Oḍi rulers of Swat"
  },
  {
    "key": "oḍi_rulers_and_relatives__inscribed_odi",
    "name": "Oḍi rulers and relatives (inscribed)",
    "polity": "odi",
    "start": 0,
    "end": 90,
    "approx": true,
    "region": "South Asia",
    "type": "ruler-group",
    "verdict": "new",
    "sources": [
      "baums",
      "neelis"
    ],
    "data": {
      "polityFamily": "Local",
      "polityRegions": [
        "swat"
      ],
      "dateStatus": "approximate",
      "polity": "odi"
    },
    "lane": "Rulers: Oḍi rulers of Swat"
  },
  {
    "key": "abdagases_i_indoparthian",
    "name": "Abdagases I",
    "polity": "indoparthian",
    "start": 40,
    "end": 65,
    "approx": true,
    "region": "Iran",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "neelis"
    ],
    "data": {
      "polityFamily": "Iranian",
      "polityRegions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ],
      "dateStatus": "approximate",
      "polity": "indoparthian"
    },
    "lane": "Rulers: Indo-Parthian / Gondopharid"
  },
  {
    "key": "orthagnes_indoparthian",
    "name": "Orthagnes",
    "polity": "indoparthian",
    "start": 40,
    "end": 70,
    "approx": true,
    "region": "Iran",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "neelis"
    ],
    "data": {
      "polityFamily": "Iranian",
      "polityRegions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ],
      "dateStatus": "approximate",
      "polity": "indoparthian"
    },
    "lane": "Rulers: Indo-Parthian / Gondopharid"
  },
  {
    "key": "sases___gondophares_sases_indoparthian",
    "name": "Sases / Gondophares-Sases",
    "polity": "indoparthian",
    "start": 50,
    "end": 80,
    "approx": true,
    "region": "Iran",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Gondophares; distinct Gondopharid ruler",
    "sources": [
      "iranica_indoscyth",
      "neelis"
    ],
    "data": {
      "polityFamily": "Iranian",
      "polityRegions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ],
      "dateStatus": "approximate",
      "polity": "indoparthian"
    },
    "lane": "Rulers: Indo-Parthian / Gondopharid"
  },
  {
    "key": "pacores_indoparthian",
    "name": "Pacores",
    "polity": "indoparthian",
    "start": 65,
    "end": 100,
    "approx": true,
    "region": "Iran",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "neelis"
    ],
    "data": {
      "polityFamily": "Iranian",
      "polityRegions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ],
      "dateStatus": "approximate",
      "polity": "indoparthian"
    },
    "lane": "Rulers: Indo-Parthian / Gondopharid"
  },
  {
    "key": "aspavarma_indoparthian",
    "name": "Aspavarma",
    "polity": "indoparthian",
    "start": 20,
    "end": 60,
    "approx": true,
    "region": "Iran",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_indoscyth",
      "neelis"
    ],
    "data": {
      "polityFamily": "Iranian",
      "polityRegions": [
        "sistan",
        "arachosia",
        "gandhara",
        "kapisa"
      ],
      "dateStatus": "approximate",
      "polity": "indoparthian"
    },
    "lane": "Rulers: Indo-Parthian / Gondopharid"
  },
  {
    "key": "yuezhi_five_xihou_principalities_yuezhi",
    "name": "Yuezhi five xihou principalities",
    "polity": "yuezhi",
    "start": -130,
    "end": 60,
    "approx": true,
    "region": "Central Asia",
    "type": "ruler-group",
    "verdict": "new",
    "sources": [
      "iranica_kushan",
      "neelis"
    ],
    "data": {
      "polityFamily": "Central Asian",
      "polityRegions": [
        "bactria",
        "sogdiana"
      ],
      "dateStatus": "approximate",
      "polity": "yuezhi"
    },
    "lane": "Rulers: Yuezhi principalities"
  },
  {
    "key": "vima_taktu_kushan",
    "name": "Vima Taktu",
    "polity": "kushan",
    "start": 90,
    "end": 113,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_kushan",
      "iranica_rabatak",
      "iranica_vima"
    ],
    "data": {
      "polityFamily": "Kushan",
      "polityRegions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "kushan",
      "rabatakChain": "Rabatak inscription: Kujula Kadphises → Vima Taktu → Vima Kadphises → Kanishka I"
    },
    "lane": "Rulers: Kushan Empire"
  },
  {
    "key": "kanishka_ii_kushan",
    "name": "Kanishka II",
    "polity": "kushan",
    "start": 225,
    "end": 245,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "numeral-split",
    "sources": [
      "iranica_kushan",
      "iranica_rabatak",
      "iranica_vima"
    ],
    "data": {
      "polityFamily": "Kushan",
      "polityRegions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "kushan"
    },
    "lane": "Rulers: Kushan Empire"
  },
  {
    "key": "vasishka_kushan",
    "name": "Vasishka",
    "polity": "kushan",
    "start": 245,
    "end": 265,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_kushan",
      "iranica_rabatak",
      "iranica_vima"
    ],
    "data": {
      "polityFamily": "Kushan",
      "polityRegions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "kushan"
    },
    "lane": "Rulers: Kushan Empire"
  },
  {
    "key": "kanishka_iii_kushan",
    "name": "Kanishka III",
    "polity": "kushan",
    "start": 265,
    "end": 285,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "numeral-split",
    "sources": [
      "iranica_kushan",
      "iranica_rabatak",
      "iranica_vima"
    ],
    "data": {
      "polityFamily": "Kushan",
      "polityRegions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "kushan"
    },
    "lane": "Rulers: Kushan Empire"
  },
  {
    "key": "vasudeva_ii_kushan",
    "name": "Vasudeva II",
    "polity": "kushan",
    "start": 270,
    "end": 300,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "numeral-split",
    "sources": [
      "iranica_kushan",
      "iranica_rabatak",
      "iranica_vima"
    ],
    "data": {
      "polityFamily": "Kushan",
      "polityRegions": [
        "bactria",
        "gandhara",
        "kapisa",
        "arachosia",
        "swat",
        "punjab"
      ],
      "dateStatus": "approximate",
      "polity": "kushan"
    },
    "lane": "Rulers: Kushan Empire"
  },
  {
    "key": "ardashir_kushanshah__proposed_early_dating_kushanshahs",
    "name": "Ardashir Kushanshah (proposed early dating)",
    "polity": "kushanshahs",
    "start": 240,
    "end": 280,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "needs-review",
    "diffNote": "collided with Ardashir I; Kushanshah, different person",
    "sources": [
      "iranica_kushanshah"
    ],
    "data": {
      "polityFamily": "Sasanian",
      "polityRegions": [
        "bactria",
        "kapisa",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "kushanshahs"
    },
    "lane": "Rulers: Kushano-Sasanian authorities"
  },
  {
    "key": "peroz_kushanshah__disputed_dating_kushanshahs",
    "name": "Peroz Kushanshah (disputed dating)",
    "polity": "kushanshahs",
    "start": 260,
    "end": 300,
    "approx": true,
    "region": "Central Asia",
    "type": "monarch",
    "verdict": "new",
    "sources": [
      "iranica_kushanshah"
    ],
    "data": {
      "polityFamily": "Sasanian",
      "polityRegions": [
        "bactria",
        "kapisa",
        "gandhara"
      ],
      "dateStatus": "approximate",
      "polity": "kushanshahs"
    },
    "lane": "Rulers: Kushano-Sasanian authorities"
  },
  {
    "key": "lineage-saka",
    "name": "Saka/Scythian groups",
    "start": -550,
    "end": -100,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Saka & Achaemenid",
    "type": "people-group",
    "place": "Iranian steppe / Central Asia",
    "verdict": "new",
    "note": "Broad group, not a single dynasty or a demonstrated ancestor of the Śākyas.",
    "certainty": "high",
    "sources": [],
    "data": {
      "lineageTrack": "1",
      "lineageKind": "context",
      "lineageDates": "-550..-100"
    }
  },
  {
    "key": "lineage-gandhara_ach",
    "name": "Achaemenid Gandhara",
    "start": -510,
    "end": -330,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Saka & Achaemenid",
    "type": "province",
    "place": "Gandhara",
    "verdict": "new",
    "note": "Imperial administrative frontier and historical conduit.",
    "certainty": "medium",
    "sources": [],
    "data": {
      "lineageTrack": "1",
      "lineageKind": "context",
      "lineageDates": "-510..-330"
    }
  },
  {
    "key": "lineage-rukh",
    "name": "Rukhuṇā",
    "start": -10,
    "end": 35,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Apraca",
    "type": "monarch",
    "place": "Apraca / Bajaur",
    "verdict": "new",
    "note": "Named queen and Buddhist relic donor with son Indravarma.",
    "certainty": "medium",
    "sources": [
      "https://easaa.org/wp-content/uploads/2023/01/Skinner-11.pdf"
    ],
    "data": {
      "lineageTrack": "5",
      "lineageKind": "royal",
      "lineageDates": "-10..35"
    }
  },
  {
    "key": "lineage-vaga",
    "name": "Vaga",
    "start": 0,
    "end": 40,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Apraca",
    "type": "monarch",
    "place": "Apraca / Bajaur",
    "verdict": "new",
    "note": "General; brother of Indravarma I.",
    "certainty": "medium",
    "sources": [
      "https://easaa.org/wp-content/uploads/2023/01/Skinner-11.pdf"
    ],
    "data": {
      "lineageTrack": "5",
      "lineageKind": "royal",
      "lineageDates": "0..40"
    }
  },
  {
    "key": "lineage-visp",
    "name": "Viśpavarma",
    "start": 25,
    "end": 65,
    "approx": true,
    "region": "South Asia",
    "lane": "Rulers: Apraca",
    "type": "monarch",
    "place": "Apraca / Gandhara",
    "verdict": "new",
    "note": "Reconstructed member of later Apraca branch; specific filiation disputed.",
    "certainty": "low",
    "sources": [
      "https://easaa.org/wp-content/uploads/2023/01/Skinner-11.pdf"
    ],
    "data": {
      "lineageTrack": "5",
      "lineageKind": "royal",
      "lineageDates": "25..65"
    }
  },
  {
    "key": "lineage-kushshah",
    "name": "Kushano-Sasanians",
    "start": 230,
    "end": 370,
    "approx": false,
    "region": "Central Asia",
    "lane": "Rulers: Kushano-Sasanians",
    "type": "successor-state",
    "place": "Bactria / Kabul",
    "verdict": "new",
    "note": "Distinct Sasanian-linked dynastic line, not Kushan patrilineal succession.",
    "certainty": "medium",
    "sources": [
      "https://www.iranicaonline.org/articles/kushan-dynasty-04/"
    ],
    "data": {
      "lineageTrack": "7",
      "lineageKind": "context",
      "lineageDates": "230..370"
    }
  },
  {
    "key": "lineage-kidar",
    "name": "Kidarites",
    "start": 350,
    "end": 470,
    "approx": false,
    "region": "Central Asia",
    "lane": "Rulers: Kidarites",
    "type": "successor-state",
    "place": "Bactria / Gandhara",
    "verdict": "needs-review",
    "note": "Successor/competing groups; royal genealogies incomplete.",
    "diffNote": "Kidarites: `wikidata` holds 301–477; this row is 350–470, a different span for the dynasty, so it is kept as its own record",
    "certainty": "medium",
    "sources": [
      "https://www.iranicaonline.org/articles/kushan-dynasty-04/"
    ],
    "data": {
      "lineageTrack": "7",
      "lineageKind": "context",
      "lineageDates": "350..470"
    }
  },
  {
    "key": "lineage-alchon",
    "name": "Alchon Huns",
    "start": 420,
    "end": 570,
    "approx": false,
    "region": "Central Asia",
    "lane": "Rulers: Alchon Huns",
    "type": "successor-state",
    "place": "Gandhara / northwest India",
    "verdict": "needs-review",
    "note": "Mixed religious/political setting; some rulers hostile to monasteries in literary accounts.",
    "diffNote": "Alchon Huns: `world-history` holds a single 381 start with no end; this row is 420–570, so it is kept as its own record",
    "certainty": "medium",
    "sources": [],
    "data": {
      "lineageTrack": "7",
      "lineageKind": "context",
      "lineageDates": "420..570"
    }
  },
  {
    "key": "lineage-barha",
    "name": "Barha Tegin",
    "start": 661,
    "end": 682,
    "approx": true,
    "region": "South Asia",
    "lane": "Rulers: Turk Shahi",
    "type": "monarch",
    "place": "Kabul / Kapisa",
    "verdict": "new",
    "note": "Turk Shahi dynastic founder per later reconstruction.",
    "certainty": "medium",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "661..682"
    }
  },
  {
    "key": "lineage-tegin",
    "name": "Tegin Khurasan",
    "start": 680,
    "end": 738,
    "approx": true,
    "region": "South Asia",
    "lane": "Rulers: Turk Shahi",
    "type": "monarch",
    "place": "Kabul",
    "verdict": "new",
    "note": "Turk Shahi ruler; dates reconstructed from sources.",
    "certainty": "medium",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "680..738"
    }
  },
  {
    "key": "lineage-phromo",
    "name": "Phromo Kesaro",
    "start": 738,
    "end": 745,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Turk Shahi",
    "type": "monarch",
    "place": "Kabul / Zabul",
    "verdict": "new",
    "note": "Turk Shahi royal name; Buddhist affiliation not universal for dynasty.",
    "certainty": "medium",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "738..745"
    }
  },
  {
    "key": "lineage-lagatur",
    "name": "Lagaturman",
    "start": 800,
    "end": 822,
    "approx": true,
    "region": "South Asia",
    "lane": "Rulers: Turk Shahi",
    "type": "monarch",
    "place": "Kabul",
    "verdict": "new",
    "note": "Late Turk Shahi, chronology reconstructed.",
    "certainty": "low",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "800..822"
    }
  },
  {
    "key": "lineage-kallara",
    "name": "Kallara",
    "start": 820,
    "end": 870,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Hindu Shahi",
    "type": "monarch",
    "place": "Kabul",
    "verdict": "new",
    "note": "Brahmin minister/founder of successor Hindu Shahi line in later account.",
    "certainty": "medium",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "820..870"
    }
  },
  {
    "key": "lineage-jayapala",
    "name": "Jayapala",
    "start": 964,
    "end": 1002,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Hindu Shahi",
    "type": "monarch",
    "place": "Gandhara / Punjab",
    "verdict": "new",
    "note": "Hindu Shahi; not a Buddhist monarch.",
    "certainty": "high",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "964..1002"
    }
  },
  {
    "key": "lineage-anand",
    "name": "Anandapala",
    "start": 1002,
    "end": 1010,
    "approx": false,
    "region": "South Asia",
    "lane": "Rulers: Hindu Shahi",
    "type": "monarch",
    "place": "Punjab",
    "verdict": "new",
    "note": "Son/successor of Jayapala.",
    "certainty": "medium",
    "sources": [
      "https://shahi.pubpub.org/pub/3vjz3c0g/release/1"
    ],
    "data": {
      "lineageTrack": "9",
      "lineageKind": "royal",
      "lineageDates": "1002..1010"
    }
  },
];

export const RELATIONSHIPS: { from: string; to: string; type: string; certainty: string; sources: string[]; note?: string }[] = [
  {
    "from": "kujula_kadphises_kushan",
    "to": "vima_taktu_kushan",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "iranica_rabatak"
    ],
    "note": "Rabatak inscription explicitly identifies generations"
  },
  {
    "from": "vima_taktu_kushan",
    "to": "vima_kadphises_kushan",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "iranica_rabatak"
    ],
    "note": "Rabatak inscription explicitly identifies generations"
  },
  {
    "from": "vima_kadphises_kushan",
    "to": "kanishka_i_kushan",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "iranica_rabatak"
    ],
    "note": "Rabatak inscription explicitly identifies generations"
  },
  {
    "from": "vonones_saka",
    "to": "spalahores_saka",
    "type": "brother_of",
    "certainty": "high",
    "sources": [
      "iranica_indoscyth"
    ]
  },
  {
    "from": "spalahores_saka",
    "to": "spalagadames_saka",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "iranica_indoscyth"
    ]
  },
  {
    "from": "spalirises_saka",
    "to": "azes_saka",
    "type": "co_issuer_or_associate",
    "certainty": "medium",
    "sources": [
      "iranica_indoscyth"
    ]
  },
  {
    "from": "rajuvula_mathura",
    "to": "sodasa_mathura",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "baums"
    ]
  },
  {
    "from": "liaka_kusulaka_saka",
    "to": "patika_kusulaka_saka",
    "type": "parent_of",
    "certainty": "high",
    "sources": [
      "baums"
    ]
  },
  {
    "from": "maues___moga_saka",
    "to": "artemidoros__son_of_maues_saka",
    "type": "claimed_parent_of",
    "certainty": "medium",
    "sources": [
      "iranica_indoscyth"
    ],
    "note": "Coin legend interpreted as son of Maues; chronology debated"
  },
  {
    "from": "agathocleia_indogreek",
    "to": "strato_i_indogreek",
    "type": "regent_or_family",
    "certainty": "medium",
    "sources": [
      "bigr"
    ]
  },
  {
    "from": "vishnuvarma_apraca",
    "to": "vijayamitra_apraca",
    "type": "related_dynasty",
    "certainty": "low",
    "sources": [
      "baums"
    ],
    "note": "Verify specific family relationships directly from editions before upgrading"
  },
  {
    "from": "vijayamitra_apraca",
    "to": "indravarma_apraca",
    "type": "related_dynasty",
    "certainty": "medium",
    "sources": [
      "baums"
    ],
    "note": "Epigraphically attested Apraca context; precise graph requires inscription-by-inscription audit"
  },
  {
    "from": "gondophares_i_indoparthian",
    "to": "abdagases_i_indoparthian",
    "type": "successor_or_relative",
    "certainty": "medium",
    "sources": [
      "neelis"
    ]
  },
  {
    "from": "menander_i_indogreek",
    "to": "agathocleia_indogreek",
    "type": "associated",
    "certainty": "medium",
    "sources": [
      "bigr"
    ]
  },
  {
    "from": "eucratides_i_grecobactrian",
    "to": "eucratides_ii_grecobactrian",
    "type": "possible_parent_of",
    "certainty": "low",
    "sources": [
      "bigr"
    ]
  },
];

/** Rows read but not imported, with the reason, for the coverage report. */
export const SKIPPED: { ref: string; reason: string }[] = [
  {
    "ref": "seleucus_i_nicator_seleucid",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "antiochus_i_soter_seleucid",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "antiochus_ii_theos_seleucid",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "seleucus_ii_callinicus_seleucid",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "chandragupta_maurya_maurya",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "bindusara_maurya",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "ashoka_maurya",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "dasharatha_maurya_maurya",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "samprati__traditional_maurya",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "diodotus_i_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "diodotus_ii_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "euthydemus_i_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "demetrius_i_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "euthydemus_ii_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "antimachus_i_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "pantaleon_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "agathocles_grecobactrian",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "demetrius_i__indo_greek_campaigns_indogreek",
    "reason": "one person with demetrius_i_grecobactrian, which the world-history dataset already holds"
  },
  {
    "ref": "apollodotus_i_indogreek",
    "reason": "already held by the world-history dataset"
  },
  {
    "ref": "archebius_indogreek",
    "reason": "already held by the csv-comparative-myths dataset"
  },
  {
    "ref": "gondophares_i_indoparthian",
    "reason": "same person already held by the royals dataset under a name variant"
  },
  {
    "ref": "kujula_kadphises_kushan",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "vima_kadphises_kushan",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "kanishka_i_kushan",
    "reason": "same person already held by the royals dataset under a name variant"
  },
  {
    "ref": "huvishka_kushan",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "vasudeva_i_kushan",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "ardashir_i_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "shapur_i_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "hormizd_i_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "bahram_i_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "bahram_ii_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "narseh_sasanian",
    "reason": "already held by the royals dataset"
  },
  {
    "ref": "lineage:sudd",
    "reason": "already held by the royals dataset as Suddhodana"
  },
  {
    "ref": "lineage:darius",
    "reason": "already held by the royals dataset as Darius I"
  },
  {
    "ref": "lineage:chandra",
    "reason": "already held by the royals dataset as Chandragupta Maurya"
  },
  {
    "ref": "lineage:bindu",
    "reason": "already held by the royals dataset as Bindusara"
  },
  {
    "ref": "lineage:ashoka",
    "reason": "already held by the royals dataset as Ashoka"
  },
  {
    "ref": "lineage:diodotus",
    "reason": "represented by ruler record diodotus_i_grecobactrian"
  },
  {
    "ref": "lineage:euthyd",
    "reason": "represented by ruler record euthydemus_i_grecobactrian"
  },
  {
    "ref": "lineage:demetrius",
    "reason": "represented by ruler record demetrius_i_grecobactrian"
  },
  {
    "ref": "lineage:eucratides",
    "reason": "represented by ruler record eucratides_i_grecobactrian"
  },
  {
    "ref": "lineage:menander",
    "reason": "represented by ruler record menander_i_indogreek"
  },
  {
    "ref": "lineage:agathocleia",
    "reason": "represented by ruler record agathocleia_indogreek"
  },
  {
    "ref": "lineage:strato",
    "reason": "represented by ruler record strato_i_indogreek"
  },
  {
    "ref": "lineage:maues",
    "reason": "represented by ruler record maues___moga_saka"
  },
  {
    "ref": "lineage:azes",
    "reason": "represented by ruler record azes_saka"
  },
  {
    "ref": "lineage:raj",
    "reason": "represented by ruler record rajuvula_mathura"
  },
  {
    "ref": "lineage:sodasa",
    "reason": "represented by ruler record sodasa_mathura"
  },
  {
    "ref": "lineage:visnu",
    "reason": "represented by ruler record vishnuvarma_apraca"
  },
  {
    "ref": "lineage:indra1",
    "reason": "represented by ruler record indravarma_apraca"
  },
  {
    "ref": "lineage:vijaya",
    "reason": "represented by ruler record vijayamitra_apraca"
  },
  {
    "ref": "lineage:indravasu",
    "reason": "represented by ruler record indravasu_apraca"
  },
  {
    "ref": "lineage:vasumitra",
    "reason": "Vasumitra: dates conflict with the held Vasumitra by 151 years; must be settled before import"
  },
  {
    "ref": "lineage:asp",
    "reason": "represented by ruler record aspavarma_indoparthian"
  },
  {
    "ref": "lineage:senav",
    "reason": "represented by ruler record senavarman_odi"
  },
  {
    "ref": "lineage:gondo",
    "reason": "represented by ruler record gondophares_i_indoparthian"
  },
  {
    "ref": "lineage:abdag",
    "reason": "represented by ruler record abdagases_i_indoparthian"
  },
  {
    "ref": "lineage:kujula",
    "reason": "represented by ruler record kujula_kadphises_kushan"
  },
  {
    "ref": "lineage:taktu",
    "reason": "represented by ruler record vima_taktu_kushan"
  },
  {
    "ref": "lineage:kadph",
    "reason": "represented by ruler record vima_kadphises_kushan"
  },
  {
    "ref": "lineage:kanish",
    "reason": "represented by ruler record kanishka_i_kushan"
  },
  {
    "ref": "lineage:huvi",
    "reason": "represented by ruler record huvishka_kushan"
  },
  {
    "ref": "lineage:vasu",
    "reason": "represented by ruler record vasudeva_i_kushan"
  },
  {
    "ref": "lineage:songtsen",
    "reason": "already held by the royals dataset as Songtsen Gampo"
  },
  {
    "ref": "lineage:trisong",
    "reason": "already held by the royals dataset as Trisong Detsen"
  },
  {
    "ref": "lineage:ralpa",
    "reason": "already held by the royals dataset as Ralpacan"
  },
  {
    "ref": "lineage:gopala",
    "reason": "already held by the royals dataset as Gopala I"
  },
  {
    "ref": "lineage:dharma",
    "reason": "already held by the royals dataset as Dharmapala"
  },
  {
    "ref": "lineage:deva",
    "reason": "already held by the royals dataset as Devapala"
  },
];
