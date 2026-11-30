/**
 * Alphabet Atlas — corpus of scripts, regions and comparable sounds.
 *
 * Everything the page displays is derived from this file:
 *   REGIONS      regions that group the scripts (and the timeline lanes)
 *   SCRIPTS      one object per script — cards, matrix columns and glyph table
 *   PHONEMES     the comparable-sound rows of the glyph table
 *   ATTRIBUTE_ROWS which script attribute to show in which matrix row
 *   SOURCES      further reading
 *
 * To add a script: append to REGIONS (if new) and SCRIPTS. Give it
 *   attrs   — one string per key in ATTRIBUTE_ROWS
 *   letters — glyph / Unicode / name for any of the PHONEMES ids it can spell
 *   render  — { type: "abugida", signs, independent, virama } for abugidas only;
 *             alphabets are rendered straight from `letters`.
 * Dates are signed years: -300 = 300 BCE.
 */

export const REGIONS = [
  {
    id: "gandhara",
    name: "Gandhāra",
    short: "The Kābul–Indus corridor",
    blurb:
      "The Peshawar valley, Swat and Taxila, between the Kābul river and the Indus. Achaemenid satrapy, Mauryan province, then a Buddhist heartland where Indian, Iranian and Greek worlds met.",
    sites: ["Taxila", "Shāhbāzgaṛhī", "Mānsehrā", "Butkara", "Nimogram"],
  },
  {
    id: "bactria",
    name: "Bactria",
    short: "The Oxus plain",
    blurb:
      "The fertile plain around Balkh between the Hindu Kush and the Amu Darya. Achaemenid satrapy, then the Greco-Bactrian kingdom and its Indo-Greek successors, later Kushan and Sasanian.",
    sites: ["Balkh (Bactra)", "Ai Khanoum", "Surkh Kotal", "Rabatak", "Termez"],
  },
];

export const PHONEMES = [
  { id: "a", label: "a", ipa: "ɐ", group: "vowels" },
  { id: "i", label: "i", ipa: "i", group: "vowels" },
  { id: "u", label: "u", ipa: "u", group: "vowels" },
  { id: "e", label: "e", ipa: "e", group: "vowels" },
  { id: "o", label: "o", ipa: "o", group: "vowels" },

  { id: "k", label: "k", ipa: "k", group: "velar" },
  { id: "kh", label: "kh", ipa: "kʰ", group: "velar" },
  { id: "g", label: "g", ipa: "ɡ", group: "velar" },
  { id: "gh", label: "gh", ipa: "ɡʱ", group: "velar" },
  { id: "ṅ", label: "ṅ", ipa: "ŋ", group: "velar" },

  { id: "c", label: "c", ipa: "tɕ", group: "palatal" },
  { id: "ch", label: "ch", ipa: "tɕʰ", group: "palatal" },
  { id: "j", label: "j", ipa: "dʑ", group: "palatal" },
  { id: "jh", label: "jh", ipa: "dʑʱ", group: "palatal" },
  { id: "ñ", label: "ñ", ipa: "ɲ", group: "palatal" },

  { id: "ṭ", label: "ṭ", ipa: "ʈ", group: "retroflex" },
  { id: "ṭh", label: "ṭh", ipa: "ʈʰ", group: "retroflex" },
  { id: "ḍ", label: "ḍ", ipa: "ɖ", group: "retroflex" },
  { id: "ḍh", label: "ḍh", ipa: "ɖʱ", group: "retroflex" },
  { id: "ṇ", label: "ṇ", ipa: "ɳ", group: "retroflex" },

  { id: "t", label: "t", ipa: "t̪", group: "dental" },
  { id: "th", label: "th", ipa: "t̪ʰ", group: "dental" },
  { id: "d", label: "d", ipa: "d̪", group: "dental" },
  { id: "dh", label: "dh", ipa: "d̪ʱ", group: "dental" },
  { id: "n", label: "n", ipa: "n", group: "dental" },

  { id: "p", label: "p", ipa: "p", group: "labial" },
  { id: "ph", label: "ph", ipa: "pʰ", group: "labial" },
  { id: "b", label: "b", ipa: "b", group: "labial" },
  { id: "bh", label: "bh", ipa: "bʱ", group: "labial" },
  { id: "m", label: "m", ipa: "m", group: "labial" },

  { id: "y", label: "y", ipa: "j", group: "sonorant" },
  { id: "r", label: "r", ipa: "r", group: "sonorant" },
  { id: "l", label: "l", ipa: "l", group: "sonorant" },
  { id: "v", label: "v", ipa: "ʋ", group: "sonorant" },
  { id: "ś", label: "ś", ipa: "ɕ", group: "sonorant" },
  { id: "ṣ", label: "ṣ", ipa: "ʂ", group: "sonorant" },
  { id: "s", label: "s", ipa: "s", group: "sonorant" },
  { id: "z", label: "z", ipa: "z", group: "sonorant" },
  { id: "h", label: "h", ipa: "ɦ", group: "sonorant" },
];

