/**
 * CONTROLLED VOCABULARIES for timeline entities.
 *
 * `type` is enforced at the door: the importer runs every record through `canonicalType` below, so no
 * dataset can write a free-text type. The value the source gave is kept in `data.typeRaw` whenever it
 * differs. `region` is still applied slice by slice (see sets/50-corridor-vocabulary.ts).
 */

/** `kosmo_entities.type` for timeline entities. One word for what the row IS, not what it is about. */
export const ENTITY_TYPES = {
  // people and powers
  monarch: "a ruler with a reign",
  "legendary-monarch": "a ruler known only from legend or king-lists",
  "royal-house": "a dynasty or ruling house",
  "ruler-group": "several rulers recorded as one row because their reigns cannot be separated",
  "successor-state": "a polity recorded as the continuation of another",
  province: "an administrative territory",
  "people-group": "a people or tribal confederation",
  figure: "a historical or legendary person who is not recorded as a ruler",
  // religion
  deity: "a god, spirit or other object of cult",
  "deity-group": "a pair, triad or company of deities treated together",
  tradition: "a religion or religious tradition",
  school: "a school or sect within a tradition",
  cult: "the worship of a particular figure at particular places",
  practice: "a ritual or contemplative practice",
  myth: "a narrative: a myth, legend or epic episode",
  motif: "a recurring image or idea compared across traditions",
  attestation: "one dated appearance of a name or figure in a language or text",
  // places
  settlement: "a city, town or fortified site",
  monastery: "a monastic complex",
  stupa: "a stupa or stupa group",
  temple: "a temple",
  shrine: "a shrine",
  sanctuary: "a sacred precinct that is not a single building",
  "fire-temple": "a Zoroastrian fire temple",
  "cave-temple": "a rock-cut sanctuary",
  inscription: "an inscribed rock, pillar or monument recorded as a place",
  // everything dated that is none of the above
  event: "something that happened at a time",
  period: "a span of time: an era, phase or culture horizon",
  toponym: "a place-name recorded for its etymology",
  // conflict
  war: "a war",
  "civil-war": "a war inside one polity",
  campaign: "a campaign within a war",
  conquest: "a war of conquest",
  battle: "a battle on land",
  "naval-battle": "a battle at sea",
  siege: "a siege",
  revolt: "a revolt or uprising",
  revolution: "a revolution",
  treaty: "a treaty or peace",
  // polities and cultures
  polity: "a state, empire, kingdom, city-state or other belligerent power",
  culture: "an archaeological or historical culture or civilisation",
  organisation: "an order, society, lodge or other organised body",
  // more kinds of sacred place
  church: "a church",
  cathedral: "a cathedral",
  mosque: "a mosque",
  synagogue: "a synagogue",
  gurdwara: "a gurdwara",
  mithraeum: "a Mithraic cave-sanctuary",
  "pyramid-temple": "a pyramid or pyramid temple",
  ziggurat: "a ziggurat",
  megalith: "a megalithic monument",
  "stone-circle": "a stone circle",
  necropolis: "a cemetery, catacomb or tomb complex",
  oracle: "an oracular site",
  "pilgrimage-site": "a place of pilgrimage",
  "holy-mountain": "a sacred mountain",
  "sacred-grove": "a sacred grove",
  fortress: "a fortified sacred site",
  "sacred-site": "a sacred place of no more specific kind",
  // written things
  text: "a composed work: a scripture, play, poem or treatise",
  manuscript: "a physical manuscript or manuscript deposit",
  reliquary: "an inscribed reliquary",
  character: "a speaking part in a dramatic or epic work",
  // science
  discovery: "the discovery of an object or phenomenon",
} as const;
export type EntityType = keyof typeof ENTITY_TYPES;

/** A source's own word for a type that the list spells differently. Keys are lower-case. */
const ALIASES: Record<string, EntityType> = {
  dynasty: "royal-house",
  empire: "polity",
  religion: "tradition",
  civilisation: "culture",
  civilization: "culture",
  philosopher: "figure",
  mythological: "figure",
  translator: "figure",
  era: "period",
  place: "settlement",
  city: "settlement",
  other: "sacred-site",
  catacomb: "necropolis",
};

