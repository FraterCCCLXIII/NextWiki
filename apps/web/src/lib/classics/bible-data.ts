// Books of the Bible: composition window, place, and the earliest surviving witness.
//
// `from`/`to` are the scholarly range for composition (negative = BC).
// `witnessYear` is the date of the earliest surviving manuscript evidence, which is
// almost always centuries later than the text itself — that gap is the point of the chart.
// `location` is the place of composition where it is reasonably assigned; the NT letters
// use the traditional place of writing.

export type Canon =
  | "ot"
  | "deut"
  | "nt"
  | "otapoc"
  | "ntapoc"
  | "gnostic"
  | "heresy"
  | "ethiopian";

export interface BibleBook {
  id: string;
  title: string;
  canon: Canon;
  language: "Hebrew" | "Aramaic" | "Greek" | "Syriac" | "Latin" | "Coptic" | "Ge'ez" | "Gothic" | "Occitan";
  genre: string;
  location: string;
  from: number;
  to: number;
  witness: string;
  witnessYear: number;
}

export const CANON_LABEL: Record<Canon, string> = {
  ot: "Hebrew Bible",
  deut: "Deuterocanonical",
  nt: "New Testament",
  otapoc: "OT apocrypha",
  ntapoc: "NT apocrypha",
  gnostic: "Gnostic",
  heresy: "Heretical",
  ethiopian: "Ethiopian canon",
};

/** Lanes, in the order they appear on the chart. */
export const LOCATIONS = [
  "Judah and Jerusalem",
  "Northern Kingdom",
  "Babylon",
  "Egypt",
  "Syria",
  "Asia Minor",
  "Greece",
  "Rome",
  "Patmos",
  "Mesopotamia",
  "North Africa",
  "Spain and Gaul",
  "Balkans",
  "Ethiopia",
  "Unassigned",
] as const;

const b = (
  id: string,
  title: string,
  canon: Canon,
  language: BibleBook["language"],
  genre: string,
  location: string,
  from: number,
  to: number,
  witness: string,
  witnessYear: number,
): BibleBook => ({ id, title, canon, language, genre, location, from, to, witness, witnessYear });

