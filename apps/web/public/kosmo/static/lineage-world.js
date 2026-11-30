/* Lineage of Mankind — a staged genealogy for the whole species, on a timeline.
 *
 * Two kinds of data meet here, and the page keeps them apart:
 *   - counts: exact integers. Every node is split among its children with a
 *     largest-remainder allocation, so the children always add back to the
 *     parent and the whole wheel always adds back to the population of the
 *     selected date.
 *   - everything else: gene types, arrival dates, migrations, names, places,
 *     ages, household links. Fabricated from seeded data, so the same wedge at
 *     the same date always shows the same story.
 *
 * Two views over the same arithmetic:
 *   Places      continent > region > surname lineage > family group > age cohort
 *   Gene types  mtDNA haplogroup tree > the places each type is found in
 *
 * The headcount is a parameter (?n=<int> or the header field): it sets the
 * present-day total, and the whole demographic curve is scaled to meet it.
 */
(function () {
  "use strict";

  var DEFAULT_TOTAL = 8200000000;
  var BASE_TOTAL = 8200000000;
  var EPOCH_MAX = 70000;
  var MAX_RINGS = 4;
  var YEAR = 2026;

  /* ------------------------------------------------------------------ *
   * deterministic arithmetic
   * ------------------------------------------------------------------ */

  function hash32(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function rngFrom(seedStr) {
    return mulberry32(hash32(seedStr));
  }

  /* Split `total` into len(weights) integers that sum to exactly total. */
  function allocate(total, weights) {
    var sum = weights.reduce(function (a, b) {
      return a + b;
    }, 0);
    if (!weights.length || sum <= 0) return [];
    var raw = weights.map(function (w) {
      return (total * w) / sum;
    });
    var out = raw.map(Math.floor);
    var given = out.reduce(function (a, b) {
      return a + b;
    }, 0);
    var left = total - given;
    var order = raw
      .map(function (v, i) {
        return [v - Math.floor(v), i];
      })
      .sort(function (a, b) {
        return b[0] - a[0];
      });
    for (var k = 0; k < left; k++) out[order[k % order.length][1]] += 1;
    return out;
  }

  function pick(rng, arr, n) {
    var copy = arr.slice();
    var out = [];
    while (out.length < n && copy.length) {
      var i = Math.floor(rng() * copy.length);
      out.push(copy.splice(i, 1)[0]);
    }
    return out;
  }

  function roman(n) {
    var map = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
    return map[n] || String(n);
  }

  /* ------------------------------------------------------------------ *
   * population curve, staged from order-of-magnitude estimates
   * ------------------------------------------------------------------ */

  var POP_ANCHORS = [
    [0, 8200000000],
    [26, 6200000000],
    [50, 4400000000],
    [100, 1800000000],
    [200, 1000000000],
    [500, 400000000],
    [1000, 250000000],
    [2000, 60000000],
    [5000, 10000000],
    [8000, 6000000],
    [12000, 4000000],
    [30000, 1500000],
    [50000, 500000],
    [70000, 200000],
  ];

  function populationAt(total, t) {
    var scale = total / BASE_TOTAL;
    var a = POP_ANCHORS;
    var lo = a[0];
    var hi = a[a.length - 1];
    for (var i = 0; i < a.length - 1; i++) {
      if (t >= a[i][0] && t <= a[i + 1][0]) {
        lo = a[i];
        hi = a[i + 1];
        break;
      }
    }
    var span = hi[0] - lo[0];
    var f = span === 0 ? 0 : (t - lo[0]) / span;
    var v = Math.exp(Math.log(lo[1]) + (Math.log(hi[1]) - Math.log(lo[1])) * f);
    return Math.max(1, Math.round(v * scale));
  }

  function epochLabel(t) {
    if (t > 55000) return "Out of Africa";
    if (t > 30000) return "Upper Paleolithic";
    if (t > 18000) return "Last Glacial Maximum";
    if (t > 11000) return "Late Pleistocene";
    if (t > 5000) return "Neolithic";
    if (t > 2800) return "Bronze Age";
    if (t > 1200) return "Iron Age & classical";
    if (t > 500) return "Medieval";
    if (t > 250) return "Early modern";
    if (t > 100) return "Industrial";
    if (t > 25) return "Modern";
    return "Today";
  }

  /* ------------------------------------------------------------------ *
   * the staged world
   * ------------------------------------------------------------------ */

  var CONTINENTS = [
    {
      name: "Asia",
      weight: 0.591,
      hue: 32,
      regions: [
        {
          name: "South Asia",
          weight: 0.335,
          surnames: ["Sharma", "Patel", "Kumar", "Singh", "Rahman", "Iyer"],
          given: ["Arjun", "Priya", "Rahul", "Meera", "Farhan", "Anaya", "Vikram", "Sana"],
        },
        {
          name: "East Asia",
          weight: 0.25,
          surnames: ["Nakamura", "Tanaka", "Chen", "Wang", "Li", "Zhang"],
          given: ["Haruki", "Yuna", "Wei", "Mei", "Jun", "Xinyi", "Soo-ah", "Kenji"],
        },
        {
          name: "Southeast Asia",
          weight: 0.14,
          surnames: ["Nguyen", "Tran", "Santos", "Reyes", "Chai", "Lim"],
          given: ["Minh", "Lan", "Josefa", "Bayu", "Mali", "Anh", "Dewi", "Ravi"],
        },
        {
          name: "West Asia",
          weight: 0.072,
          surnames: ["Haddad", "Yilmaz", "Aziz", "Farah", "Rostami", "Kaya"],
          given: ["Yusuf", "Layla", "Emre", "Nadia", "Omar", "Derya", "Reza", "Salma"],
        },
        {
          name: "Central Asia",
          weight: 0.02,
          surnames: ["Nazarov", "Karimov", "Tursun", "Ahmadi", "Bekov", "Sadykov"],
          given: ["Timur", "Aizada", "Rustam", "Gulnara", "Bekzod", "Zarina"],
        },
        {
          name: "North Asia",
          weight: 0.002,
          surnames: ["Sokolov", "Ivanov", "Tygyn", "Baishev", "Petrov", "Nikolaev"],
          given: ["Aysen", "Dmitri", "Sardaana", "Nika", "Timofei", "Tuyaara"],
        },
      ],
    },
    {
      name: "Africa",
      weight: 0.184,
      hue: 140,
      regions: [
        {
          name: "West Africa",
          weight: 0.4,
          surnames: ["Okafor", "Adeyemi", "Mensah", "Diallo", "Boateng", "Eze"],
          given: ["Chidi", "Amara", "Kofi", "Fatou", "Ngozi", "Tunde", "Ama", "Ibrahim"],
        },
        {
          name: "East Africa",
          weight: 0.28,
          surnames: ["Bekele", "Haile", "Mwangi", "Otieno", "Abebe", "Njoroge"],
          given: ["Selam", "Dawit", "Wanjiru", "Juma", "Hana", "Baraka", "Amina", "Tesfaye"],
        },
        {
          name: "North Africa",
          weight: 0.16,
          surnames: ["Haddad", "Mansour", "Benali", "Farouk", "Ziani", "Nasser"],
          given: ["Youssef", "Layla", "Karim", "Nour", "Samir", "Amel", "Hicham", "Salma"],
        },
        {
          name: "Central Africa",
          weight: 0.1,
          surnames: ["Mbala", "Nkosi", "Ilunga", "Kabeya", "Moyo", "Tshibanda"],
          given: ["Nsimba", "Ayo", "Lwazi", "Zola", "Kito", "Mireille", "Bokani", "Sifa"],
        },
        {
          name: "Southern Africa",
          weight: 0.06,
          surnames: ["Dlamini", "Ndlovu", "Khumalo", "Mokoena", "Sithole", "Mabaso"],
          given: ["Thabo", "Naledi", "Sipho", "Lerato", "Andile", "Zanele", "Kagiso", "Pumzile"],
        },
      ],
    },
    {
      name: "Europe",
      weight: 0.092,
      hue: 212,
      regions: [
        {
          name: "Western Europe",
          weight: 0.31,
          surnames: ["Moreau", "Dubois", "Rossi", "Weber", "Fischer", "Laurent"],
          given: ["Élodie", "Lucas", "Marta", "Henri", "Clara", "Jonas", "Ines", "Théo"],
        },
        {
          name: "Eastern Europe",
          weight: 0.35,
          surnames: ["Kowalski", "Novak", "Petrov", "Horváth", "Ivanova", "Zając"],
          given: ["Zofia", "Marek", "Katarina", "Piotr", "Elena", "Tomasz", "Ivana", "Lukas"],
        },
        {
          name: "Southern Europe",
          weight: 0.22,
          surnames: ["García", "Ricci", "Papadopoulos", "Silva", "Costa", "Marku"],
          given: ["Sofía", "Matteo", "Eleni", "João", "Inês", "Nikos", "Carla", "Duarte"],
        },
        {
          name: "Northern Europe",
          weight: 0.12,
          surnames: ["Andersen", "Lindqvist", "Sørensen", "Virtanen", "Berg", "Halvorsen"],
          given: ["Astrid", "Emil", "Freja", "Magnus", "Sigrid", "Oskar", "Ingrid", "Nils"],
        },
      ],
    },
    {
      name: "North America",
      weight: 0.074,
      hue: 268,
      regions: [
        {
          name: "United States",
          weight: 0.55,
          surnames: ["Whitaker", "Alvarez", "Brooks", "Chen", "Okafor", "Ramirez"],
          given: ["Jordan", "Maya", "Ethan", "Alexis", "Marcus", "Grace", "Devon", "Sofia"],
        },
        {
          name: "Mexico & Central America",
          weight: 0.28,
          surnames: ["Hernández", "Morales", "Castillo", "Vega", "Ramos", "Cabrera"],
          given: ["Diego", "Ximena", "Mateo", "Valeria", "Emiliano", "Luisa", "Itzel", "Bruno"],
        },
        {
          name: "Canada",
          weight: 0.09,
          surnames: ["Tremblay", "MacLeod", "Fraser", "Nguyen", "Bouchard", "Sinclair"],
          given: ["Chloé", "Liam", "Amélie", "Noah", "Sadie", "Owen", "Rivka", "Émile"],
        },
        {
          name: "Caribbean",
          weight: 0.08,
          surnames: ["Joseph", "Charles", "Williams", "Pierre", "Baptiste", "Reid"],
          given: ["Kendra", "Malik", "Anika", "Jérôme", "Shanice", "Andre", "Nia", "Jean-Luc"],
        },
      ],
    },
    {
      name: "South America",
      weight: 0.0535,
      hue: 4,
      regions: [
        {
          name: "Brazil",
          weight: 0.43,
          surnames: ["Ferreira", "Almeida", "Souza", "Oliveira", "Barbosa", "Nascimento"],
          given: ["Beatriz", "Thiago", "Camila", "Rafael", "Larissa", "Gabriel", "Iracema", "Caio"],
        },
        {
          name: "Andean states",
          weight: 0.26,
          surnames: ["Quispe", "Mamani", "Flores", "Condori", "Chávez", "Rojas"],
          given: ["Inti", "Lucía", "Diego", "Killa", "Andrés", "Nayra", "Rumi", "Pilar"],
        },
        {
          name: "Southern Cone",
          weight: 0.21,
          surnames: ["Fernández", "González", "Pereyra", "Duarte", "Acosta", "Sosa"],
          given: ["Valentina", "Santiago", "Martina", "Facundo", "Julieta", "Bruno", "Agustina", "Matías"],
        },
        {
          name: "Amazonia",
          weight: 0.1,
          surnames: ["Tavares", "Mendes", "Farias", "Barros", "Pires", "Moraes"],
          given: ["Iara", "Raoni", "Cauã", "Tainá", "Bira", "Moara", "Aru", "Jaci"],
        },
      ],
    },
    {
      name: "Oceania",
      weight: 0.0055,
      hue: 178,
      regions: [
        {
          name: "Australia & Aotearoa",
          weight: 0.66,
          surnames: ["Kelly", "Ngata", "Walker", "Rangi", "Baker", "Whareki"],
          given: ["Aroha", "Jack", "Tia", "Liam", "Marama", "Ruby", "Hine", "Owen"],
        },
        {
          name: "Melanesia",
          weight: 0.18,
          surnames: ["Kila", "Namaliu", "Wenda", "Tari", "Sipa", "Arua"],
          given: ["Mere", "John", "Lina", "Peter", "Ana", "David", "Wari", "Esi"],
        },
        {
          name: "Polynesia",
          weight: 0.1,
          surnames: ["Tuilagi", "Kealoha", "Faleolo", "Latu", "Tui", "Mahe"],
          given: ["Sina", "Manu", "Leilani", "Tevita", "Moana", "Koa", "Maria", "Tavita"],
        },
        {
          name: "Micronesia",
          weight: 0.06,
          surnames: ["Heine", "Elias", "Tomeing", "Nena", "Alik", "Kiliuwe"],
          given: ["Maria", "Kimo", "Elina", "Junior", "Lina", "Ben", "Kathy", "Terry"],
        },
      ],
    },
  ];

  /* [years ago the region was first occupied, growth exponent] */
  var REGION_TIME = {
    "West Africa": [90000, 0.7],
    "East Africa": [90000, 0.7],
    "North Africa": [85000, 0.8],
    "Central Africa": [80000, 0.8],
    "Southern Africa": [70000, 0.9],
    "South Asia": [62000, 1.1],
    "East Asia": [52000, 1.0],
    "Southeast Asia": [56000, 1.0],
    "West Asia": [71000, 0.9],
    "Central Asia": [46000, 1.2],
    "North Asia": [36000, 1.4],
    "Western Europe": [44000, 1.2],
    "Eastern Europe": [43000, 1.2],
    "Southern Europe": [45000, 1.1],
    "Northern Europe": [42000, 1.3],
    "United States": [18000, 1.9],
    "Mexico & Central America": [16000, 2.0],
    "Canada": [17000, 2.0],
    Caribbean: [8000, 2.2],
    Brazil: [15000, 2.0],
    "Andean states": [14000, 2.1],
    "Southern Cone": [14000, 2.1],
    Amazonia: [15000, 2.0],
    "Australia & Aotearoa": [48000, 1.5],
    Melanesia: [48000, 1.5],
    Polynesia: [3200, 2.2],
    Micronesia: [3600, 2.2],
  };

  var COHORTS = [
    { name: "0–14", w: 0.255 },
    { name: "15–29", w: 0.225 },
    { name: "30–44", w: 0.205 },
    { name: "45–59", w: 0.17 },
    { name: "60–74", w: 0.105 },
    { name: "75+", w: 0.04 },
  ];

  /* ------------------------------------------------------------------ *
   * staged gene types: a simplified mtDNA haplogroup tree
   * ------------------------------------------------------------------ */

  var HAPLO = [
    { id: "root", name: "mtDNA MRCA", parent: null, hue: 200, originBP: 160000 },
    { id: "L0", name: "L0", parent: "root", hue: 30, originBP: 120000 },
    { id: "L1", name: "L1", parent: "root", hue: 14, originBP: 115000 },
    { id: "L2", name: "L2", parent: "root", hue: 350, originBP: 105000 },
    { id: "L3", name: "L3", parent: "root", hue: 190, originBP: 70000 },
    { id: "M", name: "M", parent: "L3", hue: 168, originBP: 60000 },
    { id: "M1", name: "M1", parent: "M", hue: 160, originBP: 45000 },
    { id: "M-SA", name: "M (South Asian)", parent: "M", hue: 175, originBP: 55000 },
    { id: "M7", name: "M7", parent: "M", hue: 150, originBP: 45000 },
    { id: "N", name: "N", parent: "L3", hue: 210, originBP: 65000 },
    { id: "N-WA", name: "N (West Asian)", parent: "N", hue: 205, originBP: 60000 },
    { id: "A", name: "A", parent: "N", hue: 220, originBP: 50000 },
    { id: "S", name: "S", parent: "N", hue: 196, originBP: 50000 },
    { id: "X", name: "X", parent: "N", hue: 240, originBP: 32000 },
    { id: "R", name: "R", parent: "N", hue: 268, originBP: 55000 },
    { id: "H", name: "H", parent: "R", hue: 275, originBP: 25000 },
    { id: "U", name: "U", parent: "R", hue: 258, originBP: 42000 },
    { id: "J", name: "J", parent: "R", hue: 285, originBP: 40000 },
    { id: "T", name: "T", parent: "R", hue: 300, originBP: 38000 },
    { id: "B", name: "B", parent: "R", hue: 250, originBP: 50000 },
    { id: "F", name: "F", parent: "R", hue: 232, originBP: 48000 },
    { id: "R-other", name: "R (undifferentiated)", parent: "R", hue: 290, originBP: 52000 },
    { id: "D", name: "D", parent: "N", hue: 315, originBP: 48000 },
    { id: "C", name: "C", parent: "N", hue: 330, originBP: 45000 },
    { id: "E", name: "E", parent: "N", hue: 340, originBP: 40000 },
  ];

  var HAPLO_BY_ID = {};
  HAPLO.forEach(function (h) {
    HAPLO_BY_ID[h.id] = h;
  });

  var LEAVES = HAPLO.filter(function (h) {
    return !HAPLO.some(function (o) {
      return o.parent === h.id;
    });
  });

  /* when each leaf first appears on each continent (years BP) */
  var HAPLO_ARRIVE = {
    L0: { Africa: 90000, Europe: 3000, "North America": 500, "South America": 500 },
    L1: { Africa: 90000, Europe: 2500, "North America": 500, "South America": 500 },
    L2: { Africa: 85000, Europe: 6000, Asia: 4000, "North America": 500, "South America": 500 },
    M1: { Africa: 50000, Europe: 5000, Asia: 5000 },
    "M-SA": { Asia: 56000, Oceania: 26000 },
    M7: { Asia: 45000, Oceania: 5000 },
    "N-WA": { Asia: 60000, Europe: 40000, Africa: 45000, Oceania: 30000 },
    A: { Asia: 45000, "North America": 16000, "South America": 15000 },
    S: { Oceania: 50000, Asia: 40000 },
    X: { Europe: 32000, Asia: 25000, "North America": 15000, "South America": 14000 },
    H: { Europe: 25000, Asia: 15000, Africa: 12000, "North America": 600, "South America": 600, Oceania: 300 },
    U: { Europe: 42000, Asia: 40000, Africa: 30000, "North America": 700 },
    J: { Asia: 40000, Europe: 20000, Africa: 15000, Oceania: 500, "North America": 700 },
    T: { Asia: 38000, Europe: 20000, Africa: 12000, "North America": 700 },
    B: { Asia: 45000, Oceania: 5000, "North America": 16000, "South America": 15000, Europe: 3000 },
    F: { Asia: 48000, Oceania: 4000, Europe: 6000 },
    "R-other": { Asia: 50000, Europe: 30000, Oceania: 20000, "North America": 900 },
    D: { Asia: 45000, "North America": 16000, "South America": 15000, Europe: 8000 },
    C: { Asia: 45000, "North America": 17000, "South America": 15000, Europe: 6000 },
    E: { Asia: 40000, Oceania: 6000 },
  };

  /* staged present-day mix of each region, by leaf haplogroup */
  var REGION_MT = {
    "East Africa": { L0: 0.12, L1: 0.06, L2: 0.18, M1: 0.5, "N-WA": 0.14 },
    "West Africa": { L0: 0.12, L1: 0.3, L2: 0.48, U: 0.1 },
    "Central Africa": { L0: 0.18, L1: 0.32, L2: 0.4, M1: 0.1 },
    "Southern Africa": { L0: 0.5, L1: 0.05, L2: 0.2, M1: 0.25 },
    "North Africa": { L0: 0.05, L1: 0.05, L2: 0.15, M1: 0.05, H: 0.12, J: 0.18, T: 0.12, U: 0.18, X: 0.1 },
    "West Asia": { J: 0.24, T: 0.16, U: 0.14, H: 0.08, "N-WA": 0.12, M1: 0.02, "R-other": 0.14, X: 0.05, L2: 0.05 },
    "South Asia": { "M-SA": 0.35, "R-other": 0.2, U: 0.1, "N-WA": 0.06, J: 0.06, F: 0.06, B: 0.04, H: 0.03, T: 0.04, M7: 0.05, L2: 0.01 },
    "East Asia": { B: 0.18, F: 0.22, D: 0.18, A: 0.08, C: 0.07, M7: 0.05, "N-WA": 0.05, "R-other": 0.05, U: 0.05, M1: 0.07 },
    "Southeast Asia": { M7: 0.18, E: 0.18, B: 0.15, F: 0.12, "M-SA": 0.12, "N-WA": 0.05, D: 0.05, C: 0.05, L2: 0.1 },
    "Central Asia": { D: 0.2, C: 0.15, H: 0.1, U: 0.12, J: 0.08, "M-SA": 0.1, "R-other": 0.1, A: 0.05, F: 0.05, "N-WA": 0.05 },
    "North Asia": { D: 0.28, C: 0.22, A: 0.18, B: 0.08, F: 0.06, U: 0.05, "N-WA": 0.03, "M-SA": 0.05, "R-other": 0.05 },
    "Western Europe": { H: 0.44, U: 0.13, J: 0.09, T: 0.09, X: 0.02, "R-other": 0.12, "N-WA": 0.03, M1: 0.03, L2: 0.05 },
    "Eastern Europe": { H: 0.38, U: 0.18, J: 0.08, T: 0.07, "R-other": 0.15, X: 0.03, D: 0.04, A: 0.03, "N-WA": 0.04 },
    "Southern Europe": { H: 0.4, U: 0.12, J: 0.13, T: 0.12, "R-other": 0.12, X: 0.03, L2: 0.05, M1: 0.03 },
    "Northern Europe": { H: 0.45, U: 0.18, J: 0.05, T: 0.05, "R-other": 0.18, X: 0.03, D: 0.02, "N-WA": 0.04 },
    "United States": { H: 0.35, U: 0.12, J: 0.06, T: 0.05, "R-other": 0.1, B: 0.08, D: 0.06, A: 0.05, C: 0.05, X: 0.03, L2: 0.03, L1: 0.01, L0: 0.01 },
    "Mexico & Central America": { B: 0.22, A: 0.18, C: 0.12, D: 0.12, H: 0.12, U: 0.06, J: 0.04, "R-other": 0.06, X: 0.04, L2: 0.04 },
    Canada: { H: 0.38, U: 0.12, J: 0.05, T: 0.04, "R-other": 0.1, B: 0.08, D: 0.08, A: 0.06, C: 0.06, X: 0.03 },
    Caribbean: { H: 0.2, B: 0.15, A: 0.12, C: 0.08, D: 0.06, "R-other": 0.1, J: 0.05, L1: 0.12, L2: 0.1, L0: 0.02 },
    Brazil: { B: 0.18, A: 0.15, C: 0.12, D: 0.1, H: 0.15, U: 0.06, J: 0.03, T: 0.03, "R-other": 0.07, L2: 0.06, L1: 0.03, L0: 0.02 },
    "Andean states": { B: 0.25, A: 0.2, C: 0.12, D: 0.15, H: 0.1, U: 0.05, "R-other": 0.05, X: 0.04, L2: 0.02, J: 0.02 },
    "Southern Cone": { B: 0.2, A: 0.16, C: 0.12, D: 0.1, H: 0.14, U: 0.06, J: 0.04, T: 0.03, "R-other": 0.08, L2: 0.03, L0: 0.01, L1: 0.03 },
    Amazonia: { B: 0.22, A: 0.2, C: 0.12, D: 0.12, H: 0.1, U: 0.04, "R-other": 0.06, X: 0.06, L2: 0.04, L1: 0.02, L0: 0.02 },
    "Australia & Aotearoa": { S: 0.4, "M-SA": 0.12, M7: 0.05, B: 0.12, E: 0.08, H: 0.05, "R-other": 0.08, "N-WA": 0.05, J: 0.05 },
    Melanesia: { "M-SA": 0.3, M7: 0.1, E: 0.15, B: 0.15, S: 0.1, "N-WA": 0.1, F: 0.1 },
    Polynesia: { B: 0.45, M7: 0.15, E: 0.1, H: 0.05, "R-other": 0.05, "N-WA": 0.05, "M-SA": 0.05, J: 0.05, F: 0.05, U: 0.05 },
    Micronesia: { B: 0.4, E: 0.15, M7: 0.15, "M-SA": 0.1, "N-WA": 0.05, "R-other": 0.05, F: 0.1 },
  };

  /* staged movements: start is older, end is more recent (years BP) */
  var MIGRATIONS = [
    { name: "Out of Africa", from: "East Africa", to: "West Asia", haps: ["L3", "M", "N"], start: 70000, end: 58000 },
    { name: "Coastal road to Sahul", from: "South Asia", to: "Oceania", haps: ["M-SA", "S"], start: 60000, end: 50000 },
    { name: "Into Europe", from: "West Asia", to: "Europe", haps: ["U", "H"], start: 46000, end: 38000 },
    { name: "East Asian divergence", from: "South Asia", to: "East Asia", haps: ["B", "F", "D"], start: 50000, end: 40000 },
    { name: "Back into Africa", from: "West Asia", to: "North Africa", haps: ["M1", "U"], start: 30000, end: 20000 },
    { name: "Beringia", from: "North Asia", to: "North America", haps: ["A", "B", "C", "D", "X"], start: 18000, end: 14000 },
    { name: "Into South America", from: "North America", to: "South America", haps: ["A", "B", "C", "D"], start: 15000, end: 12000 },
    { name: "Neolithic farmers", from: "West Asia", to: "Europe", haps: ["H", "J", "T", "U"], start: 11000, end: 7000 },
    { name: "Steppe & Silk Road", from: "Central Asia", to: "Europe", haps: ["D", "C", "U"], start: 5000, end: 1000 },
    { name: "Bantu expansion", from: "West Africa", to: "Southern Africa", haps: ["L0", "L2", "M1"], start: 4000, end: 1000 },
    { name: "Austronesian expansion", from: "Southeast Asia", to: "Oceania", haps: ["B", "E", "M7"], start: 5000, end: 1000 },
    { name: "Polynesian voyaging", from: "Southeast Asia", to: "Polynesia", haps: ["B", "E", "M7"], start: 1200, end: 700 },
    { name: "Columbian exchange", from: "Europe", to: "North America", haps: ["H", "U", "J", "T"], start: 520, end: 200 },
  ];

  /* ------------------------------------------------------------------ *
   * descent into deep time
   * ------------------------------------------------------------------ */

  /* the trunk of the line the wheel hangs from, deepest first */
  var DEEP = [
    { id: "luca", name: "LUCA", bp: 3800000000, note: "The last universal common ancestor. Every living thing, in this wheel or not, descends from that population." },
    { id: "eukaryotes", name: "Eukaryotes", bp: 1800000000, note: "Cells with a nucleus and mitochondria — the branch that will become animals." },
    { id: "animals", name: "Animals", bp: 800000000, note: "Multicellular animals, and so every muscle, nerve and eye in the wheel." },
    { id: "vertebrates", name: "Vertebrates", bp: 500000000, note: "Backboned animals: the line that leads to fish, amphibians, reptiles and mammals." },
    { id: "mammals", name: "Mammals", bp: 200000000, note: "Warm-blooded, milk-feeding, hairy — and for a long time nocturnal and small." },
    { id: "primates", name: "Primates", bp: 65000000, note: "The order that survives the end-Cretaceous extinction as arboreal, grasping, big-brained animals." },
    { id: "hominini", name: "Hominini", bp: 6500000, note: "The human–chimpanzee split. Everything on this trunk since is our branch of it." },
    { id: "homo", name: "Homo", bp: 2800000, note: "The genus that knaps stone tools, controls fire, and walks out of Africa more than once." },
    { id: "sapiens", name: "Homo sapiens", bp: 300000, note: "Anatomically modern humans. Every person in the wheel is inside this node." },
    { id: "mtdna", name: "mtDNA MRCA", bp: 180000, note: "The most recent woman whose mitochondria every living person inherits, in an unbroken maternal line. She was not the only woman alive, and not the first human." },
  ];

  var SISTERS = {
    neanderthal: {
      id: "neanderthal",
      name: "Neanderthals",
      bp: 600000,
      parentId: "homo",
      carriers: "neanderthal",
      note: "A sister lineage that lived from Iberia to Siberia and was gone by about 40,000 BP. No living person carries their mtDNA, but their nuclear DNA survives in most people outside Africa.",
    },
    denisovan: {
      id: "denisovan",
      name: "Denisovans",
      bp: 500000,
      parentId: "homo",
      carriers: "denisovan",
      note: "Known from a handful of bones in Siberia and a jaw in Tibet. Their nuclear DNA survives at its highest frequency in Oceania.",
    },
    pan: {
      id: "pan",
      name: "Chimpanzees & bonobos",
      bp: 6500000,
      parentId: "hominini",
      carriers: "pan",
      note: "Our closest living relatives — the other branch of the split at Hominini. They are outside this wheel, which counts people only.",
    },
  };

  var SISTERS_BY_PARENT = { homo: ["neanderthal", "denisovan"], hominini: ["pan"] };

  function indexOfDeep(id) {
    for (var i = 0; i < DEEP.length; i++) if (DEEP[i].id === id) return i;
    return -1;
  }

  function dateLabel(bp) {
    if (bp >= 1e9) return (bp / 1e9).toFixed(1) + " Ga";
    if (bp >= 1e6) return (bp / 1e6).toFixed(bp >= 1e7 ? 0 : 1) + " Ma";
    if (bp >= 1e4) return Math.round(bp / 1000) + ",000 BP";
    return exact(Math.round(bp)) + " BP";
  }

  /* two-compartment log rail: 4 Ga → 1 Ma, then a break, then 1 Ma → 70,000 BP */
  function railY(bp) {
    var top = Math.log10(4e9);
    var mid = 6;
    var low = Math.log10(70000);
    if (bp >= 1e6) return 5 + 60 * ((top - Math.log10(bp)) / (top - mid));
    return 72 + 23 * ((mid - Math.log10(bp)) / (mid - low));
  }

  function carrierCount(kind) {
    if (!world) return 0;
    var africa = 0;
    var oceania = 0;
    world.children.forEach(function (c) {
      if (c.name === "Africa") africa = c.count;
      if (c.name === "Oceania") oceania = c.count;
    });
    var total = world.count;
    if (kind === "neanderthal") return Math.round((total - africa) * 0.98 + africa * 0.02);
    if (kind === "denisovan") return Math.round(oceania * 0.95 + (total - africa - oceania) * 0.02);
    return 0;
  }

  /* ------------------------------------------------------------------ *
   * world tree
   * ------------------------------------------------------------------ */

  var world = null;
  var geneRoot = null;
  var geneLeaves = {};

  function regionTime(name, t) {
    var cfg = REGION_TIME[name] || [50000, 1];
    if (t >= cfg[0]) return 0;
    return Math.pow(1 - t / cfg[0], cfg[1]);
  }

  function buildWorld(total, t) {
    var root = {
      id: "world",
      name: "Homo sapiens",
      kind: "species",
      count: total,
      depth: 0,
      hue: 200,
      parent: null,
      path: ["Homo sapiens"],
      children: [],
    };

    /* a continent's weight is its present share scaled by how much of it is
       occupied at this date; entirely unoccupied continents drop out */
    var branches = CONTINENTS.map(function (c) {
      var base = c.regions.reduce(function (sum, r) {
        return sum + r.weight;
      }, 0);
      var now = c.regions.reduce(function (sum, r) {
        return sum + r.weight * regionTime(r.name, t);
      }, 0);
      return { c: c, w: (c.weight * now) / base };
    }).filter(function (b) {
      return b.w > 0;
    });
    if (!branches.length) {
      branches = CONTINENTS.map(function (c) {
        return { c: c, w: c.weight };
      });
    }

    var cCounts = allocate(
      total,
      branches.map(function (b) {
        return b.w;
      }),
    );

    branches.forEach(function (branch, ci) {
      var c = branch.c;
      if (cCounts[ci] <= 0) return;
      var cNode = {
        id: "c:" + c.name,
        name: c.name,
        kind: "continent",
        count: cCounts[ci],
        depth: 1,
        hue: c.hue,
        parent: root,
        path: root.path.concat(c.name),
        children: [],
      };
      root.children.push(cNode);

      var liveRegions = c.regions
        .map(function (r) {
          return { r: r, w: r.weight * regionTime(r.name, t) };
        })
        .filter(function (e) {
          return e.w > 0;
        });

      var rCounts = allocate(
        cNode.count,
        liveRegions.map(function (e) {
          return e.w;
        }),
      );

      liveRegions.forEach(function (entry, ri) {
        var region = entry.r;
        if (rCounts[ri] <= 0) return;
        var rNode = {
          id: cNode.id + "/" + region.name,
          name: region.name,
          kind: "region",
          count: rCounts[ri],
          depth: 2,
          hue: c.hue,
          continent: c.name,
          parent: cNode,
          path: cNode.path.concat(region.name),
          pool: { surnames: region.surnames, given: region.given },
          children: [],
        };
        cNode.children.push(rNode);

        var rng = rngFrom(rNode.id);
        var lineageCount = 4 + Math.floor(rng() * 3);
        var surnames = pick(rng, region.surnames, Math.min(lineageCount, region.surnames.length));
        while (surnames.length < lineageCount) {
          surnames.push(region.surnames[surnames.length % region.surnames.length]);
        }

        var lCounts = allocate(
          rNode.count,
          surnames.map(function () {
            return 0.35 + rng() * 1.65;
          }),
        );

        surnames.forEach(function (surname, li) {
          if (lCounts[li] <= 0) return;
          var lNode = {
            id: rNode.id + "/" + surname,
            name: "the " + surname + " line",
            kind: "lineage",
            surname: surname,
            count: lCounts[li],
            depth: 3,
            hue: c.hue,
            continent: c.name,
            parent: rNode,
            region: rNode,
            path: rNode.path.concat("the " + surname + " line"),
            children: [],
          };
          rNode.children.push(lNode);

          var clusterCount = 5 + Math.floor(rng() * 5);
          var clCounts = allocate(
            lNode.count,
            Array.from({ length: clusterCount }, function () {
              return 0.5 + rng() * 1.5;
            }),
          );

          clCounts.forEach(function (count, cli) {
            if (count <= 0) return;
            lNode.children.push({
              id: lNode.id + "/" + (cli + 1),
              name: surname + " · family group " + roman(cli + 1),
              kind: "cluster",
              surname: surname,
              count: count,
              depth: 4,
              hue: c.hue,
              continent: c.name,
              parent: lNode,
              region: rNode,
              path: lNode.path.concat("family group " + roman(cli + 1)),
              children: [],
            });
          });
        });
      });
    });

    return root;
  }

  /* ------------------------------------------------------------------ *
   * gene tree at a date
   * ------------------------------------------------------------------ */

  function arrivalOf(leafId, continent) {
    var m = HAPLO_ARRIVE[leafId];
    return (m && m[continent]) || HAPLO_BY_ID[leafId].originBP;
  }

  var RAMP_NORM = 1 - Math.exp(-1 / 0.35);

  function ramp(leafId, continent, t) {
    var arrive = arrivalOf(leafId, continent);
    if (t >= arrive) return 0;
    return (1 - Math.exp(-(arrive - t) / (arrive * 0.35))) / RAMP_NORM;
  }

  function buildGenes(worldRoot, total, t) {
    var nodes = {};
    HAPLO.forEach(function (h) {
      nodes[h.id] = {
        id: "gene:" + h.id,
        hapId: h.id,
        name: h.name,
        kind: "gene",
        count: 0,
        hue: h.hue,
        originBP: h.originBP,
        parent: null,
        path: [],
        children: [],
        byRegion: [],
        region: null,
        continent: null,
        depth: 0,
      };
    });

    HAPLO.forEach(function (h) {
      if (!h.parent) return;
      nodes[h.id].parent = nodes[h.parent];
      nodes[h.parent].children.push(nodes[h.id]);
    });

    function setPath(n, base) {
      n.depth = base ? base.depth + 1 : 0;
      n.path = base ? base.path.concat(n.name) : ["mtDNA lineages"];
      n.children.forEach(function (c) {
        setPath(c, n);
      });
    }
    setPath(nodes.root, null);

    var regionNodes = [];
    worldRoot.children.forEach(function (c) {
      c.children.forEach(function (r) {
        regionNodes.push(r);
      });
    });

    regionNodes.forEach(function (rNode) {
      var table = REGION_MT[rNode.name] || {};
      var ids = Object.keys(table).filter(function (id) {
        return HAPLO_BY_ID[id];
      });
      var ws = ids
        .map(function (id) {
          return { id: id, w: table[id] * ramp(id, rNode.continent, t) };
        })
        .filter(function (e) {
          return e.w > 0;
        });

      if (!ws.length && ids.length) {
        var first = ids
          .map(function (id) {
            return { id: id, arrive: arrivalOf(id, rNode.continent) };
          })
          .sort(function (a, b) {
            return b.arrive - a.arrive;
          })[0];
        ws = [{ id: first.id, w: 1 }];
      }
      if (!ws.length) return;

      var counts = allocate(
        rNode.count,
        ws.map(function (e) {
          return e.w;
        }),
      );

      var mix = [];
      ws.forEach(function (e, i) {
        if (counts[i] <= 0) return;
        var leaf = nodes[e.id];
        leaf.count += counts[i];
        leaf.byRegion.push({ name: rNode.name, node: rNode, count: counts[i] });
        mix.push({ id: e.id, name: leaf.name, count: counts[i] });
      });
      mix.sort(function (a, b) {
        return b.count - a.count;
      });
      rNode.geneMix = mix;
    });

    var byDepth = HAPLO.slice().sort(function (a, b) {
      return nodes[b.id].depth - nodes[a.id].depth;
    });
    byDepth.forEach(function (h) {
      var n = nodes[h.id];
      if (!n.children.length) return;
      n.count = n.children.reduce(function (sum, c) {
        return sum + c.count;
      }, 0);
    });

    LEAVES.forEach(function (h) {
      var n = nodes[h.id];
      if (!n.byRegion.length) return;
      n.byRegion.sort(function (a, b) {
        return b.count - a.count;
      });
      n.region = n.byRegion[0].node;
      n.continent = n.byRegion[0].node.continent;
      n.byRegion.forEach(function (place) {
        if (place.count <= 0) return;
        n.children.push({
          id: n.id + "/" + place.name,
          name: place.name,
          kind: "gene-region",
          count: place.count,
          hue: n.hue,
          continent: place.node.continent,
          hapId: n.hapId,
          parent: n,
          region: place.node,
          path: n.path.concat(place.name),
          children: [],
        });
      });
    });

    geneLeaves = nodes;
    nodes.root.count = nodes.root.children.reduce(function (sum, c) {
      return sum + c.count;
    }, 0);

    /* drop branches nobody carries at this date */
    HAPLO.forEach(function (h) {
      var n = nodes[h.id];
      n.children = n.children.filter(function (c) {
        return c.count > 0;
      });
    });

    return nodes.root;
  }

  /* ------------------------------------------------------------------ *
   * tree helpers
   * ------------------------------------------------------------------ */

  function childrenOf(node) {
    if (node.children && node.children.length) return node.children;
    if (node.kind === "cluster") {
      if (!node.cohorts) {
        var counts = allocate(
          node.count,
          COHORTS.map(function (c) {
            return c.w;
          }),
        );
        node.cohorts = COHORTS.map(function (c, i) {
          return {
            id: node.id + "/age:" + c.name,
            name: c.name,
            kind: "cohort",
            count: counts[i],
            depth: node.depth + 1,
            hue: 45,
            parent: node,
            region: node.region,
            continent: node.continent,
            path: node.path.concat("age " + c.name),
            children: [],
          };
        }).filter(function (n) {
          return n.count > 0;
        });
      }
      return node.cohorts;
    }
    return [];
  }

  function hasChildren(node) {
    return childrenOf(node).length > 0;
  }

  function findNode(root, id) {
    var stack = [root];
    while (stack.length) {
      var n = stack.pop();
      if (n.id === id) return n;
      childrenOf(n).forEach(function (c) {
        stack.push(c);
      });
    }
    return null;
  }

  function audit(root) {
    var tally = { continent: 0, region: 0, lineage: 0, cluster: 0, cohort: 0, gene: 0, "gene-region": 0 };
    var broken = 0;

    function walk(node) {
      if (tally[node.kind] !== undefined) tally[node.kind] += 1;
      var kids = childrenOf(node);
      if (kids.length) {
        var sum = kids.reduce(function (a, b) {
          return a + b.count;
        }, 0);
        if (sum !== node.count) broken += 1;
        kids.forEach(walk);
      }
    }
    walk(root);
    return { tally: tally, broken: broken };
  }

  /* ------------------------------------------------------------------ *
   * formatting
   * ------------------------------------------------------------------ */

  function exact(n) {
    return n.toLocaleString("en-US");
  }

  function short(n) {
    if (n >= 1e9) return (n / 1e9).toFixed(2) + " B";
    if (n >= 1e6) return (n / 1e6).toFixed(2) + " M";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + " k";
    return String(n);
  }

  function share(n, total) {
    if (!total) return "0%";
    var p = (n / total) * 100;
    if (p >= 99.9995) return "100%";
    if (p >= 1) return p.toFixed(2) + "%";
    if (p >= 0.01) return p.toFixed(3) + "%";
    return p.toFixed(5) + "%";
  }

  function yearsAgo(t) {
    var n = Math.round(t);
    if (n <= 0) return "Today";
    return exact(n) + " years ago";
  }

  function originLabel(bp) {
    if (bp == null) return "the mtDNA ancestor";
    return bp > EPOCH_MAX ? "before 70,000 BP" : "≈ " + exact(bp) + " BP";
  }

  function kindLabel(node) {
    switch (node.kind) {
      case "species":
        return "every living person";
      case "continent":
        return "continent branch";
      case "region":
        return "region branch";
      case "lineage":
        return "surname lineage";
      case "cluster":
        return "family group";
      case "gene":
        return "gene type";
      case "gene-region":
        return "gene type in one place";
      default:
        return "age cohort";
    }
  }

  /* ------------------------------------------------------------------ *
   * state
   * ------------------------------------------------------------------ */

  var state = {
    total: DEFAULT_TOTAL,
    t: 0,
    pop: DEFAULT_TOTAL,
    mode: "places",
    focusId: "world",
    pinned: null,
    hovered: null,
    highlight: null,
    sampleIndex: 0,
    deepId: null,
    familyNode: null,
    lastFamily: null,
    playing: false,
    timer: null,
    pending: null,
    raf: 0,
  };

  var els = {};

  /* ------------------------------------------------------------------ *
   * wheel
   * ------------------------------------------------------------------ */

  function colorOf(node) {
    if (node.kind === "cohort") return "hsl(45 34% 50%)";
    var light = 58;
    if (node.kind === "continent") light = 58;
    else if (node.kind === "region") light = 54;
    else if (node.kind === "lineage") light = 50;
    else if (node.kind === "cluster") light = 46;
    else if (node.kind === "gene") light = 60 - Math.min(node.depth, 3) * 6;
    else light = 46;
    if (node.kind === "gene-region") light = 40;
    var sat = node.kind === "gene-region" ? 30 : 44;
    return "hsl(" + node.hue + " " + sat + "% " + light + "%)";
  }

  function layout(node, a0, a1, rel, out) {
    var kids = childrenOf(node);
    if (!kids.length || rel >= MAX_RINGS) return;
    var cursor = a0;
    var span = a1 - a0;
    kids.forEach(function (kid) {
      var a = cursor;
      var b = cursor + (span * kid.count) / node.count;
      out.push({ node: kid, a0: a, a1: b, rel: rel });
      layout(kid, a, b, rel + 1, out);
      cursor = b;
    });
  }

  function arcPath(cx, cy, r0, r1, a0, a1) {
    var large = a1 - a0 > Math.PI ? 1 : 0;
    var x0 = cx + r1 * Math.cos(a0);
    var y0 = cy + r1 * Math.sin(a0);
    var x1 = cx + r1 * Math.cos(a1);
    var y1 = cy + r1 * Math.sin(a1);
    var x2 = cx + r0 * Math.cos(a1);
    var y2 = cy + r0 * Math.sin(a1);
    var x3 = cx + r0 * Math.cos(a0);
    var y3 = cy + r0 * Math.sin(a0);
    return (
      "M" + x0 + " " + y0 +
      "A" + r1 + " " + r1 + " 0 " + large + " 1 " + x1 + " " + y1 +
      "L" + x2 + " " + y2 +
      "A" + r0 + " " + r0 + " 0 " + large + " 0 " + x3 + " " + y3 + "Z"
    );
  }

  function svgEl(name, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, attrs[k]);
    });
    return el;
  }

  function focusNode() {
    var root = state.mode === "gene" ? geneRoot : world;
    return findNode(root, state.focusId) || root;
  }

  function matchHighlight(node) {
    var h = state.highlight;
    if (!h) return true;
    var n = node;
    while (n) {
      if (n.hapId && h.haps.has(n.hapId)) return true;
      if (h.places.has(n.name) && n.kind !== "species") return true;
      n = n.parent;
    }
    return false;
  }

  function litSet() {
    var out = Object.create(null);
    if (!state.highlight) return out;
    var root = focusNode();
    var walk = function (node) {
      var match = matchHighlight(node);
      childrenOf(node).forEach(function (kid) {
        if (walk(kid)) match = true;
      });
      if (match) out[node.id] = true;
      return match;
    };
    walk(root);
    return out;
  }

  function renderWheel() {
    var svg = els.wheel;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var cx = 400;
    var cy = 400;
    var inner = 138;
    var ringW = 56;
    var focus = focusNode();
    var items = [];
    layout(focus, -Math.PI / 2, (Math.PI / 2) * 3, 0, items);
    var lit = litSet();
    var hasHighlight = !!state.highlight;

    var g = svgEl("g", {});
    svg.appendChild(g);

    items.forEach(function (item) {
      var r0 = inner + item.rel * ringW;
      var r1 = r0 + ringW - 2;
      var on = !hasHighlight || lit[item.node.id];
      var path = svgEl("path", {
        d: arcPath(cx, cy, r0, r1, item.a0, item.a1),
        fill: colorOf(item.node),
        class: "arc" + (on ? "" : " dim") + (state.hovered === item.node ? " lit" : ""),
      });
      path.__node = item.node;
      path.addEventListener("pointerenter", function (e) {
        state.hovered = item.node;
        applyHover();
        showTip(e, item.node);
      });
      path.addEventListener("pointermove", moveTip);
      path.addEventListener("pointerleave", function () {
        state.hovered = null;
        applyHover();
        hideTip();
      });
      path.addEventListener("click", function () {
        select(item.node);
      });
      path.addEventListener("dblclick", function () {
        select(item.node);
        zoomTo(item.node);
      });
      g.appendChild(path);
    });

    renderCentre(svg, cx, cy, focus);
  }

  function applyHover() {
    var paths = els.wheel.querySelectorAll("path.arc");
    Array.prototype.forEach.call(paths, function (p) {
      var node = p.__node;
      var related =
        !state.hovered ||
        node === state.hovered ||
        isAncestor(state.hovered, node) ||
        isAncestor(node, state.hovered);
      p.classList.toggle("lit", node === state.hovered);
      if (!related) p.classList.add("dim");
      else if (!state.highlight || matchHighlight(node)) p.classList.remove("dim");
    });
    renderPanel();
  }

  function isAncestor(maybeAncestor, node) {
    var n = node;
    while (n) {
      if (n === maybeAncestor) return true;
      n = n.parent;
    }
    return false;
  }

  function renderCentre(svg, cx, cy, focus) {
    var count = focus.count;
    var pct = share(count, state.pop);

    function label(y, text, size, fill, weight, spacing) {
      var el = svgEl("text", {
        x: cx,
        y: y,
        "text-anchor": "middle",
        fill: fill,
        "font-size": size,
        "font-weight": weight || "400",
        "letter-spacing": spacing || "0",
      });
      el.textContent = text;
      svg.appendChild(el);
    }

    label(
      cy - 34,
      (focus.kind === "species" ? "THE WHOLE SPECIES" : kindLabel(focus)).toUpperCase(),
      12,
      "#8b909b",
      "400",
      "1.6",
    );
    label(cy + 6, short(count), 50, "#e7eaef", "600");
    label(cy + 30, "people", 13, "#8b909b");
    label(cy + 54, pct + " of the world in " + Math.round(state.t).toLocaleString("en-US") + " BP", 12, "#6f7580");
    if (!hasChildren(focus)) label(cy + 80, "no deeper structure staged", 11, "#6f7580");
  }

  /* ------------------------------------------------------------------ *
   * breadcrumbs, legend, chips
   * ------------------------------------------------------------------ */

  function renderCrumbs() {
    var nav = els.crumbs;
    while (nav.firstChild) nav.removeChild(nav.firstChild);
    var focus = focusNode();
    var chain = [];
    var n = focus;
    while (n && n.kind !== "species" && n.kind !== "gene") {
      chain.unshift(n);
      n = n.parent;
    }
    if (n && n.kind === "gene" && n !== focus) chain.unshift(n);

    var rootBtn = document.createElement("button");
    rootBtn.type = "button";
    rootBtn.textContent = state.mode === "gene" ? "All gene types" : "All mankind";
    rootBtn.addEventListener("click", function () {
      zoomTo(state.mode === "gene" ? geneRoot : world);
    });
    nav.appendChild(rootBtn);

    chain.forEach(function (node) {
      var sep = document.createElement("span");
      sep.className = "sep";
      sep.textContent = "›";
      nav.appendChild(sep);

      if (node === focus) {
        var here = document.createElement("span");
        here.className = "here";
        here.textContent = node.name;
        nav.appendChild(here);
        return;
      }
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = node.name;
      b.addEventListener("click", function () {
        zoomTo(node);
      });
      nav.appendChild(b);
    });
  }

  function renderLegend() {
    var box = els.legend;
    while (box.firstChild) box.removeChild(box.firstChild);
    var focus = focusNode();
    var branches = focus.kind === "species" || focus.kind === "continent" || focus.kind === "gene" ? focus.children : [];
    if (!branches.length) {
      var hint = document.createElement("span");
      hint.style.opacity = ".75";
      hint.textContent = "Click an arc to pin it · double-click to zoom inside";
      box.appendChild(hint);
      return;
    }
    branches.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      var sw = document.createElement("span");
      sw.className = "swatch";
      sw.style.background = colorOf(b);
      var label = document.createElement("span");
      label.textContent = b.name + " · " + share(b.count, focus.count);
      btn.appendChild(sw);
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        select(b);
      });
      btn.addEventListener("dblclick", function () {
        zoomTo(b);
      });
      box.appendChild(btn);
    });
  }

  function renderChips() {
    var box = els.chips;
    while (box.firstChild) box.removeChild(box.firstChild);

    function chip(label, value, ok) {
      var el = document.createElement("span");
      el.className = "chip" + (ok ? " ok" : "");
      var b = document.createElement("b");
      b.textContent = value;
      el.appendChild(document.createTextNode(label + " "));
      el.appendChild(b);
      box.appendChild(el);
    }

    chip("At this date", exact(state.pop));
    if (state.mode === "places") {
      var a = audit(world);
      chip("Continents", String(a.tally.continent));
      chip("Regions", String(a.tally.region));
      chip("Surname lineages", exact(a.tally.lineage));
      chip("Family groups", exact(a.tally.cluster));
      chip("Check", a.broken ? a.broken + " splits off" : "✓ every split adds up", !a.broken);
    } else {
      var g = audit(geneRoot);
      var present = LEAVES.filter(function (h) {
        return geneLeaves[h.id] && geneLeaves[h.id].count > 0;
      }).length;
      chip("Gene types present", present + " of " + LEAVES.length);
      chip("Places carrying them", exact(g.tally["gene-region"] || 0));
      chip("Migrations active", String(activeMigrations().length));
      chip("Check", g.broken ? g.broken + " splits off" : "✓ every split adds up", !g.broken);
      chip("Headcount", exact(state.total));
    }
  }

  function activeMigrations() {
    return MIGRATIONS.filter(function (m) {
      return state.t <= m.start && state.t >= m.end;
    });
  }

  /* ------------------------------------------------------------------ *
   * deep-time rail and chain
   * ------------------------------------------------------------------ */

  function renderRail() {
    var box = els.deeprail;
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);

    var cap = document.createElement("div");
    cap.className = "caption";
    cap.textContent = "Deep time";
    box.appendChild(cap);

    var spine = document.createElement("div");
    spine.className = "spine";
    box.appendChild(spine);

    DEEP.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      var sis = state.deepId ? SISTERS[state.deepId] : null;
      b.className =
        "node" + (state.deepId === d.id || (sis && sis.parentId === d.id) ? " on" : "");
      b.style.top = railY(d.bp).toFixed(2) + "%";
      b.title = d.name + " · " + dateLabel(d.bp);
      var dot = document.createElement("i");
      var label = document.createElement("b");
      label.textContent = d.name;
      b.appendChild(dot);
      b.appendChild(label);
      b.addEventListener("click", function () {
        state.deepId = state.deepId === d.id ? null : d.id;
        renderRail();
        renderPanel();
      });
      box.appendChild(b);
    });

    var brk = document.createElement("div");
    brk.className = "brk";
    brk.style.top = "68%";
    var tag = document.createElement("span");
    tag.textContent = "break";
    brk.appendChild(tag);
    box.appendChild(brk);

    var low = document.createElement("div");
    low.className = "caption low";
    low.textContent = "70,000 BP → wheel";
    box.appendChild(low);
  }

  function deepDetailLine(detail) {
    var p = document.createElement("p");
    if (detail.carriers === "pan") {
      p.innerHTML =
        "Living people: <b>none</b> — this is the other branch. About 300,000 chimpanzees " +
        "and bonobos, which this wheel does not count.";
      return p;
    }
    if (detail.carriers === "neanderthal") {
      p.innerHTML =
        "Living carriers: <b>" + exact(carrierCount("neanderthal")) + "</b> people, roughly " +
        "<b>1.9%</b> of a non-African genome (staged). No living person carries their mtDNA.";
      return p;
    }
    if (detail.carriers === "denisovan") {
      p.innerHTML =
        "Living carriers: <b>" + exact(carrierCount("denisovan")) + "</b> people, rising to " +
        "<b>4–6%</b> of Oceanian genomes (staged).";
      return p;
    }
    p.innerHTML =
      "Living descendants: <b>" + exact(world ? world.count : 0) + "</b> people — every one in this wheel.";
    return p;
  }

  function renderDeep() {
    var box = els.deepBlock;
    if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);

    var sel = selectedNode();
    var anchorId = sel.kind === "gene" || sel.kind === "gene-region" ? "mtdna" : "sapiens";
    var anchorIdx = indexOfDeep(anchorId);
    var sister = state.deepId ? SISTERS[state.deepId] : null;
    var selIdx = sister ? indexOfDeep(sister.parentId) : state.deepId ? indexOfDeep(state.deepId) : anchorIdx;
    if (selIdx < 0) selIdx = anchorIdx;

    var start = Math.min(selIdx, anchorIdx);
    var rows = DEEP.slice(0, start + 1).reverse();
    var detail = sister || DEEP[selIdx];

    var h = document.createElement("h4");
    h.textContent = "Deep ancestry";
    box.appendChild(h);

    var card = document.createElement("div");
    card.className = "detail";
    var title = document.createElement("h5");
    title.textContent = detail.name;
    var when = document.createElement("span");
    when.textContent = dateLabel(detail.bp);
    title.appendChild(when);
    card.appendChild(title);

    var note = document.createElement("p");
    note.textContent = detail.note;
    card.appendChild(note);
    card.appendChild(deepDetailLine(detail));

    (SISTERS_BY_PARENT[detail.id] || []).forEach(function (key) {
      var s = SISTERS[key];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sister";
      b.textContent = s.name + " · " + dateLabel(s.bp) + " · sister lineage";
      b.addEventListener("click", function () {
        state.deepId = s.id;
        renderRail();
        renderPanel();
      });
      card.appendChild(b);
    });

    box.appendChild(card);

    var ol = document.createElement("ol");
    rows.forEach(function (d) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      var n = document.createElement("span");
      n.textContent = d.name;
      var v = document.createElement("span");
      v.textContent = dateLabel(d.bp);
      b.appendChild(n);
      b.appendChild(v);
      if (detail.id === d.id) b.className = "on";
      b.addEventListener("click", function () {
        state.deepId = d.id;
        renderRail();
        renderPanel();
      });
      li.appendChild(b);
      ol.appendChild(li);
    });
    box.appendChild(ol);
  }

  /* ------------------------------------------------------------------ *
   * panel
   * ------------------------------------------------------------------ */

  function selectedNode() {
    return state.hovered || state.pinned || focusNode();
  }

  function factsBlock(title, rows) {
    var wrap = document.createElement("div");
    var h = document.createElement("h4");
    h.textContent = title;
    wrap.appendChild(h);
    var ul = document.createElement("ul");
    rows.forEach(function (r) {
      var li = document.createElement("li");
      var a = document.createElement("span");
      a.textContent = r[0];
      var b = document.createElement("span");
      b.textContent = r[1];
      li.appendChild(a);
      li.appendChild(b);
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    return wrap;
  }

  function renderPanel() {
    var node = selectedNode();
    els.selKicker.textContent = kindLabel(node);
    els.selName.textContent = node.name;
    els.selCount.textContent = short(node.count);
    els.selExact.textContent = exact(node.count) + " people";
    els.selBar.style.width = Math.max(0.35, (node.count / state.pop) * 100) + "%";
    els.selShare.textContent =
      share(node.count, state.pop) + " of the world at " + yearsAgo(state.t).toLowerCase();

    var meta = els.selMeta;
    while (meta.firstChild) meta.removeChild(meta.firstChild);
    var rows = [];
    if (node.kind === "gene") {
      var leafCarried = node.children.length > 0 && node.children[0].kind === "gene-region";
      rows.push(["Arose", originLabel(node.originBP)]);
      rows.push(["Derived from", node.parent ? node.parent.name : "the mtDNA ancestor"]);
      rows.push(
        leafCarried
          ? ["Found in", node.children.length + " places"]
          : ["Branches below", node.children.length + " types"],
      );
    } else if (node.kind === "gene-region") {
      rows.push(["Type", node.parent.name]);
      rows.push(["Region", node.name]);
      rows.push(["Share of type here", share(node.count, node.parent.count)]);
    } else {
      rows.push(["Depth", node.depth === 0 ? "root" : String(node.depth) + " of 4"]);
      rows.push(["Path", node.path.slice(1).join(" › ") || "—"]);
      rows.push(["Inside", hasChildren(node) ? childrenOf(node).length + " branches" : "held as a count"]);
    }
    rows.forEach(function (r) {
      var dt = document.createElement("dt");
      dt.textContent = r[0];
      var dd = document.createElement("dd");
      dd.textContent = r[1];
      meta.appendChild(dt);
      meta.appendChild(dd);
    });

    var facts = els.selFacts;
    while (facts.firstChild) facts.removeChild(facts.firstChild);

    if (node.kind === "gene") {
      var kids = childrenOf(node);
      var isLeaf = kids.length > 0 && kids[0].kind === "gene-region";
      var rows2 = kids
        .slice()
        .sort(function (a, b) {
          return b.count - a.count;
        })
        .slice(0, 8);
      if (rows2.length) {
        facts.appendChild(
          factsBlock(
            isLeaf ? "Where it is found" : "Daughter types",
            rows2.map(function (p) {
              return [p.name, share(p.count, node.count)];
            }),
          ),
        );
      }
    } else if (node.kind === "region" && node.geneMix && node.geneMix.length) {
      facts.appendChild(
        factsBlock(
          "Gene mix at this date",
          node.geneMix.slice(0, 8).map(function (m) {
            return [m.name, share(m.count, node.count)];
          }),
        ),
      );
    } else if (node.kind === "species" || node.kind === "continent") {
      var mix = geneMixOf(node);
      if (mix.length) {
        facts.appendChild(
          factsBlock(
            "Gene mix at this date",
            mix.slice(0, 8).map(function (m) {
              return [m.name, share(m.count, node.count)];
            }),
          ),
        );
      }
    }

    renderDeep();

    els.zoomBtn.disabled = !hasChildren(node);
    els.zoomBtn.textContent = hasChildren(node) ? "Zoom into " + short(node.count) : "Nothing deeper staged";
    els.upBtn.disabled = focusNode() === (state.mode === "gene" ? geneRoot : world);

    if (state.familyNode !== node) {
      state.familyNode = node;
      state.sampleIndex = 0;
      buildFamily(node);
    }
  }

  function geneMixOf(node) {
    var totals = {};
    var names = {};
    var walk = function (n) {
      if (n.geneMix) {
        n.geneMix.forEach(function (m) {
          totals[m.id] = (totals[m.id] || 0) + m.count;
          names[m.id] = m.name;
        });
      }
      childrenOf(n).forEach(walk);
    };
    walk(node);
    return Object.keys(totals)
      .map(function (id) {
        return { id: id, name: names[id], count: totals[id] };
      })
      .sort(function (a, b) {
        return b.count - a.count;
      });
  }

  /* ------------------------------------------------------------------ *
   * staged household
   * ------------------------------------------------------------------ */

  function randomOf(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function regionFor(node) {
    if (node.region) return node.region;
    if (node.kind === "region") return node;
    if (node.kind === "continent") return node.children[0] || null;
    return world.children[0] && world.children[0].children[0] ? world.children[0].children[0] : null;
  }

  function buildFamily(node) {
    var region = regionFor(node) || (world.children[0] && world.children[0].children[0]);
    if (!region) return;
    var pool = region.pool || { surnames: ["Reyes"], given: ["Ana"] };
    var rng = rngFrom(node.id + "#fam" + state.sampleIndex);
    var surname = node.surname || randomOf(rng, pool.surnames);

    var grand = [];
    var parent = [];
    var kids = [];

    var gpNames = pick(rng, pool.given, 2);
    grand.push({ name: gpNames[0], age: 66 + Math.floor(rng() * 18), role: "grandparent" });
    grand.push({ name: gpNames[1], age: 63 + Math.floor(rng() * 18), role: "grandparent" });

    var pNames = pick(rng, pool.given, 2);
    parent.push({ name: pNames[0], age: 36 + Math.floor(rng() * 18), role: "parent" });
    parent.push({ name: pNames[1], age: 33 + Math.floor(rng() * 18), role: "parent" });

    var kidCount = 2 + Math.floor(rng() * 3);
    var kidNames = pick(rng, pool.given, Math.min(kidCount, pool.given.length));
    for (var i = 0; i < kidCount; i++) {
      kids.push({
        name: kidNames[i % kidNames.length],
        age: 1 + Math.floor(rng() * Math.min(27, parent[0].age - 19)),
        role: "child",
      });
    }

    var people = grand.concat(parent).concat(kids);
    var idPrefix = region.name
      .split(/[\s&]+/)
      .map(function (w) {
        return w[0];
      })
      .join("")
      .slice(0, 2)
      .toUpperCase();
    people.forEach(function (p) {
      p.year = YEAR - p.age;
      p.id = idPrefix + "-" + String(1000 + Math.floor(rng() * 9000)) + "-" + p.year;
      p.full = p.name + " " + surname;
    });

    state.lastFamily = {
      people: people,
      grand: grand,
      parent: parent,
      kids: kids,
      surname: surname,
      place: region.name,
      node: node,
      houseId: idPrefix + "-" + String(1000 + Math.floor(rng() * 9000)),
    };

    els.famHead.textContent =
      state.lastFamily.houseId + " · " + people.length + " people · " + region.name;
    els.famNote.innerHTML =
      "Staged sample from <b>" + exact(node.count) + "</b> people in this wedge. " +
      "The rest are held as a count, not drawn.";
    drawFamily(state.lastFamily);
  }

  function drawFamily(fam) {
    var svg = els.family;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var W = 340;
    var bw = 78;
    var bh = 34;

    function box(person, x, y) {
      svg.appendChild(svgEl("rect", { x: x, y: y, width: bw, height: bh, rx: 5, class: "box" }));
      var name = svgEl("text", { x: x + bw / 2, y: y + 14, "text-anchor": "middle" });
      name.textContent = person.full.length > 17 ? person.full.slice(0, 16) + "…" : person.full;
      svg.appendChild(name);
      var yr = svgEl("text", { x: x + bw / 2, y: y + 26, "text-anchor": "middle", class: "yr" });
      yr.textContent = "b. " + person.year + " · " + person.age;
      svg.appendChild(yr);
    }

    function line(d) {
      svg.appendChild(svgEl("path", { d: d, class: "link" }));
    }

    var gpX = [W / 2 - bw - 6, W / 2 + 6];
    var y0 = 8;
    var y1 = 84;
    var y2 = 160;
    var mid = W / 2;
    var busY = y1 - 14;

    box(fam.grand[0], gpX[0], y0);
    box(fam.grand[1], gpX[1], y0);
    line("M" + (gpX[0] + bw) + " " + (y0 + bh / 2) + "H" + gpX[1]);
    line("M" + mid + " " + (y0 + bh / 2) + "V" + busY);
    line("M" + (gpX[0] + bw / 2) + " " + busY + "H" + (gpX[1] + bw / 2));

    box(fam.parent[0], gpX[0], y1);
    box(fam.parent[1], gpX[1], y1);
    line("M" + (gpX[0] + bw / 2) + " " + busY + "V" + y1);
    line("M" + (gpX[1] + bw / 2) + " " + busY + "V" + y1);
    line("M" + (gpX[0] + bw) + " " + (y1 + bh / 2) + "H" + gpX[1]);

    var n = fam.kids.length;
    var gap = 6;
    var totalW = n * bw + (n - 1) * gap;
    var startX = (W - totalW) / 2;
    var kidBus = y1 + bh + 20;
    line("M" + mid + " " + (y1 + bh / 2) + "V" + kidBus);
    line("M" + (startX + bw / 2) + " " + kidBus + "H" + (startX + (n - 1) * (bw + gap) + bw / 2));
    fam.kids.forEach(function (kid, i) {
      var x = startX + i * (bw + gap);
      line("M" + (x + bw / 2) + " " + kidBus + "V" + y2);
      box(kid, x, y2);
    });
  }

  /* ------------------------------------------------------------------ *
   * tooltip
   * ------------------------------------------------------------------ */

  function showTip(e, node) {
    var tip = els.tooltip;
    tip.innerHTML = "";
    var b = document.createElement("b");
    b.textContent = node.name;
    var s1 = document.createElement("span");
    s1.textContent = exact(node.count) + " people · " + share(node.count, state.pop) + " of this date";
    var s2 = document.createElement("span");
    s2.style.display = "block";
    s2.textContent = kindLabel(node) + " · click to pin, double-click to zoom";
    tip.appendChild(b);
    tip.appendChild(s1);
    tip.appendChild(s2);
    tip.classList.add("show");
    moveTip(e);
  }

  function moveTip(e) {
    var wrap = els.chartwrap.getBoundingClientRect();
    els.tooltip.style.left = e.clientX - wrap.left + "px";
    els.tooltip.style.top = e.clientY - wrap.top + "px";
  }

  function hideTip() {
    els.tooltip.classList.remove("show");
  }

  /* ------------------------------------------------------------------ *
   * timeline
   * ------------------------------------------------------------------ */

  /* non-linear axis: recent millennia get room */
  function xOf(tBP) {
    return 1 - Math.pow(Math.max(0, tBP) / EPOCH_MAX, 0.45);
  }

  function tOfX(x) {
    return EPOCH_MAX * Math.pow(Math.max(0, 1 - x), 1 / 0.45);
  }

  function renderTimeline() {
    els.tlWhen.textContent = yearsAgo(state.t);
    els.tlEpoch.textContent = epochLabel(state.t);
    els.tlPop.textContent = exact(state.pop);
    var v = Math.round(xOf(state.t) * 1000);
    els.scrub.value = String(Math.max(0, Math.min(1000, v)));
    els.play.textContent = state.playing ? "❚❚" : "▶";
    els.play.setAttribute("aria-label", state.playing ? "Pause the timeline" : "Play the timeline");
  }

  function renderTicks() {
    var box = els.ticks;
    while (box.firstChild) box.removeChild(box.firstChild);
    [
      [70000, "70,000"],
      [40000, "40,000"],
      [20000, "20,000"],
      [10000, "10,000"],
      [5000, "5,000"],
      [2000, "2,000"],
      [0, "today"],
    ].forEach(function (tick) {
      var s = document.createElement("span");
      s.textContent = tick[1];
      s.style.left = (xOf(tick[0]) * 100).toFixed(2) + "%";
      box.appendChild(s);
    });
  }

  function renderMigrations() {
    var box = els.mig;
    while (box.firstChild) box.removeChild(box.firstChild);
    MIGRATIONS.forEach(function (m) {
      var el = document.createElement("div");
      var left = xOf(m.start);
      var right = xOf(m.end);
      el.className = "ev" + (state.t <= m.start && state.t >= m.end ? " on" : "");
      el.style.left = (left * 100).toFixed(2) + "%";
      el.style.width = Math.max(1.2, (right - left) * 100).toFixed(2) + "%";
      el.textContent = m.name;
      el.title =
        m.name +
        " — " +
        m.from +
        " → " +
        m.to +
        " · " +
        exact(m.start) +
        " to " +
        exact(m.end) +
        " BP · types " +
        m.haps.join(", ");
      el.addEventListener("pointerenter", function (e) {
        state.highlight = {
          places: new Set([m.from, m.to]),
          haps: new Set(m.haps),
        };
        renderWheel();
        showTip(e, { count: state.pop, name: m.name, kind: "species" });
        els.tooltip.lastChild.textContent = m.from + " → " + m.to + " · " + m.haps.join(", ");
      });
      el.addEventListener("pointerleave", function () {
        state.highlight = null;
        renderWheel();
        hideTip();
      });
      el.addEventListener("click", function () {
        setTime((m.start + m.end) / 2);
      });
      box.appendChild(el);
    });
  }

  /* ------------------------------------------------------------------ *
   * actions
   * ------------------------------------------------------------------ */

  function renderAll() {
    renderCrumbs();
    renderWheel();
    renderLegend();
    renderPanel();
    renderChips();
    renderTimeline();
    renderMigrations();
    renderRail();
  }

  function rebuild() {
    state.pop = populationAt(state.total, state.t);
    world = buildWorld(state.pop, state.t);
    geneRoot = buildGenes(world, state.pop, state.t);
    state.pinned = null;
    state.hovered = null;
    state.familyNode = null;
    var rootId = state.mode === "gene" ? "gene:root" : "world";
    var root = state.mode === "gene" ? geneRoot : world;
    if (!findNode(root, state.focusId)) state.focusId = rootId;
  }

  function setTime(t) {
    state.t = Math.max(0, Math.min(EPOCH_MAX, t));
    rebuild();
    renderAll();
  }

  function zoomTo(node) {
    state.focusId = node.id;
    state.pinned = null;
    state.hovered = null;
    renderAll();
  }

  function select(node) {
    state.pinned = node;
    renderPanel();
  }

  function setMode(mode) {
    if (state.mode === mode) return;
    state.mode = mode;
    state.focusId = mode === "gene" ? "gene:root" : "world";
    state.pinned = null;
    state.hovered = null;
    state.highlight = null;
    state.deepId = null;
    els.modePlaces.classList.toggle("on", mode === "places");
    els.modeGenes.classList.toggle("on", mode === "gene");
    renderAll();
  }

  function togglePlay() {
    if (state.playing) {
      state.playing = false;
      clearInterval(state.timer);
      state.timer = null;
      renderTimeline();
      return;
    }
    state.playing = true;
    if (state.t <= 100) {
      state.t = EPOCH_MAX;
      rebuild();
      renderAll();
    }
    var x = xOf(state.t);
    state.timer = setInterval(function () {
      x += 0.011;
      if (x >= 1) {
        x = 1;
        state.playing = false;
        clearInterval(state.timer);
        state.timer = null;
      }
      setTime(EPOCH_MAX * Math.pow(1 - x, 1 / 0.45));
    }, 110);
    renderTimeline();
  }

  function parseHeadcount(raw) {
    var digits = String(raw).replace(/[^0-9]/g, "");
    var n = parseInt(digits, 10);
    if (!isFinite(n) || n < 1) return null;
    return Math.min(n, Number.MAX_SAFE_INTEGER);
  }

  /* ------------------------------------------------------------------ *
   * init
   * ------------------------------------------------------------------ */

  function init() {
    els = {
      wheel: document.getElementById("wheel"),
      chartwrap: document.getElementById("chartwrap"),
      tooltip: document.getElementById("tooltip"),
      crumbs: document.getElementById("crumbs"),
      legend: document.getElementById("legend"),
      chips: document.getElementById("chips"),
      selKicker: document.getElementById("selKicker"),
      selName: document.getElementById("selName"),
      selCount: document.getElementById("selCount"),
      selExact: document.getElementById("selExact"),
      selBar: document.getElementById("selBar"),
      selShare: document.getElementById("selShare"),
      selMeta: document.getElementById("selMeta"),
      selFacts: document.getElementById("selFacts"),
      deepBlock: document.getElementById("deepBlock"),
      deeprail: document.getElementById("deeprail"),
      zoomBtn: document.getElementById("zoomBtn"),
      upBtn: document.getElementById("upBtn"),
      reroll: document.getElementById("reroll"),
      famHead: document.getElementById("famHead"),
      famNote: document.getElementById("famNote"),
      family: document.getElementById("family"),
      sumNote: document.getElementById("sumNote"),
      headcount: document.getElementById("headcount"),
      headcountForm: document.getElementById("headcountForm"),
      modePlaces: document.getElementById("modePlaces"),
      modeGenes: document.getElementById("modeGenes"),
      tlWhen: document.getElementById("tlWhen"),
      tlEpoch: document.getElementById("tlEpoch"),
      tlPop: document.getElementById("tlPop"),
      scrub: document.getElementById("scrub"),
      ticks: document.getElementById("ticks"),
      mig: document.getElementById("mig"),
      play: document.getElementById("play"),
    };

    var start = DEFAULT_TOTAL;
    try {
      var q = new URLSearchParams(location.search).get("n");
      var parsed = q ? parseHeadcount(q) : null;
      if (parsed) start = parsed;
    } catch (err) {
      /* no query string: keep the default */
    }
    state.total = start;
    els.headcount.value = String(start);
    state.t = 0;
    state.pop = start;
    rebuild();
    renderTicks();
    renderAll();

    els.sumNote.innerHTML =
      "Ring area is proportional to people. Every arc is an integer split of its parent, " +
      "at every date, so nothing is rounded away and nothing is sampled.";

    els.modePlaces.addEventListener("click", function () {
      setMode("places");
    });
    els.modeGenes.addEventListener("click", function () {
      setMode("gene");
    });
    els.zoomBtn.addEventListener("click", function () {
      var node = selectedNode();
      if (hasChildren(node)) zoomTo(node);
    });
    els.upBtn.addEventListener("click", function () {
      var focus = focusNode();
      var root = state.mode === "gene" ? geneRoot : world;
      if (focus !== root) zoomTo(focus.parent || root);
    });
    els.reroll.addEventListener("click", function () {
      state.sampleIndex += 1;
      buildFamily(selectedNode());
    });
    els.headcountForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = parseHeadcount(els.headcount.value);
      if (!n) return;
      els.headcount.value = String(n);
      state.total = n;
      rebuild();
      renderAll();
    });
    els.headcount.addEventListener("blur", function () {
      var n = parseHeadcount(els.headcount.value);
      els.headcount.value = String(n || state.total);
    });
    els.scrub.addEventListener("input", function () {
      setTime(tOfX(Number(els.scrub.value) / 1000));
    });
    els.play.addEventListener("click", togglePlay);
    window.addEventListener("resize", hideTip);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