/** Datasets whose type column is free text. First matching pattern wins; `fallback` when none does. */
const FREE_TEXT: Record<string, { rules: [RegExp, EntityType][]; fallback?: EntityType; onName?: boolean }> = {
  // The `temples` table's type column is misaligned in places (it holds a number, a citation or a
  // dynasty), so the building's own name is read as well.
  temples: {
    onName: true,
    fallback: "temple",
    rules: [
      [/mithrae/i, "mithraeum"], [/rock edict|inscription/i, "inscription"], [/stupa/i, "stupa"], [/synagogue/i, "synagogue"],
      [/catacomb|necropolis|tomb|mausole/i, "necropolis"], [/cathedral/i, "cathedral"], [/church|basilica/i, "church"],
      [/monaster|vih[aā]ra/i, "monastery"], [/cave/i, "cave-temple"], [/fire temple/i, "fire-temple"], [/^city|archaeological site/i, "settlement"],
      [/sanctuary/i, "sanctuary"], [/shrine/i, "shrine"], [/buddhist/i, "monastery"],
    ],
  },
  // The type column holds the group's leaders; every row is a religious group or system.
  "early-religion": { rules: [], fallback: "tradition" },
  // The type column holds a role description; every row is a dated appearance of a figure or cult.
  "pantheon-extra": { rules: [], fallback: "attestation" },
  "hellenic-judaism": { rules: [], fallback: "figure" },
  "hekhalot-kundalini": { rules: [[/text/i, "text"], [/school/i, "school"]], fallback: "motif" },
  "wb-christodex": { rules: [[/./, "text"]] },
  "wb-kosmographica-indexes": { rules: [[/./, "organisation"]] },
  "wb-kosmographica-vol2": { rules: [[/angel|demon|beast/i, "deity"], [/monaster/i, "monastery"], [/stupa/i, "stupa"], [/region/i, "settlement"]] },
  // The type column holds the name of a period; the row itself is an event or a lifetime.
  "judaism-christianity": { rules: [] },
};

/** Datasets that give no type but hold one kind of thing. */
const DATASET_DEFAULT: Record<string, EntityType> = {
  "roman-emperors": "monarch",
  "wb-greek-philosophers": "figure",
  "civilization-timeline": "culture",
  "eurasian-cults": "cult",
  "pie-cult-timeline": "cult",
  "pan-timeline": "attestation",
  "apollo-timeline": "attestation",
  "mixed-timeline": "attestation",
  "wb-daimonologia": "attestation",
  "tantric-traditions": "school",
};

/**
 * The controlled type for a record, and the source's own value when it was changed. Called by the
 * importer for every record of every dataset. A record that nothing here recognises takes its `kind`
 * (event or period), which is always true of it, rather than a guess.
 */
export function canonicalType(r: { dataset: string; type?: string | null; kind: string; name: string }): { type: EntityType; raw?: string } {
  const given = r.type?.trim() || undefined;
  const done = (type: EntityType) => ({ type, raw: given && given !== type ? given : undefined });
  const free = FREE_TEXT[r.dataset];
  if (free) {
    const text = `${given ?? ""} ${free.onName ? r.name : ""}`;
    if (given || free.onName) for (const [re, t] of free.rules) if (re.test(text)) return done(t);
    if (free.fallback) return done(free.fallback);
    return done(r.kind === "period" ? "period" : "event");
  }
  if (given) {
    if (given in ENTITY_TYPES) return done(given as EntityType);
    const lower = given.toLowerCase();
    if (lower in ENTITY_TYPES) return done(lower as EntityType);
    if (ALIASES[lower]) return done(ALIASES[lower]);
  }
  if (r.dataset === "roman-battles") return done(/^(first |second |third )?battle\b/i.test(r.name) ? "battle" : /^siege\b/i.test(r.name) ? "siege" : "event");
  if (r.dataset === "civilisations") return done(r.kind === "period" ? "culture" : "event");
  const byDataset = DATASET_DEFAULT[r.dataset];
  if (byDataset) return done(byDataset);
  return done(r.kind === "period" ? "period" : "event");
}

/**
 * Broad class of a type, for rules that must not join unlike things (a battle and a king of the
 * same name). `open` is an untyped event or period row, which may be about anything.
 */
export type TypeClass = "person" | "polity" | "religion" | "being" | "place" | "conflict" | "written" | "open" | "other";
const CLASS: Partial<Record<EntityType, TypeClass>> = {
  monarch: "person", "legendary-monarch": "person", figure: "person", "ruler-group": "person", character: "person",
  "royal-house": "polity", "successor-state": "polity", province: "polity", "people-group": "polity", polity: "polity", culture: "polity", organisation: "polity",
  tradition: "religion", school: "religion", cult: "religion", practice: "religion",
  deity: "being", "deity-group": "being", attestation: "being", myth: "being", motif: "being",
  war: "conflict", "civil-war": "conflict", campaign: "conflict", conquest: "conflict", battle: "conflict", "naval-battle": "conflict", siege: "conflict", revolt: "conflict", revolution: "conflict", treaty: "conflict",
  text: "written", manuscript: "written", reliquary: "written", inscription: "written",
  event: "open", period: "open",
  discovery: "other", toponym: "other",
};
export function typeClass(type: string | null | undefined): TypeClass {
  if (!type) return "open";
  return CLASS[type as EntityType] ?? (type in ENTITY_TYPES ? "place" : "open");
}

/** `data.region`: the broad region used for filtering and maps. The precise place goes in `data.place`. */
export const REGIONS = [
  "Eurasian Steppe", "Central Asia", "South Asia", "Iran", "Tibet", "East Asia", "Southeast Asia", "Japan", "Korea",
  "Mesopotamia", "Middle East", "Anatolia", "Caucasus", "Egypt", "Greece", "Italy/Roman world", "Mediterranean",
  "Eastern Europe", "Western Europe", "Northern Europe", "Baltic", "Africa", "Americas", "Oceania", "Global",
] as const;
export type Region = (typeof REGIONS)[number];

