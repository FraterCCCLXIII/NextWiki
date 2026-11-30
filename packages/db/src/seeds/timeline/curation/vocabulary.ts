/**
 * CONTROLLED VOCABULARIES for curated rows. Applied to the corridor slice first; the rest of the
 * graph still carries 590-odd free-text `type` values and several spellings of each region, and is
 * to be brought onto these lists slice by slice.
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
} as const;
export type EntityType = keyof typeof ENTITY_TYPES;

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
