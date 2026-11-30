/**
 * Ancient World Atlas — kingdoms and empires of Eurasia.
 *
 * Each entry is a political extent for a span of years: a coarse outline, a
 * colour, and a label anchor. The atlas draws whichever realms overlap the
 * date slider's year.
 *
 * IMPORTANT — these are sketches, not borders. Frontiers in this period were
 * zones of tribute and garrison, not surveyed lines, and the sources disagree
 * about most of them. The outlines are meant to answer "who was where" at the
 * scale of a continent, nothing finer. A realm that changed shape is given
 * more than one entry (Neo-Assyrian before and after Egypt, Rome and Byzantium,
 * the caliphates), and each entry's dates are the span in which that shape is
 * a fair approximation.
 *
 * Rings are [lon, lat] pairs; `outline` holds one or more rings (a main body
 * plus detached provinces such as Egypt or Britain).
 *
 * `kind` separates four different claims that used to be drawn alike:
 *   polity  — a state with a ruler (the default)
 *   league  — a set of city-states or chiefdoms, no single government
 *   tribe   — a named people or confederation, without a state to point to
 *   culture — an archaeological culture or ceramic horizon, not a polity at all
 * Cultures are drawn dashed and can be switched off, so the political layer can
 * stay strictly political.
 */

export const KINGDOMS = [
  /* ---------------- Bronze Age ---------------- */
  {
    id: "uruk-expansion", name: "Uruk expansion", from: -3600, to: -3100, color: "#c2a35a", at: [44, 34.4], kind: "culture",
    note: "Southern Mesopotamian colonies and trading posts up the Euphrates.",
    outline: [[[40, 37], [46, 37], [48, 33], [45, 30], [41, 32], [40, 37]]],
  },
  {
    id: "predynastic-egypt", name: "Predynastic Egypt", from: -3500, to: -3100, color: "#b8a06a", at: [31.4, 27.5], kind: "culture",
    note: "Nile valley chiefdoms before unification.",
    outline: [[[29.6, 31.5], [32.6, 31.5], [32.8, 24], [31, 22], [29.6, 25.5], [29.6, 31.5]]],
  },
  {
    id: "sumer", name: "Sumerian city-states", from: -2900, to: -2334, color: "#d8a657", at: [45.5, 32], kind: "league",
    note: "Competing temple cities of the southern plain.",
    outline: [[[43, 34.5], [47.5, 34.5], [48.5, 31], [46, 29.5], [44, 31], [43, 34.5]]],
  },
  {
    id: "egypt-old-kingdom", name: "Old Kingdom Egypt", from: -2686, to: -2181, color: "#c9a86a", at: [31, 27.3],
    note: "Memphite state of the pyramid builders.",
    outline: [[[29.6, 31.4], [32.8, 31.4], [32.8, 24], [31, 22], [29.6, 25.5], [29.6, 31.4]]],
  },
  {
    id: "indus", name: "Indus civilisation", from: -2600, to: -1900, color: "#c08497", at: [71, 27], kind: "culture",
    note: "Harappan cities from Sindh to the Ghaggar and Gujarat.",
    outline: [[[66, 28], [70, 30.5], [74, 32], [77, 30], [76, 26], [72, 24], [68, 24], [66, 28]]],
  },
  {
    id: "elam", name: "Elam", from: -2700, to: -539, color: "#a98bc0", at: [48.6, 31.4],
    note: "Iranian highland power of Susiana and Anshan.",
    outline: [[[46, 34], [50, 34], [52, 30], [49, 28], [46, 30], [46, 34]]],
  },
  {
    id: "akkad", name: "Akkadian Empire", from: -2334, to: -2154, color: "#c9784f", at: [43, 34.4],
    note: "Sargon's Mesopotamian empire, the first of its scale.",
    outline: [[[38, 37], [44, 38], [48, 37], [50, 33], [47, 30], [42, 30], [38, 33], [38, 37]]],
  },
  {
    id: "bmac", name: "Bactria–Margiana", from: -2300, to: -1700, color: "#9fb36b", at: [64, 37], kind: "culture",
    note: "The BMAC: an archaeological culture of the Oxus and Murghab oases, named for its pottery and seals. Not a state — 'chiefdom' is itself a guess.",
    outline: [[[58, 40], [64, 40], [70, 38], [70, 35], [64, 34], [58, 36], [58, 40]]],
  },
  {
    id: "ur-iii", name: "Ur III", from: -2112, to: -2004, color: "#d8a657", at: [45.6, 31.8],
    note: "Bureaucratic Sumerian state centred on Ur.",
    outline: [[[43, 34], [47, 34], [48.5, 31], [46, 29.5], [44, 31], [43, 34]]],
  },
  {
    id: "old-babylonian", name: "Old Babylonian kingdom", from: -1894, to: -1595, color: "#c2a35a", at: [43, 33.4],
    note: "Hammurabi's Mesopotamia.",
    outline: [[[39, 36.5], [44, 36.5], [47, 34], [47, 31], [44, 30], [40, 33], [39, 36.5]]],
  },
  {
    id: "hittite", name: "Hittite Empire", from: -1650, to: -1180, color: "#8d8fc4", at: [34.5, 39.2],
    note: "Anatolian great power of Hattusa.",
    outline: [[[26, 40.5], [31, 42], [37, 42], [41, 40], [39, 36.5], [34, 36], [29, 37], [26, 40.5]]],
  },
  {
    id: "mitanni", name: "Mitanni", from: -1500, to: -1260, color: "#c08497", at: [41, 36.2],
    note: "Hurrian kingdom of the northern Jazira.",
    outline: [[[37, 38], [43, 38], [45.5, 36], [42, 34], [37, 35], [37, 38]]],
  },
  {
    id: "egypt-new-kingdom", name: "New Kingdom Egypt", from: -1550, to: -1069, color: "#d0a06a", at: [32.2, 27.6],
    note: "Imperial Egypt, holding Canaan and Nubia.",
    outline: [
      [[29.6, 31.5], [32.8, 31.5], [33, 24], [31, 22], [29.6, 25.5]],
      [[33, 35.5], [36.5, 37], [37, 34], [35, 31.5], [33.5, 32.5]],
    ],
  },
  {
    id: "shang", name: "Shang", from: -1600, to: -1046, color: "#c2a35a", at: [112, 34.2],
    note: "Bronze Age royal state of the Yellow River plain.",
    outline: [[[108, 37], [114, 37], [118, 34], [116, 31], [112, 30], [108, 33], [108, 37]]],
  },

  /* ---------------- Iron Age ---------------- */
  {
    id: "phrygia", name: "Phrygia", from: -1200, to: -675, color: "#a98bc0", at: [31, 39],
    note: "Central Anatolian kingdom of Gordion.",
    outline: [[[27, 40.5], [33, 41], [36, 39], [33, 37.5], [29, 38], [27, 40.5]]],
  },
  {
    id: "zhou", name: "Zhou", from: -1046, to: -771, color: "#9fb36b", at: [111, 33.4],
    note: "Western Zhou royal domain.",
    outline: [[[104, 38], [112, 38], [118, 35], [118, 31], [112, 27], [106, 30], [104, 34], [104, 38]]],
  },
  {
    id: "urartu", name: "Urartu", from: -860, to: -590, color: "#8d8fc4", at: [41.5, 39],
    note: "Highland kingdom around Lake Van.",
    outline: [[[38, 41], [44, 41], [46, 38], [43, 37], [39, 38], [38, 41]]],
  },
  {
    id: "neo-assyrian", name: "Neo-Assyrian Empire", from: -911, to: -700, color: "#c9784f", at: [42, 35.6],
    note: "Assyria before the conquest of Egypt.",
    outline: [[[35, 37.5], [40, 38], [44, 38], [48, 37], [49, 34], [46, 31], [40, 32], [35, 35], [35, 37.5]]],
  },
  {
    id: "neo-assyrian-max", name: "Neo-Assyrian Empire (maximum)", from: -700, to: -609, color: "#b5674a", at: [43, 35],
    note: "With Egypt and the western frontier at the Nile.",
    outline: [
      [[33, 37], [40, 38], [45, 38], [49, 37], [50, 34], [48, 30], [42, 30], [36, 31], [33, 34], [33, 37]],
      [[30, 31.5], [33, 31.5], [33, 25], [31, 22], [29.6, 26], [30, 31.5]],
    ],
  },
  {
    id: "lydia", name: "Lydia", from: -680, to: -546, color: "#d8a657", at: [29, 38.7],
    note: "Western Anatolian kingdom of Sardis, home of coinage.",
    outline: [[[26, 40.5], [31, 40], [33, 38], [31, 37], [27, 37.5], [26, 40.5]]],
  },
  {
    id: "media", name: "Media", from: -678, to: -550, color: "#9fb36b", at: [51, 35],
    note: "Iranian kingdom of Ecbatana.",
    outline: [[[44, 39], [50, 38], [56, 36], [58, 32], [54, 29], [48, 31], [45, 35], [44, 39]]],
  },
  {
    id: "neo-babylonian", name: "Neo-Babylonian Empire", from: -626, to: -539, color: "#c2a35a", at: [42, 34.5],
    note: "Babylon after the fall of Nineveh.",
    outline: [[[34, 37], [40, 38], [45, 37], [48, 35], [47, 31], [42, 30], [36, 31], [34, 33], [34, 37]]],
  },
  {
    id: "achaemenid", name: "Achaemenid Empire", from: -550, to: -330, color: "#d8a657", at: [52, 34],
    note: "Persian empire from the Aegean to the Indus and the Nile.",
    outline: [
      [[25, 41], [31, 41], [37, 40], [43, 40], [49, 38], [55, 38], [61, 38], [67, 37], [71, 36], [73, 33], [72, 29], [68, 26], [62, 25], [56, 27], [50, 28], [45, 30], [40, 31], [36, 31], [33, 32], [31, 32], [29, 34], [26, 38], [25, 41]],
      [[30, 31.5], [33.5, 31.5], [33, 24], [31, 22], [29.6, 26], [30, 31.5]],
    ],
  },
  {
    id: "macedon", name: "Alexander's empire", from: -336, to: -323, color: "#c08497", at: [46, 36],
    note: "The brief extent won from Macedon to the Punjab.",
    outline: [
      [[21, 41], [27, 41], [33, 41], [39, 41], [45, 40], [51, 39], [57, 39], [63, 38], [69, 37], [72, 34], [72, 30], [68, 27], [62, 26], [56, 27], [50, 29], [44, 31], [38, 31], [34, 31], [31, 31], [28, 34], [25, 38], [21, 41]],
      [[30, 31.5], [33.5, 31.5], [33, 24], [31, 22], [29.6, 26], [30, 31.5]],
    ],
  },
  {
    id: "maurya", name: "Maurya Empire", from: -322, to: -185, color: "#d09a7a", at: [78, 26],
    note: "First empire of the subcontinent, from the Hindu Kush to the Deccan.",
    outline: [[[66, 35], [71, 36], [77, 33], [83, 29], [88, 26], [90, 23], [86, 20], [82, 17], [78, 14], [76, 17], [74, 21], [70, 23], [67, 26], [66, 30], [66, 35]]],
  },
  {
    id: "seleucid", name: "Seleucid Empire", from: -312, to: -63, color: "#8d8fc4", at: [46, 35],
    note: "Greek Asia from Anatolia to Bactria; shown at its widest.",
    outline: [[[26, 41], [34, 41], [40, 40], [47, 39], [55, 38], [62, 38], [68, 37], [70, 34], [66, 30], [60, 28], [54, 27], [48, 29], [42, 30], [36, 31], [32, 32], [28, 35], [26, 38], [26, 41]]],
  },
  {
    id: "ptolemaic", name: "Ptolemaic kingdom", from: -305, to: -30, color: "#d0a06a", at: [31, 28],
    note: "Greek Egypt with Cyrenaica, Cyprus and the southern Levant.",
    outline: [
      [[29.6, 31.5], [34, 31.5], [33, 24], [31, 22], [29.6, 26], [29.6, 31.5]],
      [[19, 32.5], [24, 32.5], [24, 30], [20, 30], [19, 32.5]],
    ],
  },
  {
    id: "greco-bactrian", name: "Greco-Bactrian kingdom", from: -256, to: -125, color: "#9fb36b", at: [67.5, 35.6],
    note: "Greek kingdom of Bactria and Sogdiana.",
    outline: [[[63, 38.5], [69, 38.5], [72, 36], [71, 33], [67, 32], [64, 34], [63, 38.5]]],
  },
  {
    id: "indo-greek", name: "Indo-Greek kingdoms", from: -180, to: -10, color: "#8fae7f", at: [71, 32.5],
    note: "Greek rulers in Gandhāra and the Punjab.",
    outline: [[[68, 35], [73, 35], [75, 32], [72, 29], [69, 30], [67, 32], [68, 35]]],
  },
  {
    id: "xiongnu", name: "Xiongnu", from: -209, to: 155, color: "#a98bc0", at: [96, 46],
    note: "Steppe confederation north of the Han frontier.",
    outline: [[[82, 48], [92, 50], [104, 50], [112, 47], [110, 42], [98, 41], [88, 44], [82, 48]]],
  },
  {
    id: "satavahana", name: "Satavahana kingdom", from: -230, to: 220, color: "#c08497", at: [77, 20],
    note: "Deccan power of the western caves and the Krishna delta.",
    outline: [[[72, 23], [78, 24], [82, 21], [80, 16], [76, 16], [73, 19], [72, 23]]],
  },
  {
    id: "qin", name: "Qin", from: -221, to: -206, color: "#c9784f", at: [110, 33],
    note: "The first unified Chinese empire.",
    outline: [[[104, 36], [110, 37], [116, 36], [118, 32], [112, 28], [106, 30], [104, 36]]],
  },
  {
    id: "han-western", name: "Han (Western)", from: -202, to: 9, color: "#d8a657", at: [108, 33],
    note: "Han China with the Hexi corridor and the Tarim garrisons.",
    outline: [
      [[98, 40], [106, 41], [112, 40], [118, 39], [122, 36], [120, 32], [118, 28], [112, 24], [108, 22], [104, 26], [100, 30], [98, 35], [98, 40]],
      [[76, 40], [84, 41], [94, 41], [97, 39], [92, 37.5], [82, 38], [76, 39]],
    ],
  },
  {
    id: "parthian", name: "Parthian Empire", from: -247, to: 224, color: "#7fa3c9", at: [51, 35],
    note: "Arsacid Iran and Mesopotamia.",
    outline: [[[37, 39], [45, 40], [53, 39], [59, 38], [64, 37], [64, 33], [60, 30], [56, 27], [50, 28], [44, 31], [40, 34], [37, 37], [37, 39]]],
  },
  {
    id: "rome", name: "Roman Empire", from: -27, to: 395, color: "#b5674a", at: [12, 43],
    note: "Mediterranean empire at its second-century extent.",
    outline: [
      [[-9, 38], [-9, 43], [-2, 44], [3, 43], [7, 44], [10, 46], [14, 47], [19, 46], [24, 44], [28, 42], [32, 41], [37, 41], [42, 40], [44, 38], [42, 35], [37, 36], [36, 33], [34, 31], [30, 31], [24, 32], [20, 33], [15, 38], [13, 44], [16, 46], [12, 48], [8, 50], [3, 51], [-2, 49], [-6, 47], [-9, 43], [-9, 38]],
      [[-6, 50], [-2, 51], [1, 53], [-2, 58], [-6, 57], [-6, 50]],
      [[30, 31.5], [33.5, 31.5], [33, 24], [31, 22], [29.6, 26], [30, 31.5]],
    ],
  },
  {
    id: "han-eastern", name: "Han (Eastern)", from: 25, to: 220, color: "#c2a35a", at: [111, 32],
    note: "Later Han, after the loss of the Tarim.",
    outline: [[[102, 40], [110, 40], [118, 37], [120, 33], [116, 28], [110, 25], [104, 28], [102, 34], [102, 40]]],
  },
  {
    id: "kushan", name: "Kushan Empire", from: 30, to: 375, color: "#6fae9f", at: [67, 34.6],
    note: "Bactria, Gandhāra and the Ganges plain under Kanishka's house.",
    outline: [[[62, 39], [67, 38], [71, 36], [74, 33], [73, 30], [69, 28], [66, 30], [63, 34], [62, 39]]],
  },

  /* ---------------- Late antiquity ---------------- */
  {
    id: "sasanian", name: "Sasanian Empire", from: 224, to: 651, color: "#9c6b8f", at: [51, 33],
    note: "Persian empire of the Sasanians, with Yemen and the Gulf coast.",
    outline: [
      [[35, 40], [43, 41], [49, 40], [55, 39], [61, 38], [66, 37], [66, 33], [62, 29], [58, 25], [54, 24], [48, 28], [42, 30], [38, 33], [36, 37], [35, 40]],
      [[43, 17], [48, 17], [48, 13], [44, 13], [43, 15], [43, 17]],
    ],
  },
  {
    id: "three-kingdoms-wei", name: "Wei", from: 220, to: 280, color: "#7fa3c9", at: [111, 36],
    note: "Northern of the Three Kingdoms.",
    outline: [[[104, 40], [112, 40], [118, 37], [118, 33], [112, 31], [106, 33], [104, 40]]],
  },
  {
    id: "three-kingdoms-shu", name: "Shu", from: 221, to: 263, color: "#8fae7f", at: [104, 30],
    note: "Western of the Three Kingdoms, in Sichuan.",
    outline: [[[101, 32], [106, 32], [108, 28], [104, 27], [101, 29], [101, 32]]],
  },
  {
    id: "three-kingdoms-wu", name: "Wu", from: 222, to: 280, color: "#c08497", at: [114, 27],
    note: "Southern of the Three Kingdoms, on the lower Yangtze.",
    outline: [[[110, 30], [116, 30], [120, 27], [116, 23], [112, 24], [110, 30]]],
  },
  {
    id: "goguryeo", name: "Goguryeo", from: -37, to: 668, color: "#a98bc0", at: [127, 40],
    note: "Northern Korean kingdom facing China.",
    outline: [[[124, 41], [128, 42], [130, 38], [127, 35], [125, 38], [124, 41]]],
  },
  {
    id: "yamato", name: "Yamato", from: 300, to: 800, color: "#c9a86a", at: [136, 36],
    note: "Japanese court of the Kinai and its expanding frontier.",
    outline: [[[130, 34], [136, 36], [141, 40], [142, 36], [138, 34], [133, 33], [130, 34]]],
  },
  {
    id: "gupta", name: "Gupta Empire", from: 320, to: 550, color: "#d09a7a", at: [79, 26.5],
    note: "Classical north Indian empire.",
    outline: [[[72, 30], [78, 31], [84, 29], [88, 26], [86, 22], [82, 21], [78, 23], [74, 26], [72, 30]]],
  },
  {
    id: "byzantine-early", name: "Byzantine Empire", from: 395, to: 641, color: "#b5674a", at: [33, 39],
    note: "Eastern Rome with Anatolia, the Levant and Egypt.",
    outline: [
      [[19, 41], [25, 42], [31, 42], [37, 42], [42, 41], [44, 38], [42, 34], [37, 33], [36, 31], [33, 31], [30, 31], [27, 34], [23, 38], [19, 41]],
      [[30, 31.5], [33.5, 31.5], [33, 24], [31, 22], [29.6, 26], [30, 31.5]],
    ],
  },
  {
    id: "hephthalite", name: "Hephthalite Empire", from: 450, to: 560, color: "#8d8fc4", at: [64, 37],
    note: "Huna power in Tokharistan and Bactria.",
    outline: [[[58, 41], [64, 41], [70, 39], [72, 36], [68, 33], [62, 33], [58, 36], [58, 41]]],
  },
  {
    id: "funan", name: "Funan", from: 50, to: 550, color: "#6fae9f", at: [105, 11.5],
    note: "Mekong delta polity of the maritime trade.",
    outline: [[[102, 14], [107, 14], [108, 9], [104, 9], [102, 11], [102, 14]]],
  },
  {
    id: "pyu", name: "Pyu city-states", from: 200, to: 800, color: "#9fb36b", at: [95, 21.5], kind: "league",
    note: "Irrawaddy valley cities of Sri Ksetra and Halin.",
    outline: [[[93, 24], [97, 24], [97, 19], [94, 19], [93, 21], [93, 24]]],
  },
  {
    id: "champa", name: "Champa", from: 192, to: 800, color: "#c08497", at: [108, 14],
    note: "Cham kingdoms of the central Vietnamese coast.",
    outline: [[[106, 18], [109, 18], [110, 14], [108, 10], [106, 12], [106, 18]]],
  },
  {
    id: "turkic-khaganate", name: "Turkic Khaganate", from: 552, to: 603, color: "#a98bc0", at: [66, 45],
    note: "Steppe empire from the Caspian to Manchuria.",
    outline: [[[50, 47], [60, 49], [70, 48], [80, 46], [84, 43], [76, 41], [66, 42], [56, 43], [50, 45], [50, 47]]],
  },
  {
    id: "western-turkic", name: "Western Turkic Khaganate", from: 603, to: 658, color: "#b8a06a", at: [62, 44],
    note: "The western half of the Turkic steppe empire.",
    outline: [[[48, 45], [56, 47], [64, 47], [72, 46], [78, 44], [74, 41], [66, 41], [58, 42], [50, 42], [48, 45]]],
  },
  {
    id: "tang", name: "Tang China", from: 618, to: 800, color: "#d8a657", at: [104, 36],
    note: "Chinese empire with the Tarim basin and the Silk Road oases.",
    outline: [
      [[74, 43], [82, 44], [90, 45], [98, 44], [106, 43], [112, 41], [120, 40], [122, 35], [118, 30], [114, 26], [110, 23], [106, 25], [102, 29], [98, 33], [94, 36], [88, 38], [82, 39], [76, 40], [74, 43]],
      [[84, 41], [92, 41], [96, 39], [90, 37.5], [84, 38.5]],
    ],
  },
  {
    id: "tibet", name: "Tibetan Empire", from: 618, to: 842, color: "#8d8fc4", at: [88, 32],
    note: "Highland empire of the Yarlung dynasty.",
    outline: [[[78, 36], [86, 36], [94, 36], [98, 33], [96, 29], [90, 27], [84, 28], [79, 31], [78, 36]]],
  },
  {
    id: "byzantine-late", name: "Byzantine Empire", from: 641, to: 800, color: "#b5674a", at: [31, 38],
    note: "After the Arab conquests: Anatolia, the Aegean and southern Italy.",
    outline: [[[18, 41], [24, 42], [30, 42], [36, 42], [41, 41], [42, 37], [38, 34], [34, 33], [30, 35], [26, 39], [22, 40], [18, 41]]],
  },
  {
    id: "umayyad", name: "Umayyad Caliphate", from: 661, to: 750, color: "#6fae9f", at: [47, 33],
    note: "Arab empire from Iberia and the Maghreb to the Indus.",
    outline: [
      [[33, 38], [39, 39], [45, 39], [51, 38], [57, 37], [61, 36], [66, 34], [66, 30], [60, 28], [54, 26], [48, 28], [42, 30], [38, 32], [34, 34], [33, 38]],
      [[-9, 37], [-9, 43], [-1, 43], [3, 42], [0, 37], [-6, 36], [-9, 37]],
    ],
  },
  {
    id: "khazar", name: "Khazar Khaganate", from: 650, to: 800, color: "#a98bc0", at: [44, 45.5],
    note: "Steppe state between the Black Sea and the Caspian.",
    outline: [[[36, 47], [44, 48], [50, 47], [50, 44], [44, 43], [38, 44], [36, 47]]],
  },
  {
    id: "abbasid", name: "Abbasid Caliphate", from: 750, to: 800, color: "#6fae9f", at: [48, 32],
    note: "The caliphate after the move of the capital to Baghdad.",
    outline: [[[33, 38], [39, 39], [45, 39], [51, 38], [58, 37], [64, 35], [66, 31], [60, 28], [54, 26], [48, 28], [42, 30], [38, 32], [34, 34], [33, 38]]],
  },
  {
    id: "uyghur", name: "Uyghur Khaganate", from: 744, to: 840, color: "#b8a06a", at: [95, 46],
    note: "Steppe empire on the Mongolian plateau.",
    outline: [[[82, 49], [92, 50], [102, 49], [108, 46], [104, 42], [94, 42], [86, 45], [82, 49]]],
  },
  {
    id: "nanzhao", name: "Nanzhao", from: 738, to: 800, color: "#9fb36b", at: [101, 25],
    note: "Yunnan kingdom between Tang China and Tibet.",
    outline: [[[98, 28], [103, 28], [104, 24], [100, 22], [98, 25], [98, 28]]],
  },
  {
    id: "gurjara-pratihara", name: "Gurjara-Pratihara", from: 730, to: 800, color: "#d09a7a", at: [74, 26],
    note: "North Indian power of the Rajasthan–Ganges belt.",
    outline: [[[70, 27], [76, 29], [80, 27], [78, 23], [73, 23], [70, 25], [70, 27]]],
  },
  {
    id: "pala", name: "Pala Empire", from: 750, to: 800, color: "#c2a35a", at: [87, 25],
    note: "Bengal and Bihar under the Pala dynasty.",
    outline: [[[84, 27], [89, 27], [90, 23], [86, 22], [84, 24], [84, 27]]],
  },
  {
    id: "rashtrakuta", name: "Rashtrakuta", from: 753, to: 800, color: "#8d8fc4", at: [76, 19],
    note: "Deccan empire of the Ellora patrons.",
    outline: [[[72, 21], [78, 22], [80, 18], [76, 15], [73, 17], [72, 21]]],
  },
  {
    id: "srivijaya", name: "Srivijaya", from: 650, to: 800, color: "#6fae9f", at: [102, 2],
    note: "Maritime empire of Sumatra and the Malacca strait.",
    outline: [[[98, 6], [104, 6], [108, 0], [106, -4], [100, -2], [98, 3], [98, 6]]],
  },

  /* ---------------- filling the Iron Age map ---------------- */
  {
    id: "etruria", name: "Etruria", from: -900, to: -500, color: "#a98bc0", at: [11.5, 42.5], kind: "culture",
    note: "Etruscan city-states of central Italy.",
    outline: [[[9, 44], [13, 45], [15, 42], [13, 40], [10, 41], [9, 44]]],
  },
  {
    id: "rome-republic", name: "Roman Republic", from: -509, to: -27, color: "#b5674a", at: [13, 41.5],
    note: "Rome before the principate: Italy, then the Mediterranean.",
    outline: [[[7, 45], [12, 46], [16, 45], [18, 42], [17, 39], [13, 38], [9, 39], [7, 42], [7, 45]]],
  },
  {
    id: "classical-greece", name: "Greek city-states", from: -500, to: -338, color: "#7fa3c9", at: [22.5, 38.5], kind: "league",
    note: "The poleis of the Aegean — a culture, not a single realm.",
    outline: [[[19, 41], [24, 41], [27, 38], [25, 35], [21, 36], [19, 38], [19, 41]]],
  },
  {
    id: "scythia", name: "Scythian steppe", from: -700, to: -200, color: "#9fb36b", at: [48, 47], kind: "culture",
    note: "Nomad confederacies from the Danube to the Altai.",
    outline: [[[30, 46], [40, 48], [50, 48], [60, 47], [68, 45], [62, 42], [50, 43], [40, 44], [32, 45], [30, 46]]],
  },
  {
    id: "saite-egypt", name: "Saite Egypt", from: -664, to: -525, color: "#d0a06a", at: [31.2, 27.4],
    note: "The late Egyptian kingdom before the Persian conquest.",
    outline: [[[29.6, 31.5], [33, 31.5], [33, 24], [31, 22], [29.6, 26], [29.6, 31.5]]],
  },
  {
    id: "kushite-egypt", name: "Kushite Egypt", from: -747, to: -656, color: "#c9a86a", at: [31.4, 27.2],
    note: "The 25th Dynasty, ruling Egypt from Napata.",
    outline: [[[29.6, 31.5], [33, 31.5], [33, 24], [31, 22], [29.6, 26], [29.6, 31.5]]],
  },
  {
    id: "warring-states", name: "Warring States", from: -475, to: -221, color: "#c9784f", at: [113, 34],
    note: "The Chinese states before Qin unification.",
    outline: [[[104, 38], [112, 38], [119, 36], [120, 31], [114, 27], [107, 30], [104, 34], [104, 38]]],
  },
  {
    id: "mahajanapadas", name: "Mahajanapadas", from: -600, to: -321, color: "#d09a7a", at: [81, 25], kind: "league",
    note: "The sixteen great states of the Ganges plain.",
    outline: [[[74, 29], [80, 30], [85, 27], [87, 23], [82, 21], [77, 23], [74, 26], [74, 29]]],
  },
  {
    id: "saba", name: "Saba", from: -800, to: -275, color: "#c2a35a", at: [45, 15],
    note: "South Arabian kingdom of the incense trade.",
    outline: [[[43, 17], [48, 17], [48, 13], [44, 13], [43, 15], [43, 17]]],
  },

  /* ---------------- Levant and Anatolia, 1200–300 BCE ---------------- */
  {
    id: "phoenician-cities", name: "Phoenician city-states", from: -1200, to: -332, color: "#7fa3c9", at: [35.4, 34.2], kind: "league",
    note: "Tyre, Sidon, Byblos, Arwad and Beirut: separate kingdoms sharing a script, a pantheon and a trade network. Never one state.",
    outline: [[[34.7, 35.3], [36.3, 35.5], [36.5, 34.2], [35.4, 33.1], [34.4, 33.5], [34.3, 34.5], [34.7, 35.3]]],
  },
  {
    id: "neo-hittite", name: "Neo-Hittite states", from: -1180, to: -700, color: "#c2a35a", at: [38.2, 37.6],
    note: "Carchemish, Malatya, Tabal and the other Luwian successor kingdoms of the Hittite collapse.",
    outline: [[[35.3, 38.7], [39.7, 38.9], [41.3, 37.4], [40.1, 35.9], [36.9, 36.3], [35.1, 37.3], [35.3, 38.7]]],
  },
  {
    id: "aramaean-states", name: "Aramaean states", from: -1100, to: -720, color: "#b08fc0", at: [38.4, 35.2],
    note: "Damascus, Hamath, Bit-Adini and the Aramaean kingdoms of the Syrian interior.",
    outline: [[[35.9, 36.9], [39.9, 36.7], [41.1, 35.2], [40.0, 33.5], [37.3, 33.3], [35.7, 34.7], [35.9, 36.9]]],
  },
  {
    id: "israel-judah", name: "Israel and Judah", from: -930, to: -586, color: "#d8a657", at: [35.1, 31.7],
    note: "The two Hebrew kingdoms of the highlands, divided after Solomon; Israel fell to Assyria in 722, Judah to Babylon in 586.",
    outline: [[[34.1, 33.3], [35.7, 33.3], [35.8, 31.0], [35.0, 29.7], [34.3, 30.5], [34.1, 32.0], [34.1, 33.3]]],
  },
  {
    id: "commagene", name: "Commagene", from: -163, to: 72, color: "#a98bc0", at: [37.4, 37.6],
    note: "Orontid kingdom on the upper Euphrates, famous for Antiochus I's tomb at Nemrut Dağı.",
    outline: [[[36.3, 38.3], [38.5, 38.3], [38.7, 37.3], [37.4, 36.9], [36.2, 37.3], [36.3, 38.3]]],
  },
  {
    id: "pontus", name: "Kingdom of Pontus", from: -281, to: 63, color: "#8fae7f", at: [36.2, 41.2],
    note: "Mithridates' Black Sea kingdom, the last serious obstacle to Rome in Anatolia.",
    outline: [[[33.5, 42.5], [37.7, 42.3], [38.7, 41.0], [37.4, 40.1], [34.9, 40.1], [33.3, 41.0], [33.5, 42.5]]],
  },

  /* ---------------- Iran, Mesopotamia and the Caucasus ---------------- */
  {
    id: "osroene", name: "Osroene", from: -132, to: 214, color: "#a8b56b", at: [38.8, 36.9],
    note: "Edessa and its Arab dynasty, the buffer kingdom between Rome and Parthia.",
    outline: [[[37.5, 37.7], [39.6, 37.6], [40.3, 36.6], [39.6, 35.8], [38.1, 35.8], [37.4, 36.7], [37.5, 37.7]]],
  },
  {
    id: "adiabene", name: "Adiabene", from: -150, to: 240, color: "#c98f6a", at: [44.2, 36.2],
    note: "Assyrian-speaking kingdom around Arbela, whose royal house converted to Judaism in the first century CE.",
    outline: [[[42.9, 37.3], [44.9, 37.4], [45.7, 36.4], [45.2, 35.2], [43.6, 35.0], [42.8, 35.9], [42.9, 37.3]]],
  },
  {
    id: "characene", name: "Characene", from: -141, to: 222, color: "#7fbfb0", at: [48.2, 30.6],
    note: "Mesene, the merchant kingdom at the head of the Gulf, grown rich on the sea route to India.",
    outline: [[[47.4, 31.3], [48.9, 31.1], [49.2, 30.0], [48.3, 29.7], [47.5, 30.3], [47.4, 31.3]]],
  },
  {
    id: "elymais", name: "Elymais", from: -147, to: 224, color: "#b08fc0", at: [48.6, 32.0],
    note: "Elamite kingdom of Susiana, Parthian vassal and sometimes rebel, with its sanctuary at Tang-e Sarvak.",
    outline: [[[47.2, 32.9], [49.6, 33.0], [50.4, 32.0], [49.4, 30.9], [47.9, 31.1], [47.2, 31.8], [47.2, 32.9]]],
  },
  {
    id: "armenia", name: "Armenia", from: -54, to: 428, color: "#8d8fc4", at: [42.6, 39.8],
    note: "The Arsacid kingdom of Armenia, contested for centuries between Rome and Iran and the first state to adopt Christianity.",
    outline: [[[39.4, 40.7], [42.6, 41.3], [45.6, 40.6], [46.3, 39.2], [45.0, 38.1], [42.4, 38.3], [39.9, 39.0], [39.4, 40.7]]],
  },

  /* ---------------- Arabia and the Indian Ocean ---------------- */
  {
    id: "nabataea", name: "Nabataea", from: -168, to: 106, color: "#d0a06a", at: [35.4, 30.0],
    note: "Petra's kingdom, which taxed the incense caravans until Trajan annexed it.",
    outline: [[[34.2, 31.0], [35.6, 31.5], [36.7, 30.6], [36.9, 28.9], [35.9, 27.9], [34.7, 28.5], [34.1, 29.8], [34.2, 31.0]]],
  },

  /* ---------------- Central Asia ---------------- */
  {
    id: "khwarezm", name: "Khwarezm", from: -530, to: 100, color: "#6fa3a0", at: [60.4, 41.4],
    note: "The oasis delta south of the Aral, with its own script and a line of kings down to the Kushan conquest.",
    outline: [[[58.3, 42.7], [61.7, 42.9], [62.5, 41.2], [61.0, 39.7], [58.7, 40.3], [58.1, 41.6], [58.3, 42.7]]],
  },
  {
    id: "kangju", name: "Kangju", from: -200, to: 300, color: "#b8a06a", at: [68.0, 43.0],
    note: "The nomadic confederacy of the middle Syr Darya, the 'Kang' of Chinese sources.",
    outline: [[[63.9, 45.3], [68.1, 45.7], [71.6, 44.4], [72.6, 41.9], [70.4, 40.3], [66.7, 40.5], [64.1, 42.1], [63.9, 45.3]]],
  },
  {
    id: "sogdian-cities", name: "Sogdian city-states", from: -100, to: 750, color: "#c2a35a", at: [66.8, 39.0], kind: "league",
    note: "Samarkand, Bukhara, Panjakent and their neighbours: merchant principalities that never united, and the great middlemen of the Silk Road.",
    outline: [[[63.9, 40.5], [67.4, 40.7], [69.7, 39.6], [69.4, 37.7], [66.8, 37.3], [64.5, 38.3], [63.9, 40.5]]],
  },

  /* ---------------- South Asia ---------------- */
  {
    id: "kalinga", name: "Kalinga", from: -200, to: 350, color: "#d09a7a", at: [85.2, 20.2],
    note: "The Odishan kingdom Ashoka conquered in a war he then renounced, later a sea-trading power.",
    outline: [[[83.5, 21.5], [86.7, 21.7], [87.4, 20.0], [85.5, 18.3], [83.3, 18.9], [82.8, 20.5], [83.5, 21.5]]],
  },
  {
    id: "western-satraps", name: "Western Satraps", from: 35, to: 405, color: "#c08497", at: [73.0, 21.6],
    note: "The Kshatrapas of Ujjain and Nasik, Saka rulers between the Satavahanas and the Guptas.",
    outline: [[[69.8, 23.7], [73.1, 24.3], [75.7, 23.1], [76.5, 20.9], [74.7, 18.5], [72.4, 19.5], [70.2, 21.5], [69.8, 23.7]]],
  },
  {
    id: "anuradhapura", name: "Anuradhapura", from: -377, to: 1017, color: "#9fb36b", at: [80.6, 8.2],
    note: "The Sinhalese kingdom of Sri Lanka, a century older than Ashoka and a hinge of the Indian Ocean trade.",
    outline: [[[79.6, 9.9], [81.0, 9.9], [81.8, 8.6], [81.4, 6.9], [80.4, 5.8], [79.8, 6.9], [79.5, 8.5], [79.6, 9.9]]],
  },

  /* ---------------- North Africa ---------------- */
  {
    id: "carthage", name: "Carthage", from: -814, to: -146, color: "#b5674a", at: [9.8, 36.4],
    note: "The Tyrian colony that became the western Mediterranean's naval power, with its own African and Iberian empire.",
    outline: [[[8.5, 37.5], [10.7, 37.4], [11.3, 36.2], [10.5, 34.5], [8.8, 34.3], [8.2, 35.6], [8.5, 37.5]]],
  },
  {
    id: "numidia", name: "Numidia", from: -202, to: -46, color: "#c9784f", at: [6.8, 35.8],
    note: "Masinissa's Berber kingdom, Rome's ally against Carthage and later its client.",
    outline: [[[5.1, 37.1], [8.7, 37.3], [8.5, 35.1], [6.7, 33.9], [4.7, 34.5], [4.5, 36.0], [5.1, 37.1]]],
  },
  {
    id: "cyrene", name: "Cyrene", from: -631, to: -96, color: "#d0a06a", at: [21.4, 31.8],
    note: "The Greek colony on the Cyrenaican plateau, a grain and silphium exporter, bequeathed to Rome in 96 BCE.",
    outline: [[[19.9, 33.0], [22.5, 32.9], [23.3, 31.6], [21.9, 30.3], [20.3, 30.7], [19.7, 31.7], [19.9, 33.0]]],
  },

  /* ---------------- Macedonia and Thrace ---------------- */
  {
    id: "macedon-kingdom", name: "Macedonian kingdom", from: -808, to: -168, color: "#c08497", at: [22.6, 40.9],
    note: "The Argead and Antigonid kingdom before and after Alexander's conquests.",
    outline: [[[21.3, 41.7], [23.9, 41.9], [24.7, 40.8], [23.5, 39.7], [21.7, 40.3], [21.1, 40.9], [21.3, 41.7]]],
  },
  {
    id: "odrysian-thrace", name: "Odrysian Thrace", from: -480, to: -341, color: "#a8b56b", at: [25.6, 41.8],
    note: "The Thracian kingdom of the Hebrus valley, tributary to Athens and then to Macedon.",
    outline: [[[22.9, 43.1], [27.1, 42.9], [28.7, 41.6], [27.1, 40.5], [24.5, 40.7], [22.9, 41.7], [22.9, 43.1]]],
  },

  /* ---------------- barbaricum: Europe north of the limes ---------------- */
  {
    id: "germanic-peoples", name: "Germanic peoples", from: -500, to: 500, color: "#a8b56b", at: [10, 53], kind: "tribe",
    note: "Dozens of peoples — Suebi, Chauci, Cherusci, Marcomanni — never one kingdom. The Rhine and Danube were the limit of what Rome could hold, not of who lived there.",
    outline: [[[4, 54], [8, 56], [12, 57], [18, 56], [22, 54], [20, 50], [14, 48], [8, 49], [4, 52], [4, 54]]],
  },
  {
    id: "scandinavian-tribes", name: "Scandinavian tribes", from: -500, to: 800, color: "#b8a06a", at: [15, 60], kind: "tribe",
    note: "Northern farming and raiding communities known mostly from their graves, hoards and Roman imports.",
    outline: [[[8, 62], [16, 63], [20, 60], [16, 57], [10, 57], [8, 59], [8, 62]]],
  },
  {
    id: "baltic-tribes", name: "Baltic tribes", from: -500, to: 800, color: "#8fae7f", at: [23, 56], kind: "tribe",
    note: "Aestii and their neighbours on the amber coast, named by Tacitus and traced by their burials.",
    outline: [[[20, 57], [26, 57], [27, 55], [24, 53], [20, 54], [20, 57]]],
  },
  {
    id: "britons", name: "Britons", from: -800, to: 43, color: "#7fa3c9", at: [-2, 52], kind: "tribe",
    note: "The Iron Age peoples of Britain — Iceni, Brigantes, Catuvellauni — each with its own coinage and king.",
    outline: [[[-5, 55], [-1, 55], [1, 52], [-1, 50], [-5, 50], [-6, 52], [-5, 55]]],
  },
  {
    id: "picts", name: "Picts", from: 43, to: 800, color: "#8d8fc4", at: [-4, 57], kind: "tribe",
    note: "The painted people beyond the Antonine wall, the one frontier Rome never closed.",
    outline: [[[-6, 59], [-2, 59], [-1, 56], [-4, 55], [-6, 56], [-6, 59]]],
  },
  {
    id: "hibernia", name: "Hibernia", from: -800, to: 800, color: "#6fae9f", at: [-8, 53], kind: "tribe",
    note: "Ireland's Iron Age chiefdoms, never annexed: Ptolemy lists sixteen peoples and no capital.",
    outline: [[[-10, 55], [-6, 55], [-6, 52], [-9, 51], [-10, 53], [-10, 55]]],
  },
  {
    id: "sarmatians", name: "Sarmatian tribes", from: -400, to: 400, color: "#c9a86a", at: [40, 49], kind: "tribe",
    note: "Roxolani, Iazyges and Alans: horse peoples of the Pontic steppe who supplied Rome with cavalry and Sarmatian veterans to Britain.",
    outline: [[[28, 47], [36, 50], [44, 51], [52, 50], [54, 46], [46, 44], [38, 44], [30, 45], [28, 47]]],
  },
  {
    id: "dacia", name: "Dacia", from: -168, to: 106, color: "#c08497", at: [25, 46],
    note: "Burebista's and then Decebalus's kingdom in the Carpathians, the last great conquest of Trajan.",
    outline: [[[21, 47], [26, 47], [27, 45], [25, 44], [21, 44], [21, 47]]],
  },
  {
    id: "getae", name: "Getae", from: -600, to: -300, color: "#b5674a", at: [27, 45], kind: "tribe",
    note: "Thracian-speaking peoples of the lower Danube, whose kings Zalmoxis and later Burebista claimed a sacred authority.",
    outline: [[[24, 46], [28, 46], [29, 44], [27, 43], [24, 44], [24, 46]]],
  },
  {
    id: "illyrians", name: "Illyrians", from: -900, to: -168, color: "#a98bc0", at: [18, 43], kind: "tribe",
    note: "Tribes of the Adriatic hinterland — Dalmatae, Liburni, Taulantii — with piracy, silver and a long resistance to Rome.",
    outline: [[[14, 45], [19, 45], [20, 42], [18, 40], [14, 41], [13, 43], [14, 45]]],
  },
  {
    id: "celtic-europe", name: "Celtic Europe", from: -800, to: -50, color: "#9fb36b", at: [8, 47], kind: "culture",
    note: "Hallstatt and La Tène: a shared material culture from Bohemia to Ireland, and a language, but never a state.",
    outline: [[[-4, 49], [4, 51], [10, 51], [14, 49], [12, 46], [6, 45], [0, 46], [-4, 47], [-4, 49]]],
  },
  {
    id: "boii", name: "Boii", from: -400, to: -8, color: "#c2a35a", at: [15, 49], kind: "tribe",
    note: "The Celtic people who gave Bohemia its name, later settled in Italy around Bononia and crushed by Rome.",
    outline: [[[11, 50], [16, 50], [18, 48], [15, 47], [11, 47], [11, 49], [11, 50]]],
  },
  {
    id: "raetia", name: "Raetia", from: -500, to: -15, color: "#8d8fc4", at: [11, 47], kind: "tribe",
    note: "Alpine peoples of the Inn and Adige valleys, annexed by Augustus and turned into a province.",
    outline: [[[9, 48], [13, 48], [13, 46], [11, 45], [9, 46], [9, 48]]],
  },
  {
    id: "ligurians", name: "Ligurians", from: -600, to: -180, color: "#8fae7f", at: [7, 44], kind: "tribe",
    note: "Mountain people of the Ligurian Alps and coast, fought by Rome for eighty years before submission.",
    outline: [[[5, 45], [8, 45], [8, 43], [6, 43], [5, 44], [5, 45]]],
  },
  {
    id: "veneti", name: "Veneti", from: -600, to: -180, color: "#7fa3c9", at: [12, 45.5], kind: "tribe",
    note: "Adriatic people of the Po delta, horse breeders and traders, whose name survives in Venice.",
    outline: [[[10, 46], [13, 46], [14, 45], [12, 44], [10, 45], [10, 46]]],
  },
  {
    id: "celtiberians", name: "Celtiberians", from: -500, to: -133, color: "#d09a7a", at: [-2, 41], kind: "tribe",
    note: "Iron-working peoples of the Iberian meseta, whose hillforts at Numantia held Rome for twenty years.",
    outline: [[[-4, 42], [0, 42], [1, 40], [-2, 39], [-4, 40], [-4, 42]]],
  },
  {
    id: "lusitanians", name: "Lusitanians", from: -200, to: -139, color: "#c9784f", at: [-7, 39.5], kind: "tribe",
    note: "Western Iberian tribes led by Viriathus, who beat four Roman armies before he was murdered by his own envoys.",
    outline: [[[-9, 41], [-6, 41], [-5, 39], [-8, 37], [-9, 39], [-9, 41]]],
  },

  /* ---------------- the steppe and the plateau ---------------- */
  {
    id: "massagetae", name: "Massagetae", from: -600, to: -300, color: "#b8a06a", at: [60, 43], kind: "tribe",
    note: "Transoxianan horse people, credited by Herodotus with killing Cyrus the Great in battle.",
    outline: [[[54, 45], [60, 46], [64, 45], [64, 41], [58, 40], [54, 42], [54, 45]]],
  },
  {
    id: "saka", name: "Saka", from: -700, to: -150, color: "#c9a86a", at: [76, 43], kind: "tribe",
    note: "The eastern Scythians of Semirechye and the Tarim, the 'Sai' of Chinese records and the Sakas of India.",
    outline: [[[68, 45], [76, 45], [82, 43], [80, 39], [72, 39], [68, 41], [68, 45]]],
  },
  {
    id: "yuezhi", name: "Yuezhi", from: -200, to: 30, color: "#6fa3a0", at: [72, 39], kind: "tribe",
    note: "The people pushed west by the Xiongnu, who displaced the Saka and then founded the Kushan empire.",
    outline: [[[66, 41], [72, 41], [76, 39], [74, 36], [68, 36], [66, 38], [66, 41]]],
  },
  {
    id: "wusun", name: "Wusun", from: -200, to: 400, color: "#9fb36b", at: [80, 43], kind: "tribe",
    note: "Pastoralists of the Ili valley, allies of the Han against the Xiongnu and the first link in the steppe trade.",
    outline: [[[74, 45], [82, 45], [86, 43], [84, 40], [78, 40], [74, 42], [74, 45]]],
  },
  {
    id: "dingling", name: "Dingling", from: -300, to: 200, color: "#a8b56b", at: [100, 50], kind: "tribe",
    note: "Forest peoples of southern Siberia, ancestors claimed for the later Turkic and Uyghur confederations.",
    outline: [[[90, 52], [100, 53], [108, 51], [106, 47], [96, 47], [90, 49], [90, 52]]],
  },
  {
    id: "xianbei", name: "Xianbei", from: 100, to: 400, color: "#8d8fc4", at: [110, 45], kind: "tribe",
    note: "The confederation that replaced the Xiongnu on the Mongolian plateau and later ruled northern China.",
    outline: [[[100, 47], [110, 48], [118, 46], [116, 42], [106, 42], [100, 44], [100, 47]]],
  },
  {
    id: "rouran", name: "Rouran Khaganate", from: 330, to: 555, color: "#b08fc0", at: [104, 47],
    note: "The first steppe power to call its ruler khagan, overthrown by the Göktürks with Wei help.",
    outline: [[[94, 50], [104, 51], [112, 49], [110, 45], [100, 45], [94, 47], [94, 50]]],
  },
  {
    id: "yenisei-kirghiz", name: "Yenisei Kirghiz", from: 200, to: 800, color: "#c98f6a", at: [92, 55], kind: "tribe",
    note: "Siberian iron-workers of the upper Yenisei, later famed for defeating the Uyghur khaganate.",
    outline: [[[86, 58], [94, 58], [98, 55], [94, 52], [86, 53], [86, 58]]],
  },
  {
    id: "zhangzhung", name: "Zhangzhung", from: -500, to: 645, color: "#7fbfb0", at: [83, 32],
    note: "The pre-Buddhist kingdom of western Tibet, absorbed by the Tibetan empire and remembered in Bon tradition.",
    outline: [[[78, 35], [84, 36], [88, 33], [86, 30], [80, 30], [77, 32], [78, 35]]],
  },

  /* ---------------- East Asia ---------------- */
  {
    id: "ba-shu", name: "Ba–Shu", from: -1000, to: -316, color: "#d8a657", at: [104, 30],
    note: "The two Sichuan kingdoms, swallowed by Qin in 316 BCE and remembered for their bronze masks and salt wells.",
    outline: [[[100, 33], [106, 33], [108, 30], [105, 27], [100, 28], [99, 31], [100, 33]]],
  },
  {
    id: "dian", name: "Dian", from: -300, to: -109, color: "#c08497", at: [102, 25],
    note: "Bronze-working kingdom around Lake Dian, known from its cowrie-shell containers and war scenes, annexed by Han.",
    outline: [[[99, 27], [104, 27], [105, 24], [102, 22], [99, 23], [99, 27]]],
  },
  {
    id: "nanyue", name: "Nanyue", from: -204, to: -111, color: "#6fae9f", at: [111, 23],
    note: "Zhao Tuo's southern kingdom around Guangzhou, whose royal tomb was found intact in 1983.",
    outline: [[[106, 25], [111, 26], [115, 24], [114, 21], [109, 21], [106, 23], [106, 25]]],
  },
  {
    id: "khitan", name: "Khitan", from: 388, to: 800, color: "#a98bc0", at: [120, 43], kind: "tribe",
    note: "Mongolic-speaking people of the western Liao basin, raiders on the Tang frontier long before their own dynasty.",
    outline: [[[114, 46], [121, 46], [124, 43], [121, 40], [115, 41], [114, 44], [114, 46]]],
  },
  {
    id: "balhae", name: "Balhae", from: 698, to: 800, color: "#7fa3c9", at: [129, 44],
    note: "The state founded by Goguryeo survivors and Mohe tribes after the fall of Goguryeo, a rival of Silla.",
    outline: [[[124, 46], [130, 47], [134, 44], [132, 41], [126, 41], [124, 44], [124, 46]]],
  },
  {
    id: "silla", name: "Silla", from: -57, to: 800, color: "#9fb36b", at: [129, 36],
    note: "The southeastern Korean kingdom that unified the peninsula with Tang help in 668 and then held it.",
    outline: [[[127, 38], [130, 38], [131, 35], [128, 34], [126, 36], [127, 38]]],
  },
  {
    id: "baekje", name: "Baekje", from: -18, to: 660, color: "#c9a86a", at: [127, 36],
    note: "The southwestern Korean kingdom, the one that carried Buddhism and Chinese letters to Japan.",
    outline: [[[125, 37], [127, 37], [128, 35], [126, 34], [124, 35], [125, 37]]],
  },

  /* ---------------- South and Southeast Asia ---------------- */
  {
    id: "chola", name: "Chola", from: -300, to: 800, color: "#d09a7a", at: [79, 11],
    note: "The early Cholas of the Kaveri delta, one of the three crowned kingdoms of the Tamil country.",
    outline: [[[76, 13], [80, 13], [81, 10], [79, 8], [76, 9], [75, 11], [76, 13]]],
  },
  {
    id: "chera", name: "Chera", from: -300, to: 800, color: "#8fae7f", at: [76, 10],
    note: "The Kerala coast kingdom that traded pepper with Rome; Roman coin hoards follow its ports.",
    outline: [[[74, 12], [77, 12], [78, 9], [76, 8], [74, 9], [74, 12]]],
  },
  {
    id: "pandya", name: "Pandya", from: -400, to: 800, color: "#c08497", at: [78, 9],
    note: "The southernmost Tamil kingdom, with its capital at Madurai and embassies to Augustus.",
    outline: [[[77, 10], [79, 10], [80, 8], [78, 7], [76, 8], [77, 10]]],
  },
  {
    id: "vakataka", name: "Vakataka", from: 250, to: 500, color: "#a8b56b", at: [78, 21],
    note: "Deccan dynasty allied by marriage to the Guptas, patrons of the Ajanta caves.",
    outline: [[[74, 23], [79, 23], [81, 20], [78, 18], [74, 19], [74, 23]]],
  },
  {
    id: "pallava", name: "Pallava", from: 275, to: 800, color: "#7fbfb0", at: [80, 13],
    note: "Kanchipuram's dynasty, builders of Mahabalipuram and the great shore temple.",
    outline: [[[78, 15], [81, 15], [82, 12], [80, 10], [78, 11], [78, 15]]],
  },
  {
    id: "kamarupa", name: "Kamarupa", from: 350, to: 800, color: "#6fa3a0", at: [92, 26],
    note: "The Assam kingdom of the Brahmaputra valley, mentioned in the Allahabad pillar inscription.",
    outline: [[[89, 28], [94, 28], [96, 26], [94, 24], [90, 24], [89, 26], [89, 28]]],
  },
  {
    id: "licchavi", name: "Licchavi", from: 400, to: 750, color: "#b8a06a", at: [85, 28],
    note: "The Kathmandu valley dynasty that gave Nepal its earliest inscriptions and its first temples.",
    outline: [[[82, 29], [87, 29], [88, 27], [85, 26], [82, 27], [82, 29]]],
  },
  {
    id: "dvaravati", name: "Dvaravati", from: 500, to: 800, color: "#9c6b8f", at: [100, 14],
    note: "Mon-speaking cities of the Chao Phraya plain, whose Buddhist wheels and stelae mark the first states of Thailand.",
    outline: [[[97, 17], [102, 17], [103, 14], [100, 12], [97, 13], [97, 17]]],
  },
  {
    id: "chenla", name: "Chenla", from: 550, to: 800, color: "#c9784f", at: [105, 13],
    note: "The inland Khmer successor to Funan, from which Angkor would later grow.",
    outline: [[[102, 15], [107, 15], [108, 12], [105, 10], [102, 11], [102, 15]]],
  },
  {
    id: "tarumanagara", name: "Tarumanagara", from: 358, to: 669, color: "#7fa3c9", at: [107, -6],
    note: "The earliest recorded kingdom of west Java, known from Sanskrit inscriptions about canals.",
    outline: [[[105, -5], [108, -5], [109, -7], [107, -8], [105, -7], [105, -5]]],
  },

  /* ---------------- Arabia ---------------- */
  {
    id: "qedar", name: "Qedar", from: -800, to: -300, color: "#d0a06a", at: [38, 29], kind: "tribe",
    note: "The north Arabian tribal confederation whose kings appear in Assyrian annals and whose name may underlie 'Arab'.",
    outline: [[[35, 31], [39, 31], [40, 28], [38, 26], [35, 27], [35, 29], [35, 31]]],
  },
  {
    id: "lihyan", name: "Lihyan", from: -600, to: -100, color: "#c2a35a", at: [38, 27],
    note: "The oasis kingdom of Dedan in the Hijaz, which cut its own inscriptions in a script of its own.",
    outline: [[[36, 28], [39, 28], [39, 25], [37, 24], [35, 25], [36, 27], [36, 28]]],
  },
  {
    id: "main", name: "Ma'in", from: -400, to: -100, color: "#b8a06a", at: [45, 16],
    note: "The South Arabian caravan kingdom of the Wadi Jawf, working the incense road north through Dedan.",
    outline: [[[43, 18], [47, 18], [47, 15], [44, 14], [42, 15], [43, 18]]],
  },
  {
    id: "qataban", name: "Qataban", from: -400, to: 100, color: "#9fb36b", at: [46, 14],
    note: "The kingdom of Timna in the Yemeni highlands, one of the four great incense states.",
    outline: [[[44, 16], [48, 16], [48, 13], [45, 13], [43, 14], [44, 16]]],
  },
  {
    id: "hadramawt", name: "Hadramawt", from: -400, to: 300, color: "#c08497", at: [50, 16],
    note: "The wadi kingdom whose capital Shabwa controlled the incense port of Qana.",
    outline: [[[47, 18], [52, 18], [53, 15], [50, 13], [47, 14], [47, 18]]],
  },
  {
    id: "himyar", name: "Himyar", from: -110, to: 525, color: "#a98bc0", at: [45, 14],
    note: "The highland kingdom that absorbed Qataban and Hadramawt and finally converted to Judaism, then to Christianity.",
    outline: [[[43, 16], [47, 16], [47, 13], [44, 12], [42, 13], [43, 16]]],
  },
  {
    id: "gerrha", name: "Gerrha", from: -300, to: 200, color: "#7fbfb0", at: [50, 26],
    note: "The merchant city of the eastern Arabian shore, which took Indian and South Arabian goods up to Babylon.",
    outline: [[[48, 27], [51, 27], [51, 25], [49, 24], [47, 25], [48, 27]]],
  },

  /* ---------------- Africa and the Nile ---------------- */
  {
    id: "kush-meroe", name: "Kush (Meroe)", from: -800, to: 350, color: "#c9a86a", at: [33, 18],
    note: "The Napatan and Meroitic kingdom upstream of Egypt, which ruled Egypt as the 25th Dynasty and then withdrew to its own pyramids.",
    outline: [[[30, 22], [34, 22], [35, 16], [33, 14], [30, 16], [30, 20], [30, 22]]],
  },
  {
    id: "aksum", name: "Aksum", from: 100, to: 800, color: "#6fae9f", at: [39, 14],
    note: "The Ethiopian kingdom that minted its own coinage, adopted Christianity around 350 and dominated the Red Sea trade.",
    outline: [[[36, 16], [40, 16], [41, 12], [38, 10], [36, 12], [36, 16]]],
  },
  {
    id: "blemmyes", name: "Blemmyes", from: 250, to: 500, color: "#b5674a", at: [35, 23], kind: "tribe",
    note: "Eastern desert nomads who raided Roman Egypt and held the Dodekaschoinos until Diocletian bought them off.",
    outline: [[[33, 25], [36, 25], [37, 22], [35, 21], [33, 22], [33, 25]]],
  },
  {
    id: "garamantes", name: "Garamantes", from: -500, to: 500, color: "#d09a7a", at: [14, 26], kind: "tribe",
    note: "Saharan farmers of the Fezzan who tunnelled foggaras and raided the Roman African limes; their capital was Germa.",
    outline: [[[10, 29], [15, 29], [17, 25], [14, 22], [10, 23], [9, 26], [10, 29]]],
  },
  {
    id: "mauretania", name: "Mauretania", from: -300, to: 40, color: "#c9784f", at: [-4, 34],
    note: "The Berber kingdom of Juba and Bogud, from the Atlantic to the Moulouya, annexed by Caligula.",
    outline: [[[-8, 36], [-1, 36], [1, 34], [-2, 31], [-7, 32], [-8, 34], [-8, 36]]],
  },
  {
    id: "nok", name: "Nok culture", from: -1500, to: 500, color: "#b08fc0", at: [7, 9], kind: "culture",
    note: "The terracotta-making communities of the Jos plateau, among the earliest iron users in West Africa. A culture, not a kingdom.",
    outline: [[[5, 11], [9, 11], [10, 8], [7, 6], [5, 7], [5, 11]]],
  },

  /* ---------------- Caucasus and Anatolia ---------------- */
  {
    id: "colchis", name: "Colchis", from: -600, to: -63, color: "#6fa3a0", at: [42, 42],
    note: "The Black Sea kingdom of the Golden Fleece stories, rich in the gold and iron of the Caucasus.",
    outline: [[[40, 43], [43, 43], [44, 41], [42, 40], [40, 41], [40, 43]]],
  },
  {
    id: "caucasian-iberia", name: "Iberia (Kartli)", from: -300, to: 500, color: "#8d8fc4", at: [44, 42],
    note: "The Georgian kingdom of Mtskheta, the other Iberia, which Rome and Iran both courted.",
    outline: [[[42, 43], [46, 43], [47, 41], [45, 40], [42, 41], [42, 43]]],
  },
  {
    id: "caucasian-albania", name: "Albania (Caucasus)", from: -300, to: 500, color: "#9fb36b", at: [47, 41],
    note: "The eastern Caucasus kingdom along the Kura — unrelated to the Albania in Europe — later a Sassanid province.",
    outline: [[[46, 42], [50, 42], [51, 40], [48, 39], [46, 40], [46, 42]]],
  },
  {
    id: "bithynia", name: "Bithynia", from: -297, to: -74, color: "#7fa3c9", at: [30, 40.5],
    note: "The northern Anatolian kingdom whose king Nicomedes IV left his country to Rome in a will.",
    outline: [[[28, 41], [31, 41], [32, 40], [30, 39], [28, 40], [28, 41]]],
  },
  {
    id: "cappadocia", name: "Cappadocia", from: -331, to: 17, color: "#a98bc0", at: [35, 38],
    note: "The Iranian-dynasty kingdom of the Anatolian plateau, whose kings survived as Roman client rulers until Tiberius.",
    outline: [[[33, 39], [37, 39], [38, 37], [36, 36], [33, 37], [33, 39]]],
  },
  {
    id: "lycia", name: "Lycia", from: -500, to: -43, color: "#c2a35a", at: [29.5, 36.5], kind: "league",
    note: "The Lycian League, the ancient world's best-documented federal state, with its own coins and assembly.",
    outline: [[[28, 37], [30, 37], [30, 36], [29, 36], [28, 36.5], [28, 37]]],
  },
  {
    id: "galatia", name: "Galatia", from: -278, to: -25, color: "#c08497", at: [32.5, 39.5],
    note: "The Celtic kingdoms founded by invaders from Europe, in the interior of Anatolia, who became clients and then a province.",
    outline: [[[31, 40], [34, 40], [35, 39], [33, 38], [31, 38], [31, 40]]],
  },

  /* ---------------- the western steppe, Sogdiana and Bactria ---------------- */
  {
    id: "dahae", name: "Dahae", from: -500, to: -150, color: "#b8a06a", at: [57, 38.5], kind: "tribe",
    note: "Parthian cousins of the Caspian shore, whose mounted archers decided the battles of the Seleucid east.",
    outline: [[[54, 40], [59, 40], [60, 38], [57, 37], [54, 38], [54, 40]]],
  },

  /* ---------------- the post-Roman west ---------------- */
  {
    id: "huns", name: "Hunnic empire", from: 370, to: 469, color: "#c08497", at: [30, 47],
    note: "Attila's confederation of steppe cavalry and subject Germanic peoples, which collapsed within a year of his death.",
    outline: [[[20, 49], [30, 50], [38, 49], [40, 46], [32, 45], [22, 46], [20, 49]]],
  },
  {
    id: "gepids", name: "Gepids", from: 260, to: 567, color: "#a98bc0", at: [23, 46.5],
    note: "Germanic kingdom of the Tisza plain, victors over the Huns at Nedao and destroyed by the Lombards and Avars.",
    outline: [[[20, 48], [26, 48], [27, 46], [24, 45], [20, 46], [20, 48]]],
  },
  {
    id: "ostrogoths", name: "Ostrogothic kingdom", from: 493, to: 553, color: "#9fb36b", at: [13, 44],
    note: "Theodoric's Italy, run from Ravenna with Roman officials and Gothic soldiers, ended by Justinian's war.",
    outline: [[[8, 46], [14, 46], [17, 44], [15, 41], [9, 41], [8, 43], [8, 46]]],
  },
  {
    id: "visigoths", name: "Visigothic kingdom", from: 418, to: 711, color: "#c9784f", at: [-3, 41],
    note: "Toulouse and then Toledo: the longest-lived of the successor kingdoms, ended by the Arab conquest in 711.",
    outline: [[[-8, 43], [-1, 43], [1, 40], [0, 37], [-6, 36], [-9, 38], [-8, 43]]],
  },
  {
    id: "vandals", name: "Vandal kingdom", from: 435, to: 534, color: "#b5674a", at: [9, 35],
    note: "The only Germanic kingdom with a fleet: Carthage, the grain of Africa and the sack of Rome in 455.",
    outline: [[[-2, 37], [4, 37], [11, 34], [10, 30], [2, 31], [-4, 34], [-2, 37]]],
  },
  {
    id: "franks", name: "Frankish kingdom", from: 260, to: 800, color: "#8d8fc4", at: [3, 48],
    note: "From Salian raiders on the Rhine to Charlemagne's empire, the one successor state that never fell.",
    outline: [[[-2, 49], [4, 51], [8, 50], [6, 47], [2, 45], [-2, 46], [-2, 49]]],
  },
  {
    id: "alamanni", name: "Alamanni", from: 213, to: 500, color: "#a8b56b", at: [9, 48], kind: "tribe",
    note: "The 'all men' confederation on the upper Rhine, whose name survives in French for Germany.",
    outline: [[[7, 49], [10, 49], [11, 47], [9, 46], [7, 47], [7, 49]]],
  },
  {
    id: "saxons", name: "Saxons", from: 200, to: 800, color: "#b8a06a", at: [8, 53], kind: "tribe",
    note: "Coastal raiders and settlers from the Elbe mouth, who took Britain and left the continent to the Franks.",
    outline: [[[4, 54], [7, 55], [10, 54], [11, 52], [8, 51], [5, 52], [4, 54]]],
  },
  {
    id: "lombards", name: "Lombard kingdom", from: 568, to: 774, color: "#c2a35a", at: [10, 45],
    note: "Pavia's kingdom, which split Italy into Lombard north and Byzantine south for two centuries.",
    outline: [[[7, 46], [12, 46], [13, 45], [11, 43], [8, 44], [7, 45], [7, 46]]],
  },
  {
    id: "burgundians", name: "Burgundians", from: 411, to: 534, color: "#c9a86a", at: [5, 46],
    note: "A Rhineland people settled in the Rhône valley, absorbed by the Franks in 534.",
    outline: [[[3, 47], [7, 47], [7, 45], [4, 45], [3, 46], [3, 47]]],
  },
  {
    id: "anglo-saxon-kingdoms", name: "Anglo-Saxon kingdoms", from: 410, to: 800, color: "#7fa3c9", at: [-1, 52], kind: "league",
    note: "Seven or so rival kingdoms — Kent, Mercia, Northumbria, Wessex — never one England until 927.",
    outline: [[[-5, 54], [-1, 55], [1, 52], [-1, 50], [-5, 50], [-6, 52], [-5, 54]]],
  },
  {
    id: "sclaveni", name: "Sclaveni", from: 500, to: 800, color: "#8fae7f", at: [24, 49], kind: "tribe",
    note: "Slavic-speaking communities north of the Danube, known to Byzantine writers mostly from raids.",
    outline: [[[20, 51], [26, 51], [28, 49], [25, 47], [21, 48], [20, 51]]],
  },
  {
    id: "avars", name: "Avar khaganate", from: 567, to: 800, color: "#b08fc0", at: [19, 47], kind: "tribe",
    note: "Steppe cavalry that destroyed the Gepids, besieged Constantinople and ruled the Carpathian basin for two centuries.",
    outline: [[[15, 49], [21, 49], [23, 47], [20, 45], [16, 46], [15, 49]]],
  },
  {
    id: "bulgars", name: "Bulgars", from: 480, to: 800, color: "#6fa3a0", at: [26, 44], kind: "tribe",
    note: "Steppe horsemen of the lower Danube who founded a state that would become Slavic and Christian.",
    outline: [[[23, 46], [28, 46], [29, 43], [26, 42], [23, 43], [23, 46]]],
  },

  /* ---------------- the Nile and India ---------------- */
  {
    id: "makuria", name: "Makuria", from: 350, to: 800, color: "#d0a06a", at: [31, 21],
    note: "The Nubian kingdom at Dongola, which stopped the Arab advance at the second cataract and kept its own church.",
    outline: [[[29, 24], [33, 24], [34, 21], [31, 19], [29, 20], [29, 24]]],
  },
  {
    id: "alodia", name: "Alodia", from: 350, to: 800, color: "#c9784f", at: [33, 15],
    note: "The southern Nubian kingdom around Soba on the Blue Nile, the last of the Christian Nile states.",
    outline: [[[31, 17], [35, 17], [35, 14], [32, 13], [31, 14], [31, 17]]],
  },
  {
    id: "shunga", name: "Shunga empire", from: -187, to: -73, color: "#9fb36b", at: [80, 25],
    note: "The dynasty that succeeded the Mauryas at Pataliputra and patronised the first stone railings at Sanchi and Bharhut.",
    outline: [[[76, 28], [82, 28], [83, 24], [79, 22], [76, 24], [76, 28]]],
  },
];