export const GROUPS = [
  { id: "all", label: "All sounds" },
  { id: "vowels", label: "Vowels" },
  { id: "velar", label: "Velars" },
  { id: "palatal", label: "Palatals" },
  { id: "retroflex", label: "Retroflex" },
  { id: "dental", label: "Dentals" },
  { id: "labial", label: "Labials" },
  { id: "sonorant", label: "Semivowels & sibilants" },
];

export const ATTRIBUTE_ROWS = [
  { key: "region", label: "Region" },
  { key: "ancestry", label: "Ancestry" },
  { key: "languages", label: "Languages written" },
  { key: "inUse", label: "In use here" },
  { key: "direction", label: "Direction" },
  { key: "type", label: "Type" },
  { key: "inventory", label: "Inventory" },
  { key: "vowels", label: "Vowels" },
  { key: "numerals", label: "Numerals" },
  { key: "materials", label: "Materials" },
  { key: "decipherment", label: "Decipherment" },
  { key: "documents", label: "Key documents" },
  { key: "descendants", label: "Afterlife" },
  { key: "unicode", label: "Unicode" },
];

const SERIF = "var(--serif)";

export const SCRIPTS = [
  {
    id: "kharosthi",
    name: "Kharoṣṭhī",
    language: "Gāndhārī",
    regions: ["gandhara"],
    color: "#d9a441",
    font: "'Noto Sans Kharoshthi', " + SERIF,
    sample: "𐨀 𐨐 𐨑 𐨒 𐨓 𐨕 𐨖 𐨗 𐨙 𐨚 𐨟 𐨠 𐨡 𐨢 𐨣 𐨤 𐨥 𐨦 𐨧 𐨨 𐨩 𐨪 𐨫 𐨬 𐨭 𐨮 𐨯 𐨰 𐨱",
    dates: { from: -300, to: 400 },
    direction: "Right to left",
    typeShort: "Abugida · Aramaic-derived",
    summary:
      "The script of Gāndhārī Buddhism: an Aramaic abjad rebuilt around Indian sounds, written right to left on birch bark and rock.",
    attrs: {
      region: "Gandhāra — Peshawar valley, Swat, Taxila — and, through the Karakoram, as far as Niya and Kroraina.",
      ancestry:
        "Adapted from Imperial Aramaic in the eastern Achaemenid world, probably 4th–3rd c. BCE. The borrowing is structural (letter shapes and direction), not a copy of the sound values.",
      languages:
        "Gāndhārī Prakrit above all; also Sanskrit, and Gāndhārī used administratively in Shan-shan.",
      inUse: "c. 300 BCE – 400 CE",
      direction: "Right to left.",
      type: "Abugida-like alphabet: a bare consonant is read with an inherent -a, vowels are written as attached signs, and a virama cancels the vowel.",
      inventory:
        "About 40 letters and vowel signs — smaller than Brāhmī. It has no jha and no velar ṅa, but keeps a distinct za.",
      vowels:
        "a i u e o, with a vowel-length stroke for the long vowels and a separate vocalic ṛ sign. No independent letters for i, u, e, o: they hang off a.",
      numerals: "Its own additive numerals: signs for 1–4, 10, 20, 100 and 1000.",
      materials: "Birch-bark scrolls, potsherds, stone, coins and metal plates.",
      decipherment:
        "Read from the 1830s: James Prinsep and Christian Lassen fixed the values using the Aśokan edicts and bilingual coins.",
      documents:
        "Aśoka's edicts at Shāhbāzgaṛhī and Mānsehrā; the Gāndhārī birch-bark Buddhist scrolls; the Taxila and Senavarma inscriptions; the Niya documents.",
      descendants:
        "No surviving descendants. Brāhmī-derived scripts took its place in Gandhāra by the 4th century.",
      unicode: "U+10A00–U+10A5F (Kharoshthi)",
    },
    letters: {
      a: { glyph: "𐨀", unicode: "U+10A00", name: "a", note: "The independent vowel. A bare consonant is read with this vowel." },
      i: { glyph: "𐨀𐨁", unicode: "U+10A00 + U+10A01", name: "a + i-sign", note: "There is no separate i letter; the sign attaches to a consonant." },
      u: { glyph: "𐨀𐨂", unicode: "U+10A00 + U+10A02", name: "a + u-sign" },
      e: { glyph: "𐨀𐨅", unicode: "U+10A00 + U+10A05", name: "a + e-sign" },
      o: { glyph: "𐨀𐨆", unicode: "U+10A00 + U+10A06", name: "a + o-sign" },
      k: { glyph: "𐨐", unicode: "U+10A10", name: "ka" },
      kh: { glyph: "𐨑", unicode: "U+10A11", name: "kha" },
      g: { glyph: "𐨒", unicode: "U+10A12", name: "ga" },
      gh: { glyph: "𐨓", unicode: "U+10A13", name: "gha" },
      c: { glyph: "𐨕", unicode: "U+10A15", name: "ca" },
      ch: { glyph: "𐨖", unicode: "U+10A16", name: "cha" },
      j: { glyph: "𐨗", unicode: "U+10A17", name: "ja" },
      ñ: { glyph: "𐨙", unicode: "U+10A19", name: "ña (nya)" },
      ṭ: { glyph: "𐨚", unicode: "U+10A1A", name: "ṭa (tta)" },
      ṭh: { glyph: "𐨛", unicode: "U+10A1B", name: "ṭha" },
      ḍ: { glyph: "𐨜", unicode: "U+10A1C", name: "ḍa" },
      ḍh: { glyph: "𐨝", unicode: "U+10A1D", name: "ḍha" },
      ṇ: { glyph: "𐨞", unicode: "U+10A1E", name: "ṇa" },
      t: { glyph: "𐨟", unicode: "U+10A1F", name: "ta" },
      th: { glyph: "𐨠", unicode: "U+10A20", name: "tha" },
      d: { glyph: "𐨡", unicode: "U+10A21", name: "da" },
      dh: { glyph: "𐨢", unicode: "U+10A22", name: "dha" },
      n: { glyph: "𐨣", unicode: "U+10A23", name: "na" },
      p: { glyph: "𐨤", unicode: "U+10A24", name: "pa" },
      ph: { glyph: "𐨥", unicode: "U+10A25", name: "pha" },
      b: { glyph: "𐨦", unicode: "U+10A26", name: "ba" },
      bh: { glyph: "𐨧", unicode: "U+10A27", name: "bha" },
      m: { glyph: "𐨨", unicode: "U+10A28", name: "ma" },
      y: { glyph: "𐨩", unicode: "U+10A29", name: "ya" },
      r: { glyph: "𐨪", unicode: "U+10A2A", name: "ra" },
      l: { glyph: "𐨫", unicode: "U+10A2B", name: "la" },
      v: { glyph: "𐨬", unicode: "U+10A2C", name: "va" },
      ś: { glyph: "𐨭", unicode: "U+10A2D", name: "śa (sha)" },
      ṣ: { glyph: "𐨮", unicode: "U+10A2E", name: "ṣa (ssa)" },
      s: { glyph: "𐨯", unicode: "U+10A2F", name: "sa" },
      z: {
        glyph: "𐨰",
        unicode: "U+10A30",
        name: "za",
        note: "A letter with no Brāhmī counterpart — a reminder that the two Indic scripts were built separately.",
      },
      h: { glyph: "𐨱", unicode: "U+10A31", name: "ha" },
    },
    gapLabel: "no sign",
    render: {
      type: "abugida",
      signs: { a: "", ā: "𐨌", i: "𐨁", ī: "𐨁𐨌", u: "𐨂", ū: "𐨂𐨌", e: "𐨅", o: "𐨆" },
      independent: {
        a: "𐨀",
        ā: "𐨀𐨌",
        i: "𐨀𐨁",
        ī: "𐨀𐨁𐨌",
        u: "𐨀𐨂",
        ū: "𐨀𐨂𐨌",
        e: "𐨀𐨅",
        o: "𐨀𐨆",
      },
      virama: "𐨿",
    },
  },

  {
    id: "greek",
    name: "Greek",
    language: "Bactrian",
    regions: ["bactria"],
    color: "#7fa7cf",
    font: SERIF,
    sample: "α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω Ϸ",
    dates: { from: -330, to: 800 },
    direction: "Left to right",
    typeShort: "Alphabet · Phoenician-derived",
    summary:
      "Greek came east with Alexander and stayed to write Bactrian: one script, two languages, and a new letter — Ϸ — for a sound Greek never had.",
    attrs: {
      region: "Bactria — Balkh, Ai Khanoum, Surkh Kotal, Rabatak — and Sogdiana and the Indo-Greek east.",
      ancestry:
        "Phoenician → Greek, carried east by Alexander and the Seleucids. Unlike Kharoṣṭhī, it was never re-derived locally: the letter shapes stayed Greek.",
      languages:
        "Greek for administration, coinage and dedications; Bactrian, an Eastern Iranian language, from about the 2nd century BCE.",
      inUse: "c. 330 BCE – 8th century CE",
      direction: "Left to right.",
      type: "Alphabet: consonants and vowels are both written in full, with no inherent vowel.",
      inventory:
        "24 Greek letters, plus Ϸ (sho) for /ʃ/ in Bactrian. Greek ψ and ξ were kept but had little to do.",
      vowels:
        "α ε ι ο υ, with η and ω for long e and o. Bactrian spelling is conservative and historical rather than phonetic.",
      numerals:
        "Greek alphabetic numerals, as elsewhere in the Greek world: letters in three series cover 1–999, with a keraia mark to distinguish them from text.",
      materials: "Stone stelae and rock faces, coins, parchment and leather documents, clay bullae.",
      decipherment:
        "Greek was never lost. Bactrian was read from the 1950s at Surkh Kotal; the Rabatak inscription (found 1993) and the Bactrian documents then fixed the values.",
      documents:
        "The Ai Khanoum inscriptions; the Rabatak inscription of Kaniṣka I; Surkh Kotal; the Bactrian documents from northern Afghanistan (4th–8th c.).",
      descendants:
        "Bactrian writing died out after the Arab conquest, but the Greek alphabet itself underlies Latin and Cyrillic.",
      unicode: "U+0370–U+03FF (Greek and Coptic), U+1F00–U+1FFF (Greek Extended)",
    },
    letters: {
      a: { glyph: "α", unicode: "U+03B1", name: "alpha" },
      i: { glyph: "ι", unicode: "U+03B9", name: "iota" },
      u: {
        glyph: "ου",
        unicode: "U+03BF + U+03C5",
        name: "omicron + upsilon",
        approx: true,
        note: "Greek υ was /y/ in classical Attic; /u/ is written as the digraph ου, and Bactrian follows that spelling.",
      },
      e: { glyph: "ε", unicode: "U+03B5", name: "epsilon" },
      o: { glyph: "ο", unicode: "U+03BF", name: "omicron" },
      k: { glyph: "κ", unicode: "U+03BA", name: "kappa" },
      kh: {
        glyph: "χ",
        unicode: "U+03C7",
        name: "chi",
        approx: true,
        note: "χ is aspirated /kʰ/ in Greek; it is the closest thing to Indic kh, but the two systems do not line up.",
      },
      g: { glyph: "γ", unicode: "U+03B3", name: "gamma" },
      gh: {
        glyph: "γ",
        unicode: "U+03B3",
        name: "gamma",
        approx: true,
        note: "Greek had no murmured (breathy-voiced) series, so γ stands in for both g and gh.",
      },
      t: { glyph: "τ", unicode: "U+03C4", name: "tau" },
      th: { glyph: "θ", unicode: "U+03B8", name: "theta" },
      d: { glyph: "δ", unicode: "U+03B4", name: "delta" },
      dh: {
        glyph: "δ",
        unicode: "U+03B4",
        name: "delta",
        approx: true,
        note: "δ covers both d and dh; Greek did not mark murmured consonants.",
      },
      n: { glyph: "ν", unicode: "U+03BD", name: "nu" },
      p: { glyph: "π", unicode: "U+03C0", name: "pi" },
      ph: { glyph: "φ", unicode: "U+03C6", name: "phi" },
      b: { glyph: "β", unicode: "U+03B2", name: "beta" },
      bh: {
        glyph: "β",
        unicode: "U+03B2",
        name: "beta",
        approx: true,
        note: "β covers both b and bh; in Bactrian it also writes the bilabial fricative.",
      },
      m: { glyph: "μ", unicode: "U+03BC", name: "mu" },
      y: {
        glyph: "ι",
        unicode: "U+03B9",
        name: "iota",
        approx: true,
        note: "Greek writes the y-sound as the second element of a diphthong, not as a consonant letter.",
      },
      r: { glyph: "ρ", unicode: "U+03C1", name: "rho" },
      l: { glyph: "λ", unicode: "U+03BB", name: "lambda" },
      v: {
        glyph: "β",
        unicode: "U+03B2",
        name: "beta",
        approx: true,
        note: "Bactrian used β for the bilabial fricative as well as /b/; there is no separate v.",
      },
      ś: {
        glyph: "Ϸ",
        unicode: "U+03F7",
        name: "sho",
        approx: true,
        note: "Ϸ /ʃ/ was added in Bactrian. It is the nearest letter to Indic ś, though the two are not the same sound.",
      },
      ṣ: {
        glyph: "σ",
        unicode: "U+03C3",
        name: "sigma",
        approx: true,
        note: "Greek has one sibilant letter: σ covers s, ṣ and the other hissing sounds.",
      },
      s: { glyph: "σ", unicode: "U+03C3", name: "sigma" },
      z: { glyph: "ζ", unicode: "U+03B6", name: "zeta" },
    },
    gapLabel: "no letter",
  },

  {
    id: "aramaic",
    name: "Imperial Aramaic",
    language: "Aramaic",
    regions: ["gandhara", "bactria"],
    color: "#c2704a",
    font: "'Noto Sans Imperial Aramaic', " + SERIF,
    sample: "𐡀 𐡁 𐡂 𐡃 𐡄 𐡅 𐡆 𐡇 𐡈 𐡉 𐡊 𐡋 𐡌 𐡍 𐡎 𐡏 𐡐 𐡑 𐡒 𐡓 𐡔 𐡕",
    dates: { from: -600, to: -300 },
    direction: "Right to left",
    typeShort: "Abjad · Phoenician-derived",
    summary:
      "The chancery script of the Achaemenid empire: 22 letters, no vowels, and the model that both Kharoṣṭhī and Brāhmī were cut from.",
    attrs: {
      region:
        "Both regions: the Achaemenid chancery script used in Bactria and across the Indus satrapy — present before either local alphabet existed.",
      ancestry:
        "Phoenician → Aramaic. Imperial Aramaic is the Achaemenid standard of the 6th–4th centuries BCE.",
      languages:
        "Aramaic, the administrative lingua franca; it also transcribed Iranian and Indic names, which is how it reached the frontier.",
      inUse: "c. 600–300 BCE in these regions; a millennium longer in the Near East.",
      direction: "Right to left.",
      type: "Abjad: consonants only, with aleph, waw and yodh doubling as vowel letters.",
      inventory: "22 letters. Nothing marks aspiration, retroflexion or vowel length.",
      vowels:
        "Generally unwritten. The matres lectionis 𐡀 𐡅 𐡉 mark some long vowels, and that is the whole vowel system on the page.",
      numerals:
        "Numbers are usually spelled out; the letter-numerals familiar from later Aramaic are not yet the norm in this period.",
      materials: "Leather and parchment documents, ostraca, stone and clay.",
      decipherment:
        "Never lost: the script runs continuously into Syriac, the Hebrew square script and Nabataean.",
      documents:
        "The Aramaic documents from Bactria (4th c. BCE); Aśoka's Aramaic edicts at Taxila and Laghman; Achaemenid chancery material.",
      descendants:
        "Kharoṣṭhī and Brāhmī in the east; Nabataean → Arabic; Syriac; the Hebrew square script.",
      unicode: "U+10840–U+1085F (Imperial Aramaic)",
    },
    letters: {
      a: {
        glyph: "𐡀",
        unicode: "U+10840",
        name: "aleph",
        approx: true,
        note: "A consonant letter used as a vowel sign: aleph marks a long ā, it does not spell every a.",
      },
      i: {
        glyph: "𐡉",
        unicode: "U+10849",
        name: "yodh",
        approx: true,
        note: "Yodh doubles as the vowel letter for long ī and for the diphthong ay.",
      },
      u: {
        glyph: "𐡅",
        unicode: "U+10845",
        name: "waw",
        approx: true,
        note: "Waw doubles as the vowel letter for long ū and for aw/au.",
      },
      k: { glyph: "𐡊", unicode: "U+1084A", name: "kaph" },
      kh: {
        glyph: "𐡊",
        unicode: "U+1084A",
        name: "kaph",
        approx: true,
        note: "Aramaic does not mark aspiration, so one letter serves both k and kh.",
      },
      g: { glyph: "𐡂", unicode: "U+10842", name: "gimel" },
      gh: {
        glyph: "𐡂",
        unicode: "U+10842",
        name: "gimel",
        approx: true,
        note: "No murmured series: gimel covers g and gh.",
      },
      ṭ: { glyph: "𐡈", unicode: "U+10848", name: "teth" },
      ṭh: {
        glyph: "𐡈",
        unicode: "U+10848",
        name: "teth",
        approx: true,
        note: "Teth is the emphatic t; aspiration is not distinguished.",
      },
      t: { glyph: "𐡕", unicode: "U+10855", name: "taw" },
      th: {
        glyph: "𐡕",
        unicode: "U+10855",
        name: "taw",
        approx: true,
        note: "Taw covers t and th; aspiration is not written.",
      },
      d: { glyph: "𐡃", unicode: "U+10843", name: "daleth" },
      dh: {
        glyph: "𐡃",
        unicode: "U+10843",
        name: "daleth",
        approx: true,
        note: "Daleth covers d and dh.",
      },
      n: { glyph: "𐡍", unicode: "U+1084D", name: "nun" },
      p: { glyph: "𐡐", unicode: "U+10850", name: "pe" },
      ph: {
        glyph: "𐡐",
        unicode: "U+10850",
        name: "pe",
        approx: true,
        note: "Pe covers p and ph.",
      },
      b: { glyph: "𐡁", unicode: "U+10841", name: "beth" },
      bh: {
        glyph: "𐡁",
        unicode: "U+10841",
        name: "beth",
        approx: true,
        note: "Beth covers b and bh.",
      },
      m: { glyph: "𐡌", unicode: "U+1084C", name: "mem" },
      y: { glyph: "𐡉", unicode: "U+10849", name: "yodh" },
      r: { glyph: "𐡓", unicode: "U+10853", name: "resh" },
      l: { glyph: "𐡋", unicode: "U+1084B", name: "lamedh" },
      v: { glyph: "𐡅", unicode: "U+10845", name: "waw" },
      ś: {
        glyph: "𐡔",
        unicode: "U+10854",
        name: "shin",
        approx: true,
        note: "Shin is /ʃ/; it stands in for the Indic palatal śibilant ś.",
      },
      ṣ: {
        glyph: "𐡑",
        unicode: "U+10851",
        name: "sadhe",
        approx: true,
        note: "Sadhe is the emphatic sibilant — the nearest letter to retroflex ṣ.",
      },
      s: { glyph: "𐡎", unicode: "U+1084E", name: "samekh" },
      z: { glyph: "𐡆", unicode: "U+10846", name: "zayin" },
      h: { glyph: "𐡄", unicode: "U+10844", name: "he" },
    },
    gapLabel: "not in the 22",
  },

  {
    id: "brahmi",
    name: "Brāhmī",
    language: "Sanskrit · Gāndhārī",
    regions: ["gandhara"],
    color: "#9db877",
    font: "'Noto Sans Brahmi', " + SERIF,
    sample: "𑀅 𑀆 𑀇 𑀉 𑀏 𑀑 𑀓 𑀔 𑀕 𑀖 𑀗 𑀘 𑀙 𑀚 𑀛 𑀜 𑀝 𑀞 𑀟 𑀠 𑀡 𑀢 𑀣 𑀤 𑀥 𑀦 𑀧 𑀨 𑀩 𑀪 𑀫 𑀬 𑀭 𑀮 𑀯 𑀰 𑀱 𑀲 𑀳",
    dates: { from: -300, to: 600, continues: true },
    direction: "Left to right",
    typeShort: "Abugida · Aramaic-derived",
    summary:
      "The full Indic inventory, in the northwest alongside Kharoṣṭhī from Mauryan times and dominant by the 4th century — the ancestor of Devanagari and Tibetan.",
    attrs: {
      region:
        "Gandhāra and the wider Indic world. Present in the northwest alongside Kharoṣṭhī, dominant there by about the 4th century CE.",
      ancestry:
        "Widely held to be adapted from Aramaic with a thorough Indic phonological redesign; which Aramaic and when are still debated.",
      languages: "Sanskrit and the Prakrits, including Gāndhārī; later Pali.",
      inUse: "c. 300 BCE – 6th century CE in these inscriptions; its descendants continue to this day.",
      direction: "Left to right.",
      type: "Abugida: consonant plus inherent -a, dependent vowel signs, and a virama for a bare consonant.",
      inventory:
        "About 45 letters and signs, and the decisive advantage over Kharoṣṭhī: aspirates, retroflexes, ṅ ñ ṇ and three sibilants ś ṣ s all have their own letters.",
      vowels:
        "a ā i ī u ū ṛ e ai o au, each with an independent letter and a dependent sign — vowel length is written, unlike in Kharoṣṭhī's five-vowel core.",
      numerals:
        "Separate numeral signs. The decimal place-value notation that later carries Indian mathematics grows out of this tradition.",
      materials: "Rock and pillar, stone railings, copper plates, palm leaf and birch bark.",
      decipherment:
        "Read from the 1830s, when Prinsep used the Aśokan edicts; the values were partly preserved in descendant scripts anyway.",
      documents:
        "Aśoka's edicts (Girnar, Kalsi and others); the Hathigumpha inscription; Gandhāran Brāhmī inscriptions and reliquaries.",
      descendants: "Gupta → Siddham → Devanagari; also Tibetan and the Southeast Asian scripts.",
      unicode: "U+11000–U+1107F (Brahmi)",
    },
    letters: {
      a: { glyph: "𑀅", unicode: "U+11005", name: "a", note: "Independent vowel; a bare consonant carries the same vowel implicitly." },
      i: { glyph: "𑀇", unicode: "U+11007", name: "i" },
      u: { glyph: "𑀉", unicode: "U+11009", name: "u" },
      e: { glyph: "𑀏", unicode: "U+1100F", name: "e" },
      o: { glyph: "𑀑", unicode: "U+11011", name: "o" },
      k: { glyph: "𑀓", unicode: "U+11013", name: "ka" },
      kh: { glyph: "𑀔", unicode: "U+11014", name: "kha" },
      g: { glyph: "𑀕", unicode: "U+11015", name: "ga" },
      gh: { glyph: "𑀖", unicode: "U+11016", name: "gha" },
      ṅ: { glyph: "𑀗", unicode: "U+11017", name: "ṅa" },
      c: { glyph: "𑀘", unicode: "U+11018", name: "ca" },
      ch: { glyph: "𑀙", unicode: "U+11019", name: "cha" },
      j: { glyph: "𑀚", unicode: "U+1101A", name: "ja" },
      jh: { glyph: "𑀛", unicode: "U+1101B", name: "jha" },
      ñ: { glyph: "𑀜", unicode: "U+1101C", name: "ña" },
      ṭ: { glyph: "𑀝", unicode: "U+1101D", name: "ṭa" },
      ṭh: { glyph: "𑀞", unicode: "U+1101E", name: "ṭha" },
      ḍ: { glyph: "𑀟", unicode: "U+1101F", name: "ḍa" },
      ḍh: { glyph: "𑀠", unicode: "U+11020", name: "ḍha" },
      ṇ: { glyph: "𑀡", unicode: "U+11021", name: "ṇa" },
      t: { glyph: "𑀢", unicode: "U+11022", name: "ta" },
      th: { glyph: "𑀣", unicode: "U+11023", name: "tha" },
      d: { glyph: "𑀤", unicode: "U+11024", name: "da" },
      dh: { glyph: "𑀥", unicode: "U+11025", name: "dha" },
      n: { glyph: "𑀦", unicode: "U+11026", name: "na" },
      p: { glyph: "𑀧", unicode: "U+11027", name: "pa" },
      ph: { glyph: "𑀨", unicode: "U+11028", name: "pha" },
      b: { glyph: "𑀩", unicode: "U+11029", name: "ba" },
      bh: { glyph: "𑀪", unicode: "U+1102A", name: "bha" },
      m: { glyph: "𑀫", unicode: "U+1102B", name: "ma" },
      y: { glyph: "𑀬", unicode: "U+1102C", name: "ya" },
      r: { glyph: "𑀭", unicode: "U+1102D", name: "ra" },
      l: { glyph: "𑀮", unicode: "U+1102E", name: "la" },
      v: { glyph: "𑀯", unicode: "U+1102F", name: "va" },
      ś: { glyph: "𑀰", unicode: "U+11030", name: "śa" },
      ṣ: { glyph: "𑀱", unicode: "U+11031", name: "ṣa" },
      s: { glyph: "𑀲", unicode: "U+11032", name: "sa" },
      h: { glyph: "𑀳", unicode: "U+11033", name: "ha" },
    },
    gapLabel: "no sign",
    render: {
      type: "abugida",
      signs: { a: "", ā: "𑀸", i: "𑀺", ī: "𑀻", u: "𑀼", ū: "𑀽", e: "𑁂", o: "𑁄" },
      independent: {
        a: "𑀅",
        ā: "𑀆",
        i: "𑀇",
        ī: "𑀈",
        u: "𑀉",
        ū: "𑀊",
        e: "𑀏",
        o: "𑀑",
      },
      virama: "𑁆",
    },
  },
];

