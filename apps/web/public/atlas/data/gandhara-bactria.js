/**
 * Ancient World Atlas — Gandhāra and Bactria.
 *
 * These are the two focus regions: every site carries its known buildings or
 * monuments, so the atlas can be read at the level of a city and at the level
 * of what stood inside it.
 *
 * Coordinates are site centroids, rounded to about 100 m for the Taxila and
 * Swat clusters (where sites sit a few kilometres apart) and to about 1 km
 * elsewhere. Where a mound's exact centre is disputed the point marks the
 * excavated area. Dates are approximate; `to` is the end of occupation, not of
 * the ruins.
 */

const B = (n, t, s, note) => ({ n, t, s, note });

export const PLACES = [
  /* ================================================================ *
   * GANDHĀRA
   * ================================================================ */
  {
    id: "bhir-mound", name: "Bhir Mound (Taxila)", also: ["Takṣaśilā", "Taksasila"], group: "gandhara", kind: "city",
    lat: 33.744, lon: 72.820, from: -600, to: -100, polity: "Achaemenid · Mauryan", modern: "Taxila, Punjab, Pakistan",
    summary: "The oldest of Taxila's three cities: a low, irregular mound of rubble-walled houses on the route from the Khyber to the Punjab.",
    wiki: "Taxila",
    unesco: true,
    buildings: [
      B("Bhir Mound houses", "house", -500, "Rubble masonry lanes, replanned three times"),
      B("Achaemenid-period levels", "earthwork", -500, "Earliest occupation, before Alexander"),
      B("Mauryan city wall", "wall", -300, "Rampart of the late first millennium BCE"),
    ],
  },
  {
    id: "sirkap", name: "Sirkap (Taxila)", also: ["Sirkap"], group: "gandhara", kind: "city",
    lat: 33.756, lon: 72.828, from: -175, to: 100, polity: "Indo-Greek · Saka", modern: "Taxila, Punjab, Pakistan",
    summary: "Taxila's Indo-Greek city, laid out on a regular grid and then rebuilt by the Sakas — a Hellenistic plan with Indian sanctuaries.",
    wiki: "Sirkap",
    unesco: true,
    buildings: [
      B("Main street", "road", -150, "Straight, shop-lined axis through the city"),
      B("Double-headed eagle shrine", "temple", -50, "Small apsidal temple with a Scythian-style relief"),
      B("Royal palace", "palace", -100, "Large courtyard complex on the acropolis edge"),
      B("Apsidal temple", "temple", 50, "Buddhist shrine in the northern quarter"),
      B("City wall and bastions", "wall", -150, "Stone rampart with projecting towers"),
    ],
  },
  {
    id: "sirsukh", name: "Sirsukh (Taxila)", also: ["Sirsukh"], group: "gandhara", kind: "city",
    lat: 33.771, lon: 72.847, from: 60, to: 300, polity: "Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "The Kushan replacement for Sirkap, a rectangular walled city whose semi-circular bastions are its most visible feature.",
    wiki: "Sirsukh",
    unesco: true,
    buildings: [
      B("Kushan city wall", "wall", 60, "Rampart with semi-circular bastions"),
      B("Street grid", "road", 60, "Rectangular plan inside the walls"),
    ],
  },
  {
    id: "dharmarajika", name: "Dharmarajika", also: ["Dharmarājikā"], group: "gandhara", kind: "monastery",
    lat: 33.744, lon: 72.843, from: -250, to: 500, polity: "Mauryan · Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Taxila's greatest stupa, founded in the Mauryan period and ringed by chapels and votive stupas for six centuries.",
    wiki: "Dharmarajika",
    unesco: true,
    buildings: [
      B("Great stupa", "stupa", -250, "Ashokan core, later enlarged with a drum"),
      B("Votive stupa ring", "stupa", -100, "Dozens of small stupas around the court"),
      B("Monastery", "monastery", 100, "Cells and courts west of the stupa"),
      B("Relic chapel", "temple", 0, "With a silver reliquary inscription"),
    ],
  },
  {
    id: "jaulian", name: "Jaulian", also: ["Jaulian", "Jaulīān"], group: "gandhara", kind: "monastery",
    lat: 33.767, lon: 72.862, from: 150, to: 500, polity: "Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Hilltop monastery of the Kushan period, its stucco Buddhas and votive stupas among the best preserved at Taxila.",
    wiki: "Jaulian",
    unesco: true,
    buildings: [
      B("Main stupa", "stupa", 150, "On a high platform above the monastery"),
      B("Monastery court", "monastery", 150, "Two-storey cells around a courtyard"),
      B("Votive stupas", "stupa", 200, "Rows of small stupas on the terraces"),
      B("Healing Buddha chapel", "temple", 300, "Stucco Buddha known as the 'healing' image"),
    ],
  },
  {
    id: "mohra-muradu", name: "Mohra Muradu", also: ["Mohrā Morādu"], group: "gandhara", kind: "monastery",
    lat: 33.761, lon: 72.861, from: 150, to: 500, polity: "Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Small, richly decorated monastery in a side valley, with a stupa court and some of Taxila's finest stucco work.",
    wiki: "Mohra Muradu",
    unesco: true,
    buildings: [
      B("Main stupa", "stupa", 150, "With a decorated drum and harmika"),
      B("Monastery", "monastery", 150, "Single court with monk's cells"),
      B("Stucco chapels", "temple", 250, "Buddha and bodhisattva groups"),
      B("Kitchen and refectory", "workshop", 200, "Service rooms at the rear"),
    ],
  },
  {
    id: "bhamala", name: "Bhamala", also: ["Bhāmalā"], group: "gandhara", kind: "monastery",
    lat: 33.800, lon: 72.880, from: 300, to: 500, polity: "Kushan", modern: "Khanpur, Punjab, Pakistan",
    summary: "Monastery above the Haro valley whose cruciform stupa yielded a colossal parinirvāṇa Buddha in 2017.",
    wiki: "Bhamala",
    buildings: [
      B("Cruciform stupa", "stupa", 300, "Rare cross-shaped plan"),
      B("Parinirvana Buddha", "sculpture", 300, "3.4 m reclining figure, found in 2017"),
      B("Monastery", "monastery", 300, "Courtyard of cells beside the stupa"),
    ],
  },
  {
    id: "jandial", name: "Jandial", also: ["Jandial temple"], group: "gandhara", kind: "sanctuary",
    lat: 33.762, lon: 72.830, from: -100, to: 100, polity: "Indo-Greek", modern: "Taxila, Punjab, Pakistan",
    summary: "Ionic temple on a plinth north of Sirkap — the clearest Greek religious building in Gandhāra, often read as a fire temple.",
    wiki: "Jandial",
    unesco: true,
    buildings: [
      B("Ionic temple", "temple", -100, "Peripheral plan on a high stepped platform"),
      B("Fire altar", "fire-temple", -100, "Enclosed cella with a probable altar"),
      B("Temenos wall", "wall", -100, "Rectangular precinct around the temple"),
    ],
  },
  {
    id: "kalawan", name: "Kalawan", also: ["Kalawān"], group: "gandhara", kind: "monastery",
    lat: 33.735, lon: 72.865, from: -100, to: 400, polity: "Saka · Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Monastic complex of the Taxila valley with a long sequence of stupas and an unusual rock-cut assembly hall.",
    wiki: "Kalawan",
    buildings: [
      B("Stupa court", "stupa", -100, "Main stupa with votive dedications"),
      B("Monastery", "monastery", 0, "Cells around a courtyard"),
      B("Assembly hall", "plaza", 100, "Rock-cut meeting space"),
    ],
  },
  {
    id: "mankiala", name: "Mankiala", also: ["Mankiala stupa"], group: "gandhara", kind: "sanctuary",
    lat: 33.450, lon: 73.100, from: 100, to: 500, polity: "Kushan", modern: "Rawalpindi, Punjab, Pakistan",
    summary: "Large stupa on the Potohar plateau, attributed by tradition to the spot where the Buddha offered his body to a hungry tigress.",
    wiki: "Mankiala",
    buildings: [
      B("Mankiala stupa", "stupa", 100, "Domed brick stupa on a square plinth"),
      B("Monastery remains", "monastery", 200, "Cells around the stupa platform"),
    ],
  },
  {
    id: "pushkalavati", name: "Pushkalavati", also: ["Charsadda", "Peucelaotis", "Puṣkalāvatī"], group: "gandhara", kind: "city",
    lat: 34.155, lon: 71.735, from: -600, to: 200, polity: "Achaemenid · Mauryan", modern: "Charsadda, Khyber Pakhtunkhwa, Pakistan",
    summary: "Capital of Gandhāra before Taxila, at the junction of the Kabul and Swat rivers; Greek Peucelaotis and the Bactrian Greek satrapal seat.",
    wiki: "Pushkalavati",
    buildings: [
      B("Bala Hissar", "citadel", -600, "Massive mound with Achaemenid and Mauryan levels"),
      B("Shaikhan Dheri", "earthwork", -200, "Indo-Greek grid city north-east of the mound"),
      B("City ramparts", "wall", -400, "Mudbrick defences"),
      B("Buddhist stupa", "stupa", 100, "Stupa beside the later city"),
    ],
  },
  {
    id: "purushapura", name: "Purushapura", also: ["Peshawar", "Puruṣapura"], group: "gandhara", kind: "city",
    lat: 34.015, lon: 71.580, from: 100, to: 600, polity: "Kushan", modern: "Peshawar, Khyber Pakhtunkhwa, Pakistan",
    summary: "Kushan capital of Gandhāra and the city of Kanishka's tower-stupa, the wonder described by Chinese pilgrims.",
    wiki: "Peshawar",
    buildings: [
      B("Kanishka's great stupa", "stupa", 150, "Shaji-ki-Dheri tower, ~200 m tall with its mast"),
      B("Gor Khuttree", "citadel", 300, "Walled caravanserai and royal enclosure"),
      B("Ganj Gate", "gate", 400, "Gate of the old city"),
      B("Kushan city mound", "earthwork", 100, "Urban core beneath the later bazaar"),
    ],
  },
  {
    id: "takht-i-bahi", name: "Takht-i-Bahi", also: ["Takht-i-Bāhi"], group: "gandhara", kind: "monastery",
    lat: 34.320, lon: 71.945, from: 50, to: 500, polity: "Kushan", modern: "Mardan, Khyber Pakhtunkhwa, Pakistan",
    summary: "The best-preserved Gandhāran monastery, terraced onto a ridge above the plains with its stupa court still standing.",
    wiki: "Takht-i-Bahi",
    unesco: true,
    buildings: [
      B("Main stupa court", "stupa", 50, "Stupa on a high terrace with chapels"),
      B("Monastery", "monastery", 50, "Two-storey cells around a court"),
      B("Assembly hall", "plaza", 100, "Apsidal hall for communal ritual"),
      B("Votive stupa court", "stupa", 200, "Lower terrace of small stupas"),
      B("Low-level monastery", "monastery", 300, "Second complex at the foot of the hill"),
    ],
  },
  {
    id: "sahri-bahlol", name: "Sahri Bahlol", also: ["Seri Bahlol", "Sahrī Bahlol"], group: "gandhara", kind: "monastery",
    lat: 34.256, lon: 71.950, from: 50, to: 500, polity: "Kushan", modern: "Mardan, Khyber Pakhtunkhwa, Pakistan",
    summary: "Buddhist complex beside Takht-i-Bahi, inside a walled village that has protected its stupas and sculpture.",
    wiki: "Seri Bahlol",
    unesco: true,
    buildings: [
      B("Main stupa", "stupa", 50, "Stupa court at the centre of the site"),
      B("Monastery", "monastery", 100, "Monastic court with cells"),
      B("Village walls", "wall", 500, "Later fortification around the ruins"),
    ],
  },
  {
    id: "jamal-garhi", name: "Jamal Garhi", also: ["Jamāl Gaṛhi"], group: "gandhara", kind: "monastery",
    lat: 34.317, lon: 72.067, from: 50, to: 500, polity: "Kushan", modern: "Mardan, Khyber Pakhtunkhwa, Pakistan",
    summary: "Monastery and stupa court whose sculptures, shipped to Lahore and London, helped define Gandhāran art.",
    wiki: "Jamal Garhi",
    buildings: [
      B("Stupa court", "stupa", 50, "Main stupa with votive stupas"),
      B("Monastery", "monastery", 100, "Cells around a square court"),
      B("Sculpture chapels", "temple", 200, "Schist reliefs of the Buddha's life"),
    ],
  },
  {
    id: "aziz-dheri", name: "Aziz Dheri", also: ["Azīz Dherī"], group: "gandhara", kind: "settlement",
    lat: 34.117, lon: 72.456, from: 100, to: 500, polity: "Kushan", modern: "Swabi, Khyber Pakhtunkhwa, Pakistan",
    summary: "Large Buddhist town mound in the Peshawar valley, excavated in the 1990s with several stupas and a monastery.",
    wiki: "Aziz Dheri",
    buildings: [
      B("Stupa group", "stupa", 100, "Several stupas on the mound"),
      B("Monastery", "monastery", 200, "Monastic foundations beside the stupas"),
      B("Town mound", "earthwork", 100, "Settlement layers across the site"),
    ],
  },
  {
    id: "ranigat", name: "Ranigat", also: ["Rāṇīgaṭ"], group: "gandhara", kind: "monastery",
    lat: 34.231, lon: 72.449, from: 100, to: 500, polity: "Kushan · Saka", modern: "Buner, Khyber Pakhtunkhwa, Pakistan",
    summary: "Hilltop Buddhist complex in Buner with stupa, monastery and rock-cut stairways looking over the valley.",
    wiki: "Ranigat",
    buildings: [
      B("Main stupa", "stupa", 100, "On the summit platform"),
      B("Monastery", "monastery", 100, "Terraced around the hill"),
      B("Rock-cut steps", "road", 200, "Stairways cut into the bedrock"),
      B("Votive stupas", "stupa", 200, "Small stupas along the terraces"),
    ],
  },
  {
    id: "nimogram", name: "Nimogram", also: ["Nimogrām"], group: "gandhara", kind: "monastery",
    lat: 34.620, lon: 72.300, from: -200, to: 300, polity: "Saka · Kushan", modern: "Swat, Khyber Pakhtunkhwa, Pakistan",
    summary: "Swat monastery built around three stupas, its sculpture recovered in the 1960s and now in the Swat Museum.",
    wiki: "Nimogram",
    buildings: [
      B("Three stupas", "stupa", -100, "Principal stupa flanked by two smaller"),
      B("Monastery", "monastery", 0, "Cells around a courtyard"),
      B("Chapel reliefs", "sculpture", 100, "Schist panels of the Buddha's life"),
    ],
  },
  {
    id: "butkara", name: "Butkara I", also: ["Butkara", "Saidu Sharif"], group: "gandhara", kind: "monastery",
    lat: 34.757, lon: 72.360, from: -250, to: 500, polity: "Mauryan · Kushan", modern: "Saidu Sharif, Swat, Pakistan",
    summary: "The central Buddhist sanctuary of Swat, with a Mauryan-founded stupa wrapped in later votive stupas.",
    wiki: "Butkara I",
    buildings: [
      B("Great stupa", "stupa", -250, "Ashokan foundation, repeatedly enlarged"),
      B("Votive stupa carpet", "stupa", -100, "Hundreds of small stupas around the core"),
      B("Monastery", "monastery", 0, "Courtyard and cells beside the stupa"),
      B("Sculpture deposits", "sculpture", 100, "Schist and stucco images from the chapels"),
    ],
  },
  {
    id: "barikot", name: "Barikot (Bazira)", also: ["Bazira", "Bīr-kot", "Barikot"], group: "gandhara", kind: "city",
    lat: 34.680, lon: 72.210, from: -300, to: 500, polity: "Indo-Greek · Kushan", modern: "Swat, Khyber Pakhtunkhwa, Pakistan",
    summary: "Swat's Indo-Greek city, identified with Bazira, besieged by Alexander's generals and later a Kushan town.",
    wiki: "Barikot",
    buildings: [
      B("Acropolis", "citadel", -300, "Walled hill above the river"),
      B("Indo-Greek city wall", "wall", -200, "Rampart with Hellenistic masonry"),
      B("City quarter", "house", -100, "Houses and shops inside the walls"),
      B("Buddhist shrine", "temple", 100, "Kushan-period sanctuary in the town"),
    ],
  },
  {
    id: "shingardar", name: "Shingardar", also: ["Shingardar stupa", "Ghalegay"], group: "gandhara", kind: "sanctuary",
    lat: 34.710, lon: 72.430, from: -200, to: 500, polity: "Kushan", modern: "Ghalegay, Swat, Pakistan",
    summary: "Roadside stupa at the Swat valley mouth with a rock-cut Buddha nearby, traditionally attributed to Ashoka.",
    wiki: "Ghalegay",
    buildings: [
      B("Shingardar stupa", "stupa", -200, "Domed stupa on a square base"),
      B("Rock-cut Buddha", "sculpture", 200, "Carved figure beside the stupa"),
    ],
  },
  {
    id: "amluk-dara", name: "Amluk-dara", also: ["Amlūk-dara"], group: "gandhara", kind: "sanctuary",
    lat: 34.630, lon: 72.290, from: 100, to: 400, polity: "Kushan", modern: "Swat, Khyber Pakhtunkhwa, Pakistan",
    summary: "Stupa on a terraced hillside in lower Swat, with a drum and stairway and a small monastery attached.",
    wiki: "Amluk-dara",
    buildings: [
      B("Main stupa", "stupa", 100, "Tall drum on a stepped platform"),
      B("Stairway", "road", 100, "Processional steps up the terrace"),
      B("Monastery", "monastery", 200, "Cells beside the stupa court"),
    ],
  },
  {
    id: "gumbat", name: "Gumbat (Balo Kale)", also: ["Gumbatuna", "Balo Kale"], group: "gandhara", kind: "sanctuary",
    lat: 34.690, lon: 72.185, from: 100, to: 400, polity: "Kushan", modern: "Kandag valley, Swat, Khyber Pakhtunkhwa, Pakistan",
    summary: "Rare double-domed stupa in the Kandag valley south of Barikot, one of the few Gandhāran stupas with its dome largely intact.",
    wiki: "Gumbat Stupa",
    buildings: [
      B("Double-domed stupa", "stupa", 100, "Corbelled dome over the relic chamber"),
      B("Monastery", "monastery", 200, "Small monastic court adjacent"),
    ],
  },
  {
    id: "hund", name: "Hund (Udabhandapura)", also: ["Udabhandapura", "Hund"], group: "gandhara", kind: "city",
    lat: 34.050, lon: 72.430, from: 200, to: 800, polity: "Kushan · Hindu Shahi", modern: "Swabi, Khyber Pakhtunkhwa, Pakistan",
    summary: "River crossing of the Indus and later capital of the Hindu Shahis, on the road between Gandhāra and Kashmir.",
    wiki: "Hund, Swabi",
    buildings: [
      B("Indus crossing", "road", 200, "Ford and later bridgehead of the river route"),
      B("Fort mound", "citadel", 500, "Hindu Shahi citadel above the river"),
    ],
  },
  {
    id: "shahbazgarhi", name: "Shahbazgarhi", also: ["Shāhbāzgaṛhī"], group: "gandhara", kind: "sanctuary",
    lat: 34.170, lon: 72.280, from: -260, to: 200, polity: "Mauryan", modern: "Mardan, Khyber Pakhtunkhwa, Pakistan",
    summary: "Ashokan rock edicts carved on two boulders beside the old route north, in the Kharoṣṭhī script used in Gandhāra.",
    wiki: "Shahbazgarhi",
    buildings: [
      B("Major Rock Edicts", "inscription", -260, "Fourteen edicts in Kharoṣṭhī"),
      B("Boulder shelter", "monument", -260, "Rock face prepared for the carving"),
    ],
  },
  {
    id: "mansehra", name: "Mansehra", also: ["Mānsehrā"], group: "gandhara", kind: "sanctuary",
    lat: 34.330, lon: 73.200, from: -260, to: 200, polity: "Mauryan", modern: "Mansehra, Khyber Pakhtunkhwa, Pakistan",
    summary: "Ashokan edicts on three boulders at the Hazara crossroads, the northernmost of the Mauryan rock inscriptions.",
    wiki: "Mansehra",
    buildings: [
      B("Rock Edicts", "inscription", -260, "Ashokan edicts in Kharoṣṭhī"),
      B("Boulder group", "monument", -260, "Three inscribed outcrops"),
    ],
  },
  {
    id: "hadda", name: "Hadda", also: ["Haḍḍa", "Nagarahāra"], group: "gandhara", kind: "monastery",
    lat: 34.362, lon: 70.471, from: 100, to: 500, polity: "Kushan", modern: "Nangarhar, Afghanistan",
    summary: "Cluster of Buddhist monasteries outside Jalalabad, the great centre of stucco sculpture and pilgrimage on the Kabul road.",
    wiki: "Hadda, Afghanistan",
    buildings: [
      B("Tapa Shotor", "monastery", 100, "Monastery with painted and stucco shrines"),
      B("Tapa Kalan", "stupa", 100, "Great stupa of the Hadda group"),
      B("Stupa courts", "stupa", 200, "Dozens of votive stupas across the plain"),
      B("Stucco workshops", "workshop", 200, "Ateliers producing the Hadda style"),
    ],
  },
  {
    id: "mes-aynak", name: "Mes Aynak", also: ["Mes Aynak", "Mes 'Aynak"], group: "gandhara", kind: "monastery",
    lat: 34.350, lon: 69.360, from: 200, to: 800, polity: "Kushan · Shahi", modern: "Logar, Afghanistan",
    summary: "Buddhist monastic city beside one of the world's largest copper deposits, with stupas, cells and colossal clay Buddhas.",
    wiki: "Mes Aynak",
    buildings: [
      B("Monastery complex", "monastery", 300, "Cells, kitchens and refectories on the slope"),
      B("Stupa group", "stupa", 300, "Multiple stupas with relic chambers"),
      B("Clay Buddhas", "sculpture", 400, "Colossal parinirvana and seated figures"),
      B("Ancient copper mine", "quarry", 200, "Bronze Age to Kushan workings"),
    ],
  },
  {
    id: "kabul", name: "Kabul (Kophene)", also: ["Kophene", "Kābul"], group: "gandhara", kind: "city",
    lat: 34.530, lon: 69.170, from: -200, to: 1600, polity: "Kushan · Shahi", modern: "Kabul, Afghanistan",
    summary: "Valley city at the head of the Gandhāran routes, known to Ptolemy as Kophene and a Kushan mint and garrison.",
    wiki: "Kabul",
    buildings: [
      B("Bala Hissar", "citadel", -200, "Fortress mound above the Kabul river"),
      B("Kushan city", "earthwork", 100, "Urban layers beneath the old town"),
    ],
  },
  {
    id: "begram", name: "Begram (Kapisa)", also: ["Kapisa", "Bagram"], group: "gandhara", kind: "city",
    lat: 34.950, lon: 69.300, from: -200, to: 500, polity: "Kushan", modern: "Parwan, Afghanistan",
    summary: "Kushan summer capital at the foot of the Hindu Kush, famous for the 'Begram hoard' of Roman glass, ivories and lacquer.",
    wiki: "Begram",
    buildings: [
      B("New Royal City", "palace", 100, "Walled Kushan palace quarter"),
      B("Begram hoard rooms", "treasury", 200, "Two sealed rooms of imported luxury goods"),
      B("Bazaar", "market", 100, "Commercial quarter of the city"),
    ],
  },

  /* ================================================================ *
   * BACTRIA
   * ================================================================ */
  {
    id: "bactra", name: "Bactra (Balkh)", also: ["Balkh", "Bākhtri", "Zariaspa"], group: "bactria", kind: "capital",
    lat: 36.758, lon: 66.898, from: -700, to: 1600, polity: "Achaemenid · Greco-Bactrian · Kushan", modern: "Balkh, Afghanistan",
    summary: "Capital of Bactria and one of the oldest cities of Central Asia, the 'mother of cities' on the Oxus plain.",
    wiki: "Balkh",
    buildings: [
      B("Bala Hissar", "citadel", -500, "Achaemenid and later citadel mound"),
      B("Nawbahar", "monastery", 200, "Nava Vihāra, the great Buddhist monastery west of the city"),
      B("Takht-i Rustam", "stupa", 200, "Rock-cut stupa and monastery complex"),
      B("City walls", "wall", -500, "Mudbrick circuit around the oasis"),
      B("Tope Rustam", "stupa", 300, "Buddhist stupa outside the walls"),
    ],
  },
  {
    id: "ai-khanoum", name: "Ai Khanoum", also: ["Aï Khanoum", "Alexandria on the Oxus"], group: "bactria", kind: "city",
    lat: 37.170, lon: 69.410, from: -300, to: -145, polity: "Greco-Bactrian", modern: "Takhar, Afghanistan",
    summary: "Greek city at the junction of the Oxus and Kokcha, the best-preserved Hellenistic foundation in Central Asia.",
    wiki: "Ai-Khanoum",
    buildings: [
      B("Heroon of Kineas", "heroon", -280, "Tomb-shrine of the city's founder, with Delphic maxims"),
      B("Gymnasium", "gymnasium", -250, "Large courtyard with a portico"),
      B("Theatre", "theatre", -250, "6,000-seat theatre against the acropolis"),
      B("Temple with indented niches", "temple", -220, "Bactrian-style sanctuary on a three-step platform"),
      B("Palace and treasury", "palace", -250, "Courtyard complex of the royal administration"),
      B("Propylaea", "gate", -250, "Monumental gateway to the palace quarter"),
      B("Main street", "road", -250, "Colonnaded avenue through the lower city"),
      B("City walls", "wall", -300, "Ramparts along the Oxus bluff"),
    ],
  },
  {
    id: "surkh-kotal", name: "Surkh Kotal", also: ["Surkh Kōtal", "Čašma-i Šīr"], group: "bactria", kind: "sanctuary",
    lat: 36.050, lon: 68.567, from: 100, to: 300, polity: "Kushan", modern: "Baghlan, Afghanistan",
    summary: "Kushan dynastic sanctuary on a hill above the Baghlan plain, where the great Bactrian inscription of Kanishka was found.",
    wiki: "Surkh Kotal",
    buildings: [
      B("Monumental staircase", "road", 130, "Processional steps up the hillside"),
      B("Fire temple", "fire-temple", 130, "Platform sanctuary of the Kushan cult"),
      B("Kanishka inscription", "inscription", 130, "Bactrian text recording the sanctuary's foundation"),
      B("Well and cistern", "well", 130, "Water supply for the sanctuary"),
      B("Fortress", "fort", 200, "Hilltop enclosure above the temple"),
    ],
  },
  {
    id: "rabatak", name: "Rabatak", also: ["Rabatak inscription"], group: "bactria", kind: "sanctuary",
    lat: 36.080, lon: 68.580, from: 100, to: 250, polity: "Kushan", modern: "Baghlan, Afghanistan",
    summary: "Findspot of the Rabatak inscription (1993), the key text for the early Kushan kings and their language.",
    wiki: "Rabatak inscription",
    buildings: [
      B("Temple platform", "temple", 100, "Mudbrick sanctuary where the stone was reused"),
      B("Rabatak inscription", "inscription", 130, "Bactrian text naming Kanishka's predecessors"),
    ],
  },
  {
    id: "takht-i-sangin", name: "Takht-i Sangin", also: ["Takht-i Sangīn", "Temple of the Oxus"], group: "bactria", kind: "sanctuary",
    lat: 37.100, lon: 68.150, from: -300, to: 300, polity: "Greco-Bactrian · Kushan", modern: "Khatlon, Tajikistan",
    summary: "Temple of the Oxus at the confluence of the Vakhsh and Panj, with one of the richest votive assemblages of the Hellenistic east.",
    wiki: "Takht-i Sangin",
    buildings: [
      B("Temple of the Oxus", "temple", -300, "Fire temple with a central altar hall"),
      B("Votive treasury", "treasury", -200, "Ivory, gold and imported objects"),
      B("Altar hall", "fire-temple", -200, "Columned chamber around the sacred fire"),
      B("City walls", "wall", -300, "Fortifications of the river crossing"),
    ],
  },
  {
    id: "termez-bactria", name: "Termez", also: ["Tarmita", "Termiz"], group: "bactria", kind: "city",
    lat: 37.220, lon: 67.280, from: -300, to: 800, polity: "Greco-Bactrian · Kushan", modern: "Termez, Uzbekistan",
    summary: "Oxus crossing and Kushan river port, surrounded by the densest cluster of Buddhist monasteries in Bactria.",
    wiki: "Termez",
    buildings: [
      B("Fayaz Tepe", "monastery", 100, "Monastery with a painted stupa hall and Buddha niche"),
      B("Kara Tepe", "monastery", 200, "Rock-cut cells, stupas and assembly halls"),
      B("Zurmala stupa", "stupa", 200, "Brick stupa on a tall square platform"),
      B("City walls", "wall", -300, "Hellenistic and Kushan ramparts"),
    ],
  },
  {
    id: "dalverzin-tepe", name: "Dalverzin Tepe", also: ["Dalverzintepa"], group: "bactria", kind: "city",
    lat: 38.100, lon: 68.060, from: -100, to: 500, polity: "Kushan", modern: "Surkhandarya, Uzbekistan",
    summary: "Kushan city of the Surkhan Darya with a Buddhist temple, a palace, and a gold hoard buried in its ruins.",
    wiki: "Dalverzin Tepe",
    buildings: [
      B("Buddhist temple", "temple", 100, "Sanctuary with stupa and painted corridors"),
      B("Palace", "palace", 100, "Courtyard residence of the local elite"),
      B("Gold hoard", "treasury", 100, "Kushan-period jewellery and coinage"),
      B("Craft workshops", "workshop", 200, "Kilns and metalworking inside the walls"),
    ],
  },
  {
    id: "kampir-tepe", name: "Kampir Tepe", also: ["Kampirtepa"], group: "bactria", kind: "fortress",
    lat: 37.280, lon: 67.040, from: -300, to: 100, polity: "Greco-Bactrian", modern: "Surkhandarya, Uzbekistan",
    summary: "Walled town on the Oxus identified by some with Alexandria on the Oxus, with a citadel and a columned temple.",
    wiki: "Kampir Tepe",
    buildings: [
      B("Citadel", "citadel", -300, "Raised fort above the river"),
      B("Columned temple", "temple", -200, "Sanctuary with an altar platform"),
      B("City walls", "wall", -300, "Mudbrick rampart with towers"),
      B("Buddhist stupa", "stupa", 0, "Small stupa beside the town"),
    ],
  },
  {
    id: "dilberjin", name: "Dilberjin", also: ["Delbarjin", "Dilberjīn"], group: "bactria", kind: "sanctuary",
    lat: 36.800, lon: 66.600, from: 100, to: 500, polity: "Kushan", modern: "Balkh province, Afghanistan",
    summary: "Kushan town north-west of Balkh with a painted temple whose murals show the Dioscuri and a local goddess.",
    wiki: "Dilberjin Tepe",
    buildings: [
      B("Temple of the Dioscuri", "temple", 100, "Mural of the twins and the city goddess"),
      B("Painted corridors", "monument", 150, "Kushan wall painting"),
      B("City walls", "wall", 100, "Mudbrick circuit"),
    ],
  },
  {
    id: "tillya-tepe", name: "Tillya Tepe", also: ["Tillya-tepe", "Golden Hill"], group: "bactria", kind: "sanctuary",
    lat: 36.700, lon: 65.800, from: -100, to: 0, polity: "Yuezhi · early Kushan", modern: "Jowzjan, Afghanistan",
    summary: "Nomad burial mound near Sheberghan where six graves yielded the 'Bactrian gold' — 20,000 objects of steppe and Hellenistic work.",
    wiki: "Tillya Tepe",
    buildings: [
      B("Princely burials", "tomb", -80, "Six graves, one of a woman with a golden crown"),
      B("Bactrian gold hoard", "treasury", -80, "Gold appliqués, coins and daggers"),
      B("Mound", "earthwork", -100, "Low tell over the graves"),
    ],
  },
  {
    id: "bamiyan", name: "Bamiyan", also: ["Bāmiyān", "Fan-yen-na"], group: "bactria", kind: "monastery",
    lat: 34.820, lon: 67.830, from: 200, to: 800, polity: "Kushan · Shahi", modern: "Bamiyan, Afghanistan",
    summary: "Valley of monasteries and colossal Buddhas carved into the Hindu Kush cliffs, a crossroads of the routes to India and the Silk Road.",
    wiki: "Buddhas of Bamiyan",
    buildings: [
      B("Great Buddha", "sculpture", 550, "55 m figure in the western cliff"),
      B("Small Buddha", "sculpture", 550, "38 m figure in the eastern cliff"),
      B("Kakrak Buddha", "sculpture", 600, "Smaller figure in a side valley"),
      B("Monastic caves", "cave", 400, "Hundreds of painted cells and shrines"),
      B("Shar-i Gholghola", "citadel", 500, "Hilltop fortress above the valley"),
      B("Shar-i Zohak", "fort", 500, "Red-cliff citadel at the valley mouth"),
    ],
  },
  {
    id: "gonur-tepe", name: "Gonur Tepe", also: ["Gonur Depe"], group: "bactria", kind: "city",
    lat: 38.210, lon: 62.030, from: -2300, to: -1600, polity: "Bactria–Margiana", modern: "Mary, Turkmenistan",
    summary: "Great BMAC centre in the Murghab delta, with a palace, a fire temple and royal tombs around a walled core.",
    wiki: "Gonur Depe",
    buildings: [
      B("Palace", "palace", -2100, "Walled complex with a columned hall"),
      B("Fire temple", "fire-temple", -2100, "Altars and ritual rooms in the temenos"),
      B("Royal tombs", "tomb", -2000, "Chariot burials and rich grave goods"),
      B("Water channels", "canal", -2200, "Irrigation grid of the oasis"),
    ],
  },
  {
    id: "sapalli-tepe", name: "Sapalli Tepe", also: ["Sapallitepa"], group: "bactria", kind: "settlement",
    lat: 37.550, lon: 66.650, from: -2000, to: -1500, polity: "Bactria–Margiana", modern: "Surkhandarya, Uzbekistan",
    summary: "Small BMAC fortified settlement with painted pottery and elite tombs, key to the Bronze Age of northern Bactria.",
    wiki: "Sapalli Tepe",
    buildings: [
      B("Fortified compound", "wall", -1900, "Rectangular mudbrick enclosure"),
      B("Elite tombs", "tomb", -1800, "Burials with imported ornaments"),
      B("Domestic quarter", "house", -1900, "Rooms around courtyards"),
    ],
  },
  {
    id: "jarkutan", name: "Jarkutan", also: ["Džarkutan"], group: "bactria", kind: "city",
    lat: 37.850, lon: 67.200, from: -2000, to: -1400, polity: "Bactria–Margiana", modern: "Surkhandarya, Uzbekistan",
    summary: "Large BMAC town with a citadel and one of the biggest Bronze Age cemeteries in Central Asia.",
    wiki: "Jarkutan",
    buildings: [
      B("Citadel", "citadel", -1900, "Raised core with temple rooms"),
      B("Cemetery", "cemetery", -1900, "Thousands of graves with painted pottery"),
      B("Temple", "temple", -1800, "Ritual complex inside the citadel"),
    ],
  },
  {
    id: "dashly-tepe", name: "Dashly Tepe", also: ["Dashly-3"], group: "bactria", kind: "sanctuary",
    lat: 35.900, lon: 64.300, from: -2200, to: -1700, polity: "Bactria–Margiana", modern: "Faryab, Afghanistan",
    summary: "BMAC ceremonial centre in Afghan Turkestan with a circular temple and a walled palace.",
    wiki: "Dashly Tepe",
    buildings: [
      B("Circular temple", "temple", -2000, "Concentric walls around a central shrine"),
      B("Palace", "palace", -2000, "Walled residence beside the temple"),
      B("Burials", "cemetery", -1900, "Graves with BMAC pottery"),
    ],
  },
  {
    id: "shortugai", name: "Shortugai", also: ["Shortughaï"], group: "bactria", kind: "settlement",
    lat: 37.325, lon: 69.525, from: -2200, to: -1700, polity: "Indus outpost in Bactria", modern: "Darqad, Takhar, Afghanistan",
    summary: "Indus-civilisation trading colony on the Oxus, placed to trade the lapis lazuli of Badakhshan, the northernmost Harappan outpost.",
    wiki: "Shortugai",
    buildings: [
      B("Lapis mines", "quarry", -2200, "Shafts into the Badakhshan deposits"),
      B("Settlement", "house", -2100, "Indus-style mudbrick houses"),
      B("Irrigation canal", "canal", -2100, "Channel from the Panj"),
    ],
  },
  {
    id: "ayrtam", name: "Ayrtam", also: ["Airtam", "Ayrtam"], group: "bactria", kind: "sanctuary",
    lat: 37.250, lon: 67.400, from: 100, to: 400, polity: "Kushan", modern: "Surkhandarya, Uzbekistan",
    summary: "Buddhist sanctuary on the Oxus near Termez, source of the famous Airtam frieze of musicians and donors.",
    wiki: "Airtam",
    buildings: [
      B("Buddhist temple", "temple", 100, "Riverbank sanctuary with stupa"),
      B("Airtam frieze", "sculpture", 100, "Limestone relief of musicians and donors"),
      B("Stupa", "stupa", 100, "Stupa beside the temple"),
    ],
  },

  /* ---------------- the Gandharan monasteries left out of the first pass ---------------- */
  {
    id: "zar-dheri", name: "Zar Dheri", group: "gandhara", kind: "sanctuary",
    lat: 34.02, lon: 72.75, from: 100, to: 400, polity: "Kushan", modern: "Haripur, Khyber Pakhtunkhwa",
    summary: "A stupa that produced one of the finest Gandharan relic deposits, a stone casket inside a bronze container inside a steatite box.",
    wiki: "Zar Dheri",
    buildings: [
      B("Stupa", "stupa", 150, "Stupa with a square plinth and round drum"),
      B("Relic deposit", "monument", 150, "Three nested caskets with gold, pearls and bone relics"),
    ],
  },
  {
    id: "tokar-dara", name: "Tokar-dara", group: "gandhara", kind: "monastery",
    lat: 34.64, lon: 72.24, from: 100, to: 400, polity: "Kushan", modern: "Swat, Khyber Pakhtunkhwa",
    summary: "A Swat valley monastery built on a terraced spur, with a main stupa, votive stupas and cells stepped down the slope.",
    wiki: "Tokar Dara",
    buildings: [
      B("Main stupa", "stupa", 150, "Stupa on the upper terrace"),
      B("Votive stupas", "stupa", 200, "Rows of small stupas on the terraces"),
      B("Monastery", "monastery", 150, "Cells stepping down the spur"),
    ],
  },
  {
    id: "panr", name: "Panr", also: ["Panr stupa"], group: "gandhara", kind: "sanctuary",
    lat: 34.75, lon: 72.31, from: 100, to: 500, polity: "Kushan · Shahi", modern: "Swat, Khyber Pakhtunkhwa",
    summary: "A stupa near Mingora with a carved false-gable and Corinthian pilasters, the Swat valley's most architectural monument.",
    wiki: "Panr",
    buildings: [
      B("Stupa", "stupa", 200, "Stupa with pilastered drum and false gable"),
      B("Monastery", "monastery", 200, "Small vihara beside it"),
    ],
  },
  {
    id: "baho-dheri", name: "Baho Dheri", group: "gandhara", kind: "monastery",
    lat: 34.16, lon: 71.94, from: 100, to: 400, polity: "Kushan", modern: "Mardan, Khyber Pakhtunkhwa",
    summary: "A mound in the Peshawar valley with a stupa and monastery, its sculpture scattered to museums in the colonial period.",
    wiki: "Baho Dheri",
    buildings: [
      B("Stupa", "stupa", 150, "Stupa on a high plinth"),
      B("Monastery", "monastery", 150, "Cells and court beside the stupa"),
    ],
  },
  {
    id: "palatu-dheri", name: "Palatu Dheri", group: "gandhara", kind: "monastery",
    lat: 34.06, lon: 71.78, from: 100, to: 400, polity: "Kushan", modern: "Peshawar valley, Khyber Pakhtunkhwa",
    summary: "One of the many low mounds of the Peshawar valley, a stupa and vihara known chiefly from the sculpture dug out of it.",
    wiki: "Palatu Dheri",
    buildings: [
      B("Stupa", "stupa", 150, "Stupa with a moulded plinth"),
      B("Votive stupas", "stupa", 200, "Small stupas round the drum"),
    ],
  },
  {
    id: "chatpat", name: "Chatpat", group: "gandhara", kind: "monastery",
    lat: 34.85, lon: 71.55, from: 100, to: 400, polity: "Kushan", modern: "Bajaur, Khyber Pakhtunkhwa",
    summary: "A monastery in Bajaur with a stupa court and a reliquary deposit, on the road from Gandhara into the Kunar valley.",
    wiki: "Chatpat",
    buildings: [
      B("Stupa", "stupa", 150, "Stupa at the head of the court"),
      B("Reliquary", "monument", 150, "Relic deposit from the stupa core"),
      B("Monastery", "monastery", 150, "Cells round a square court"),
    ],
  },
  {
    id: "tapa-shotor", name: "Tapa Shotor", group: "gandhara", kind: "monastery",
    lat: 34.366, lon: 70.469, from: 100, to: 400, polity: "Kushan", modern: "Hadda, Nangarhar, Afghanistan",
    summary: "A Hadda monastery whose vaulted corridor was lined with painted clay figures, the clearest link between Gandharan sculpture and later Central Asian painting.",
    wiki: "Tapa Shotor",
    buildings: [
      B("Shrine corridor", "sanctuary", 200, "Vaulted passage lined with painted clay Buddhas and monks"),
      B("Stupa", "stupa", 150, "Stupa of the monastery"),
      B("Monastery", "monastery", 150, "Cells and courts cut into the loess"),
    ],
  },
  {
    id: "fundukistan", name: "Fundukistan", group: "gandhara", kind: "monastery",
    lat: 34.60, lon: 69.05, from: 200, to: 600, polity: "Kushan · Shahi", modern: "Kabul",
    summary: "A monastery in the hills above Kabul, with a stupa and the cells of a community that outlasted the Kushans.",
    wiki: "Fundukistan",
    buildings: [
      B("Stupa", "stupa", 300, "Stupa on a terrace above the valley"),
      B("Monastery", "monastery", 300, "Cells and court beside it"),
    ],
  },
  {
    id: "ajina-tepe", name: "Ajina Tepe", group: "bactria", kind: "monastery",
    lat: 37.798, lon: 68.854, from: 600, to: 800, polity: "Tokharistan", modern: "Vakhsh valley, Khatlon, Tajikistan",
    summary: "A monastery in the Vakhsh valley east of Bokhtar whose long corridor held a 13-metre reclining Buddha, the largest of the parinirvana figures of Central Asia.",
    wiki: "Ajina Tepe",
    buildings: [
      B("Reclining Buddha", "sculpture", 650, "Thirteen-metre clay figure in a vaulted corridor"),
      B("Stupa", "stupa", 650, "Stupa of the monastery"),
      B("Monastery", "monastery", 650, "Courts and cells around the shrine"),
    ],
  },

  /* ================================================================ *
   * STUPAS OF THE KABUL VALLEY AND THE PUNJAB
   * ================================================================ */
  {
    id: "kanishka-stupa", name: "Kanishka stupa (Shah-ji-ki-Dheri)", also: ["Shah-ji-ki-Dheri", "Kaniṣka stupa"], group: "gandhara", kind: "sanctuary",
    lat: 34.000, lon: 71.592, from: 100, to: 600, polity: "Kushan", modern: "Peshawar, Khyber Pakhtunkhwa, Pakistan",
    summary: "The great stupa of Kanishka outside Peshawar, which Chinese pilgrims describe as 200 m tall and which yielded the reliquary casket naming the emperor.",
    wiki: "Kanishka stupa",
    buildings: [
      B("Kanishka stupa", "stupa", 150, "Timber-braced brick tower on a stepped plinth"),
      B("Reliquary deposit", "monument", 150, "Casket inscribed with Kanishka's name, found in 1908"),
      B("Monastery", "monastery", 200, "Vihara beside the stupa court"),
    ],
  },
  {
    id: "guldara", name: "Guldara", group: "gandhara", kind: "sanctuary",
    lat: 34.417, lon: 69.167, from: 100, to: 400, polity: "Kushan", modern: "Kabul province, Afghanistan",
    summary: "Kushan stupa on a hill south of Kabul, its tall square plinth and corner pilasters still standing above the Logar valley.",
    wiki: "Guldara stupa",
    buildings: [
      B("Guldara stupa", "stupa", 150, "Stupa on a high plinth with corner shafts"),
      B("Monastery", "monastery", 200, "Small vihara on the terrace below"),
    ],
  },
  {
    id: "sphola", name: "Sphola stupa", also: ["Sphola"], group: "gandhara", kind: "sanctuary",
    lat: 34.075, lon: 71.208, from: 100, to: 500, polity: "Kushan", modern: "Khyber district, Khyber Pakhtunkhwa, Pakistan",
    summary: "Stupa beside the Khyber pass road, one of a chain of Buddhist monuments on the route between Peshawar and Kabul.",
    wiki: "Sphola Stupa",
    buildings: [
      B("Sphola stupa", "stupa", 200, "Domed stupa on a stepped base"),
      B("Votive stupas", "stupa", 250, "Small stupas round the main mound"),
    ],
  },
  {
    id: "bhallar", name: "Bhallar stupa", also: ["Bhallar"], group: "gandhara", kind: "sanctuary",
    lat: 33.813, lon: 72.825, from: 100, to: 400, polity: "Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Kushan stupa south of Sirkap with a monastery and a votive court beside it, one of the Taxila valley's larger monuments.",
    wiki: "Bhallar stupa",
    buildings: [
      B("Bhallar stupa", "stupa", 150, "Stupa with a moulded drum on a square plinth"),
      B("Monastery", "monastery", 200, "Cells and court beside the stupa"),
    ],
  },
  {
    id: "kunala", name: "Kunala stupa", also: ["Kunāla stupa"], group: "gandhara", kind: "sanctuary",
    lat: 33.750, lon: 72.830, from: -260, to: 300, polity: "Mauryan · Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Stupa at Taxila associated by tradition with Kunala, Ashoka's son, and encased and enlarged in the Kushan period.",
    wiki: "Kunala Stupa",
    buildings: [
      B("Kunala stupa", "stupa", -250, "Mauryan foundation, later wrapped in a larger drum"),
      B("Votive stupas", "stupa", 150, "Small stupas of the later phase"),
    ],
  },
  {
    id: "pippala", name: "Pippala stupa", group: "gandhara", kind: "sanctuary",
    lat: 33.766, lon: 72.866, from: 100, to: 400, polity: "Kushan", modern: "Taxila, Punjab, Pakistan",
    summary: "Small stupa on the Dharmarajika ridge, part of the dense Buddhist landscape east of Sirkap.",
    buildings: [
      B("Pippala stupa", "stupa", 150, "Stupa on a low terrace"),
    ],
  },
];