export const BOOKS: BibleBook[] = [
  // ---- Torah ----
  b("genesis", "Genesis", "ot", "Hebrew", "Torah", "Judah and Jerusalem", -950, -400, "4QGen (Qumran)", -250),
  b("exodus", "Exodus", "ot", "Hebrew", "Torah", "Judah and Jerusalem", -950, -400, "4QExod (Qumran)", -250),
  b("leviticus", "Leviticus", "ot", "Hebrew", "Torah", "Judah and Jerusalem", -550, -400, "4QLev (Qumran)", -250),
  b("numbers", "Numbers", "ot", "Hebrew", "Torah", "Judah and Jerusalem", -550, -400, "4QNum (Qumran)", -250),
  b("deuteronomy", "Deuteronomy", "ot", "Hebrew", "Torah", "Judah and Jerusalem", -700, -550, "4QDeut (Qumran)", -250),

  // ---- Former Prophets ----
  b("joshua", "Joshua", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "4QJosh (Qumran)", -50),
  b("judges", "Judges", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "4QJudg (Qumran)", -50),
  b("1samuel", "1 Samuel", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "4QSam (Qumran)", -50),
  b("2samuel", "2 Samuel", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "4QSam (Qumran)", -50),
  b("1kings", "1 Kings", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "6QKgs (Qumran)", -50),
  b("2kings", "2 Kings", "ot", "Hebrew", "History", "Judah and Jerusalem", -600, -550, "6QKgs (Qumran)", -50),

  // ---- Latter Prophets ----
  b("isaiah", "Isaiah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -740, -540, "1QIsaᵃ (Great Isaiah Scroll)", -125),
  b("jeremiah", "Jeremiah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -600, -580, "4QJer (Qumran)", -200),
  b("ezekiel", "Ezekiel", "ot", "Hebrew", "Prophecy", "Babylon", -593, -571, "Papyrus 967 (Greek)", 200),
  b("hosea", "Hosea", "ot", "Hebrew", "Prophecy", "Northern Kingdom", -750, -720, "4QXII (Qumran)", -150),
  b("joel", "Joel", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -400, -350, "4QXII (Qumran)", -150),
  b("amos", "Amos", "ot", "Hebrew", "Prophecy", "Northern Kingdom", -760, -750, "4QXII (Qumran)", -150),
  b("obadiah", "Obadiah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -600, -500, "4QXII (Qumran)", -150),
  b("jonah", "Jonah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -500, -400, "4QXII (Qumran)", -150),
  b("micah", "Micah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -740, -700, "4QXII (Qumran)", -150),
  b("nahum", "Nahum", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -650, -620, "4QXII (Qumran)", -150),
  b("habakkuk", "Habakkuk", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -610, -600, "1QpHab (pesher)", -100),
  b("zephaniah", "Zephaniah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -630, -620, "4QXII (Qumran)", -150),
  b("haggai", "Haggai", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -520, -520, "4QXII (Qumran)", -150),
  b("zechariah", "Zechariah", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -520, -470, "4QXII (Qumran)", -150),
  b("malachi", "Malachi", "ot", "Hebrew", "Prophecy", "Judah and Jerusalem", -450, -400, "4QXII (Qumran)", -150),

  // ---- Writings ----
  b("psalms", "Psalms", "ot", "Hebrew", "Poetry", "Judah and Jerusalem", -1000, -400, "11QPsᵃ (Qumran)", 50),
  b("proverbs", "Proverbs", "ot", "Hebrew", "Wisdom", "Judah and Jerusalem", -700, -400, "4QProv (Qumran)", -50),
  b("job", "Job", "ot", "Hebrew", "Wisdom", "Judah and Jerusalem", -600, -400, "11QtgJob (Aramaic)", -100),
  b("song", "Song of Songs", "ot", "Hebrew", "Poetry", "Judah and Jerusalem", -450, -350, "4QCant (Qumran)", -50),
  b("ruth", "Ruth", "ot", "Hebrew", "Novella", "Judah and Jerusalem", -450, -350, "2QRuth (Qumran)", -50),
  b("lamentations", "Lamentations", "ot", "Hebrew", "Poetry", "Judah and Jerusalem", -586, -580, "4QLam (Qumran)", -50),
  b("ecclesiastes", "Ecclesiastes", "ot", "Hebrew", "Wisdom", "Judah and Jerusalem", -300, -250, "4QQoh (Qumran)", -175),
  b("esther", "Esther", "ot", "Hebrew", "Novella", "Judah and Jerusalem", -400, -300, "Codex Sinaiticus (Greek)", 350),
  b("daniel", "Daniel", "ot", "Hebrew", "Apocalyptic", "Judah and Jerusalem", -167, -164, "4QDan (Qumran)", -125),
  b("ezra", "Ezra", "ot", "Hebrew", "History", "Judah and Jerusalem", -450, -400, "4QEzra (Qumran)", -50),
  b("nehemiah", "Nehemiah", "ot", "Hebrew", "History", "Judah and Jerusalem", -430, -400, "Codex Sinaiticus", 350),
  b("1chronicles", "1 Chronicles", "ot", "Hebrew", "History", "Judah and Jerusalem", -400, -350, "4QChr (Qumran)", -50),
  b("2chronicles", "2 Chronicles", "ot", "Hebrew", "History", "Judah and Jerusalem", -400, -350, "4QChr (Qumran)", -50),

  // ---- Deuterocanonical ----
  b("tobit", "Tobit", "deut", "Aramaic", "Novella", "Judah and Jerusalem", -225, -175, "4Q196–200 (Qumran, Aramaic)", -50),
  b("judith", "Judith", "deut", "Hebrew", "Novella", "Judah and Jerusalem", -150, -100, "Codex Sinaiticus", 350),
  b("sirach", "Sirach (Ben Sira)", "deut", "Hebrew", "Wisdom", "Judah and Jerusalem", -180, -175, "Masada manuscript", -100),
  b("1maccabees", "1 Maccabees", "deut", "Hebrew", "History", "Judah and Jerusalem", -100, -90, "Codex Sinaiticus", 350),
  b("wisdom", "Wisdom of Solomon", "deut", "Greek", "Wisdom", "Egypt", -50, 30, "Codex Vaticanus", 350),
  b("2maccabees", "2 Maccabees", "deut", "Greek", "History", "Egypt", -100, -90, "Codex Vaticanus", 350),
  b("baruch", "Baruch", "deut", "Hebrew", "Prophecy", "Babylon", -150, -100, "Codex Vaticanus", 350),
  b("susanna", "Susanna", "deut", "Greek", "Novella", "Babylon", -200, -100, "Codex Vaticanus", 350),
  b("bel-dragon", "Bel and the Dragon", "deut", "Greek", "Novella", "Babylon", -200, -100, "Codex Vaticanus", 350),
  b("song-three", "Prayer of Azariah and the Song of the Three", "deut", "Greek", "Poetry", "Babylon", -200, -100, "Codex Vaticanus", 350),
  b("additions-esther", "Additions to Esther", "deut", "Greek", "Novella", "Egypt", -100, -1, "Codex Vaticanus", 350),

  // ---- Gospels and Acts ----
  b("matthew", "Matthew", "nt", "Greek", "Gospel", "Syria", 80, 90, "P104 (Oxyrhynchus)", 200),
  b("mark", "Mark", "nt", "Greek", "Gospel", "Rome", 65, 70, "P137", 200),
  b("luke", "Luke", "nt", "Greek", "Gospel", "Greece", 80, 90, "P75 (Bodmer)", 200),
  b("john", "John", "nt", "Greek", "Gospel", "Asia Minor", 90, 100, "P52 (Rylands)", 150),
  b("acts", "Acts", "nt", "Greek", "History", "Rome", 80, 90, "P45 (Chester Beatty)", 250),

  // ---- Pauline letters ----
  b("romans", "Romans", "nt", "Greek", "Epistle", "Greece", 56, 58, "P46 (Chester Beatty)", 200),
  b("1corinthians", "1 Corinthians", "nt", "Greek", "Epistle", "Asia Minor", 53, 54, "P46 (Chester Beatty)", 200),
  b("2corinthians", "2 Corinthians", "nt", "Greek", "Epistle", "Greece", 55, 56, "P46 (Chester Beatty)", 200),
  b("galatians", "Galatians", "nt", "Greek", "Epistle", "Syria", 48, 55, "P46 (Chester Beatty)", 200),
  b("ephesians", "Ephesians", "nt", "Greek", "Epistle", "Rome", 60, 90, "P46 (Chester Beatty)", 200),
  b("philippians", "Philippians", "nt", "Greek", "Epistle", "Rome", 60, 62, "P46 (Chester Beatty)", 200),
  b("colossians", "Colossians", "nt", "Greek", "Epistle", "Rome", 60, 90, "P46 (Chester Beatty)", 200),
  b("1thessalonians", "1 Thessalonians", "nt", "Greek", "Epistle", "Greece", 50, 51, "P46 (Chester Beatty)", 200),
  b("2thessalonians", "2 Thessalonians", "nt", "Greek", "Epistle", "Greece", 51, 90, "P46 (Chester Beatty)", 200),
  b("1timothy", "1 Timothy", "nt", "Greek", "Epistle", "Asia Minor", 62, 100, "Codex Sinaiticus", 350),
  b("2timothy", "2 Timothy", "nt", "Greek", "Epistle", "Rome", 62, 100, "Codex Sinaiticus", 350),
  b("titus", "Titus", "nt", "Greek", "Epistle", "Greece", 62, 100, "Codex Sinaiticus", 350),
  b("philemon", "Philemon", "nt", "Greek", "Epistle", "Rome", 60, 62, "P87", 250),

  // ---- General letters and Revelation ----
  b("hebrews", "Hebrews", "nt", "Greek", "Epistle", "Unassigned", 60, 90, "P46 (Chester Beatty)", 200),
  b("james", "James", "nt", "Greek", "Epistle", "Judah and Jerusalem", 50, 130, "P23", 250),
  b("1peter", "1 Peter", "nt", "Greek", "Epistle", "Rome", 60, 90, "P72", 300),
  b("2peter", "2 Peter", "nt", "Greek", "Epistle", "Rome", 90, 130, "Codex Sinaiticus", 350),
  b("1john", "1 John", "nt", "Greek", "Epistle", "Asia Minor", 90, 110, "P9", 250),
  b("2john", "2 John", "nt", "Greek", "Epistle", "Asia Minor", 90, 110, "Codex Sinaiticus", 350),
  b("3john", "3 John", "nt", "Greek", "Epistle", "Asia Minor", 90, 110, "Codex Sinaiticus", 350),
  b("jude", "Jude", "nt", "Greek", "Epistle", "Unassigned", 60, 100, "P72", 300),
  b("revelation", "Revelation", "nt", "Greek", "Apocalyptic", "Patmos", 90, 95, "P98", 200),
];