/** Domain of the timeline, in signed years. */
export const DOMAIN = [-650, 950];

export const SOURCES = [
  {
    author: "Richard Salomon",
    title: "Indian Epigraphy: A Guide to the Study of Inscriptions in Sanskrit, Prakrit, and Other Indo-Aryan Languages",
    pub: "Oxford University Press, 1998",
  },
  {
    author: "Sten Konow",
    title: "Kharoshṭhī Inscriptions, with the Exception of Those of Aśoka",
    pub: "Corpus Inscriptionum Indicarum II.1, 1929",
  },
  {
    author: "Joseph Naveh & Shaul Shaked",
    title: "Aramaic Documents from Ancient Bactria (Fourth Century BCE)",
    pub: "Khalili Family Trust, 2012",
  },
  {
    author: "Nicholas Sims-Williams",
    title: "Bactrian Documents from Northern Afghanistan",
    pub: "Studies in the Khalili Collection, 2000–2012",
  },
  {
    author: "Nicholas Sims-Williams",
    title: "New Light on Ancient Afghanistan: The Decipherment of Bactrian",
    pub: "SOAS, 1997",
  },
  {
    author: "Nicholas Sims-Williams",
    title: "“Bactrian”",
    pub: "in G. Windfuhr (ed.), The Iranian Languages, Routledge, 2009",
  },
  {
    author: "Peter T. Daniels & William Bright (eds.)",
    title: "The World's Writing Systems",
    pub: "Oxford University Press, 1996",
  },
  {
    author: "Harry Falk",
    title: "Schrift im alten Indien: Ein Forschungsbericht mit Anmerkungen",
    pub: "Narr, 1993",
  },
  {
    author: "Unicode Consortium",
    title: "The Unicode Standard — Kharoshthi, Brahmi, Imperial Aramaic charts",
    pub: "unicode.org/charts",
    url: "https://www.unicode.org/charts/",
  },
  {
    author: "Gāndhārī Manuscripts project",
    title: "Gandhari.org — corpus of Gāndhārī texts",
    pub: "gandhari.org",
    url: "https://gandhari.org/",
  },
];

export const PRESETS = ["dharma", "buddha", "milinda", "menandros", "rāja", "kṣatra"];