/**
 * First match wins, so the more specific patterns come first. Matched against the row's own place
 * text; a row that matches nothing gets no region rather than a guess.
 */
const REGION_RULES: [RegExp, Region][] = [
  [/\b(global|worldwide|various|comparative)\b/i, "Global"],
  [/tibet|lhasa|\bbön\b/i, "Tibet"],
  [/japan|nihon|shinto/i, "Japan"],
  [/korea/i, "Korea"],
  [/gandh|bactri|sogd|khotan|tarim|kush[aā]n|tokhar|tochar|margian|chorasm|khwarez|ferghana|transoxi|turkestan|kazakh|uzbek|tajik|turkmen|kyrgyz|afghan|kabul|balkh|merv|samarkand|bukhara|pamir|hindu kush|central asia|yuezhi|hephthal|khanate of kokand|altai|xinjiang/i, "Central Asia"],
  [/scyth|\bsaka\b|sarmat|massaget|cimmer|pontic|steppe|kurgan|andronovo|sintashta|srubnaya|yamna|xiongnu|\bhun(s|nic)?\b|g[oö]kt[uü]rk|mongol|golden horde|great horde|tartar|tatar|crimea|siberia|ural|alans?\b|ossetia/i, "Eurasian Steppe"],
  [/india|vedic|hindu|sanskrit|pali|magadha|maurya|gupta|punjab|sindh|indus|kashmir|mathura|pataliputra|vaishali|andhra|nepal|sri lanka|ceylon|bengal|deccan|buddh|jain|brahman|upanishad|advaita/i, "South Asia"],
  [/iran|persia|persis|achaemen|avest|zoroast|parthia|sasan|sassan|median?\b|\bmedes\b|elam|pars\b|arachosia|drangiana|hyrcania|magi\b|manichae/i, "Iran"],
  [/china|chinese|\bhan\b|tang\b|dunhuang|taoi|daoi|confuc|taiwan|shang\b|zhou\b/i, "East Asia"],
  [/burma|myanmar|thai|khmer|cambodia|vietnam|java|bali|karen\b|malay|philippin|indones/i, "Southeast Asia"],
  [/armenia|georgia|caucas|urart|colchis|iberia \(caucasus\)|azerbaijan/i, "Caucasus"],
  [/anatolia|asia minor|hitt|luwi|phryg|lydia|lycia|pontus|bithynia|cappadoc|cilicia|galatia|troy|troad|commagene|seljuk|ottoman|turkey|byzant|constantinople/i, "Anatolia"],
  [/sumer|akkad|babylon|assyr|mesopot|chaldea|mitanni|hurrian|mandae|iraq|ctesiphon|hatra/i, "Mesopotamia"],
  [/egypt|nile|saqqara|abusir|hyksos|avaris|ptolem|coptic|nubia/i, "Egypt"],
  [/levant|canaan|phoenic|israel|judah|judea|jewish|hebrew|aram|syria|palmyra|nabat|arab|ugarit|biblical|bible|semitic|kabbal|islam|muslim|mecca/i, "Middle East"],
  [/greek|greece|hellen|athens|sparta|mycen|minoan|crete|thebes|delphi|attica|pelopon|argos|olympia|corinth|macedon|ionia/i, "Greece"],
  [/rom(e|an)\b|ital|etrusc|tuscan|tarquin|latin|sabine|sicil/i, "Italy/Roman world"],
  [/thrac|dacia|danub|balkan|slav|\brus\b|russia|ukrain|poland|lithuan.*commonwealth|bulgar|hungar|roman(ia)?\b|serb|moldav|wallach/i, "Eastern Europe"],
  [/lithuan|latvi|prussia|baltic/i, "Baltic"],
  [/norse|german|scandinav|iceland|viking|anglo-saxon|finn(ish|o)|sami|eddas?\b/i, "Northern Europe"],
  [/celt|gaul|irish|ireland|welsh|britain|british|england|france|spain|iber|andalus|europe/i, "Western Europe"],
  [/mediterranean|gnostic|christian/i, "Mediterranean"],
  [/aztec|maya|inca|olmec|navajo|iroquois|hopi|lakota|andean|mesoamerica|native american|k'iche|zuni|cherokee/i, "Americas"],
  [/yoruba|dogon|zulu|kongo|akan|africa|bantu|ethiop/i, "Africa"],
  [/polynes|maori|māori|hawai|aborig|australia|melanes|papua/i, "Oceania"],
];

export function regionFromText(...texts: (string | null | undefined)[]): Region | undefined {
  for (const t of texts) {
    if (!t) continue;
    for (const [re, region] of REGION_RULES) if (re.test(t)) return region;
  }
  return undefined;
}
