/**
 * Ancient World Atlas — city gazetteer, part 1.
 *
 * Mesopotamia · Iran & Central Asia · Levant & Anatolia · Egypt & Africa
 *
 * Entry shape (one object per place):
 *   id       stable slug
 *   name     usual English name
 *   also     other names the place is known by (ancient and modern)
 *   group    sidebar filter, see GROUPS in atlas-meta.js
 *   kind     marker shape, see KINDS in atlas-meta.js
 *   lat/lon  site centroid, degrees (approximate — good to a few km)
 *   from/to  years the place was occupied/lived-in, negative = BCE
 *   polity   the power it is most associated with
 *   modern   present-day location
 *   summary  one or two sentences
 *   buildings  B(name, type, startYear, note) — known monuments and structures
 *   wiki     English Wikipedia article title
 *
 * Dates are approximate and, for long-lived tells, deliberately generous.
 */

const B = (n, t, s, note) => ({ n, t, s, note });

export const PLACES = [
  /* ---------------------------------------------------------------- *
   * Mesopotamia
   * ---------------------------------------------------------------- */
  {
    id: "uruk", name: "Uruk", also: ["Warka", "Unug", "Erech"], group: "mesopotamia", kind: "city",
    lat: 31.32, lon: 45.64, from: -4000, to: 300, polity: "Sumerian", modern: "Warka, Iraq",
    summary: "The largest city of the fourth-millennium world, where writing, the cylinder seal and monumental temple architecture first appear.",
    wiki: "Uruk",
    buildings: [
      B("Eanna precinct", "sanctuary", -3500, "Sacred quarter of Inanna, rebuilt over two millennia"),
      B("White Temple of Anu", "temple", -3200, "Whitewashed shrine on the Anu ziggurat"),
      B("Anu ziggurat", "ziggurat", -3000, "Stepped platform beneath the White Temple"),
      B("Stone Cone mosaic court", "monument", -3100, "Coloured cones pressed into mudbrick columns"),
      B("City walls", "wall", -2900, "Attributed in epic to Gilgamesh"),
    ],
  },
  {
    id: "ur", name: "Ur", also: ["Urim"], group: "mesopotamia", kind: "capital",
    lat: 30.96, lon: 46.10, from: -3800, to: 300, polity: "Sumerian · Ur III", modern: "Tell el-Muqayyar, Iraq",
    summary: "Port city near the old Euphrates mouth, capital of the Ur III empire and the best-preserved ziggurat in Iraq.",
    wiki: "Ur",
    buildings: [
      B("Great Ziggurat of Nanna", "ziggurat", -2100, "Built by Ur-Nammu, restored by Nabonidus"),
      B("Royal Cemetery", "cemetery", -2600, "Sixteen royal tombs, including Puabi's"),
      B("E-nun-mah", "temple", -2100, "Shrine and storehouse of the moon god"),
      B("Royal palace of Ur-Nammu", "palace", -2100, "Administrative complex beside the ziggurat"),
      B("Mausolea of the Ur III kings", "tomb", -2000, "Underground brick tombs"),
    ],
  },
  {
    id: "eridu", name: "Eridu", also: ["Abu Shahrein"], group: "mesopotamia", kind: "tell",
    lat: 30.82, lon: 45.99, from: -5400, to: -600, polity: "Sumerian", modern: "Abu Shahrein, Iraq",
    summary: "The southernmost Sumerian city and, in Mesopotamian tradition, the first city and the home of the god Enki.",
    wiki: "Eridu",
    buildings: [
      B("E-abzu", "temple", -5000, "Seventeen superimposed temples to Enki"),
      B("Ziggurat of Enki", "ziggurat", -2100, "Amar-Suen's brick platform over the temple"),
      B("Ubaid cemetery", "cemetery", -4500, "One of the largest prehistoric cemeteries in Iraq"),
    ],
  },
  {
    id: "nippur", name: "Nippur", also: ["Nibru"], group: "mesopotamia", kind: "sanctuary",
    lat: 32.13, lon: 45.23, from: -5000, to: 800, polity: "Sumerian · Babylonian", modern: "Nuffar, Iraq",
    summary: "The religious centre of Sumer and home of Enlil, whose Ekur temple made the city a pan-Mesopotamian pilgrimage site.",
    wiki: "Nippur",
    buildings: [
      B("Ekur", "temple", -2500, "Enlil's temple and its ziggurat"),
      B("Tablet House", "library", -1750, "Archive of literary and lexical tablets"),
      B("Inanna temple", "temple", -3000, "Long-lived shrine in the city centre"),
      B("City wall", "wall", -1800, "Rebuilt by Ur-Nammu and later kings"),
    ],
  },
  {
    id: "babylon", name: "Babylon", also: ["Babil", "Bab-ilim"], group: "mesopotamia", kind: "capital",
    lat: 32.54, lon: 44.42, from: -2300, to: 800, polity: "Babylonian · Neo-Babylonian", modern: "Hillah, Iraq",
    summary: "Capital of Hammurabi and Nebuchadnezzar II, and for a thousand years the intellectual centre of Mesopotamia.",
    wiki: "Babylon",
    buildings: [
      B("Etemenanki", "ziggurat", -600, "The 'tower of Babel' ziggurat of Marduk"),
      B("Esagila", "temple", -600, "Marduk's temple precinct below the ziggurat"),
      B("Ishtar Gate", "gate", -575, "Blue-glazed gate of the Processional Way"),
      B("Processional Way", "road", -575, "Paved avenue from the gate to the Akitu temple"),
      B("Southern Palace", "palace", -600, "Nebuchadnezzar's throne-room palace"),
      B("Hanging Gardens", "garden", -590, "Legendary terraced gardens; location still debated"),
    ],
  },
  {
    id: "kish", name: "Kish", also: ["Kush", "Uhaimir"], group: "mesopotamia", kind: "city",
    lat: 32.55, lon: 44.60, from: -3200, to: -500, polity: "Sumerian", modern: "Tell al-Uhaymir, Iraq",
    summary: "Early dynastic city whose kings claimed hegemony over Sumer before Sargon; the 'Kish king list' takes its name from it.",
    wiki: "Kish (Sumer)",
    buildings: [
      B("Ziggurat of Zababa", "ziggurat", -2300, "Tower of the war god, rebuilt by Nebuchadnezzar"),
      B("Early Dynastic palace", "palace", -2600, "Plano-convex brick complex"),
      B("Royal cemetery", "cemetery", -2600, "Wagon burials east of the ziggurat"),
    ],
  },
  {
    id: "lagash", name: "Lagash", also: ["al-Hiba", "Girsu"], group: "mesopotamia", kind: "city",
    lat: 31.41, lon: 46.41, from: -2900, to: -1700, polity: "Sumerian", modern: "al-Hiba, Iraq",
    summary: "A Sumerian city-state whose archives and Gudea statues give the fullest picture of temple economy and early reform.",
    wiki: "Lagash",
    buildings: [
      B("E-ninnu", "temple", -2200, "Ningirsu's temple, built by Gudea"),
      B("Ibgal of Inanna", "temple", -2200, "Shrine on the city's edge"),
      B("Gudea statue cache", "sculpture", -2120, "Diorite statues buried in the temple foundations"),
    ],
  },
  {
    id: "nineveh", name: "Nineveh", also: ["Ninua", "Naynawa"], group: "mesopotamia", kind: "capital",
    lat: 36.36, lon: 43.15, from: -6000, to: 612, polity: "Neo-Assyrian", modern: "Mosul, Iraq",
    summary: "Last capital of Assyria, its mounds of Kuyunjik and Nebi Yunus holding Sennacherib's palace and Ashurbanipal's library.",
    wiki: "Nineveh",
    buildings: [
      B("Southwest Palace", "palace", -700, "Sennacherib's 'palace without rival' on Kuyunjik"),
      B("Library of Ashurbanipal", "library", -650, "Some 30,000 tablets, the founding archive of Assyriology"),
      B("Ishtar temple", "temple", -2200, "Shrine of the goddess of love and war"),
      B("Mashki Gate", "gate", -700, "Restored gate of the eastern wall"),
      B("Nebi Yunus arsenal", "workshop", -700, "Storehouse and palace on the second mound"),
    ],
  },
  {
    id: "nimrud", name: "Nimrud", also: ["Kalhu", "Calah"], group: "mesopotamia", kind: "capital",
    lat: 36.10, lon: 43.33, from: -1350, to: -610, polity: "Neo-Assyrian", modern: "Noomanea, Iraq",
    summary: "Assyrian capital from Ashurnasirpal II, famous for its palace reliefs, ivories and colossal winged bulls.",
    wiki: "Nimrud",
    buildings: [
      B("Northwest Palace", "palace", -865, "Ashurnasirpal II's palace with lamassu portals"),
      B("Nimrud ziggurat", "ziggurat", -800, "Tower of Ninurta beside the citadel"),
      B("Nabu temple", "temple", -798, "Temple of the scribe god, with tablet library"),
      B("Fort Shalmaneser", "fort", -840, "Royal arsenal and store-city"),
    ],
  },
  {
    id: "khorsabad", name: "Dur-Sharrukin", also: ["Khorsabad"], group: "mesopotamia", kind: "capital",
    lat: 36.51, lon: 43.23, from: -706, to: -609, polity: "Neo-Assyrian", modern: "Khorsabad, Iraq",
    summary: "Sargon II's purpose-built capital, abandoned at his death and therefore a fossil of Assyrian royal planning.",
    wiki: "Dur-Sharrukin",
    buildings: [
      B("Palace of Sargon II", "palace", -706, "Citadel palace with the lamassu now in the Louvre"),
      B("Citadel wall", "wall", -706, "Raised terrace platform and fortification"),
      B("Nabu temple", "temple", -706, "Within the citadel complex"),
      B("Sîn temple", "temple", -706, "Moon-god shrine beside the palace"),
    ],
  },
  {
    id: "ashur", name: "Ashur", also: ["Qal'at Sherqat"], group: "mesopotamia", kind: "sanctuary",
    lat: 35.46, lon: 43.26, from: -2500, to: 300, polity: "Assyrian", modern: "Qal'at Sherqat, Iraq",
    summary: "The original Assyrian capital and the seat of the national god Ashur, retained as a religious centre after the court moved.",
    wiki: "Assur",
    buildings: [
      B("Temple of Ashur", "temple", -2000, "National sanctuary, rebuilt by many kings"),
      B("Ziggurat of Ashur", "ziggurat", -1800, "Adjoined to the god's temple"),
      B("Tabira Gate", "gate", -1400, "Main gate of the inner city"),
      B("Royal tombs", "tomb", -800, "Vaulted tombs beneath the palace"),
      B("Anu-Adad temple", "temple", -1100, "Twin-towered double sanctuary"),
    ],
  },
  {
    id: "mari", name: "Mari", also: ["Tell Hariri"], group: "mesopotamia", kind: "capital",
    lat: 34.42, lon: 40.92, from: -2900, to: -1760, polity: "Amorite", modern: "Tell Hariri, Syria",
    summary: "Euphrates trading kingdom whose palace archive reveals the diplomacy of the early second millennium.",
    wiki: "Mari, Syria",
    buildings: [
      B("Palace of Zimri-Lim", "palace", -1775, "Some 260 rooms, with the Mari archive"),
      B("Ishtar temple", "temple", -2500, "Long sequence of rebuilds"),
      B("Ziggurat of Mari", "ziggurat", -2200, "Enceinte sacrée platform"),
      B("Royal tombs", "tomb", -2400, "Hypogeum beneath the palace"),
    ],
  },
  {
    id: "hatra", name: "Hatra", also: ["al-Hadr"], group: "mesopotamia", kind: "fortress",
    lat: 35.59, lon: 42.72, from: -300, to: 241, polity: "Parthian", modern: "al-Hadr, Iraq",
    summary: "Desert caravan city and anti-Roman buffer state, its limestone temples blending Mesopotamian, Parthian and Hellenistic forms.",
    wiki: "Hatra",
    buildings: [
      B("Great Temple (Shamash)", "temple", -100, "Colonnaded sanctuary at the city's heart"),
      B("Temple of Allat", "temple", 100, "Shrine of the Arab goddess"),
      B("City walls and gates", "wall", -100, "Nearly 2 km of stone rampart with towers"),
      B("Tomb towers", "tomb", 50, "Turreted mausolea outside the walls"),
    ],
  },
  {
    id: "ctesiphon", name: "Ctesiphon", also: ["Taysafun", "Madain"], group: "mesopotamia", kind: "capital",
    lat: 33.09, lon: 44.58, from: -120, to: 800, polity: "Parthian · Sasanian", modern: "Salman Pak, Iraq",
    summary: "Winter capital of the Parthians and Sasanians, opposite Seleucia on the Tigris, and the largest city of late-antique Mesopotamia.",
    wiki: "Ctesiphon",
    buildings: [
      B("Taq Kasra", "palace", 540, "The great brick arch of Khosrow I's audience hall"),
      B("White Palace", "palace", 300, "Royal residence beside the Tigris"),
      B("Sasanian city wall", "wall", 300, "Rampart enclosing the round city"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Iran & Central Asia
   * ---------------------------------------------------------------- */
  {
    id: "susa", name: "Susa", also: ["Shushan", "Šuš"], group: "iran", kind: "capital",
    lat: 32.19, lon: 48.25, from: -4200, to: 1200, polity: "Elamite · Achaemenid", modern: "Shush, Iran",
    summary: "Elamite capital and then Achaemenid winter residence, where the ' palace of Darius' was built on Elamite foundations.",
    wiki: "Susa",
    buildings: [
      B("Apadana of Darius", "palace", -510, "Audience hall with the Susa foundation charter"),
      B("Acropolis temples", "temple", -3000, "Inshushinak and Elamite high-place"),
      B("Palace of Artaxerxes II", "palace", -400, "Later Achaemenid residence"),
      B("Susa ziggurat", "ziggurat", -1800, "Elamite sacred platform"),
    ],
  },
  {
    id: "persepolis", name: "Persepolis", also: ["Parsa", "Takht-e Jamshid"], group: "iran", kind: "capital",
    lat: 29.94, lon: 52.89, from: -515, to: 330, polity: "Achaemenid", modern: "Marvdasht, Iran",
    summary: "Ceremonial capital begun by Darius I, burnt by Alexander and preserved as the clearest statement of imperial Achaemenid art.",
    wiki: "Persepolis",
    buildings: [
      B("Apadana", "palace", -515, "Darius's audience hall with the tribute reliefs"),
      B("Gate of All Nations", "gate", -486, "Xerxes's monumental entrance"),
      B("Palace of Darius", "palace", -510, "Residential palace (Tachara)"),
      B("Hall of a Hundred Columns", "palace", -470, "Throne hall of Xerxes and Artaxerxes"),
      B("Treasury", "treasury", -500, "Storehouse of imperial wealth"),
    ],
  },
  {
    id: "pasargadae", name: "Pasargadae", also: ["Pasargad"], group: "iran", kind: "capital",
    lat: 30.20, lon: 53.18, from: -550, to: 330, polity: "Achaemenid", modern: "Saadat Shahr, Iran",
    summary: "Cyrus the Great's royal park and the first Achaemenid capital, laid out as a garden with pavilions rather than a walled city.",
    wiki: "Pasargadae",
    buildings: [
      B("Tomb of Cyrus", "tomb", -530, "Stone chamber on a stepped plinth"),
      B("Palace P", "palace", -540, "Residential palace with columned porticoes"),
      B("Gate R", "gate", -540, "Propylaea with the winged figure relief"),
      B("Royal garden", "garden", -540, "Chahar-bagh layout with water channels"),
    ],
  },
  {
    id: "ecbatana", name: "Ecbatana", also: ["Hamadan", "Hagmatana"], group: "iran", kind: "capital",
    lat: 34.81, lon: 48.51, from: -700, to: 800, polity: "Median · Achaemenid", modern: "Hamadan, Iran",
    summary: "Median capital on the Silk Road, later the Achaemenid summer court and a Sasanian mint town.",
    wiki: "Ecbatana",
    buildings: [
      B("Tepe Hegmataneh", "earthwork", -700, "Median citadel mound with brick ramparts"),
      B("Achaemenid palace", "palace", -500, "Summer residence of the Persian kings"),
      B("Ganjnameh inscriptions", "inscription", -480, "Darius and Xerxes on the Alvand cliffs"),
    ],
  },
  {
    id: "chogha-zanbil", name: "Chogha Zanbil", also: ["Dur-Untash"], group: "iran", kind: "sanctuary",
    lat: 32.01, lon: 48.52, from: -1250, to: -1000, polity: "Elamite", modern: "Khuzestan, Iran",
    summary: "Untash-Napirisha's unfinished sacred city, with the best-preserved Elamite ziggurat.",
    wiki: "Chogha Zanbil",
    buildings: [
      B("Ziggurat of Dur-Untash", "ziggurat", -1250, "Five storeys, originally three"),
      B("Temple precinct", "temple", -1250, "Sanctuaries of Elamite and Mesopotamian gods"),
      B("Royal palace", "palace", -1250, "With a private chapel and vaulted tombs"),
      B("Water reservoir", "reservoir", -1250, "Brick-lined basin fed by a canal"),
    ],
  },
  {
    id: "bishapur", name: "Bishapur", also: ["Bishâpûr"], group: "iran", kind: "city",
    lat: 29.78, lon: 51.57, from: 266, to: 800, polity: "Sasanian", modern: "Fars, Iran",
    summary: "City founded by Shapur I with Roman captives, laid out on a grid and famous for its mosaics and rock reliefs.",
    wiki: "Bishapur",
    buildings: [
      B("Palace of Shapur I", "palace", 266, "Cruciform hall with mosaic floors"),
      B("Temple of Anahita", "temple", 266, "Square, domed water sanctuary"),
      B("City grid", "road", 266, "Hippodamian street plan"),
      B("Shapur reliefs", "sculpture", 260, "Rock carvings in the Tang-e Chogan gorge"),
    ],
  },
  {
    id: "merv", name: "Merv", also: ["Margiana", "Gyaur Kala"], group: "iran", kind: "city",
    lat: 37.66, lon: 62.19, from: -500, to: 800, polity: "Achaemenid · Sasanian", modern: "Mary, Turkmenistan",
    summary: "Oasis city on the Murghab and the great staging point between Iran, Bactria and the steppe.",
    wiki: "Merv",
    buildings: [
      B("Erk Kala", "citadel", -500, "Achaemenid-founded citadel mound"),
      B("Gyaur Kala", "wall", -300, "Seleucid-era city and its rampart"),
      B("Buddhist stupa and monastery", "stupa", 400, "One of the westernmost Buddhist communities"),
      B("Oasis canals", "canal", -300, "Murghab irrigation system"),
    ],
  },
  {
    id: "old-nisa", name: "Old Nisa", also: ["Mithridatkert", "Nisa"], group: "iran", kind: "fortress",
    lat: 37.95, lon: 58.21, from: -250, to: -100, polity: "Parthian", modern: "Bagyr, Turkmenistan",
    summary: "Parthian royal fortress and ceremonial centre south of the Kopet Dag, filled with wine stores and ivory rhytons.",
    wiki: "Nisa, Turkmenistan",
    buildings: [
      B("Mithridatkert fortress", "fort", -250, "Five-sided rampart with forty towers"),
      B("Square House", "palace", -200, "Columned ceremonial hall"),
      B("Round Hall", "palace", -200, "Circular domed audience chamber"),
      B("Ivory rhyton treasury", "treasury", -150, "Hoard of Hellenistic-style drinking horns"),
    ],
  },
  {
    id: "samarkand", name: "Samarkand", also: ["Marakanda", "Afrasiab"], group: "iran", kind: "city",
    lat: 39.65, lon: 66.96, from: -600, to: 1600, polity: "Sogdian", modern: "Samarkand, Uzbekistan",
    summary: "Sogdian capital of Marakanda, taken by Alexander and later the richest trading city of the western Silk Road.",
    wiki: "Samarkand",
    buildings: [
      B("Afrasiab walls", "wall", -500, "Ramparts of the ancient city"),
      B("Palace of Varkhuman", "palace", 650, "Sogdian murals of envoys and hunts"),
      B("Sogdian houses", "house", 500, "Multi-storey urban blocks with wall paintings"),
    ],
  },
  {
    id: "shahr-i-sokhta", name: "Shahr-i Sokhta", also: ["Burnt City"], group: "iran", kind: "settlement",
    lat: 30.60, lon: 61.33, from: -3200, to: -1800, polity: "Helmand culture", modern: "Sistan, Iran",
    summary: "Bronze Age city on the Helmand delta, a trading hub between Mesopotamia, Central Asia and the Indus.",
    wiki: "Shahr-e Sukhteh",
    buildings: [
      B("Burnt City citadel", "citadel", -3000, "Mudbrick mound above the residential quarters"),
      B("Grapeyard and workshops", "workshop", -2600, "Craft quarter with kilns and bead-making"),
      B("Cemetery", "cemetery", -2800, "Graves with the 'burned city' grave goods"),
      B("Irrigation canals", "canal", -3000, "Helmand water channels"),
    ],
  },
  {
    id: "sarazm", name: "Sarazm", also: ["Sarazm"], group: "iran", kind: "settlement",
    lat: 39.50, lon: 67.30, from: -3500, to: -2000, polity: "Bactria–Margiana", modern: "Panjakent, Tajikistan",
    summary: "A proto-urban settlement on the Zarafshan, the earliest evidence of metallurgy and trade links reaching the Indus.",
    wiki: "Sarazm",
    buildings: [
      B("Proto-urban quarter", "house", -3000, "Mudbrick blocks with painted interiors"),
      B("Metal workshops", "workshop", -2800, "Copper and lead working"),
      B("Cultic building", "temple", -3000, "Chamber with an altar and figurines"),
    ],
  },
  {
    id: "arkaim", name: "Arkaim", also: ["Аркаим"], group: "iran", kind: "fortress",
    lat: 52.65, lon: 59.57, from: -2100, to: -1700, polity: "Sintashta", modern: "Chelyabinsk oblast, Russia",
    summary: "A circular fortified settlement of the southern Urals, part of the Sintashta culture's chariot-using metal economy.",
    wiki: "Arkaim",
    buildings: [
      B("Circular rampart", "wall", -2000, "Two concentric rings of timber-framed mudbrick"),
      B("Spiral streets", "road", -2000, "Radial lanes between the rings"),
      B("Central square", "plaza", -2000, "Open court drained by a channel"),
      B("Burial ground", "cemetery", -2000, "Chariot burials of the Sintashta type"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Levant & Anatolia
   * ---------------------------------------------------------------- */
  {
    id: "jericho", name: "Jericho", also: ["Tel es-Sultan", "Ariha"], group: "levant", kind: "tell",
    lat: 31.87, lon: 35.44, from: -9000, to: -1500, polity: "Neolithic · Canaanite", modern: "Jericho, Palestine",
    summary: "One of the longest continuously occupied settlements on earth, with the earliest known town wall and tower.",
    wiki: "Jericho",
    buildings: [
      B("Neolithic tower", "tower", -8000, "8 m stone tower inside the town wall"),
      B("Town wall", "wall", -8000, "Pre-pottery Neolithic rampart"),
      B("Round houses", "house", -8500, "Mudbrick dwellings with plastered floors"),
      B("Spring (Ein es-Sultan)", "well", -9000, "Spring that fixed the site's position"),
    ],
  },
  {
    id: "byblos", name: "Byblos", also: ["Gubla", "Jbeil"], group: "levant", kind: "port",
    lat: 34.12, lon: 35.65, from: -5000, to: 600, polity: "Phoenician", modern: "Jbeil, Lebanon",
    summary: "Phoenician port and the main conduit of papyrus to the Greek world — the source of the word 'Bible'.",
    wiki: "Byblos",
    buildings: [
      B("Temple of Baalat Gebal", "temple", -2700, "Shrine of the city's lady, rebuilt for two millennia"),
      B("Temple of the Obelisks", "sanctuary", -1900, "Court with standing obelisks"),
      B("Royal tombs", "tomb", -1900, "Shaft tombs of the Byblite kings"),
      B("Harbour", "harbour", -2000, "Bronze Age anchorage and later Roman moles"),
    ],
  },
  {
    id: "ugarit", name: "Ugarit", also: ["Ras Shamra"], group: "levant", kind: "port",
    lat: 35.60, lon: 35.78, from: -3000, to: -1190, polity: "Canaanite", modern: "Ras Shamra, Syria",
    summary: "Late Bronze Age port whose alphabetic tablets preserve the Canaanite epics of Baal and the oldest surviving alphabet.",
    wiki: "Ugarit",
    buildings: [
      B("Temple of Baal", "temple", -1450, "Dagan and Baal sanctuaries on the acropolis"),
      B("Royal palace", "palace", -1400, "Ninety-room complex with its own archive"),
      B("Ras Shamra archive", "archive", -1300, "Ugaritic and Akkadian tablets"),
      B("City rampart", "wall", -1800, "Fortified tell above the harbour"),
    ],
  },
  {
    id: "tyre", name: "Tyre", also: ["Ṣūr", "Tyrus"], group: "levant", kind: "port",
    lat: 33.27, lon: 35.20, from: -2750, to: 800, polity: "Phoenician", modern: "Sour, Lebanon",
    summary: "Island city that founded Carthage and, with its purple dye and glass, dominated Mediterranean trade under Persia and Rome.",
    wiki: "Tyre, Lebanon",
    buildings: [
      B("Temple of Melqart", "temple", -950, "Herodotus visited the city's patron shrine"),
      B("Island walls and moles", "wall", -900, "Twin harbours cut into the island"),
      B("Roman hippodrome", "stadium", 200, "One of the largest in the Roman east"),
      B("al-Bass necropolis", "cemetery", -300, "Sarcophagi and Roman road"),
    ],
  },
  {
    id: "jerusalem", name: "Jerusalem", also: ["Yerushalayim", "Aelia Capitolina", "al-Quds"], group: "levant", kind: "sanctuary",
    lat: 31.78, lon: 35.24, from: -1800, to: 1600, polity: "Judah · Roman", modern: "Jerusalem",
    summary: "Highland sanctuary city of the Iron Age kingdoms, rebuilt after 586 BCE and again by Herod, and holy to three religions.",
    wiki: "Jerusalem",
    buildings: [
      B("First Temple", "temple", -950, "Solomon's temple, destroyed in 586 BCE"),
      B("City of David", "earthwork", -1000, "Bronze and Iron Age settlement ridge"),
      B("Hezekiah's Tunnel", "canal", -700, "533 m rock-cut water conduit"),
      B("Second Temple", "temple", -516, "Rebuilt and enlarged by Herod from 20 BCE"),
      B("Western Wall", "wall", 20, "Herodian retaining wall of the temple platform"),
    ],
  },
  {
    id: "megiddo", name: "Megiddo", also: ["Tel Megiddo", "Armageddon"], group: "levant", kind: "tell",
    lat: 32.58, lon: 35.18, from: -5000, to: -586, polity: "Canaanite · Israelite", modern: "Jezreel Valley, Israel",
    summary: "Strategically vital tell guarding the Carmel pass, with twenty-five occupation layers and the model Iron Age water system.",
    wiki: "Tel Megiddo",
    buildings: [
      B("City gate", "gate", -950, "Six-chambered gate of the Iron Age II city"),
      B("Palace 6000", "palace", -950, "Ashlar palace on the northern hill"),
      B("Water system", "cistern", -800, "Shaft and tunnel to a spring-fed cistern"),
      B("Stables", "workshop", -900, "Large pillared complex, once read as Solomon's stables"),
    ],
  },
  {
    id: "petra", name: "Petra", also: ["Raqmu", "al-Batra"], group: "levant", kind: "city",
    lat: 30.33, lon: 35.44, from: -400, to: 700, polity: "Nabataean", modern: "Ma'an, Jordan",
    summary: "Nabataean caravan capital carved into sandstone, financed by incense and protected by a hidden gorge.",
    wiki: "Petra",
    buildings: [
      B("Al-Khazneh", "tomb", -50, "The 'Treasury', cut into the cliff face"),
      B("Ad Deir", "monastery", 50, "Monumental rock-cut hall"),
      B("Roman theatre", "theatre", 50, "Cut into the rock beside the Siq"),
      B("The Siq", "road", -100, "1.2 km natural entrance gorge"),
      B("Royal tombs", "tomb", -50, "Urn, Silk, Corinthian and Palace tombs"),
    ],
  },
  {
    id: "palmyra", name: "Palmyra", also: ["Tadmur", "Tadmor"], group: "levant", kind: "city",
    lat: 34.55, lon: 38.27, from: -100, to: 750, polity: "Palmyrene · Roman", modern: "Tadmur, Syria",
    summary: "Desert oasis city that grew rich on caravan tolls and briefly ruled the eastern Roman provinces under Zenobia.",
    wiki: "Palmyra",
    buildings: [
      B("Temple of Bel", "temple", 32, "Great sanctuary at the end of the colonnade"),
      B("Great Colonnade", "road", 100, "1.1 km colonnaded street"),
      B("Tower tombs", "tomb", -50, "Multi-storey family mausolea"),
      B("Theatre", "theatre", 200, "Roman-period theatre beside the agora"),
    ],
  },
  {
    id: "dura-europos", name: "Dura-Europos", also: ["Dura", "Europos"], group: "levant", kind: "fortress",
    lat: 34.73, lon: 40.73, from: -300, to: 256, polity: "Seleucid · Roman", modern: "Salhiyé, Syria",
    summary: "Euphrates garrison town whose dry soil preserved a synagogue, a Mithraeum and the earliest known Christian house church.",
    wiki: "Dura-Europos",
    buildings: [
      B("Mithraeum", "temple", 168, "Painted subterranean shrine"),
      B("Synagogue", "temple", 244, "Wall paintings of biblical scenes"),
      B("Christian house church", "house", 235, "Earliest identified church building"),
      B("Palmyrene Gate", "gate", 200, "Main gate of the Roman defences"),
    ],
  },
  {
    id: "bosra", name: "Bosra", also: ["Bostra", "Bosra al-Sham"], group: "levant", kind: "city",
    lat: 32.52, lon: 36.48, from: -200, to: 800, polity: "Nabataean · Roman", modern: "Daraa, Syria",
    summary: "Nabataean then Roman provincial capital on the pilgrimage road to Mecca, built almost entirely of black basalt.",
    wiki: "Bosra",
    buildings: [
      B("Roman theatre", "theatre", 200, "Built inside a fortress, hence its survival"),
      B("Nabataean arch", "gate", 106, "Commemorating the annexation of Nabataea"),
      B("Basilica", "temple", 500, "Late-antique cathedral"),
      B("City walls", "wall", 400, "Basalt ramparts"),
    ],
  },
  {
    id: "jerash", name: "Gerasa", also: ["Jerash"], group: "levant", kind: "city",
    lat: 32.28, lon: 35.90, from: -200, to: 800, polity: "Roman", modern: "Jerash, Jordan",
    summary: "Decapolis city with an unusually complete Roman street plan, colonnades and sanctuaries.",
    wiki: "Jerash",
    buildings: [
      B("Oval plaza", "plaza", 100, "Ionic colonnade around a paved oval"),
      B("Temple of Artemis", "temple", 150, "Set on a great staircase above the city"),
      B("Hadrian's Arch", "gate", 130, "Triple arch for the emperor's visit"),
      B("Hippodrome", "stadium", 150, "Chariot-racing track outside the walls"),
    ],
  },
  {
    id: "antioch", name: "Antioch", also: ["Antakya", "Antiochia"], group: "levant", kind: "capital",
    lat: 36.20, lon: 36.16, from: -300, to: 800, polity: "Seleucid · Roman", modern: "Antakya, Turkey",
    summary: "Seleucid foundation that became the third city of the Roman empire and the birthplace of the name 'Christian'.",
    wiki: "Antioch",
    buildings: [
      B("Seleucid city grid", "road", -300, "Hippodamian plan on the Orontes"),
      B("Colonnaded street", "road", 115, "Antioch's great processional avenue"),
      B("Sanctuary of Daphne", "sanctuary", -300, "Spring and laurel grove suburb"),
      B("Great Church", "temple", 327, "Octagonal cathedral of Constantine"),
    ],
  },
  {
    id: "hattusa", name: "Hattusa", also: ["Boğazköy", "Ḫattuša"], group: "levant", kind: "capital",
    lat: 40.02, lon: 34.62, from: -1700, to: -1180, polity: "Hittite", modern: "Boğazkale, Turkey",
    summary: "Capital of the Hittite empire, a walled plateau city whose archives fixed the chronology of the Late Bronze Age.",
    wiki: "Hattusa",
    buildings: [
      B("Lion Gate", "gate", -1400, "South-west gate of the upper city"),
      B("Great Temple", "temple", -1400, "Temple of the storm god and sun goddess"),
      B("Yazılıkaya", "sanctuary", -1300, "Rock-cut relief gallery of the gods"),
      B("Büyükkale citadel", "citadel", -1600, "Royal palace acropolis"),
      B("Clay tablet archives", "archive", -1400, "Hittite state correspondence"),
    ],
  },
  {
    id: "troy", name: "Troy", also: ["Ilion", "Hisarlık", "Wilusa"], group: "levant", kind: "city",
    lat: 39.96, lon: 26.24, from: -3000, to: 500, polity: "Anatolian", modern: "Hisarlık, Turkey",
    summary: "Nine cities on one mound commanding the Dardanelles, the setting of the Iliad and a Bronze Age trade node.",
    wiki: "Troy",
    buildings: [
      B("Troy VI walls", "wall", -1700, "Sloping ashlar ramparts with towers"),
      B("Troy II treasure", "treasury", -2400, "Gold 'Priam's treasure' hoard"),
      B("Megaron complex", "palace", -1300, "Troy VI/VII royal halls"),
      B("Roman Ilium", "sanctuary", -100, "Temple of Athena and odeon"),
    ],
  },
  {
    id: "gordion", name: "Gordion", also: ["Gordium"], group: "levant", kind: "capital",
    lat: 39.65, lon: 31.98, from: -1000, to: -550, polity: "Phrygian", modern: "Polatlı, Turkey",
    summary: "Phrygian capital of the Sangarios valley, with a destruction level that anchors the chronology of the Iron Age.",
    wiki: "Gordion",
    buildings: [
      B("Midas Mound", "tomb", -740, "Largest wooden burial chamber in Anatolia"),
      B("Citadel", "citadel", -900, "Fortified palace mound"),
      B("Destruction level", "earthwork", -800, "Burned layer used to date early Phrygia"),
    ],
  },
  {
    id: "kanesh", name: "Kanesh", also: ["Kültepe", "Neša"], group: "levant", kind: "city",
    lat: 38.85, lon: 35.63, from: -2000, to: -1700, polity: "Assyrian trade colony", modern: "Kültepe, Turkey",
    summary: "Anatolian city with a walled Assyrian merchants' quarter whose 23,000 tablets document the first long-distance trade network.",
    wiki: "Kültepe",
    buildings: [
      B("Karum", "workshop", -1900, "Assyrian merchant colony below the mound"),
      B("Palace of Kanesh", "palace", -1800, "Rulers' citadel on the tell"),
      B("Tablet archive", "archive", -1900, "Old Assyrian commercial letters"),
    ],
  },
  {
    id: "catalhoyuk", name: "Çatalhöyük", also: ["Çatal Höyük"], group: "levant", kind: "settlement",
    lat: 37.67, lon: 32.83, from: -7400, to: -6000, polity: "Neolithic", modern: "Konya, Turkey",
    summary: "Neolithic town of roof-access houses, wall paintings and burials under the floors — the densest early farming settlement known.",
    wiki: "Çatalhöyük",
    buildings: [
      B("Houses", "house", -7100, "Mudbrick rooms entered through the roof"),
      B("Painted shrines", "sanctuary", -7000, "Wall paintings, bucrania and plaster reliefs"),
      B("Floor burials", "cemetery", -7100, "Ancestors buried beneath the platforms"),
    ],
  },
  {
    id: "sardis", name: "Sardis", also: ["Sardes", "Sart"], group: "levant", kind: "capital",
    lat: 38.49, lon: 28.04, from: -1200, to: 600, polity: "Lydian", modern: "Manisa, Turkey",
    summary: "Capital of Lydia, where coinage was invented, and later a wealthy Roman city under the acropolis of the Tmolus.",
    wiki: "Sardis",
    buildings: [
      B("Temple of Artemis", "temple", -300, "Hellenistic temple, half finished"),
      B("Lydian palace", "palace", -600, "Terrace above the Pactolus"),
      B("Gold refinery", "workshop", -600, "Electrum working beside the gold-bearing river"),
      B("Synagogue", "temple", 300, "One of the largest ancient synagogues"),
    ],
  },
  {
    id: "ephesus", name: "Ephesus", also: ["Efes"], group: "levant", kind: "port",
    lat: 37.94, lon: 27.34, from: -1000, to: 800, polity: "Ionian · Roman", modern: "Selçuk, Turkey",
    summary: "Ionian port, home of the Artemision — one of the Seven Wonders — and the best-preserved Roman city in the east.",
    wiki: "Ephesus",
    buildings: [
      B("Artemision", "temple", -550, "Huge Ionic temple, rebuilt after arson in 356 BCE"),
      B("Library of Celsus", "library", 110, "Facade with the four Virtues"),
      B("Great Theatre", "theatre", 100, "25,000 seats cut into Mount Pion"),
      B("Temple of Hadrian", "temple", 138, "Corinthian porch on Curetes Street"),
      B("Terrace houses", "house", 100, "Wall-painted insulae on the hillside"),
    ],
  },
  {
    id: "miletus", name: "Miletus", also: ["Milet"], group: "levant", kind: "port",
    lat: 37.53, lon: 27.28, from: -1600, to: 800, polity: "Ionian", modern: "Aydın, Turkey",
    summary: "Ionian city of the philosophers Thales and Anaximander and the metropolis of Black Sea colonisation.",
    wiki: "Miletus",
    buildings: [
      B("Theatre", "theatre", -300, "Enlarged under Rome to 15,000 seats"),
      B("Bouleuterion", "plaza", -170, "Council house with a colonnaded court"),
      B("Delphinion", "sanctuary", -600, "Sanctuary of Apollo Delphinios"),
      B("Harbour monument", "monument", 100, "Gateway of the Lion Bay"),
    ],
  },
  {
    id: "pergamon", name: "Pergamon", also: ["Bergama"], group: "levant", kind: "capital",
    lat: 39.13, lon: 27.18, from: -400, to: 800, polity: "Attalid", modern: "Bergama, Turkey",
    summary: "Attalid capital whose library rivalled Alexandria and whose Great Altar gave its name to the Pergamene style.",
    wiki: "Pergamon",
    buildings: [
      B("Great Altar", "sanctuary", -170, "Gigantomachy frieze, now in Berlin"),
      B("Library", "library", -200, "Second-largest library of the ancient world"),
      B("Acropolis theatre", "theatre", -200, "Steepest theatre of antiquity"),
      B("Asclepieion", "sanctuary", 100, "Healing sanctuary and incubation halls"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Egypt & Africa
   * ---------------------------------------------------------------- */
  {
    id: "memphis", name: "Memphis", also: ["Ineb-Hedj", "Men-nefer", "Mit Rahina"], group: "egypt", kind: "capital",
    lat: 29.85, lon: 31.25, from: -3100, to: 1000, polity: "Egyptian", modern: "Mit Rahina, Egypt",
    summary: "First capital of united Egypt and the administrative centre of the Old Kingdom, at the head of the Delta.",
    wiki: "Memphis, Egypt",
    buildings: [
      B("Temple of Ptah", "temple", -3000, "Great sanctuary of the creator god"),
      B("Apis embalming house", "workshop", -600, "Where sacred bulls were prepared for Saqqara"),
      B("Palace of Apries", "palace", -580, "Saite royal residence"),
      B("Sphinx avenue", "road", -1200, "Processional way to the Ptah enclosure"),
    ],
  },
  {
    id: "saqqara", name: "Saqqara", also: ["Sakkara"], group: "egypt", kind: "sanctuary",
    lat: 29.87, lon: 31.22, from: -2900, to: 800, polity: "Egyptian", modern: "Giza, Egypt",
    summary: "The Memphite necropolis, where Djoser's Step Pyramid marks the invention of monumental stone architecture.",
    wiki: "Saqqara",
    buildings: [
      B("Step Pyramid of Djoser", "pyramid", -2650, "Six mastabas stacked by Imhotep"),
      B("Serapeum", "tomb", -1400, "Vaults of the Apis bulls"),
      B("Pyramid of Unas", "pyramid", -2345, "First pyramid with the Pyramid Texts"),
      B("Teti pyramid", "pyramid", -2320, "Royal tomb with star ceilings"),
    ],
  },
  {
    id: "giza", name: "Giza", also: ["Gizeh", "Rosetau"], group: "egypt", kind: "sanctuary",
    lat: 29.98, lon: 31.13, from: -2600, to: -2200, polity: "Egyptian", modern: "Giza, Egypt",
    summary: "The pyramid field of the Fourth Dynasty, the largest building project of the ancient world.",
    wiki: "Giza pyramid complex",
    buildings: [
      B("Great Pyramid of Khufu", "pyramid", -2560, "146 m, the tallest structure for 3,800 years"),
      B("Pyramid of Khafre and the Sphinx", "pyramid", -2530, "Limestone casing survives at the apex"),
      B("Queens' pyramids", "pyramid", -2550, "Subsidiary tombs east and south of Khufu"),
      B("Workmen's village", "house", null, "Barracks and bakeries of the pyramid workforce"),
    ],
  },
  {
    id: "thebes", name: "Thebes", also: ["Waset", "Luxor", "Niut"], group: "egypt", kind: "capital",
    lat: 25.70, lon: 32.64, from: -2100, to: 500, polity: "Egyptian", modern: "Luxor, Egypt",
    summary: "Capital of the New Kingdom and the greatest temple city of Egypt, split between the living city and the western necropolis.",
    wiki: "Thebes, Egypt",
    buildings: [
      B("Karnak", "temple", -2000, "Amun precinct with the great hypostyle hall"),
      B("Luxor Temple", "temple", -1400, "Riverside temple of the Opet festival"),
      B("Ramesseum", "temple", -1250, "Mortuary temple of Ramesses II"),
      B("Valley of the Kings", "tomb", -1500, "Rock-cut tombs from Thutmose I to Ramesses XI"),
      B("Deir el-Bahri", "temple", -1470, "Terraced temple of Hatshepsut"),
    ],
  },
  {
    id: "amarna", name: "Amarna", also: ["Akhetaten", "Tell el-Amarna"], group: "egypt", kind: "capital",
    lat: 27.65, lon: 30.90, from: -1350, to: -1330, polity: "Egyptian (Amarna period)", modern: "Minya, Egypt",
    summary: "Akhenaten's short-lived capital of the Aten, abandoned after his death and preserved as a single-period city.",
    wiki: "Amarna",
    buildings: [
      B("Great Aten Temple", "temple", -1345, "Long court of offering tables to the sun disc"),
      B("North Palace", "palace", null, "Royal residence with painted pavements"),
      B("Royal tombs", "tomb", -1345, "Rock-cut tombs in the eastern cliffs"),
      B("Maru-Aten", "garden", -1340, "Pleasure garden with painted pools"),
    ],
  },
  {
    id: "abydos", name: "Abydos", also: ["Abedju"], group: "egypt", kind: "sanctuary",
    lat: 26.18, lon: 31.92, from: -3100, to: 300, polity: "Egyptian", modern: "Sohag, Egypt",
    summary: "Cult centre of Osiris and burial place of the first kings, the most sacred site in Upper Egypt after Thebes.",
    wiki: "Abydos, Egypt",
    buildings: [
      B("Temple of Seti I", "temple", -1290, "With the Abydos king list"),
      B("Osireion", "tomb", -1290, "Subterranean cenotaph behind the temple"),
      B("Umm el-Qa'ab", "tomb", -3000, "Tombs of the first dynasty kings"),
      B("Early dynastic enclosures", "earthwork", -2900, "Ritual precincts of the royal cult"),
    ],
  },
  {
    id: "hierakonpolis", name: "Hierakonpolis", also: ["Nekhen"], group: "egypt", kind: "settlement",
    lat: 25.10, lon: 32.78, from: -3500, to: -2300, polity: "Predynastic Egyptian", modern: "Edfu, Egypt",
    summary: "Predynastic capital of Upper Egypt and findspot of the Narmer Palette, the document of unification.",
    wiki: "Hierakonpolis",
    buildings: [
      B("Temple of Horus", "temple", -3200, "Early mudbrick sanctuary"),
      B("Narmer Palette findspot", "sculpture", -3100, "Deposited in the temple treasury"),
      B("Elite tombs (HK6)", "tomb", -3400, "Painted tomb 100 and animal burials"),
      B("Fortress", "fort", -3000, "Nekhen's walled town"),
    ],
  },
  {
    id: "elephantine", name: "Elephantine", also: ["Abu", "Yeb"], group: "egypt", kind: "fortress",
    lat: 24.09, lon: 32.89, from: -3000, to: 800, polity: "Egyptian · Persian", modern: "Aswan, Egypt",
    summary: "Island fortress at the First Cataract, guarding the Nubian frontier and yielding Aramaic papyri of a Jewish garrison.",
    wiki: "Elephantine",
    buildings: [
      B("Temple of Khnum", "temple", -1800, "Ram-headed creator god of the cataract"),
      B("Nilometer", "well", -600, "Staircase gauge of the Nile flood"),
      B("Jewish garrison archive", "archive", -450, "Aramaic papyri of the Yeb community"),
      B("Fortress walls", "wall", -1900, "Middle Kingdom ramparts"),
    ],
  },
  {
    id: "tanis", name: "Tanis", also: ["Djanet", "San al-Hagar"], group: "egypt", kind: "capital",
    lat: 30.97, lon: 31.88, from: -1000, to: -600, polity: "Egyptian (21st–22nd Dynasty)", modern: "Sharqia, Egypt",
    summary: "Delta capital of the Third Intermediate Period, its royal tombs found almost intact in 1939.",
    wiki: "Tanis",
    buildings: [
      B("Royal tombs", "tomb", -1000, "Psusennes I's silver coffin and gold mask"),
      B("Great Temple of Amun", "temple", -1000, "With re-used Middle Kingdom obelisks"),
      B("Sacred lake", "reservoir", -1000, "Temple enclosure basin"),
    ],
  },
  {
    id: "avaris", name: "Avaris", also: ["Pi-Ramesses", "Tell el-Dab'a", "Hutwaret"], group: "egypt", kind: "capital",
    lat: 30.80, lon: 31.83, from: -1800, to: -1200, polity: "Hyksos · Egyptian", modern: "Sharqia, Egypt",
    summary: "Delta capital of the Hyksos and then of Ramesses II, whose storerooms and stables underlie the fields of Tell el-Dab'a.",
    wiki: "Avaris",
    buildings: [
      B("Hyksos palace", "palace", -1600, "Minoan-style wall paintings"),
      B("Pi-Ramesses stables", "workshop", -1250, "Horse and chariot complex"),
      B("Temple of Set", "temple", -1700, "Sanctuary of the Hyksos patron"),
    ],
  },
  {
    id: "meroe", name: "Meroë", also: ["Meroe", "Begrawiya"], group: "egypt", kind: "capital",
    lat: 16.94, lon: 33.75, from: -600, to: 350, polity: "Kingdom of Kush", modern: "River Nile, Sudan",
    summary: "Kushite capital between the cataracts, with more royal pyramids than Egypt and its own Meroitic script.",
    wiki: "Meroë",
    buildings: [
      B("Royal pyramids", "pyramid", -300, "Some fifty steep-sided royal tombs"),
      B("Temple of Amun", "temple", -500, "Kushite Amun sanctuary by the Nile"),
      B("Royal baths", "bath", -200, "Water complex near the palace"),
      B("Iron-working quarter", "workshop", -300, "Slag heaps from Kushite smelting"),
    ],
  },
  {
    id: "napata", name: "Napata", also: ["Jebel Barkal"], group: "egypt", kind: "sanctuary",
    lat: 18.53, lon: 31.84, from: -1500, to: 350, polity: "Kingdom of Kush", modern: "Karima, Sudan",
    summary: "Kushite royal city beneath the sacred mountain of Jebel Barkal, religious centre of the 25th Dynasty.",
    wiki: "Napata",
    buildings: [
      B("Jebel Barkal temples", "temple", -1450, "Amun sanctuary at the base of the holy rock"),
      B("El-Kurru pyramids", "pyramid", -750, "Tombs of the 25th Dynasty kings"),
      B("Nuri pyramids", "pyramid", -650, "Burial place of Taharqa and successors"),
    ],
  },
  {
    id: "kerma", name: "Kerma", also: ["Kush"], group: "egypt", kind: "capital",
    lat: 19.60, lon: 30.41, from: -2500, to: -1500, polity: "Kingdom of Kerma", modern: "Dongola, Sudan",
    summary: "First Kushite state and Egypt's great southern rival, with monumental mudbrick temples and tumulus tombs.",
    wiki: "Kerma",
    buildings: [
      B("Western Deffufa", "temple", -2000, "18 m mudbrick temple-mound"),
      B("Royal tumuli", "tomb", -2000, "Great circular graves with thousands of retainers"),
      B("City walls", "wall", -2000, "Ramparts around the lower town"),
    ],
  },
  {
    id: "aksum", name: "Aksum", also: ["Axum"], group: "egypt", kind: "capital",
    lat: 14.13, lon: 38.72, from: 100, to: 900, polity: "Kingdom of Aksum", modern: "Tigray, Ethiopia",
    summary: "Trading empire of the Red Sea that minted its own coinage, adopted Christianity in the fourth century and raised granite stelae.",
    wiki: "Aksum",
    buildings: [
      B("Great stelae", "monument", 300, "Carved granite obelisks up to 33 m"),
      B("St Mary of Zion", "temple", 340, "First church of the Aksumite kingdom"),
      B("Ezana inscriptions", "inscription", 350, "Trilingual royal conversion texts"),
      B("Royal tombs", "tomb", 300, "Underground chambers beneath the stelae field"),
    ],
  },
  {
    id: "carthage", name: "Carthage", also: ["Qart-ḥadašt", "Carthago"], group: "egypt", kind: "port",
    lat: 36.85, lon: 10.32, from: -814, to: 700, polity: "Punic · Roman", modern: "Tunis, Tunisia",
    summary: "Phoenician colony that became the master of the western Mediterranean and Rome's most dangerous rival.",
    wiki: "Carthage",
    buildings: [
      B("Byrsa citadel", "citadel", -700, "Hilltop acropolis and later Roman forum"),
      B("Cothon", "harbour", -300, "Circular military harbour with a central island"),
      B("Tophet", "sanctuary", -700, "Precinct of Tanit and Baal Hammon"),
      B("Antonine Baths", "bath", 160, "Largest bath complex of the Roman west"),
    ],
  },
  {
    id: "cyrene", name: "Cyrene", also: ["Kyrene", "Shahat"], group: "egypt", kind: "city",
    lat: 32.82, lon: 21.86, from: -631, to: 600, polity: "Greek · Roman", modern: "Jebel Akhdar, Libya",
    summary: "Greek colony on the Cyrenaic plateau, exporting silphium and philosophy from a sanctuary city above the sea.",
    wiki: "Cyrene, Libya",
    buildings: [
      B("Temple of Zeus", "temple", -500, "Doric temple larger than the Parthenon"),
      B("Agora", "plaza", -500, "Civic centre with the tomb of Battus"),
      B("Sanctuary of Apollo", "sanctuary", -600, "Terraced precinct with the fountain of Cyrene"),
    ],
  },
  {
    id: "leptis-magna", name: "Leptis Magna", also: ["Lepcis Magna", "Khoms"], group: "egypt", kind: "port",
    lat: 32.64, lon: 14.29, from: -500, to: 700, polity: "Punic · Roman", modern: "Khoms, Libya",
    summary: "Punic trading port that became a showpiece Roman city under its own son, the emperor Septimius Severus.",
    wiki: "Leptis Magna",
    buildings: [
      B("Severan Basilica", "plaza", 216, "91 m hall with Medusa-head capitals"),
      B("Severan Forum", "plaza", 200, "New civic centre beside the old forum"),
      B("Hadrianic Baths", "bath", 127, "Marble baths facing the sea"),
      B("Theatre", "theatre", null, "Built into a low ridge above the shore"),
      B("Harbour", "harbour", -300, "Punic mole later enlarged under Rome"),
    ],
  },
  {
    id: "volubilis", name: "Volubilis", also: ["Oualili"], group: "egypt", kind: "city",
    lat: 34.07, lon: -5.55, from: -300, to: 800, polity: "Mauretanian · Roman", modern: "Meknès, Morocco",
    summary: "Roman provincial capital on the fertile plain below Zerhoun, with the best mosaics in Morocco.",
    wiki: "Volubilis",
    buildings: [
      B("Basilica", "plaza", 217, "Civic hall on the decumanus"),
      B("Arch of Caracalla", "gate", 217, "Bronze-chariot arch at the city's end"),
      B("Capitol", "temple", 218, "Temple of the Roman triad"),
      B("House mosaics", "house", 200, "Orpheus, Hercules and Diana pavements"),
    ],
  },
];
