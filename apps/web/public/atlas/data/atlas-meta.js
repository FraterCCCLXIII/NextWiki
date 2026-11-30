/**
 * Ancient World Atlas — shared vocabulary.
 *
 * Everything on the map is data. To extend the atlas, add entries to
 * atlas-cities.js (worldwide) or atlas-gandhara-bactria.js (the two focus
 * regions); this file only holds the labels those entries refer to.
 */

/** Slider bands. Only used for labelling the time axis. */
export const ERAS = [
  { from: -9000, to: -3500, label: "Neolithic" },
  { from: -3500, to: -1200, label: "Bronze Age" },
  { from: -1200, to: -550, label: "Iron Age" },
  { from: -550, to: -330, label: "Achaemenid" },
  { from: -330, to: -100, label: "Hellenistic" },
  { from: -100, to: 250, label: "Kushan" },
  { from: 250, to: 500, label: "Sasanian · Gupta" },
  { from: 500, to: 800, label: "Late antique" },
  { from: 800, to: 1000, label: "Early medieval" },
  { from: 1000, to: 1250, label: "High medieval" },
  { from: 1250, to: 1600, label: "Late medieval" },
];

/** Sidebar filters. `id` is the `group` field on each place. */
export const GROUPS = [
  { id: "all", label: "Everything" },
  { id: "gandhara", label: "Gandhāra" },
  { id: "bactria", label: "Bactria" },
  { id: "mesopotamia", label: "Mesopotamia" },
  { id: "iran", label: "Iran & Central Asia" },
  { id: "levant", label: "Levant & Anatolia" },
  { id: "egypt", label: "Egypt & Africa" },
  { id: "mediterranean", label: "Mediterranean" },
  { id: "europe", label: "Europe" },
  { id: "south-asia", label: "South Asia" },
  { id: "east-asia", label: "East Asia" },
  { id: "southeast-asia", label: "Southeast Asia" },
  { id: "americas", label: "Americas" },
];

/** Place kinds, used for marker shapes. */
export const KINDS = {
  capital: { label: "Capital", shape: "square" },
  city: { label: "City", shape: "circle" },
  palace: { label: "Palace", shape: "square" },
  earthwork: { label: "Earthwork", shape: "circle" },
  port: { label: "Port", shape: "diamond" },
  sanctuary: { label: "Sanctuary", shape: "triangle" },
  fortress: { label: "Fortress", shape: "square" },
  settlement: { label: "Settlement", shape: "circle" },
  monastery: { label: "Monastery", shape: "cross" },
  tell: { label: "Tell / mound", shape: "circle" },
};

/** Building vocabulary. `id` is the `t` field inside a building entry. */
export const BUILDING_TYPES = {
  temple: "Temple",
  sanctuary: "Sanctuary",
  "fire-temple": "Fire temple",
  ziggurat: "Ziggurat",
  stupa: "Stupa",
  monastery: "Monastery",
  vihara: "Vihāra",
  cave: "Cave / rock-cut",
  palace: "Palace",
  citadel: "Citadel",
  fort: "Fort",
  wall: "City wall",
  gate: "Gate",
  tower: "Tower",
  tomb: "Tomb",
  cemetery: "Cemetery",
  pyramid: "Pyramid",
  theatre: "Theatre",
  stadium: "Stadium",
  bath: "Baths",
  aqueduct: "Aqueduct",
  cistern: "Cistern",
  canal: "Canal",
  reservoir: "Reservoir",
  harbour: "Harbour",
  dockyard: "Dockyard",
  library: "Library",
  archive: "Archive",
  market: "Market",
  granary: "Granary",
  workshop: "Workshop",
  house: "House",
  monument: "Monument",
  inscription: "Inscription",
  sculpture: "Sculpture",
  garden: "Garden",
  road: "Road",
  bridge: "Bridge",
  plaza: "Plaza",
  earthwork: "Earthwork",
  observatory: "Observatory",
  treasury: "Treasury",
  gymnasium: "Gymnasium",
  heroon: "Heroon",
  quarry: "Quarry",
  well: "Well",
};

/**
 * Focus regions. `outline` is a closed ring of [lon, lat] pairs tracing the
 * approximate cultural extent — a reading aid, not a border, and not a claim
 * about any single period. `anchor` is where the label is drawn.
 */
export const FOCUS_REGIONS = [
  {
    id: "gandhara",
    name: "Gandhāra",
    subtitle: "Kabul valley to the Taxila piedmont",
    anchor: [71.9, 34.55],
    outline: [
      [69.1, 34.05], [69.9, 34.75], [70.9, 35.05], [72.0, 35.2], [73.0, 34.75],
      [73.55, 34.0], [73.35, 33.25], [72.6, 32.85], [71.6, 33.0], [70.7, 33.35],
      [69.9, 33.55], [69.1, 34.05],
    ],
    summary:
      "The valleys of the Kabul river and its feeders, from Nagarahāra (Hadda) through Peshawar and the Swat valley to Taxila. A Persian satrapy, then Indo-Greek, Saka and Kushan country, and the home of the Gandhāran schools of Buddhist art.",
  },
  {
    id: "bactria",
    name: "Bactria",
    subtitle: "Balkh, the Oxus and Tokharistan",
    anchor: [67.3, 37.35],
    outline: [
      [65.1, 37.6], [66.0, 38.3], [67.4, 38.6], [68.6, 38.2], [69.6, 37.4],
      [69.9, 36.5], [69.0, 35.6], [67.8, 35.2], [66.4, 35.4], [65.4, 36.3],
      [65.1, 37.6],
    ],
    summary:
      "The plain of the Amu Darya (Oxus) around Balkh, between the Hindu Kush and the river, with Tokharistan and the Surkhan Darya to the north. Achaemenid satrapy, the Greco-Bactrian kingdom, then Kushan and Sasanian territory — and the corridor by which Buddhism reached Central Asia and China.",
  },
];

export const SOURCES = [
  { label: "UNESCO World Heritage List — Taxila, Takht-i-Bahi, Bamiyan, Ai Khanoum region", url: "https://whc.unesco.org/en/list/139" },
  { label: "Pleiades — ancient places gazetteer (CC BY 3.0); 34,932 places drawn as gazetteer dots", url: "https://pleiades.stoa.org/" },
  { label: "EAMENA — Endangered Archaeology in the Middle East and North Africa, published datasets (CC BY 4.0); 12,311 heritage places drawn as gazetteer dots", url: "https://database.eamena.org/" },
  { label: "Wikipedia — individual site and city articles", url: "https://en.wikipedia.org/" },
  { label: "Natural Earth — basemap geometry (public domain)", url: "https://www.naturalearthdata.com/" },
  { label: "Marshall, A Guide to Taxila (Calcutta, 1918) — Sirkap survey map and palace plan, traced (public domain)", url: "https://commons.wikimedia.org/wiki/File:Taxila_map.jpg" },
];
