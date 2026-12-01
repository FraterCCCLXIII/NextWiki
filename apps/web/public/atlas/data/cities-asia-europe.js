/**
 * Ancient World Atlas — city gazetteer, part 2.
 *
 * Mediterranean · Europe · South Asia · East Asia · Southeast Asia · Americas
 *
 * Same entry shape as cities-afro-eurasia.js. A building's start year may be
 * null when the structure is known but undated.
 */

const B = (n, t, s, note) => ({ n, t, s, note });

export const PLACES = [
  /* ---------------------------------------------------------------- *
   * Mediterranean & Greece
   * ---------------------------------------------------------------- */
  {
    id: "knossos", name: "Knossos", also: ["Ko-no-so", "Cnossus"], group: "mediterranean", kind: "capital",
    lat: 35.30, lon: 25.16, from: -2000, to: 200, polity: "Minoan", modern: "Crete, Greece",
    summary: "The largest Bronze Age palace complex in the Aegean, administrative centre of Minoan Crete and the labyrinth of later myth.",
    wiki: "Knossos",
    buildings: [
      B("Palace of Minos", "palace", -1900, "1,300 rooms around a central court"),
      B("Throne Room", "palace", -1450, "Gypsum throne flanked by griffin frescoes"),
      B("Grand Staircase", "house", -1600, "Five-storey light well and processional stair"),
      B("Minoan villas", "house", -1600, "Town houses with frescoes and storerooms"),
      B("Royal Road", "road", -1700, "Paved approach to the palace"),
    ],
  },
  {
    id: "phaistos", name: "Phaistos", also: ["Phaestos", "Festos"], group: "mediterranean", kind: "palace",
    lat: 35.05, lon: 24.81, from: -1900, to: -1450, polity: "Minoan", modern: "Crete, Greece",
    summary: "Second Minoan palace, on a ridge above the Messara plain, where the undeciphered Phaistos Disc was found.",
    wiki: "Phaistos",
    buildings: [
      B("Palace of Phaistos", "palace", -1900, "Terraced court and western facade"),
      B("Phaistos Disc findspot", "sculpture", -1700, "Spiral-script clay disc"),
      B("Koulouras", "granary", -1800, "Four large storage pits"),
      B("Theatral area", "plaza", -1700, "Stepped court for gatherings"),
    ],
  },
  {
    id: "mycenae", name: "Mycenae", also: ["Mykene", "Mykēnai"], group: "mediterranean", kind: "fortress",
    lat: 37.73, lon: 22.76, from: -1600, to: -1100, polity: "Mycenaean", modern: "Argolis, Greece",
    summary: "Seat of the shaft-grave kings and the reputed palace of Agamemnon, the type-site of Mycenaean civilisation.",
    wiki: "Mycenae",
    buildings: [
      B("Lion Gate", "gate", -1250, "Relieved lintel with the two lionesses"),
      B("Grave Circle A", "cemetery", -1600, "Six shaft graves with gold masks"),
      B("Treasury of Atreus", "tomb", -1300, "Beehive tholos with a 9 m doorway"),
      B("Cyclopean walls", "wall", -1350, "Walls up to 8 m thick"),
      B("Palace", "palace", -1350, "Megaron on the acropolis summit"),
    ],
  },
  {
    id: "tiryns", name: "Tiryns", also: ["Tiryntha"], group: "mediterranean", kind: "fortress",
    lat: 37.60, lon: 22.80, from: -1400, to: -1100, polity: "Mycenaean", modern: "Argolis, Greece",
    summary: "Mycenaean citadel famed for its galleries and for the corbelled vaulting that carries its walls.",
    wiki: "Tiryns",
    buildings: [
      B("Cyclopean walls", "wall", -1400, "Up to 8 m thick with casemates"),
      B("Palace", "palace", -1350, "Courtyard and megaron on the summit"),
      B("Galleries", "workshop", -1350, "Corbelled corridors inside the wall"),
      B("Dam and dike", "canal", -1300, "Bronze Age flood control"),
    ],
  },
  {
    id: "pylos", name: "Pylos", also: ["Nestor's Palace", "Ano Englianos"], group: "mediterranean", kind: "palace",
    lat: 37.03, lon: 21.70, from: -1500, to: -1200, polity: "Mycenaean", modern: "Messenia, Greece",
    summary: "Best-preserved Mycenaean palace, burnt with its Linear B archive intact, traditionally the home of Nestor.",
    wiki: "Palace of Nestor",
    buildings: [
      B("Palace of Nestor", "palace", -1300, "Megaron with a painted throne and hearth"),
      B("Linear B archive", "archive", -1200, "Some 1,000 tablets in the archive room"),
      B("Tholos tombs", "tomb", -1500, "Four beehive tombs nearby"),
    ],
  },
  {
    id: "athens", name: "Athens", also: ["Athinai", "Athḗnai"], group: "mediterranean", kind: "capital",
    lat: 37.97, lon: 23.73, from: -1400, to: 1600, polity: "Greek · Roman", modern: "Athens, Greece",
    summary: "Classical city of the Acropolis and the Agora, and after the fifth century the centre of Greek philosophy and drama.",
    wiki: "Athens",
    buildings: [
      B("Parthenon", "temple", -447, "Athena's temple on the Acropolis"),
      B("Erechtheion", "temple", -406, "With the porch of the Caryatids"),
      B("Propylaea", "gate", -437, "Monumental gateway to the Acropolis"),
      B("Agora", "plaza", -600, "Civic and commercial heart of the city"),
      B("Theatre of Dionysus", "theatre", -500, "Birthplace of Athenian drama"),
    ],
  },
  {
    id: "sparta", name: "Sparta", also: ["Lakedaimon", "Sparti"], group: "mediterranean", kind: "city",
    lat: 37.08, lon: 22.43, from: -1000, to: 800, polity: "Greek", modern: "Laconia, Greece",
    summary: "Militarised Dorian state of the Eurotas valley, dominant in Greece after the Peloponnesian War.",
    wiki: "Sparta",
    buildings: [
      B("Sanctuary of Artemis Orthia", "sanctuary", -700, "Where Spartan boys were tested"),
      B("Acropolis", "citadel", -700, "Athena Chalkioikos sanctuary"),
      B("Menelaion", "sanctuary", -700, "Hero shrine across the river"),
    ],
  },
  {
    id: "corinth", name: "Corinth", also: ["Korinthos"], group: "mediterranean", kind: "city",
    lat: 37.91, lon: 22.88, from: -900, to: 800, polity: "Greek · Roman", modern: "Corinthia, Greece",
    summary: "Commercial city on the isthmus, with ports on two seas and the paved slipway of the diolkos.",
    wiki: "Ancient Corinth",
    buildings: [
      B("Temple of Apollo", "temple", -540, "Seven standing Doric columns"),
      B("Diolkos", "road", -600, "Paved portage road for ships"),
      B("Roman forum", "plaza", -44, "Rebuilt by Caesar on the Greek agora"),
      B("Fountain of Peirene", "well", -500, "Spring house below the forum"),
    ],
  },
  {
    id: "delphi", name: "Delphi", also: ["Delphoi", "Pytho"], group: "mediterranean", kind: "sanctuary",
    lat: 38.48, lon: 22.50, from: -800, to: 800, polity: "Greek", modern: "Phocis, Greece",
    summary: "Panhellenic sanctuary of Apollo and the oracle whose pronouncements shaped Greek political history.",
    wiki: "Delphi",
    buildings: [
      B("Temple of Apollo", "temple", -510, "Rebuilt after the 373 BCE earthquake"),
      B("Athenian Treasury", "treasury", -490, "Marble treasury from the Marathon spoils"),
      B("Tholos", "sanctuary", -380, "Round temple in the Marmaria precinct"),
      B("Stadium", "stadium", -450, "Pythian Games track above the sanctuary"),
      B("Castalian spring", "well", -700, "Ritual purification spring"),
    ],
  },
  {
    id: "olympia", name: "Olympia", also: ["Olympía"], group: "mediterranean", kind: "sanctuary",
    lat: 37.64, lon: 21.63, from: -1000, to: 800, polity: "Greek", modern: "Elis, Greece",
    summary: "Sanctuary of Zeus in the Alpheios valley, home of the Olympic Games and the statue of Zeus by Pheidias.",
    wiki: "Olympia, Greece",
    buildings: [
      B("Temple of Zeus", "temple", -460, "Housed the chryselephantine Zeus"),
      B("Heraion", "temple", -600, "Oldest temple in the sanctuary"),
      B("Stadium", "stadium", -450, "192 m track with stone starting lines"),
      B("Philippeion", "monument", -338, "Ionic rotunda of Philip II"),
      B("Workshop of Pheidias", "workshop", -440, "Where the Zeus was assembled"),
    ],
  },
  {
    id: "syracuse", name: "Syracuse", also: ["Syrakousai", "Siracusa"], group: "mediterranean", kind: "port",
    lat: 37.07, lon: 15.29, from: -734, to: 800, polity: "Greek · Roman", modern: "Sicily, Italy",
    summary: "Corinthian colony that rivalled Athens in the west and was the birthplace of Archimedes.",
    wiki: "Syracuse, Sicily",
    buildings: [
      B("Temple of Athena", "temple", -480, "Columns embedded in the cathedral walls"),
      B("Greek theatre", "theatre", -470, "Cut into the Neapolis hillside"),
      B("Ear of Dionysius", "quarry", -400, "Cave-like ancient quarry"),
      B("Altar of Hieron II", "monument", -230, "198 m sacrificial altar"),
    ],
  },
  {
    id: "rome", name: "Rome", also: ["Roma"], group: "mediterranean", kind: "capital",
    lat: 41.89, lon: 12.48, from: -800, to: 1600, polity: "Roman", modern: "Rome, Italy",
    summary: "From Iron Age huts on the Palatine to the capital of a Mediterranean empire — and still the type of the monumental city.",
    wiki: "Rome",
    buildings: [
      B("Forum Romanum", "plaza", -600, "Civic and religious centre of the republic"),
      B("Colosseum", "stadium", 80, "Flavian amphitheatre for 50,000"),
      B("Pantheon", "temple", 126, "Concrete dome, 43 m across"),
      B("Circus Maximus", "stadium", -600, "Chariot track for 150,000"),
      B("Aqua Claudia", "aqueduct", 52, "69 km aqueduct into the city"),
      B("Palatine palaces", "palace", 100, "Imperial residences above the forum"),
    ],
  },
  {
    id: "pompeii", name: "Pompeii", also: ["Pompeii"], group: "mediterranean", kind: "city",
    lat: 40.75, lon: 14.49, from: -600, to: 79, polity: "Roman", modern: "Naples, Italy",
    summary: "Campanian town buried by Vesuvius in 79 CE, preserving a complete Roman street plan and its painted houses.",
    wiki: "Pompeii",
    buildings: [
      B("Forum", "plaza", -200, "With the temple of Jupiter at its head"),
      B("Amphitheatre", "stadium", -70, "Earliest surviving Roman amphitheatre"),
      B("Villa of the Mysteries", "house", -100, "Fresco cycle of Dionysiac initiation"),
      B("Stabian Baths", "bath", -200, "Republican bath complex"),
      B("House of the Faun", "house", -180, "Largest private house in the city"),
    ],
  },
  {
    id: "ostia", name: "Ostia", also: ["Ostia Antica"], group: "mediterranean", kind: "port",
    lat: 41.75, lon: 12.29, from: -400, to: 800, polity: "Roman", modern: "Lazio, Italy",
    summary: "Rome's harbour city at the Tiber mouth, its warehouses and apartment blocks a model of Roman urban life.",
    wiki: "Ostia Antica",
    buildings: [
      B("Forum", "plaza", -100, "With the Capitolium and basilica"),
      B("Insulae", "house", -100, "Multi-storey apartment blocks"),
      B("Warehouses", "granary", 100, "Horrea along the Tiber"),
      B("Portus", "harbour", 54, "Claudian and Trajanic harbour basins"),
      B("Synagogue", "temple", 100, "Oldest synagogue in Europe"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Europe beyond the Mediterranean
   * ---------------------------------------------------------------- */
  {
    id: "massalia", name: "Massalia", also: ["Marseille"], group: "europe", kind: "port",
    lat: 43.30, lon: 5.37, from: -600, to: 800, polity: "Greek · Roman", modern: "Marseille, France",
    summary: "Phocaean colony that carried Greek trade up the Rhône and introduced the vine and the alphabet to Gaul.",
    wiki: "Massalia",
    buildings: [
      B("Lacydon harbour", "harbour", -600, "Natural inlet of the Greek port"),
      B("City walls", "wall", -500, "Hellenistic circuit"),
      B("Agora", "plaza", -500, "Civic centre of the Greek city"),
    ],
  },
  {
    id: "numantia", name: "Numantia", also: ["Numancia"], group: "europe", kind: "fortress",
    lat: 41.81, lon: -2.44, from: -300, to: -133, polity: "Celtiberian", modern: "Soria, Spain",
    summary: "Celtiberian hillfort whose twenty-year resistance ended with Scipio Aemilianus's siege in 133 BCE.",
    wiki: "Numantia",
    buildings: [
      B("Celtiberian ramparts", "wall", -300, "Stone and timber circuit"),
      B("Roman siege works", "earthwork", -134, "Seven camps and a circumvallation"),
      B("Houses", "house", -250, "Rectangular Celtiberian dwellings"),
    ],
  },
  {
    id: "bibracte", name: "Bibracte", also: ["Mont Beuvray"], group: "europe", kind: "city",
    lat: 46.92, lon: 4.04, from: -200, to: -50, polity: "Aeduan", modern: "Burgundy, France",
    summary: "Aeduan oppidum on Mont Beuvray, the Gallic town where Vercingetorix was acclaimed in 52 BCE.",
    wiki: "Bibracte",
    buildings: [
      B("Mur gallicus", "wall", -120, "Timber-laced Gallic rampart"),
      B("Aristocratic houses", "house", -100, "Stone-founded town houses"),
      B("Craft workshops", "workshop", -100, "Iron, bronze and enamel working"),
    ],
  },
  {
    id: "hallstatt", name: "Hallstatt", also: ["Hallstatt"], group: "europe", kind: "settlement",
    lat: 47.56, lon: 13.65, from: -1200, to: -400, polity: "Hallstatt culture", modern: "Salzkammergut, Austria",
    summary: "Salt-mining community above a lake, whose cemetery gave its name to the early European Iron Age.",
    wiki: "Hallstatt",
    buildings: [
      B("Salt mines", "quarry", -1200, "Bronze Age and Iron Age galleries"),
      B("Cemetery", "cemetery", -800, "Some 2,000 inhumations with iron weapons"),
    ],
  },
  {
    id: "heuneburg", name: "Heuneburg", also: ["Heuneburg"], group: "europe", kind: "fortress",
    lat: 48.10, lon: 9.41, from: -700, to: -400, polity: "Hallstatt princely seat", modern: "Baden-Württemberg, Germany",
    summary: "Hilltop princely seat on the upper Danube with a Mediterranean-style mudbrick wall and rich burials.",
    wiki: "Heuneburg",
    buildings: [
      B("Mudbrick rampart", "wall", -600, "Whitewashed wall with bastions"),
      B("Hohmichele tumulus", "tomb", -600, "One of the largest Iron Age barrows"),
      B("Citadel", "citadel", -600, "Planned settlement inside the wall"),
    ],
  },
  {
    id: "biskupin", name: "Biskupin", also: ["Biskupin"], group: "europe", kind: "settlement",
    lat: 52.79, lon: 17.73, from: -700, to: -400, polity: "Lusatian culture", modern: "Kuyavia, Poland",
    summary: "Timber-framed island settlement on a drained lake, the best-known prehistoric town in Poland.",
    wiki: "Biskupin",
    buildings: [
      B("Timber rampart", "wall", -700, "Box rampart with a breakwater"),
      B("Row houses", "house", -700, "Thirteen parallel streets of uniform houses"),
    ],
  },
  {
    id: "stonehenge", name: "Stonehenge", also: ["Stonehenge"], group: "europe", kind: "sanctuary",
    lat: 51.18, lon: -1.83, from: -3000, to: -1600, polity: "Neolithic · Bronze Age", modern: "Wiltshire, England",
    summary: "Neolithic and Bronze Age ceremonial monument aligned to the solstices, the most famous prehistoric structure in Europe.",
    wiki: "Stonehenge",
    buildings: [
      B("Sarsen circle", "monument", -2500, "Thirty uprights with a continuous lintel"),
      B("Trilithons", "monument", -2500, "Five paired stones in a horseshoe"),
      B("Bluestone circle", "monument", -2600, "Stones brought from Wales"),
      B("The Avenue", "road", -2300, "Processional approach from the Avon"),
    ],
  },
  {
    id: "skara-brae", name: "Skara Brae", also: ["Skara Brae"], group: "europe", kind: "settlement",
    lat: 59.05, lon: -3.34, from: -3200, to: -2500, polity: "Neolithic", modern: "Orkney, Scotland",
    summary: "Neolithic stone village on Orkney, preserved under sand with its furniture and drains intact.",
    wiki: "Skara Brae",
    buildings: [
      B("Stone houses", "house", -3100, "Eight dwellings with hearths and dressers"),
      B("Passages and drains", "canal", -3100, "Covered alleys and a stone sewer"),
      B("Workshop", "workshop", -3000, "Bone and antler working area"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * South Asia
   * ---------------------------------------------------------------- */
  {
    id: "mohenjo-daro", name: "Mohenjo-daro", also: ["Moenjodaro", "Mohenjodaro"], group: "south-asia", kind: "city",
    lat: 27.33, lon: 68.14, from: -2500, to: -1900, polity: "Indus civilisation", modern: "Sindh, Pakistan",
    summary: "The largest Indus city, laid out on a grid with covered drains, standard bricks and a ritually heated Great Bath.",
    wiki: "Mohenjo-daro",
    buildings: [
      B("Great Bath", "bath", -2400, "Brick tank with bitumen-sealed floor"),
      B("Granary", "granary", -2400, "Massive timber-floored store on the citadel"),
      B("Citadel", "citadel", -2500, "Raised administrative mound"),
      B("Great Pillared Hall", "plaza", -2400, "Assembly hall in the citadel"),
      B("Buddhist stupa mound", "stupa", 200, "Later stupa over the citadel ruins"),
    ],
  },
  {
    id: "harappa", name: "Harappa", also: ["Harappā"], group: "south-asia", kind: "city",
    lat: 30.63, lon: 72.87, from: -3300, to: -1300, polity: "Indus civilisation", modern: "Punjab, Pakistan",
    summary: "Type-site of the Indus civilisation on the Ravi, with granaries, cemeteries and the first excavated Indus seal.",
    wiki: "Harappa",
    buildings: [
      B("Citadel", "citadel", -2600, "Mound AB with defensive walls"),
      B("Granaries", "granary", -2450, "Six blocks of storage rooms near the river"),
      B("Cemetery R37", "cemetery", -2400, "Graves with pottery and ornaments"),
      B("Workmen's quarters", "house", -2500, "Row housing south of the citadel"),
    ],
  },
  {
    id: "dholavira", name: "Dholavira", also: ["Kotada Timba"], group: "south-asia", kind: "city",
    lat: 23.89, lon: 70.22, from: -3000, to: -1500, polity: "Indus civilisation", modern: "Kutch, India",
    summary: "Indus city on arid Khadir island, built around a cascade of enormous stone reservoirs.",
    wiki: "Dholavira",
    buildings: [
      B("Reservoirs", "reservoir", -2800, "Sixteen rock-cut water tanks"),
      B("Citadel", "citadel", -2900, "Tripartite walled city"),
      B("Signboard", "inscription", -2500, "Ten large Indus signs above the north gate"),
      B("Stadium", "plaza", -2800, "Ceremonial ground between citadel and lower town"),
    ],
  },
  {
    id: "lothal", name: "Lothal", also: ["Lothal"], group: "south-asia", kind: "port",
    lat: 22.52, lon: 72.25, from: -2400, to: -1900, polity: "Indus civilisation", modern: "Gujarat, India",
    summary: "Indus port on the Gulf of Khambhat, with the earliest known tidal dock and a bead-making quarter.",
    wiki: "Lothal",
    buildings: [
      B("Dockyard", "dockyard", -2400, "Tidal basin with inlet and outlet channels"),
      B("Warehouse", "granary", -2400, "Brick platform beside the dock"),
      B("Acropolis", "citadel", -2400, "Walled upper town"),
      B("Bead factory", "workshop", -2300, "Carnelian and agate working"),
    ],
  },
  {
    id: "kalibangan", name: "Kalibangan", also: ["Kālībaṅgan"], group: "south-asia", kind: "settlement",
    lat: 29.47, lon: 74.13, from: -2900, to: -2400, polity: "Indus civilisation", modern: "Rajasthan, India",
    summary: "Indus town on the dry Ghaggar, noted for its row of fire altars and the earliest ploughed field known.",
    wiki: "Kalibangan",
    buildings: [
      B("Fire altars", "sanctuary", -2600, "Row of brick altars on the citadel"),
      B("Citadel", "citadel", -2800, "Mudbrick and baked-brick fortification"),
      B("Ploughed field", "earthwork", -2800, "Furrows preserved in the desert soil"),
    ],
  },
  {
    id: "pataliputra", name: "Pataliputra", also: ["Patna", "Kusumapura"], group: "south-asia", kind: "capital",
    lat: 25.60, lon: 85.14, from: -500, to: 1600, polity: "Mauryan · Gupta", modern: "Patna, India",
    summary: "Capital of the Mauryas and Guptas on the Ganges, described by Megasthenes as a city of timber palaces and moats.",
    wiki: "Pataliputra",
    buildings: [
      B("Pillared hall", "palace", -300, "Mauryan audience hall of polished sandstone"),
      B("Ashokan pillar", "monument", -250, "Edict pillar in the city"),
      B("Timber palisade", "wall", -300, "Megasthenes' 570 towers and 64 gates"),
      B("Bulandi Bagh", "earthwork", -300, "Mound yielding the Didarganj Yakshi"),
    ],
  },
  {
    id: "vaishali", name: "Vaishali", also: ["Vesālī"], group: "south-asia", kind: "city",
    lat: 25.99, lon: 85.13, from: -600, to: 800, polity: "Vajjian confederacy · Mauryan", modern: "Bihar, India",
    summary: "Republican city of the Vajjians, where the Buddha preached his last sermon and the second Buddhist council met.",
    wiki: "Vaishali (ancient city)",
    buildings: [
      B("Ashokan pillar", "monument", -250, "Lion capital beside the relic stupa"),
      B("Relic stupa", "stupa", -300, "Holding a portion of the Buddha's ashes"),
      B("Monastery", "monastery", -300, "Vihāra mound east of the city"),
    ],
  },
  {
    id: "rajgir", name: "Rajgir", also: ["Rājagṛha", "Girivraja"], group: "south-asia", kind: "capital",
    lat: 25.03, lon: 85.42, from: -600, to: 800, polity: "Magadha · Mauryan", modern: "Bihar, India",
    summary: "First capital of Magadha, ringed by hills and a Cyclopean wall, and the place of the first Buddhist council.",
    wiki: "Rajgir",
    buildings: [
      B("Cyclopean wall", "wall", -500, "40 km stone circuit over the hills"),
      B("Vulture Peak", "sanctuary", -500, "Griddhakuta, where the Lotus Sutra was taught"),
      B("Bimbisara's prison", "fort", -500, "Cell with a view toward the Buddha"),
      B("Jivakamravana", "monastery", -500, "Monastery of the physician Jivaka"),
      B("Venuvana", "monastery", -500, "Bamboo grove monastery given by Bimbisara"),
      B("Stupa", "stupa", -300, "Stupa on the hill above the hot springs"),
    ],
  },
  {
    id: "bodh-gaya", name: "Bodh Gaya", also: ["Buddhagayā", "Uruvela"], group: "south-asia", kind: "sanctuary",
    lat: 24.70, lon: 84.99, from: -500, to: 800, polity: "Magadha · Gupta", modern: "Bihar, India",
    summary: "The place of the Buddha's enlightenment, marked by the Mahabodhi temple and the descendant of the Bodhi tree.",
    wiki: "Bodh Gaya",
    buildings: [
      B("Mahabodhi temple", "temple", 250, "Brick tower over the diamond throne"),
      B("Bodhi tree", "monument", -500, "Descendant of the tree of enlightenment"),
      B("Stone railing", "wall", -100, "Sunga-period carved balustrade"),
    ],
  },
  {
    id: "sarnath", name: "Sarnath", also: ["Sārnāth", "Isipatana"], group: "south-asia", kind: "sanctuary",
    lat: 25.38, lon: 83.02, from: -500, to: 800, polity: "Magadha · Gupta", modern: "Varanasi, India",
    summary: "Deer park where the Buddha preached the first sermon, and site of the Ashokan lion capital that became India's emblem.",
    wiki: "Sarnath",
    buildings: [
      B("Dhamek stupa", "stupa", 500, "28 m stupa marking the first sermon"),
      B("Ashokan lion capital", "sculpture", -250, "Four lions on an abacus"),
      B("Monastery", "monastery", 300, "Gupta-period monastic remains"),
      B("Ashokan pillar", "monument", -250, "Broken shaft beside the stupa"),
    ],
  },
  {
    id: "mathura", name: "Mathura", also: ["Mathurā", "Madhura"], group: "south-asia", kind: "city",
    lat: 27.49, lon: 77.67, from: -400, to: 800, polity: "Kushan · Gupta", modern: "Uttar Pradesh, India",
    summary: "Kushan city on the Yamuna and one of the two great schools of early Indian sculpture.",
    wiki: "Mathura",
    buildings: [
      B("Kankali Tila", "stupa", -200, "Jain stupa and sculpture mound"),
      B("Buddhist stupas", "stupa", 100, "Kushan foundations beneath the city"),
      B("Sculpture workshops", "workshop", 100, "Red sandstone school of Mathura"),
    ],
  },
  {
    id: "sanchi", name: "Sanchi", also: ["Sāñchī"], group: "south-asia", kind: "sanctuary",
    lat: 23.48, lon: 77.74, from: -300, to: 800, polity: "Mauryan · Satavahana", modern: "Madhya Pradesh, India",
    summary: "Buddhist hilltop complex whose carved gateways are the fullest surviving picture of early Indian narrative art.",
    wiki: "Sanchi",
    buildings: [
      B("Great Stupa", "stupa", -250, "Ashokan core enlarged by the Satavahanas"),
      B("Toranas", "gate", -50, "Four carved gateways"),
      B("Stupa 2", "stupa", -200, "With the oldest railing medallions"),
      B("Monastery 51", "monastery", -300, "Monastic quadrangle beside the great stupa"),
    ],
  },
  {
    id: "amaravati", name: "Amaravati", also: ["Dharaṇikoṭa", "Amarāvatī"], group: "south-asia", kind: "sanctuary",
    lat: 16.51, lon: 80.36, from: -300, to: 800, polity: "Satavahana · Ikshvaku", modern: "Andhra Pradesh, India",
    summary: "Great stupa on the Krishna whose limestone reliefs define the Amaravati school.",
    wiki: "Amaravati",
    buildings: [
      B("Great Stupa", "stupa", -200, "Enlarged to 50 m under the Satavahanas"),
      B("Limestone railings", "sculpture", 100, "Carved coping and crossbars"),
      B("Monastery", "monastery", 200, "Vihāra beside the stupa"),
    ],
  },
  {
    id: "nagarjunakonda", name: "Nagarjunakonda", also: ["Vijayapuri"], group: "south-asia", kind: "sanctuary",
    lat: 16.53, lon: 79.24, from: 200, to: 800, polity: "Ikshvaku", modern: "Andhra Pradesh, India",
    summary: "Ikshvaku capital and monastic city, moved stone by stone before the Nagarjuna Sagar dam drowned it.",
    wiki: "Nagarjunakonda",
    buildings: [
      B("Great stupa", "stupa", 250, "With ayaka platforms and carved panels"),
      B("Amphitheatre", "stadium", 250, "Roman-style theatre on the hillside"),
      B("Monasteries", "monastery", 250, "Several vihāras along the valley"),
    ],
  },
  {
    id: "arikamedu", name: "Arikamedu", also: ["Arikamēṭu", "Poduke"], group: "south-asia", kind: "port",
    lat: 11.92, lon: 79.83, from: -300, to: 200, polity: "Chola · Roman trade", modern: "Puducherry, India",
    summary: "Coromandel port where Roman amphorae and Arretine ware mark the monsoon trade with the Mediterranean.",
    wiki: "Arikamedu",
    buildings: [
      B("Warehouse", "granary", -100, "Brick storehouse beside the river"),
      B("Dyeing vats", "workshop", -100, "Brick tanks for textile dyeing"),
      B("Wharf", "harbour", -100, "Landing on the Ariyankuppam backwater"),
    ],
  },
  {
    id: "anuradhapura", name: "Anuradhapura", also: ["Anurādhapura"], group: "south-asia", kind: "capital",
    lat: 8.35, lon: 80.40, from: -400, to: 1015, polity: "Sri Lankan kingdoms", modern: "North Central Province, Sri Lanka",
    summary: "Island capital for a thousand years, its three great monasteries and brick dagobas among the largest structures of the ancient world.",
    wiki: "Anuradhapura",
    buildings: [
      B("Ruwanwelisaya", "stupa", -140, "103 m dagoba of Dutugemunu"),
      B("Thuparamaya", "stupa", -249, "Earliest stupa of the island, built for the collarbone relic"),
      B("Mirisawetiya", "stupa", -161, "Stupa of Dutugemunu, its drum encased in later brick"),
      B("Lankarama", "stupa", -100, "Stupa inside a circular railed enclosure"),
      B("Jetavanarama", "stupa", 300, "Originally over 120 m tall"),
      B("Abhayagiri", "monastery", -100, "Monastic complex of 5,000 monks"),
      B("Sri Maha Bodhi", "monument", -245, "Oldest historically dated tree in the world"),
      B("Brazen Palace", "palace", -160, "Nine-storey monastic residence"),
    ],
  },
  {
    id: "sigiriya", name: "Sigiriya", also: ["Sīgiriya", "Sinhagiri"], group: "south-asia", kind: "fortress",
    lat: 7.95, lon: 80.76, from: 477, to: 500, polity: "Sri Lankan kingdoms", modern: "Matale, Sri Lanka",
    summary: "Palace built on a 200 m granite pillar by Kassapa I, with water gardens and frescoes in a sheltered rock pocket.",
    wiki: "Sigiriya",
    buildings: [
      B("Rock-top palace", "palace", 477, "Royal terrace on the summit"),
      B("Water gardens", "garden", 477, "Symmetrical pools and conduits"),
      B("Mirror wall", "wall", 477, "Glazed wall with visitor graffiti"),
      B("Sigiriya frescoes", "sculpture", 477, "Celestial maidens in the western pocket"),
    ],
  },
  {
    id: "mahabalipuram", name: "Mahabalipuram", also: ["Māmallapuram", "Mamallapuram"], group: "south-asia", kind: "port",
    lat: 12.62, lon: 80.19, from: 600, to: 800, polity: "Pallava", modern: "Tamil Nadu, India",
    summary: "Pallava harbour town of granite monoliths, where South Indian temple architecture was worked out in stone.",
    wiki: "Mahabalipuram",
    buildings: [
      B("Shore Temple", "temple", 700, "Structural temple above the Bay of Bengal"),
      B("Pancha Rathas", "temple", 650, "Five monolithic temple models"),
      B("Descent of the Ganges", "sculpture", 650, "Open-air rock relief"),
    ],
  },
  {
    id: "badami", name: "Badami", also: ["Vātāpi"], group: "south-asia", kind: "capital",
    lat: 15.92, lon: 75.68, from: 543, to: 800, polity: "Chalukya", modern: "Karnataka, India",
    summary: "Chalukya capital in a red sandstone gorge, with rock-cut halls that set the vocabulary of Dravidian temple building.",
    wiki: "Badami",
    buildings: [
      B("Cave temples", "cave", 578, "Four rock-cut halls, three Brahmanical and one Jain"),
      B("Agastya lake", "reservoir", 600, "Tank below the sandstone cliffs"),
      B("Badami fort", "fort", 600, "Hilltop citadel above the caves"),
    ],
  },
  {
    id: "ajanta", name: "Ajanta", also: ["Ajaṇṭā"], group: "south-asia", kind: "sanctuary",
    lat: 20.55, lon: 75.70, from: -200, to: 650, polity: "Satavahana · Vakataka", modern: "Maharashtra, India",
    summary: "Thirty rock-cut Buddhist halls in a horsehoe gorge, with the finest surviving ancient Indian painting.",
    wiki: "Ajanta Caves",
    buildings: [
      B("Cave 1", "cave", 450, "Mahajanaka jataka paintings"),
      B("Cave 16", "cave", 475, "With the 'dying princess' and Sundari"),
      B("Cave 19", "cave", 475, "Chaitya hall with a standing Buddha"),
      B("Cave 26", "cave", 470, "Mahaparinirvana reclining Buddha"),
    ],
  },
  {
    id: "ellora", name: "Ellora", also: ["Elurā", "Verul"], group: "south-asia", kind: "sanctuary",
    lat: 20.03, lon: 75.18, from: 600, to: 800, polity: "Rashtrakuta", modern: "Maharashtra, India",
    summary: "Basalt scarp with Buddhist, Hindu and Jain caves, including a temple carved downward from the living rock.",
    wiki: "Ellora Caves",
    buildings: [
      B("Kailasa temple", "temple", 756, "Monolithic temple cut into the cliff"),
      B("Buddhist caves", "cave", 650, "Cave 5's great refectory hall"),
      B("Dashavatara", "cave", 700, "Vishnu's avatars in relief"),
    ],
  },
  {
    id: "nalanda", name: "Nalanda", also: ["Nālandā"], group: "south-asia", kind: "monastery",
    lat: 25.14, lon: 85.44, from: 400, to: 800, polity: "Gupta · Pala", modern: "Bihar, India",
    summary: "The great monastic university of eastern India, drawing students from China, Korea and Central Asia.",
    wiki: "Nalanda",
    buildings: [
      B("Monastic rows", "monastery", 450, "Eight compounds of cells around courtyards"),
      B("Sariputta stupa", "stupa", 500, "Votive stupa with terracotta panels"),
      B("Library", "library", 500, "The Dharmaganja, said to be nine storeys"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * East Asia
   * ---------------------------------------------------------------- */
  {
    id: "anyang", name: "Anyang", also: ["Yinxu", "Yin"], group: "east-asia", kind: "capital",
    lat: 36.13, lon: 114.31, from: -1300, to: -1046, polity: "Shang", modern: "Henan, China",
    summary: "Last capital of the Shang dynasty, where oracle bones and bronze castings document the earliest Chinese writing.",
    wiki: "Yinxu",
    buildings: [
      B("Palace-temple complex", "palace", -1300, "Fifty-three rammed-earth foundations"),
      B("Royal tombs", "tomb", -1250, "Cross-shaped pits with chariot burials"),
      B("Oracle bone pit", "archive", -1200, "17,000 inscribed turtle shells and bones"),
      B("Bronze foundry", "workshop", -1300, "Casting pits south of the palace"),
    ],
  },
  {
    id: "erlitou", name: "Erlitou", also: ["Èrlǐtóu"], group: "east-asia", kind: "capital",
    lat: 34.70, lon: 112.68, from: -1900, to: -1500, polity: "Erlitou (Xia?)", modern: "Henan, China",
    summary: "The largest early Bronze Age site in China, with a palace complex and the earliest ritual bronze vessels.",
    wiki: "Erlitou culture",
    buildings: [
      B("Palace complex", "palace", -1800, "Rammed-earth courtyard compound"),
      B("Bronze foundry", "workshop", -1750, "Cast piece-mould workshops"),
      B("Turquoise workshop", "workshop", -1750, "Inlaid dragon plaques"),
    ],
  },
  {
    id: "liangzhu", name: "Liangzhu", also: ["Liángzhǔ"], group: "east-asia", kind: "settlement",
    lat: 30.40, lon: 119.98, from: -3300, to: -2300, polity: "Liangzhu culture", modern: "Zhejiang, China",
    summary: "Neolithic jade-working chiefdom of the lower Yangtze, with altars, elite tombs and a vast hydraulic system.",
    wiki: "Liangzhu culture",
    buildings: [
      B("Altar", "sanctuary", -3000, "Rammed-earth platform at Mojiaoshan"),
      B("Elite tombs", "tomb", -3000, "Burials with cong and bi jades"),
      B("Water management system", "canal", -3000, "Dams and levees north of the city"),
    ],
  },
  {
    id: "sanxingdui", name: "Sanxingdui", also: ["Sānxīngduī"], group: "east-asia", kind: "city",
    lat: 30.99, lon: 104.20, from: -1200, to: -1000, polity: "Shu", modern: "Sichuan, China",
    summary: "Bronze Age Shu capital whose sacrificial pits held surreal bronze masks, trees and elephant tusks.",
    wiki: "Sanxingdui",
    buildings: [
      B("Sacrificial pits", "sanctuary", -1200, "Two pits of bronze, jade and ivory"),
      B("Bronze masks", "sculpture", -1200, "Oversized heads with protruding eyes"),
      B("City walls", "wall", -1300, "Rammed-earth circuit with a river-moat"),
    ],
  },
  {
    id: "changan", name: "Chang'an", also: ["Xi'an", "Cháng'ān"], group: "east-asia", kind: "capital",
    lat: 34.27, lon: 108.94, from: -200, to: 1600, polity: "Han · Tang", modern: "Xi'an, China",
    summary: "Imperial capital of the Han and Tang, the eastern terminus of the Silk Road and the largest city on earth in the eighth century.",
    wiki: "Chang'an",
    buildings: [
      B("Weiyang Palace", "palace", -200, "Han imperial palace complex"),
      B("Han city walls", "wall", -200, "25 km of rammed earth"),
      B("Daming Palace", "palace", 634, "Tang palace with the Hanyuan hall"),
      B("Epang Palace", "palace", -212, "Qin terrace, unfinished and burnt"),
      B("Terracotta Army", "sculpture", -210, "Pit of painted clay soldiers at Lintong"),
    ],
  },
  {
    id: "luoyang", name: "Luoyang", also: ["Luòyáng"], group: "east-asia", kind: "capital",
    lat: 34.62, lon: 112.45, from: -1046, to: 800, polity: "Zhou · Han · Wei", modern: "Henan, China",
    summary: "Eastern Zhou capital and later the Han and Wei court, with the Buddhist cave shrines of Longmen in its gorge.",
    wiki: "Luoyang",
    buildings: [
      B("Wangcheng", "palace", -1046, "Zhou royal city"),
      B("White Horse Temple", "temple", 68, "First Buddhist temple in China"),
      B("Han city walls", "wall", -25, "Eastern Han capital circuit"),
      B("Longmen caves", "cave", 493, "Thousands of Buddhist carvings in limestone"),
    ],
  },
  {
    id: "linzi", name: "Linzi", also: ["Línzī"], group: "east-asia", kind: "capital",
    lat: 36.83, lon: 118.31, from: -800, to: -221, polity: "Qi", modern: "Shandong, China",
    summary: "Capital of Qi and the richest city of the Warring States, with a great rammed-earth wall and a palace platform.",
    wiki: "Linzi",
    buildings: [
      B("City walls", "wall", -700, "14 km rammed-earth circuit"),
      B("Palace platform", "palace", -600, "Huan Gong Tai terrace"),
      B("Bronze foundry", "workshop", -600, "State workshop inside the city"),
    ],
  },
  {
    id: "qufu", name: "Qufu", also: ["Qūfù"], group: "east-asia", kind: "city",
    lat: 35.60, lon: 116.99, from: -500, to: 800, polity: "Lu · Han", modern: "Shandong, China",
    summary: "Capital of the state of Lu and birthplace of Confucius, developed into a shrine city around his house.",
    wiki: "Qufu",
    buildings: [
      B("Temple of Confucius", "temple", -478, "Founded in the master's house"),
      B("Confucius tomb", "tomb", -479, "In the Kong family cemetery"),
      B("Ducal palace", "palace", -500, "Lu royal enclosure"),
    ],
  },
  {
    id: "loulan", name: "Loulan", also: ["Kroraina", "Lóulán"], group: "east-asia", kind: "city",
    lat: 40.53, lon: 89.87, from: -200, to: 400, polity: "Shanshan", modern: "Lop Nur, Xinjiang, China",
    summary: "Oasis garrison on the Silk Road's southern route, abandoned as the Lop Nur waters shifted.",
    wiki: "Loulan",
    buildings: [
      B("Mudbrick walls", "wall", -200, "Square fortified town"),
      B("Buddhist stupa", "stupa", 200, "Stupa outside the walls"),
      B("Timber houses", "house", -100, "Poplar-beam dwellings"),
    ],
  },
  {
    id: "dunhuang", name: "Dunhuang", also: ["Dūnhuáng"], group: "east-asia", kind: "city",
    lat: 40.14, lon: 94.66, from: -100, to: 800, polity: "Han · Tang", modern: "Gansu, China",
    summary: "Frontier commandery where the Silk Road split, and guardian of the Mogao cave temples.",
    wiki: "Dunhuang",
    buildings: [
      B("Mogao caves", "cave", 366, "Hundreds of painted Buddhist caves"),
      B("Yumen Pass", "gate", -100, "Jade Gate of the Han frontier"),
      B("City walls", "wall", -100, "Han and Tang ramparts"),
    ],
  },
  {
    id: "gyeongju", name: "Gyeongju", also: ["Silla capital", "Geumseong"], group: "east-asia", kind: "capital",
    lat: 35.84, lon: 129.21, from: -57, to: 800, polity: "Silla", modern: "North Gyeongsang, South Korea",
    summary: "Capital of Silla for a thousand years, a city of royal tumuli, palace ponds and the earliest stone pagodas.",
    wiki: "Gyeongju",
    buildings: [
      B("Wolseong palace", "palace", -57, "Moated royal compound"),
      B("Cheomseongdae", "observatory", 632, "Oldest surviving astronomical observatory"),
      B("Hwangnyongsa", "temple", 553, "Temple with a 80 m nine-storey pagoda"),
      B("Bulguksa", "temple", 751, "Temple of the Buddha land"),
      B("Seokguram", "cave", 774, "Granite grotto with a seated Buddha"),
    ],
  },
  {
    id: "asuka", name: "Asuka", also: ["Fujiwara-kyō", "Asuka-kyō"], group: "east-asia", kind: "capital",
    lat: 34.50, lon: 135.81, from: 500, to: 700, polity: "Yamato", modern: "Nara, Japan",
    summary: "Early Japanese court region where Buddhism arrived and the first Chinese-style capitals were laid out.",
    wiki: "Asuka, Nara",
    buildings: [
      B("Asukadera", "temple", 588, "First full Buddhist temple in Japan"),
      B("Fujiwara-kyo", "palace", 694, "First grid-planned capital"),
      B("Takamatsuzuka kofun", "tomb", 700, "Painted tomb chamber"),
    ],
  },
  {
    id: "yoshinogari", name: "Yoshinogari", also: ["Yoshinogari"], group: "east-asia", kind: "settlement",
    lat: 33.32, lon: 130.39, from: -300, to: 300, polity: "Yayoi", modern: "Saga, Japan",
    summary: "Large moated Yayoi settlement with watchtowers and raised storehouses, a window on early wet-rice society.",
    wiki: "Yoshinogari site",
    buildings: [
      B("Moated precinct", "wall", -100, "Double ditch and timber fence"),
      B("Watchtowers", "tower", -100, "Raised lookouts over the northern enclosure"),
      B("Burial jars", "cemetery", 0, "Kamekan jar burials"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Southeast Asia
   * ---------------------------------------------------------------- */
  {
    id: "oc-eo", name: "Óc Eo", also: ["Oc Eo", "Funan"], group: "southeast-asia", kind: "port",
    lat: 10.24, lon: 105.00, from: 0, to: 700, polity: "Funan", modern: "An Giang, Vietnam",
    summary: "Mekong delta port of the Funan polity, trading with India and Rome along the maritime Silk Road.",
    wiki: "Óc Eo",
    buildings: [
      B("Canal network", "canal", 100, "Grid of waterways to the Gulf"),
      B("Brick temple", "temple", 200, "Hindu sanctuary in the delta"),
      B("Port and workshops", "harbour", 100, "Wharves, kilns and bead workshops"),
    ],
  },
  {
    id: "sri-ksetra", name: "Sri Ksetra", also: ["Thayekhittaya", "Pyu"], group: "southeast-asia", kind: "capital",
    lat: 18.80, lon: 95.29, from: 300, to: 800, polity: "Pyu", modern: "Pyay, Myanmar",
    summary: "Pyu walled capital on the Irrawaddy, the earliest urban Buddhist centre of Myanmar.",
    wiki: "Sri Ksetra",
    buildings: [
      B("Bawbawgyi stupa", "stupa", 600, "Cylindrical brick stupa"),
      B("City walls", "wall", 400, "Curved brick circuit with a moat"),
      B("Palace site", "palace", 400, "Royal enclosure inside the walls"),
      B("Relic stupas", "stupa", 500, "Pyu-period stupa group"),
    ],
  },
  {
    id: "my-son", name: "My Son", also: ["Mỹ Sơn"], group: "southeast-asia", kind: "sanctuary",
    lat: 15.76, lon: 108.12, from: 400, to: 800, polity: "Champa", modern: "Quang Nam, Vietnam",
    summary: "Cham sanctuary of brick towers in a jungle valley, dedicated to Shiva and the kings of Champa.",
    wiki: "Mỹ Sơn",
    buildings: [
      B("Brick tower temples", "temple", 400, "Shaiva kalan towers"),
      B("Bhadreshvara sanctuary", "sanctuary", 400, "Founding Shiva shrine"),
      B("Stele inscriptions", "inscription", 500, "Sanskrit records of royal foundations"),
    ],
  },
  {
    id: "co-loa", name: "Co Loa", also: ["Cổ Loa"], group: "southeast-asia", kind: "fortress",
    lat: 21.11, lon: 105.87, from: -300, to: 100, polity: "Âu Lạc", modern: "Hanoi, Vietnam",
    summary: "Spiral-walled citadel attributed to the legendary An Duong Vuong, the earliest large fortification in Vietnam.",
    wiki: "Cổ Loa Citadel",
    buildings: [
      B("Spiral ramparts", "wall", -250, "Three concentric earthen walls"),
      B("Outer moat", "canal", -250, "Water-filled ditch around the citadel"),
      B("Bronze workshops", "workshop", -200, "Casting of Dong Son drums"),
    ],
  },
  {
    id: "ban-chiang", name: "Ban Chiang", also: ["Ban Chiang"], group: "southeast-asia", kind: "settlement",
    lat: 17.41, lon: 103.24, from: -1500, to: 300, polity: "Ban Chiang culture", modern: "Udon Thani, Thailand",
    summary: "Prehistoric farming village whose painted pottery and early bronzes reshaped the chronology of Southeast Asia.",
    wiki: "Ban Chiang",
    buildings: [
      B("Burial ground", "cemetery", -1000, "Graves with painted pots and bronze bangles"),
      B("Kilns and workshops", "workshop", -500, "Pottery firing areas"),
    ],
  },

  /* ---------------------------------------------------------------- *
   * Americas
   * ---------------------------------------------------------------- */
  {
    id: "caral", name: "Caral", also: ["Caral-Supe"], group: "americas", kind: "city",
    lat: -10.89, lon: -77.52, from: -3000, to: -1800, polity: "Norte Chico", modern: "Lima region, Peru",
    summary: "The oldest known city in the Americas, a complex of platform mounds and sunken plazas in a coastal desert valley.",
    wiki: "Caral",
    buildings: [
      B("Pyramid of the Amphitheatre", "pyramid", -2600, "Platform mound with a circular court"),
      B("Main plaza", "plaza", -2600, "Sunken ceremonial court"),
      B("Residential sector", "house", -2600, "Stone and mud dwellings"),
      B("Pyramid of the Huanca", "pyramid", -2500, "Smaller platform mound"),
    ],
  },
  {
    id: "chavin", name: "Chavín de Huántar", also: ["Chavín"], group: "americas", kind: "sanctuary",
    lat: -9.59, lon: -77.18, from: -900, to: -200, polity: "Chavín culture", modern: "Ancash, Peru",
    summary: "Andean pilgrimage centre whose temple galleries and carved deities spread a shared religious style across the highlands.",
    wiki: "Chavín de Huántar",
    buildings: [
      B("Old Temple", "temple", -900, "U-shaped platform with the Lanzón gallery"),
      B("Lanzón", "sculpture", -800, "4.5 m granite deity in a cruciform gallery"),
      B("New Temple", "temple", -500, "With the Tenon Heads and the Raimondi Stela"),
      B("Circular plaza", "plaza", -700, "Sunken court below the temple"),
    ],
  },
  {
    id: "moche", name: "Moche", also: ["Moche", "Huacas del Sol y de la Luna"], group: "americas", kind: "city",
    lat: -8.11, lon: -79.02, from: 100, to: 700, polity: "Moche", modern: "La Libertad, Peru",
    summary: "Capital of the Moche state on the north coast, its two great adobe pyramids dominating an irrigated valley.",
    wiki: "Moche (culture)",
    buildings: [
      B("Huaca del Sol", "pyramid", 100, "Largest adobe structure in the Americas"),
      B("Huaca de la Luna", "pyramid", 100, "With painted warrior and deity murals"),
      B("Urban grid", "house", 200, "Craft quarters between the pyramids"),
      B("Irrigation canals", "canal", 100, "Valley-wide water system"),
    ],
  },
  {
    id: "tiwanaku", name: "Tiwanaku", also: ["Tiahuanaco"], group: "americas", kind: "capital",
    lat: -16.55, lon: -68.67, from: 500, to: 800, polity: "Tiwanaku", modern: "La Paz, Bolivia",
    summary: "High-altitude Andean capital near Lake Titicaca, its megalithic gateways and terraced pyramid built without mortar.",
    wiki: "Tiwanaku",
    buildings: [
      B("Akapana", "pyramid", 600, "Stepped platform mound with a sunken court"),
      B("Pumapunku", "temple", 650, "Platform with precision-cut megaliths"),
      B("Kalasasaya", "plaza", 500, "Raised court with the Gate of the Sun"),
      B("Gate of the Sun", "monument", 600, "Monolithic arch with a carved calendar god"),
    ],
  },
  {
    id: "teotihuacan", name: "Teotihuacan", also: ["Teōtīhuacān"], group: "americas", kind: "capital",
    lat: 19.69, lon: -98.84, from: -100, to: 600, polity: "Teotihuacan", modern: "State of Mexico, Mexico",
    summary: "Planned metropolis of the Mexican basin, the largest city of the pre-Columbian Americas, with a grid aligned to the stars.",
    wiki: "Teotihuacan",
    buildings: [
      B("Pyramid of the Sun", "pyramid", 100, "65 m over a cave and platform"),
      B("Pyramid of the Moon", "pyramid", 150, "At the head of the Avenue of the Dead"),
      B("Avenue of the Dead", "road", 100, "2 km ceremonial axis"),
      B("Ciudadela", "citadel", 200, "Compound with the Feathered Serpent temple"),
      B("Apartment compounds", "house", 200, "Walled multi-family residences"),
    ],
  },
  {
    id: "monte-alban", name: "Monte Albán", also: ["Monte Albán"], group: "americas", kind: "capital",
    lat: 17.04, lon: -96.77, from: -500, to: 800, polity: "Zapotec", modern: "Oaxaca, Mexico",
    summary: "Zapotec capital levelled on a mountain ridge, with the Danzantes reliefs and a plaza that reorganised the valley below.",
    wiki: "Monte Albán",
    buildings: [
      B("Main Plaza", "plaza", -400, "300 m levelled platform"),
      B("Danzantes", "sculpture", -500, "Carved slabs of sacrificed captives"),
      B("Observatory", "observatory", -100, "Five-cornered building aligned to Capella"),
      B("Ballcourt", "stadium", -100, "I-shaped court beside the plaza"),
    ],
  },
  {
    id: "tikal", name: "Tikal", also: ["Yax Mutal"], group: "americas", kind: "capital",
    lat: 17.22, lon: -89.62, from: -400, to: 800, polity: "Maya", modern: "Petén, Guatemala",
    summary: "Great Maya city of the Petén rainforest, its temple-pyramids rising above the canopy and its dynasty recorded on stelae.",
    wiki: "Tikal",
    buildings: [
      B("Temple I", "pyramid", 732, "Tomb of Jasaw Chan K'awiil I"),
      B("Temple IV", "pyramid", 741, "70 m, the tallest pre-Columbian building"),
      B("North Acropolis", "palace", -300, "Royal tombs and shrines"),
      B("Great Plaza", "plaza", -300, "Ceremonial centre between the temples"),
      B("Ballcourts", "stadium", 700, "Three courts in the city core"),
    ],
  },
  {
    id: "palenque", name: "Palenque", also: ["Lakamha", "Bàak'"], group: "americas", kind: "capital",
    lat: 17.48, lon: -92.05, from: 200, to: 800, polity: "Maya", modern: "Chiapas, Mexico",
    summary: "Maya court of Pakal the Great, its stucco reliefs and roof-combs among the finest of Classic Maya architecture.",
    wiki: "Palenque",
    buildings: [
      B("Temple of the Inscriptions", "pyramid", 683, "Pakal's tomb and long glyphic text"),
      B("The Palace", "palace", 650, "Vaulted complex with a four-storey tower"),
      B("Temple of the Cross", "temple", 690, "Triad of temples on a stepped base"),
      B("Aqueduct", "aqueduct", 600, "Vaulted channel through the site"),
    ],
  },
  {
    id: "copan", name: "Copán", also: ["Oxwitik"], group: "americas", kind: "capital",
    lat: 14.84, lon: -89.14, from: 400, to: 800, polity: "Maya", modern: "Copán Ruinas, Honduras",
    summary: "Southern Maya capital celebrated for its portrait stelae and the longest hieroglyphic text in the Maya world.",
    wiki: "Copán",
    buildings: [
      B("Hieroglyphic Stairway", "monument", 755, "63 steps with 2,200 glyph blocks"),
      B("Acropolis", "palace", 600, "Royal complex with the Rosalila temple beneath"),
      B("Ballcourt", "stadium", 700, "Marker with the date of a famous match"),
      B("Las Sepulturas", "house", 700, "Elite residential compound"),
    ],
  },
  {
    id: "el-mirador", name: "El Mirador", also: ["El Mirador"], group: "americas", kind: "city",
    lat: 17.75, lon: -89.92, from: -300, to: 100, polity: "Maya (preclassic)", modern: "Petén, Guatemala",
    summary: "Preclassic Maya giant whose La Danta pyramid is among the largest structures by volume ever built.",
    wiki: "El Mirador",
    buildings: [
      B("La Danta", "pyramid", -300, "70 m complex, ~2.8 million m³ of fill"),
      B("El Tigre", "pyramid", -300, "Triadic pyramid west of the plaza"),
      B("Sacbe causeways", "road", -200, "Raised white roads linking the city"),
    ],
  },
  {
    id: "chichen-itza", name: "Chichén Itzá", also: ["Chichén Itzá"], group: "americas", kind: "city",
    lat: 20.68, lon: -88.57, from: 600, to: 800, polity: "Maya · Toltec", modern: "Yucatán, Mexico",
    summary: "Terminal Classic city of the northern Yucatán, its pyramid of Kukulcan built to mark the equinox.",
    wiki: "Chichén Itzá",
    buildings: [
      B("El Castillo", "pyramid", 800, "365 steps and a serpent shadow at equinox"),
      B("Great Ballcourt", "stadium", 800, "168 m court with temple of the Jaguars"),
      B("Temple of the Warriors", "temple", 800, "Colonnade and chacmool"),
      B("Sacred cenote", "well", 600, "Sinkhole used for offerings"),
    ],
  },
  {
    id: "cahokia", name: "Cahokia", also: ["Cahokia Mounds"], group: "americas", kind: "city",
    lat: 38.66, lon: -90.06, from: 600, to: 800, polity: "Mississippian", modern: "Illinois, USA",
    summary: "Largest pre-Columbian city north of Mexico, its earthen Monk's Mound and plaza the centre of a wide trading world.",
    wiki: "Cahokia",
    buildings: [
      B("Monk's Mound", "pyramid", 900, "30 m earthen platform, largest in the Americas"),
      B("Grand Plaza", "plaza", 900, "40 ha levelled ceremonial square"),
      B("Woodhenge", "observatory", 900, "Circle of posts marking solstices"),
      B("Stockade", "wall", 1050, "Timber palisade around the centre"),
    ],
  },
  {
    id: "poverty-point", name: "Poverty Point", also: ["Poverty Point"], group: "americas", kind: "earthwork",
    lat: 32.63, lon: -91.41, from: -1700, to: -1100, polity: "Poverty Point culture", modern: "Louisiana, USA",
    summary: "Archaic earthwork complex of concentric ridges and mounds built by hunter-gatherers in the lower Mississippi valley.",
    wiki: "Poverty Point",
    buildings: [
      B("Mound A", "earthwork", -1500, "22 m mound built in weeks"),
      B("Concentric ridges", "earthwork", -1500, "Six arcs of dwelling platforms"),
      B("Plaza", "plaza", -1500, "43 ha open central space"),
    ],
  },
  {
    id: "san-lorenzo", name: "San Lorenzo", also: ["San Lorenzo Tenochtitlán"], group: "americas", kind: "city",
    lat: 17.75, lon: -94.77, from: -1400, to: -900, polity: "Olmec", modern: "Veracruz, Mexico",
    summary: "Olmec centre on a raised plateau, the source of the colossal basalt heads and much of Olmec art.",
    wiki: "San Lorenzo Tenochtitlán",
    buildings: [
      B("Colossal heads", "sculpture", -1200, "Ten basalt portraits of rulers"),
      B("Plateau platform", "earthwork", -1200, "Artificial terrace above the floodplain"),
      B("Ridge mounds", "earthwork", -1200, "Long parallel mounds on the plateau"),
    ],
  },
  {
    id: "la-venta", name: "La Venta", also: ["La Venta"], group: "americas", kind: "sanctuary",
    lat: 18.10, lon: -94.04, from: -900, to: -400, polity: "Olmec", modern: "Tabasco, Mexico",
    summary: "Olmec ceremonial island in the mangrove swamps, with a conical pyramid, mosaic masks and basalt heads.",
    wiki: "La Venta",
    buildings: [
      B("Great Pyramid", "pyramid", -800, "Conical earth mound, 34 m"),
      B("Colossal heads", "sculpture", -800, "Four heads of Olmec rulers"),
      B("Mosaic masks", "monument", -800, "Serpentine pavements buried as offerings"),
      B("Offering caches", "treasury", -800, "Jade and magnetite deposits"),
    ],
  },

  /* ---------------- the Buddhist monument sites of South Asia ---------------- */
  {
    id: "bharhut", name: "Bharhut", also: ["Bharhut stupa"], group: "south-asia", kind: "sanctuary",
    lat: 24.45, lon: 80.85, from: -300, to: -100, polity: "Maurya · Shunga", modern: "Satna district, Madhya Pradesh",
    summary: "A lost stupa known almost entirely through its railing, whose carved medallions carry the earliest labelled jataka scenes in Indian art.",
    buildings: [
      B("Great Stupa", "stupa", -300, "Brick stupa, later enlarged, destroyed for its brick in the 19th century"),
      B("Carved railing", "monument", -150, "Sandstone posts, crossbars and coping, inscribed with donors' names"),
      B("Gateway", "gate", -150, "Entrance with yakshi and elephant carvings"),
      B("Monastery platform", "monastery", -200, "Vihara foundations beside the stupa"),
    ],
  },
  {
    id: "lumbini", name: "Lumbini", group: "south-asia", kind: "sanctuary",
    lat: 27.48, lon: 83.28, from: -300, to: 800, polity: "Maurya · Kushan · Gupta", modern: "Rupandehi, Nepal",
    summary: "The traditional birthplace of the Buddha, marked by an Ashokan pillar and a shrine that was rebuilt across a thousand years.",
    wiki: "Lumbini",
    buildings: [
      B("Ashoka pillar", "monument", -250, "Inscribed pillar recording the Buddha's birth here"),
      B("Maya Devi shrine", "temple", -200, "Successive brick shrines over the birth spot, the earliest Mauryan"),
      B("Stupa", "stupa", 200, "Stupa seen and described by Chinese pilgrims"),
      B("Monastic cells", "monastery", 200, "Viharas of the pilgrimage town"),
    ],
  },
  {
    id: "kushinagar", name: "Kushinagar", also: ["Kusinara"], group: "south-asia", kind: "sanctuary",
    lat: 26.74, lon: 83.89, from: -400, to: 800, polity: "Malla · Maurya · Gupta", modern: "Kushinagar, Uttar Pradesh",
    summary: "Where the Buddha died: the parinirvana stupa and a reclining figure that is the largest of its kind in India.",
    wiki: "Kushinagar",
    buildings: [
      B("Parinirvana stupa", "stupa", -300, "Stupa over the place of the Buddha's death"),
      B("Reclining Buddha", "sculpture", 400, "Six-metre figure carved in the Gupta period"),
      B("Rambhar stupa", "stupa", -200, "Second stupa of the monastic complex"),
      B("Vihara", "monastery", 300, "Monastery recorded by Faxian and Xuanzang"),
    ],
  },
  {
    id: "piprahwa", name: "Piprahwa", also: ["Kapilavastu"], group: "south-asia", kind: "sanctuary",
    lat: 27.45, lon: 83.13, from: -500, to: -200, polity: "Shakya · Maurya", modern: "Siddharthnagar, Uttar Pradesh",
    summary: "A stupa whose relic casket, inscribed by the Shakya clan, is the strongest claim for a burial of the Buddha's own community.",
    wiki: "Piprahwa",
    buildings: [
      B("Stupa", "stupa", -400, "Brick stupa with two earlier phases inside it"),
      B("Relic casket", "monument", -400, "Soapstone casket with gold and bone relics, inscribed by the Shakyas"),
      B("Monastery", "monastery", -300, "Small vihara beside the stupa"),
    ],
  },
  {
    id: "bairat", name: "Bairat", also: ["Viratnagar"], group: "south-asia", kind: "sanctuary",
    lat: 27.44, lon: 76.18, from: -300, to: -100, polity: "Maurya", modern: "Jaipur district, Rajasthan",
    summary: "A circular stupa with a colonnaded circumambulatory, beside a boulder carrying one of Ashoka's edicts to the Buddhist order.",
    wiki: "Bairat",
    buildings: [
      B("Circular stupa", "stupa", -250, "Stupa inside an ambulatory ring of pillars"),
      B("Ashokan edict", "inscription", -250, "Rock edict addressed to the samgha"),
      B("Monastery", "monastery", -250, "Cells built against the hillside"),
    ],
  },
  {
    id: "sankissa", name: "Sankissa", also: ["Sankasya"], group: "south-asia", kind: "sanctuary",
    lat: 27.33, lon: 79.28, from: -300, to: 500, polity: "Maurya · Gupta", modern: "Farrukhabad, Uttar Pradesh",
    summary: "The place of the Buddha's descent from the Trayastrimsa heaven, marked by a pillar whose elephant capital survives.",
    wiki: "Sankissa",
    buildings: [
      B("Ashoka pillar", "monument", -250, "Pillar with an elephant capital, the animal broken off"),
      B("Stupa", "stupa", -250, "Brick stupa on the traditional descent spot"),
      B("Monastery", "monastery", 300, "Gupta-period vihara foundations"),
    ],
  },
  {
    id: "kosambi", name: "Kosambi", also: ["Kaushambi"], group: "south-asia", kind: "sanctuary",
    lat: 25.34, lon: 81.39, from: -500, to: 600, polity: "Vatsa · Maurya · Gupta", modern: "Kaushambi, Uttar Pradesh",
    summary: "Capital of the Vatsa kingdom and home of the Ghoshitarama, one of the four monasteries where the Buddha is said to have taught.",
    wiki: "Kosambi",
    buildings: [
      B("Ghoshitarama", "monastery", -400, "Monastery of the Buddha's reputed discourses"),
      B("Stupa", "stupa", -300, "Stupa within the monastic enclosure"),
      B("Ashoka pillar", "monument", -250, "Edict pillar, only the stump survives"),
    ],
  },
  {
    id: "kesariya", name: "Kesariya", group: "south-asia", kind: "sanctuary",
    lat: 26.33, lon: 84.85, from: 200, to: 600, polity: "Licchavi · Gupta", modern: "East Champaran, Bihar",
    summary: "A brick stupa claimed as the tallest in the world at 104 m, marking the place where the Buddha gave his last sermon.",
    wiki: "Kesariya stupa",
    buildings: [
      B("Great stupa", "stupa", 200, "Six terraces of brick rising to a height of about 104 m"),
      B("Votive stupas", "stupa", 400, "Small stupas around the base"),
    ],
  },
  {
    id: "lauriya-nandangarh", name: "Lauriya Nandangarh", group: "south-asia", kind: "sanctuary",
    lat: 26.99, lon: 84.41, from: -300, to: 100, polity: "Maurya", modern: "West Champaran, Bihar",
    summary: "A polished Ashokan pillar with its lion capital intact stands beside a huge earthen stupa in three terraces.",
    wiki: "Lauriya Nandangarh",
    buildings: [
      B("Ashoka pillar", "monument", -250, "Polished sandstone column, lion capital in place"),
      B("Nandangarh stupa", "stupa", -300, "Earthen stupa 24 m high in three stepped terraces"),
    ],
  },
  {
    id: "deur-kothar", name: "Deur Kothar", group: "south-asia", kind: "sanctuary",
    lat: 24.15, lon: 81.85, from: -300, to: -100, polity: "Maurya · Shunga", modern: "Rewa district, Madhya Pradesh",
    summary: "A small stupa beside a crossroads with an Ashokan edict carved into the rock, on the route between Kaushambi and the Deccan.",
    wiki: "Deur Kothar",
    buildings: [
      B("Stupa", "stupa", -250, "Brick stupa on a low platform"),
      B("Ashokan edict", "inscription", -250, "Edict cut into a natural boulder"),
      B("Monastery", "monastery", -200, "Vihara of the small community"),
    ],
  },
  {
    id: "kanaganahalli", name: "Kanaganahalli", also: ["Sannati"], group: "south-asia", kind: "sanctuary",
    lat: 16.83, lon: 76.72, from: -200, to: 300, polity: "Satavahana", modern: "Kalaburagi, Karnataka",
    summary: "A Satavahana maha-stupa whose carved drum carries a labelled portrait of Ashoka — the only one known from antiquity.",
    wiki: "Kanaganahalli",
    buildings: [
      B("Maha-stupa", "stupa", -150, "Stupa with a carved limestone drum and a processional path"),
      B("Drum reliefs", "sculpture", -50, "Panels of jatakas and dynastic portraits, Ashoka among them"),
      B("Monastery", "monastery", 100, "Vihara beside the stupa"),
    ],
  },
  {
    id: "bhattiprolu", name: "Bhattiprolu", group: "south-asia", kind: "sanctuary",
    lat: 16.10, lon: 80.78, from: -300, to: 100, polity: "Satavahana", modern: "Bapatla, Andhra Pradesh",
    summary: "Its relic casket carries the earliest Brahmi inscription known from the Andhra coast, naming the merchant who gave it.",
    wiki: "Bhattiprolu",
    buildings: [
      B("Stupa", "stupa", -300, "Brick stupa holding three relic deposits"),
      B("Relic casket", "monument", -300, "Crystal casket inscribed in early Brahmi"),
      B("Votive stupas", "stupa", -100, "Small stupas around the drum"),
    ],
  },
  {
    id: "ghantasala", name: "Ghantasala", group: "south-asia", kind: "sanctuary",
    lat: 16.17, lon: 80.93, from: -200, to: 300, polity: "Satavahana", modern: "Krishna district, Andhra Pradesh",
    summary: "A stupa of the Amaravati school whose sculptured drum slabs were reused in the village temple and are still visible there.",
    wiki: "Ghantasala",
    buildings: [
      B("Stupa", "stupa", -200, "Brick stupa of the lower Krishna valley"),
      B("Drum slabs", "sculpture", -100, "Limestone panels carved with jatakas, reused locally"),
    ],
  },
  {
    id: "thotlakonda", name: "Thotlakonda", group: "south-asia", kind: "monastery",
    lat: 17.83, lon: 83.40, from: -200, to: 200, polity: "Satavahana", modern: "Visakhapatnam, Andhra Pradesh",
    summary: "A hilltop monastery above the Bay of Bengal whose refectory, cisterns and stupas served the coastal trade with Rome.",
    wiki: "Thotlakonda",
    buildings: [
      B("Maha-stupa", "stupa", -200, "Stupa on the plateau with a circular drum"),
      B("Votive stupas", "stupa", -100, "Rows of small stupas along the approach"),
      B("Monastery", "monastery", -150, "Viharas, refectory and rock-cut cisterns"),
    ],
  },
  {
    id: "guntupalli", name: "Guntupalli", group: "south-asia", kind: "sanctuary",
    lat: 17.05, lon: 81.05, from: -200, to: 300, polity: "Satavahana", modern: "West Godavari, Andhra Pradesh",
    summary: "A rock-cut circular chaitya hall with a stupa inside it, the earliest of its kind in the eastern Deccan.",
    wiki: "Guntupalli",
    buildings: [
      B("Rock-cut chaitya", "sanctuary", -200, "Circular hall cut into the hillside around a stupa"),
      B("Stupa", "stupa", -100, "Stupa with an inscribed relic chamber"),
      B("Viharas", "monastery", -100, "Cells cut beside the hall"),
    ],
  },
  {
    id: "jaggayyapeta", name: "Jaggayyapeta", group: "south-asia", kind: "sanctuary",
    lat: 16.89, lon: 80.10, from: -200, to: 300, polity: "Satavahana", modern: "NTR district, Andhra Pradesh",
    summary: "An Amaravati-school stupa whose carved slabs, including a famous wheel-of-law panel, are now in the Madras Museum.",
    wiki: "Jaggayyapeta",
    buildings: [
      B("Stupa", "stupa", -200, "Brick stupa with a limestone drum"),
      B("Sculptured slabs", "sculpture", -100, "Jataka and wheel panels removed to Chennai"),
    ],
  },
  {
    id: "mirpur-khas", name: "Mirpur Khas", group: "south-asia", kind: "sanctuary",
    lat: 25.53, lon: 69.02, from: -200, to: 400, polity: "Buddhist Sindh", modern: "Sindh, Pakistan",
    summary: "A brick stupa with a double staircase, the best-preserved monument of the Buddhist culture of the lower Indus.",
    wiki: "Mirpur Khas",
    buildings: [
      B("Stupa", "stupa", -100, "Brick stupa with two flights of steps up the drum"),
      B("Monastery", "monastery", 100, "Vihara foundations beside the stupa"),
    ],
  },
  {
    id: "sravasti", name: "Sravasti", also: ["Savatthi"], group: "south-asia", kind: "monastery",
    lat: 27.51, lon: 82.05, from: -500, to: 800, polity: "Kosala · Maurya · Gupta", modern: "Shravasti, Uttar Pradesh",
    summary: "Capital of Kosala and home of Jetavana, the monastery given to the Buddha by the banker Anathapindika, where he spent many rains retreats.",
    wiki: "Sravasti",
    buildings: [
      B("Jetavana", "monastery", -500, "The second monastery of the order, with cells, halls and wells"),
      B("Gandhakuti", "monastery", -450, "The Buddha's own cell at Jetavana"),
      B("Stupa", "stupa", -300, "Stupa inside the monastic enclosure"),
      B("Angulimala stupa", "stupa", -300, "Stupa named for the converted murderer"),
    ],
  },
  {
    id: "mihintale", name: "Mihintale", group: "south-asia", kind: "monastery",
    lat: 8.35, lon: 80.52, from: -200, to: 800, polity: "Anuradhapura", modern: "Anuradhapura district, Sri Lanka",
    summary: "The hill where Mahinda met King Devanampiya Tissa, the founding moment of Sri Lankan Buddhism, covered in stupas and monastic terraces.",
    wiki: "Mihintale",
    buildings: [
      B("Ambasthala stupa", "stupa", -200, "Stupa at the meeting place of monk and king"),
      B("Mahaseya stupa", "stupa", 100, "Large stupa on the summit terrace"),
      B("Monastery", "monastery", -150, "Terraced viharas and refectory"),
    ],
  },
  {
    id: "polonnaruwa", name: "Polonnaruwa", group: "south-asia", kind: "city",
    lat: 7.94, lon: 81.00, from: 600, to: 1300, polity: "Anuradhapura", modern: "North Central province, Sri Lanka",
    summary: "A secondary capital of the Anuradhapura kingdom before it eclipsed the old city, with stupas and monastic platforms of its own.",
    wiki: "Polonnaruwa",
    buildings: [
      B("Stupa", "stupa", 700, "Brick stupa of the early city"),
      B("Rankoth Vehera", "stupa", 1190, "Nissanka Malla's dagoba, 54 m high on a stepped base"),
      B("Kiri Vehera", "stupa", 1150, "Whitewashed stupa of the 12th-century city"),
      B("Monastery", "monastery", 700, "Vihara platforms around the city"),
    ],
  },
  {
    id: "kelaniya", name: "Kelaniya", group: "south-asia", kind: "sanctuary",
    lat: 6.96, lon: 79.92, from: -500, to: 800, polity: "Anuradhapura", modern: "Colombo district, Sri Lanka",
    summary: "A stupa said to mark the Buddha's visit to the island, rebuilt many times and still the centre of a great procession.",
    wiki: "Kelaniya",
    buildings: [
      B("Kelaniya stupa", "stupa", -300, "Stupa on the Kelani river"),
      B("Monastery", "monastery", 100, "Vihara attached to the shrine"),
    ],
  },
  {
    id: "paharpur", name: "Paharpur", also: ["Somapura Mahavihara"], group: "south-asia", kind: "monastery",
    lat: 25.03, lon: 88.98, from: 700, to: 800, polity: "Pala", modern: "Naogaon, Bangladesh",
    summary: "The largest monastery ever built in South Asia: a square of 177 cells around a cruciform temple, with rows of votive stupas in the court.",
    wiki: "Somapura Mahavihara",
    buildings: [
      B("Somapura Mahavihara", "monastery", 750, "Quadrangle of 177 cells round a central shrine"),
      B("Central shrine", "temple", 750, "Cruciform brick temple in three terraces"),
      B("Votive stupas", "stupa", 750, "Hundreds of small stupas built by pilgrims in the courtyard"),
    ],
  },
  {
    id: "vikramashila", name: "Vikramashila", group: "south-asia", kind: "monastery",
    lat: 25.32, lon: 87.28, from: 750, to: 800, polity: "Pala", modern: "Bhagalpur, Bihar",
    summary: "The Pala monastic university on the Ganges, second only to Nalanda, where Atisha taught before leaving for Tibet.",
    wiki: "Vikramashila",
    buildings: [
      B("Monastery", "monastery", 750, "Walled quadrangle of cells and halls"),
      B("Stupa", "stupa", 750, "Stupa at the centre of the court"),
      B("Library", "library", 780, "Temple library that held the monastery's manuscripts"),
    ],
  },
  {
    id: "mainamati", name: "Mainamati", also: ["Shalban Vihara"], group: "south-asia", kind: "monastery",
    lat: 23.48, lon: 91.10, from: 650, to: 800, polity: "Chandra · Deva", modern: "Cumilla, Bangladesh",
    summary: "A ridge of fifty Buddhist sites in the Meghna delta, whose cross-shaped shrines and votive stupas show Buddhism surviving into the 12th century.",
    wiki: "Mainamati",
    buildings: [
      B("Shalban Vihara", "monastery", 700, "Quadrangular monastery with 115 cells"),
      B("Votive stupas", "stupa", 700, "Rows of small stupas in the courtyard"),
      B("Cruciform shrine", "temple", 700, "Brick shrine at the centre of the vihara"),
    ],
  },

  /* ---------------- the Buddhist cities of Southeast Asia ---------------- */
  {
    id: "nakhon-pathom", name: "Nakhon Pathom", also: ["Phra Pathom Chedi"], group: "southeast-asia", kind: "city",
    lat: 13.82, lon: 100.06, from: 500, to: 800, polity: "Dvaravati", modern: "Nakhon Pathom, Thailand",
    summary: "The largest Dvaravati city, built round a stupa that has been enlarged ever since and is still the tallest in Thailand.",
    wiki: "Phra Pathom Chedi",
    buildings: [
      B("Phra Pathom Chedi", "stupa", 600, "Great stupa at the centre of the Mon city"),
      B("Votive stupas", "stupa", 600, "Small stupas and boundary stones round the base"),
      B("Monastery", "monastery", 550, "Vihara of the Dvaravati community"),
    ],
  },
  {
    id: "beikthano", name: "Beikthano", group: "southeast-asia", kind: "city",
    lat: 20.00, lon: 95.38, from: -200, to: 800, polity: "Pyu", modern: "Magway, Myanmar",
    summary: "The earliest walled Pyu city, with brick ramparts, stupas and cremation burials that show Indian religious ideas arriving with trade.",
    wiki: "Beikthano",
    buildings: [
      B("City wall", "wall", -100, "Brick rampart with gateways enclosing the site"),
      B("Stupa", "stupa", 100, "Brick stupa inside the walls"),
      B("Monastery", "monastery", 200, "Vihara of the Pyu community"),
    ],
  },
  {
    id: "thaton", name: "Thaton", group: "southeast-asia", kind: "city",
    lat: 16.92, lon: 97.37, from: 500, to: 800, polity: "Mon", modern: "Mon state, Myanmar",
    summary: "A Mon port kingdom credited in Burmese tradition with bringing the Buddhist scriptures to Pagan.",
    wiki: "Thaton",
    buildings: [
      B("Stupa", "stupa", 600, "Mon stupa above the town"),
      B("Monastery", "monastery", 600, "Vihara of the Mon community"),
    ],
  },
  {
    id: "borobudur", name: "Borobudur", group: "southeast-asia", kind: "sanctuary",
    lat: -7.61, lon: 110.20, from: 780, to: 800, polity: "Sailendra", modern: "Magelang, Java",
    summary: "A stepped stone mandala of nine terraces, with 72 perforated stupas on the upper rings and 2,700 carved panels on the walls below.",
    wiki: "Borobudur",
    buildings: [
      B("Borobudur", "stupa", 780, "Nine terraces of andesite, the summit inside a great bell stupa"),
      B("Perforated stupas", "stupa", 790, "72 latticed stupas on the three upper circular terraces"),
      B("Narrative galleries", "monument", 780, "Four kilometres of reliefs along the processional path"),
    ],
  },

  {
    id: "bagan", name: "Bagan", also: ["Pagan"], group: "southeast-asia", kind: "capital",
    lat: 21.17, lon: 94.86, from: 850, to: 1300, polity: "Pagan", modern: "Mandalay region, Myanmar",
    summary: "The plain of Pagan, where a thousand years of brick stupas and temples were built between the 9th and 13th centuries.",
    wiki: "Bagan",
    buildings: [
      B("Tharabha gate and walls", "wall", 1050, "Gate and rampart of the walled city"),
      B("Pitaka Taik", "library", 1057, "Library built to hold the Tipitaka"),
      B("Monastic complexes", "monastery", 1150, "Brick monasteries and ordination halls across the plain"),
    ],
  },
  {
    id: "shwedagon", name: "Shwedagon", group: "southeast-asia", kind: "sanctuary",
    lat: 16.80, lon: 96.15, from: 600, to: 1600, polity: "Mon · Burmese", modern: "Yangon, Myanmar",
    summary: "The great gilded stupa of the Mon and then the Burmese kings, rebuilt upward at every reign until it reached 99 m.",
    wiki: "Shwedagon Pagoda",
    buildings: [
      B("Shwedagon stupa", "stupa", 600, "Stupa said to enshrine relics of four Buddhas, encased and raised repeatedly"),
      B("Terrace shrines", "temple", 1400, "Shrines and pavilions around the base platform"),
    ],
  },
  {
    id: "plaosan", name: "Plaosan", group: "southeast-asia", kind: "sanctuary",
    lat: -7.66, lon: 110.24, from: 800, to: 930, polity: "Sailendra", modern: "Klaten, Java",
    summary: "Twin temple complexes north of Prambanan, ringed by rows of small stupas and stone guardians.",
    wiki: "Plaosan",
    buildings: [
      B("Plaosan Lor", "temple", 830, "Main temple with two tall subsidiary shrines"),
      B("Votive stupas", "stupa", 830, "Rows of small stupas on the subsidiary platforms"),
      B("Plaosan Kidul", "temple", 830, "The southern twin of the complex"),
    ],
  },
  {
    id: "muara-jambi", name: "Muara Jambi", group: "southeast-asia", kind: "city",
    lat: -1.60, lon: 103.58, from: 800, to: 1300, polity: "Malayu", modern: "Jambi, Sumatra",
    summary: "A riverine city of brick temples along the Batang Hari, the largest Buddhist site in Sumatra and a port of the maritime Silk Road.",
    wiki: "Muara Jambi",
    buildings: [
      B("Candi Gumpung", "temple", 900, "Brick temple in the middle of the complex"),
      B("Candi Tinggi", "temple", 900, "Temple with a processional platform"),
      B("Votive stupas", "stupa", 900, "Small brick stupas between the temples"),
      B("Canal network", "canal", 900, "Ditches and moats linking the temple compounds"),
    ],
  },

  {
    id: "old-kandahar", name: "Old Kandahar", also: ["Alexandria in Arachosia", "Kandahar", "Zor Shar"], group: "iran", kind: "city",
    lat: 31.602, lon: 65.659, from: -330, to: 1738, polity: "Achaemenid · Mauryan · Indo-Greek", modern: "Kandahar, Afghanistan",
    summary: "Chief city of Arachosia, where Ashoka had his edicts cut in Greek and Aramaic for the Greek and Iranian population of the Mauryan north-west.",
    wiki: "Old Kandahar",
    buildings: [
      B("Citadel", "citadel", -330, "Old city mound, on what may be an Achaemenid fortress"),
      B("Bilingual rock edict", "inscription", -260, "Ashoka's edict in Greek and Aramaic at Chehel Zina"),
      B("Greek edicts", "inscription", -250, "Major Rock Edicts in Greek on a limestone slab"),
    ],
  },

  /* ---------------- the Tarim and the desert road ---------------- */
  {
    id: "khotan", name: "Khotan", group: "east-asia", kind: "city",
    lat: 37.11, lon: 79.93, from: -200, to: 1300, polity: "Khotan", modern: "Hotan, Xinjiang",
    summary: "The great oasis of the southern Silk Road, Buddhist for a thousand years, where a stupa stood at the edge of the desert.",
    wiki: "Hotan",
    buildings: [
      B("Rawak stupa", "stupa", 300, "Stupa terrace lined with colossal stucco figures"),
      B("Monastery", "monastery", 300, "Vihara of the Khotanese community"),
      B("Silk workshops", "workshop", 200, "Sericulture the oasis was famous for"),
    ],
  },
  {
    id: "miran", name: "Miran", group: "east-asia", kind: "fort",
    lat: 39.20, lon: 88.90, from: -100, to: 400, polity: "Khotan · Shanshan", modern: "Ruoqiang, Xinjiang",
    summary: "A desert fort with a stupa inside it whose walls carried the earliest Buddhist paintings yet found in China, in a Gandharan style.",
    wiki: "Miran (China)",
    buildings: [
      B("Fort", "fort", -100, "Mud-brick fort on the southern Silk Road"),
      B("Stupa", "stupa", 100, "Stupa inside the fort"),
      B("Frescoed corridor", "monument", 200, "Wall paintings of the Buddha and his disciples"),
    ],
  },

  /* ---------------- relic stupas of the middle Ganges plain ---------------- */
  {
    id: "ramagrama", name: "Ramagrama", also: ["Rāmagrāma", "Ramgram"], group: "south-asia", kind: "sanctuary",
    lat: 27.498, lon: 83.681, from: -483, to: 500, polity: "Mauryan · Gupta", modern: "Nawalparasi, Nepal",
    summary: "The one relic stupa the kings of the eight shares are said never to have opened, still an unexcavated brick mound above the Gandak.",
    wiki: "Ramagrama stupa",
    buildings: [
      B("Ramagrama stupa", "stupa", -350, "Brick mound over the last undisturbed relic deposit"),
      B("Monastery", "monastery", -100, "Monastic remains around the mound"),
    ],
  },
  {
    id: "sujata-garh", name: "Sujata Garh", also: ["Sujātā Stupa", "Bakraur"], group: "south-asia", kind: "sanctuary",
    lat: 24.698, lon: 85.003, from: -300, to: 600, polity: "Mauryan · Gupta", modern: "Gaya, Bihar",
    summary: "Stupa across the river from Bodh Gaya, marking the village of Sujata, who fed the Buddha before his enlightenment.",
    wiki: "Sujata Stupa",
    buildings: [
      B("Sujata stupa", "stupa", -250, "Brick stupa with a moulded plinth"),
      B("Monastery", "monastery", 100, "Vihara of the pilgrimage site"),
    ],
  },
  {
    id: "giriyak", name: "Giriyak", group: "south-asia", kind: "sanctuary",
    lat: 25.025, lon: 85.513, from: -300, to: 500, polity: "Mauryan · Gupta", modern: "Nalanda, Bihar",
    summary: "Stupa on the hill between Rajgir and Nalanda, one of the monuments tradition ascribes to Ashoka on the road to Bodh Gaya.",
    wiki: "Giriyak",
    buildings: [
      B("Giriyak stupa", "stupa", -250, "Brick stupa on a hilltop terrace"),
      B("Monastery", "monastery", 300, "Later monastic remains beside it"),
    ],
  },
  {
    id: "nandangarh", name: "Nandangarh", group: "south-asia", kind: "sanctuary",
    lat: 26.987, lon: 84.394, from: -300, to: 300, polity: "Mauryan", modern: "Champaran, Bihar",
    summary: "Great earthen stupa mound behind an Ashokan pillar on the road north from Vaishali, long read as a royal tomb.",
    wiki: "Nandangarh stupa",
    buildings: [
      B("Nandangarh stupa", "stupa", -250, "Earthen mound about 25 m high over a brick core"),
      B("Ashokan pillar", "monument", -250, "Lauriya Nandangarh pillar standing beside the mound"),
    ],
  },
  {
    id: "chaukhandi", name: "Chaukhandi stupa", group: "south-asia", kind: "sanctuary",
    lat: 25.374, lon: 83.024, from: 400, to: 1600, polity: "Gupta · Mughal", modern: "Sarnath, Uttar Pradesh",
    summary: "Gupta stupa at Sarnath where the Buddha met his five former companions, later crowned with a Mughal pavilion.",
    wiki: "Chaukhandi Stupa",
    buildings: [
      B("Chaukhandi stupa", "stupa", 400, "Brick stupa of the Gupta period"),
      B("Octagonal pavilion", "monument", 1588, "Mughal tower raised over the mound"),
    ],
  },
  {
    id: "chaneti", name: "Chaneti stupa", group: "south-asia", kind: "sanctuary",
    lat: 30.167, lon: 77.341, from: -300, to: 300, polity: "Mauryan · Kushan", modern: "Yamunanagar, Haryana",
    summary: "Brick stupa mound near Sugh, on the old road between the Punjab and the Ganges plain.",
    wiki: "Chaneti Buddhist Stupa",
    buildings: [
      B("Chaneti stupa", "stupa", -250, "Brick stupa with a circular drum"),
    ],
  },
  {
    id: "thul-mir-rukan", name: "Thul Mir Rukan", group: "south-asia", kind: "sanctuary",
    lat: 26.454, lon: 68.107, from: 500, to: 800, polity: "Rai dynasty", modern: "Sanghar, Sindh",
    summary: "Brick stupa in the Sindh desert, among the last Buddhist monuments of the lower Indus before the Arab conquest.",
    wiki: "Thul Mir Rukan",
    buildings: [
      B("Thul Mir Rukan stupa", "stupa", 600, "Stupa with a fluted drum on a square base"),
    ],
  },
  {
    id: "salihundam", name: "Salihundam", group: "south-asia", kind: "sanctuary",
    lat: 18.334, lon: 84.044, from: -250, to: 1200, polity: "Satavahana · Eastern Ganga", modern: "Srikakulam, Andhra Pradesh",
    summary: "Hill above the Vamsadhara with stupas, chaitya halls and votive platforms built from the Mauryan period into the 12th century.",
    wiki: "Salihundam",
    buildings: [
      B("Mahastupa", "stupa", -200, "Great stupa on the summit"),
      B("Chaitya halls", "temple", -100, "Built and rock-cut shrines on the slope"),
      B("Votive stupas", "stupa", 200, "Rows of small stupas round the summit"),
    ],
  },
  {
    id: "boudhanath", name: "Boudhanath", also: ["Boudha", "Bodhnath"], group: "south-asia", kind: "sanctuary",
    lat: 27.721, lon: 85.362, from: 500, to: 1600, polity: "Licchavi · Malla", modern: "Kathmandu, Nepal",
    summary: "The largest stupa of the Kathmandu valley, a whitewashed dome with a painted pair of eyes, on the trade road to Tibet.",
    wiki: "Boudhanath",
    buildings: [
      B("Boudhanath stupa", "stupa", 500, "Dome with harmika and gilded spire"),
      B("Tibetan monasteries", "monastery", 1400, "Monastic courts round the base"),
    ],
  },
  {
    id: "charumati", name: "Charumati stupa", also: ["Chabahil"], group: "south-asia", kind: "sanctuary",
    lat: 27.716, lon: 85.346, from: 300, to: 800, polity: "Licchavi", modern: "Kathmandu, Nepal",
    summary: "Stupa at Chabahil said to have been built by Charumati, daughter of Ashoka, for the community she brought to the valley.",
    wiki: "Charumati Stupa",
    buildings: [
      B("Charumati stupa", "stupa", 300, "Brick stupa under later rebuilds"),
    ],
  },

  /* ---------------- the shrines of the south ---------------- */
  {
    id: "kataragama", name: "Kataragama", also: ["Kiri Vehera"], group: "south-asia", kind: "sanctuary",
    lat: 6.700, lon: 81.550, from: -300, to: 1600, polity: "Ruhuna", modern: "Monaragala, Sri Lanka",
    summary: "Pilgrimage town of the south where a Buddhist stupa and a Hindu god share one sacred ground.",
    wiki: "Kataragama",
    buildings: [
      B("Kiri Vehera", "stupa", -100, "Whitewashed stupa of the Ruhuna kings"),
      B("Maha Devale", "temple", 1400, "Hindu shrine beside the stupa"),
    ],
  },

  /* ---------------- the monuments of Pagan ---------------- */
  {
    id: "bagan-shwezigon", name: "Shwezigon", group: "southeast-asia", kind: "sanctuary",
    lat: 21.190, lon: 94.895, from: 1059, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The gilded stupa begun by Anawrahta and finished by Kyansittha, the model for the Burmese stupa thereafter.",
    wiki: "Shwezigon Pagoda",
    buildings: [
      B("Shwezigon stupa", "stupa", 1059, "Bell-shaped stupa on three terraces"),
      B("Terraces and shrines", "temple", 1088, "Glazed plaques of the Jataka round the base"),
    ],
  },
  {
    id: "bagan-ananda", name: "Ananda temple", group: "southeast-asia", kind: "sanctuary",
    lat: 21.171, lon: 94.868, from: 1090, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Kyansittha's cruciform temple, the best preserved of the great monuments of Pagan, with four standing Buddhas facing the axes.",
    wiki: "Ananda Temple",
    buildings: [
      B("Ananda temple", "temple", 1105, "Cruciform hall with four standing Buddhas"),
      B("Sikhara towers", "monument", 1105, "Curved towers over the central core"),
      B("Monastic enclosure", "monastery", 1100, "Cells and court north of the temple"),
    ],
  },
  {
    id: "bagan-thatbyinnyu", name: "Thatbyinnyu", group: "southeast-asia", kind: "sanctuary",
    lat: 21.169, lon: 94.863, from: 1144, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The tallest temple of Pagan, sixty metres of brick built in two storeys by Sithu I.",
    wiki: "Thatbyinnyu Temple",
    buildings: [
      B("Thatbyinnyu", "temple", 1150, "Two-storeyed temple, the tallest on the plain"),
      B("Monastery", "monastery", 1150, "Monastic court beside the temple"),
    ],
  },
  {
    id: "bagan-dhammayangyi", name: "Dhammayangyi", group: "southeast-asia", kind: "sanctuary",
    lat: 21.159, lon: 94.871, from: 1167, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The largest temple on the plain, begun by Narathu and left with its inner corridors bricked up.",
    wiki: "Dhammayangyi Temple",
    buildings: [
      B("Dhammayangyi", "temple", 1167, "Massive brick temple with four porches"),
      B("Bricked-up corridors", "monument", 1170, "Inner passages sealed after the founder's death"),
    ],
  },
  {
    id: "bagan-shwegugyi", name: "Shwegugyi", group: "southeast-asia", kind: "sanctuary",
    lat: 21.171, lon: 94.862, from: 1131, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Alaungsithu's small temple beside the palace site, its interior lit by pierced stone windows.",
    wiki: "Shwegugyi Temple",
    buildings: [
      B("Shwegugyi", "temple", 1131, "Single-storey temple on a high plinth"),
      B("Foundation inscription", "inscription", 1131, "Pali and Burmese text of Alaungsithu"),
    ],
  },
  {
    id: "bagan-gawdawpalin", name: "Gawdawpalin", group: "southeast-asia", kind: "sanctuary",
    lat: 21.170, lon: 94.857, from: 1174, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Two-storeyed temple begun by Narapatisithu and finished by Htilominlo, damaged in the 1975 earthquake.",
    wiki: "Gadawpalin Temple",
    buildings: [
      B("Gawdawpalin", "temple", 1174, "Tall two-storey temple facing the river"),
      B("Buddha images", "sculpture", 1200, "Seated and standing figures in the shrines"),
    ],
  },
  {
    id: "bagan-mahabodhi", name: "Mahabodhi (Bagan)", group: "southeast-asia", kind: "sanctuary",
    lat: 21.173, lon: 94.861, from: 1215, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Htilominlo's copy of the Mahabodhi at Bodh Gaya, a tall brick spire covered in glazed plaques of the Buddha's life.",
    wiki: "Mahabodhi Temple, Bagan",
    buildings: [
      B("Mahabodhi temple", "temple", 1215, "Spired temple in the Indian style"),
      B("Glazed plaques", "sculpture", 1215, "Hundreds of Jataka panels set into the walls"),
    ],
  },
  {
    id: "bagan-htilominlo", name: "Htilominlo", group: "southeast-asia", kind: "sanctuary",
    lat: 21.179, lon: 94.879, from: 1218, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The last of the great temples of Pagan, built by the king it is named after and still carrying its plaster reliefs.",
    wiki: "Htilominlo Temple",
    buildings: [
      B("Htilominlo", "temple", 1218, "Three-storey temple with four Buddha shrines"),
      B("Plaster reliefs", "sculpture", 1218, "Moulded figures on the porch walls"),
    ],
  },
  {
    id: "bagan-shwesandaw", name: "Shwesandaw", group: "southeast-asia", kind: "sanctuary",
    lat: 21.164, lon: 94.866, from: 1057, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Anawrahta's terraced stupa, its five receding platforms now the plain's best-known viewpoint.",
    wiki: "Shwesandaw Pagoda (Bagan)",
    buildings: [
      B("Shwesandaw stupa", "stupa", 1057, "Bell stupa on five square terraces"),
      B("Relic chamber", "monument", 1057, "Said to hold relics brought from Bago"),
    ],
  },
  {
    id: "bagan-mingalazedi", name: "Mingalazedi", group: "southeast-asia", kind: "sanctuary",
    lat: 21.161, lon: 94.858, from: 1277, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The last great stupa of Pagan, its terraces lined with glazed Jataka tiles, built under Narathihapate.",
    wiki: "Mingalazedi Pagoda",
    buildings: [
      B("Mingalazedi stupa", "stupa", 1277, "Stupa on three terraces, finished in 1284"),
      B("Glazed Jataka tiles", "sculpture", 1284, "Terracotta plaques on the terraces"),
    ],
  },
  {
    id: "bagan-dhammayazika", name: "Dhammayazika", group: "southeast-asia", kind: "sanctuary",
    lat: 21.145, lon: 94.883, from: 1196, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Pentagonal stupa of Narapatisithu east of the walled city, its five shrines holding five Buddhas.",
    wiki: "Dhammayazika Pagoda",
    buildings: [
      B("Dhammayazika stupa", "stupa", 1196, "Stupa on a five-sided terraced base"),
      B("Five shrines", "temple", 1196, "Gandhakuṭi chapels on the terraces"),
    ],
  },
  {
    id: "bagan-bupaya", name: "Bupaya", group: "southeast-asia", kind: "sanctuary",
    lat: 21.176, lon: 94.858, from: 850, to: 1300, polity: "Pyu · Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "The oldest stupa of Pagan, a gourd-shaped dome on the river bank, rebuilt after the 1975 earthquake.",
    wiki: "Bupaya Pagoda",
    buildings: [
      B("Bupaya stupa", "stupa", 850, "Bulbous stupa above the Irrawaddy"),
    ],
  },
  {
    id: "bagan-lawkananda", name: "Lawkananda", group: "southeast-asia", kind: "sanctuary",
    lat: 21.127, lon: 94.851, from: 1060, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Riverside stupa of Anawrahta south of the city, said to enshrine a copy of the tooth relic of Sri Lanka.",
    wiki: "Lawkananda Pagoda",
    buildings: [
      B("Lawkananda stupa", "stupa", 1060, "Gilded stupa on the bank of the Irrawaddy"),
    ],
  },
  {
    id: "bagan-abeyadana", name: "Abeyadana", group: "southeast-asia", kind: "sanctuary",
    lat: 21.149, lon: 94.858, from: 1090, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Temple of Kyansittha's queen, its inner corridor painted with scenes of the Buddha's life.",
    wiki: "Abeyadana Temple",
    buildings: [
      B("Abeyadana temple", "temple", 1090, "Small temple with a painted corridor"),
      B("Wall paintings", "monument", 1100, "Narrative murals of the life of the Buddha"),
    ],
  },
  {
    id: "bagan-nagayon", name: "Nagayon", group: "southeast-asia", kind: "sanctuary",
    lat: 21.148, lon: 94.859, from: 1090, to: 1300, polity: "Pagan", modern: "Bagan, Mandalay region, Myanmar",
    summary: "Kyansittha's temple of the naga, a double-shelled shrine whose vaulted corridor is painted with standing Buddhas.",
    buildings: [
      B("Nagayon temple", "temple", 1090, "Double-shelled temple with a vaulted corridor"),
      B("Painted corridor", "monument", 1090, "Murals of the Buddha's descent from the heavens"),
    ],
  },

  /* ---------------- the Pyu and Mon stupas of Burma ---------------- */
  {
    id: "bawbawgyi", name: "Bawbawgyi", also: ["Sri Ksetra"], group: "southeast-asia", kind: "sanctuary",
    lat: 18.786, lon: 95.286, from: 500, to: 900, polity: "Pyu", modern: "Pyi, Bago region, Myanmar",
    summary: "Cylindrical brick stupa at Sri Ksetra, the oldest form of stupa in Burma and the prototype of the later bell stupas.",
    wiki: "Bawbawgyi Pagoda",
    buildings: [
      B("Bawbawgyi stupa", "stupa", 600, "Cylindrical brick stupa on a low base"),
      B("City wall", "wall", 500, "Rampart of the Pyu city"),
    ],
  },
  {
    id: "shwemawdaw", name: "Shwemawdaw", also: ["Bago"], group: "southeast-asia", kind: "sanctuary",
    lat: 17.337, lon: 96.497, from: 900, to: 1600, polity: "Mon · Burmese", modern: "Bago, Myanmar",
    summary: "The tallest stupa in Burma, raised and gilded at every Mon and Burmese reign after a founding in the 10th century.",
    wiki: "Shwemawdaw Pagoda",
    buildings: [
      B("Shwemawdaw stupa", "stupa", 900, "Stupa of 114 m, rebuilt repeatedly"),
      B("Monastery", "monastery", 1000, "Monastic court beside the stupa"),
    ],
  },

  /* ---------------- the relic stupas of Laos and Thailand ---------------- */
  {
    id: "pha-that-luang", name: "Pha That Luang", group: "southeast-asia", kind: "sanctuary",
    lat: 17.976, lon: 102.634, from: 1566, to: 1600, polity: "Lan Xang", modern: "Vientiane, Laos",
    summary: "The national stupa of Laos, a gilded spire ringed by thirty small stupas, rebuilt by Setthathirath on an older foundation.",
    wiki: "Pha That Luang",
    buildings: [
      B("Pha That Luang", "stupa", 1566, "Central stupa on a square terraced base"),
      B("Ring of stupas", "stupa", 1566, "Thirty small stupas on the outer terrace"),
    ],
  },
  {
    id: "that-ing-hang", name: "That Ing Hang", group: "southeast-asia", kind: "sanctuary",
    lat: 16.609, lon: 104.851, from: 1500, to: 1600, polity: "Lan Xang", modern: "Savannakhet, Laos",
    summary: "Brick relic stupa of the middle Mekong, the object of an annual pilgrimage from both banks of the river.",
    wiki: "That Ing Hang",
    buildings: [
      B("That Ing Hang stupa", "stupa", 1550, "Tall brick stupa in a walled court"),
      B("Walled court", "wall", 1550, "Enclosure round the stupa"),
    ],
  },
  {
    id: "phra-that-si-song-rak", name: "Phra That Si Song Rak", group: "southeast-asia", kind: "sanctuary",
    lat: 17.270, lon: 101.142, from: 1563, to: 1600, polity: "Lan Xang · Ayutthaya", modern: "Loei, Thailand",
    summary: "Stupa built on the border between Lan Xang and Ayutthaya to mark their treaty against Burma.",
    wiki: "Phra That Si Song Rak",
    buildings: [
      B("Phra That Si Song Rak", "stupa", 1563, "Square-based relic stupa in the Lao manner"),
    ],
  },

  /* ---------------- the pagoda in China and Korea ---------------- */
  {
    id: "songyue-pagoda", name: "Songyue Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 34.502, lon: 113.016, from: 523, to: 1600, polity: "Northern Wei", modern: "Dengfeng, Henan",
    summary: "The only twelve-sided pagoda in China, a brick tower of 523 on the slopes of Mount Song.",
    wiki: "Songyue Pagoda",
    buildings: [
      B("Songyue Pagoda", "stupa", 523, "Dodecagonal brick pagoda, 40 m high"),
    ],
  },
  {
    id: "four-gates-pagoda", name: "Four Gates Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 36.453, lon: 117.130, from: 611, to: 1600, polity: "Sui", modern: "Jinan, Shandong",
    summary: "Stone pagoda of 611 at the Shentong temple site, the oldest surviving stone pagoda in China.",
    wiki: "Four Gates Pagoda",
    buildings: [
      B("Four Gates Pagoda", "stupa", 611, "Single-storey stone pagoda with four arched doors"),
    ],
  },
  {
    id: "giant-wild-goose", name: "Giant Wild Goose Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 34.220, lon: 108.959, from: 648, to: 1600, polity: "Tang", modern: "Xi'an, Shaanxi",
    summary: "The brick tower Xuanzang built at Chang'an to hold the scriptures he brought back from India.",
    wiki: "Giant Wild Goose Pagoda",
    buildings: [
      B("Giant Wild Goose Pagoda", "stupa", 652, "Seven-storey brick pagoda, 64 m high"),
      B("Da Ci'en monastery", "monastery", 648, "Monastic precinct round the pagoda"),
    ],
  },
  {
    id: "small-wild-goose", name: "Small Wild Goose Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 34.241, lon: 108.937, from: 707, to: 1600, polity: "Tang", modern: "Xi'an, Shaanxi",
    summary: "Thirteen-storey brick pagoda of the Jianfu monastery, built under the Tang and slightly cracked by an earthquake.",
    wiki: "Small Wild Goose Pagoda",
    buildings: [
      B("Small Wild Goose Pagoda", "stupa", 707, "Thirteen-storey brick pagoda, 43 m high"),
    ],
  },
  {
    id: "iron-pagoda", name: "Iron Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 34.817, lon: 114.365, from: 1049, to: 1600, polity: "Northern Song", modern: "Kaifeng, Henan",
    summary: "Thirteen-storey pagoda faced in glazed brick the colour of iron, built in the Northern Song capital.",
    wiki: "Iron Pagoda",
    buildings: [
      B("Iron Pagoda", "stupa", 1049, "Glazed brick pagoda, 57 m high"),
    ],
  },
  {
    id: "fogong-pagoda", name: "Pagoda of Fogong Temple", group: "east-asia", kind: "sanctuary",
    lat: 39.565, lon: 113.182, from: 1056, to: 1600, polity: "Liao", modern: "Yingxian, Shanxi",
    summary: "The oldest surviving tall timber building in the world, a five-storey octagonal pagoda of 1056.",
    wiki: "Pagoda of Fogong Temple",
    buildings: [
      B("Sakyamuni Pagoda", "stupa", 1056, "Octagonal timber pagoda, 67 m high"),
    ],
  },
  {
    id: "three-pagodas", name: "Three Pagodas", group: "east-asia", kind: "sanctuary",
    lat: 25.708, lon: 100.146, from: 840, to: 1600, polity: "Nanzhao · Dali", modern: "Dali, Yunnan",
    summary: "Square brick pagoda of the Nanzhao kingdom with two slender companions, standing above Erhai lake.",
    wiki: "Three Pagodas",
    buildings: [
      B("Qianxun Pagoda", "stupa", 840, "Sixteen-storey square pagoda, 69 m high"),
      B("Twin pagodas", "stupa", 900, "Two ten-storey octagonal pagodas"),
    ],
  },
  {
    id: "liuhe-pagoda", name: "Liuhe Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 30.198, lon: 120.127, from: 970, to: 1600, polity: "Wuyue", modern: "Hangzhou, Zhejiang",
    summary: "Octagonal brick-and-timber pagoda above the Qiantang river, built as a lighthouse for the tide bore.",
    wiki: "Liuhe Pagoda",
    buildings: [
      B("Liuhe Pagoda", "stupa", 970, "Thirteen-storey octagonal pagoda, 60 m high"),
    ],
  },
  {
    id: "leifeng-pagoda", name: "Leifeng Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 30.234, lon: 120.145, from: 975, to: 1600, polity: "Wuyue", modern: "Hangzhou, Zhejiang",
    summary: "Pagoda on the south shore of West Lake, built for a Wuyue king and later famous for its ruin.",
    wiki: "Leifeng Pagoda",
    buildings: [
      B("Leifeng Pagoda", "stupa", 975, "Octagonal brick pagoda of the Wuyue court"),
    ],
  },
  {
    id: "tiger-hill-pagoda", name: "Tiger Hill Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 31.338, lon: 120.576, from: 961, to: 1600, polity: "Wuyue", modern: "Suzhou, Jiangsu",
    summary: "The leaning pagoda above Suzhou, seven storeys of brick built for a Wuyue prince.",
    wiki: "Tiger Hill Pagoda",
    buildings: [
      B("Tiger Hill Pagoda", "stupa", 961, "Seven-storey brick pagoda, 47 m high"),
    ],
  },
  {
    id: "porcelain-tower", name: "Porcelain Tower", group: "east-asia", kind: "sanctuary",
    lat: 32.011, lon: 118.778, from: 1431, to: 1600, polity: "Ming", modern: "Nanjing, Jiangsu",
    summary: "Nine-storey pagoda faced in white porcelain brick, built by the Yongle emperor and destroyed in the 19th century.",
    wiki: "Porcelain Tower of Nanjing",
    buildings: [
      B("Porcelain Tower", "stupa", 1431, "Octagonal pagoda faced in glazed white brick"),
      B("Bao'en monastery", "monastery", 1431, "Monastic precinct round the tower"),
    ],
  },
  {
    id: "dabotap", name: "Dabotap", group: "east-asia", kind: "sanctuary",
    lat: 35.790, lon: 129.332, from: 751, to: 1600, polity: "Silla", modern: "Gyeongju, South Korea",
    summary: "Stone pagoda of Bulguksa, its bracket sets and balustrades carved in granite rather than built in wood.",
    wiki: "Dabotap",
    buildings: [
      B("Dabotap", "stupa", 751, "Ten-metre granite pagoda of the Unified Silla"),
      B("Bulguksa", "temple", 751, "Temple precinct of the pagoda"),
    ],
  },
  {
    id: "wongaksa-pagoda", name: "Wongaksa Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 37.572, lon: 126.988, from: 1467, to: 1600, polity: "Joseon", modern: "Seoul, South Korea",
    summary: "Ten-storey marble pagoda of the Wongak temple, the tallest of the Joseon stone pagodas.",
    wiki: "Wongaksa Pagoda",
    buildings: [
      B("Wongaksa Pagoda", "stupa", 1467, "Marble pagoda, 12 m high"),
    ],
  },
  {
    id: "gyeongcheonsa-pagoda", name: "Gyeongcheonsa Pagoda", group: "east-asia", kind: "sanctuary",
    lat: 37.524, lon: 126.981, from: 1348, to: 1600, polity: "Goryeo", modern: "Seoul, South Korea",
    summary: "Marble pagoda of the Goryeo court, its storeys carved with scenes of the Buddha's life and the journey to the Pure Land.",
    wiki: "Gyeongcheonsa Pagoda",
    buildings: [
      B("Gyeongcheonsa Pagoda", "stupa", 1348, "Ten-storey marble pagoda with carved panels"),
    ],
  },
];
