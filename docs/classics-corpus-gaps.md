# Classics corpus gap register

Audited 2026-11-19 against the four source files behind `/timeline` and `/bible`:

- `apps/web/src/lib/classics/timeline-data.ts` — 119 dated works, ten kinds
- `apps/web/src/lib/classics/bible-data.ts` — 77 canonical books (39 OT, 11 deuterocanonical, 27 NT)
- `apps/web/src/lib/classics/bible-extra-data.ts` — 178 texts outside the canon (37 OT pseudepigrapha, 49 NT apocrypha, 50 gnostic, 24 condemned, 18 Ethiopian)
- `apps/web/src/lib/classics/years.ts`

Checked against Charlesworth's *Old Testament Pseudepigrapha*, Schneemelcher/Hennecke and
*More New Testament Apocrypha*, the Nag Hammadi tractate list, and the ETCSL / SEAL / UCLA
Egyptian literature inventories. Status: `open` | `in progress` | `done`. Nothing below is fixed yet.

## Integrity (clean)

Automated pass over all 255 Bible entries and 119 timeline works:

- no duplicate ids, no `from > to`, no empty genre/witness, no location outside `LOCATIONS`, no empty lane;
- every timeline `href` anchor resolves against its seed page (38 catalogue, 5 inventory, 2 Sibylline,
  5 mystery cult, 69 before-Homer section links);
- all 39 Hebrew Bible books and all 27 New Testament books are present, under their conventional titles.

So the gaps below are coverage and dating, not broken structure.

## A. `/timeline` chart vs its own companion inventories

The page says "every dated work in the corpus". The companion inventory pages carry far more:

| Source page | Table rows | Rows with no chart entry |
|---|---|---|
| `/reference/before-homer` | 145 | ~75 (79 raw, minus diacritic/duplicate matches such as *Ludlul bēl nēmeqi*, Yajurveda) |
| `/reference/greek-tragedies-and-epics` | 177 | ~120 (includes lost/fragmentary works and modern Greek drama, so lower the priority band) |

The 69 before-Homer chart rows all link to one of six section anchors, so even charted works land on a
whole section rather than their own row. This is a data-source drift: `timeline-data.ts` is a curated
subset that was never reconciled with the inventories it points at.

### A1. Greek — missing works that belong at the same resolution as the 33 plays

| Work | Date | Why it matters | Status |
|---|---|---|---|
| Epic Cycle: *Cypria*, *Aethiopis*, *Little Iliad*, *Iliou Persis*, *Nostoi*, *Telegony* | 7th–6th c. BC | the missing bridge between Homer and tragedy; already tabled in the inventory | open |
| *Catalogue of Women* (*Ehoiai*), *Melampodia* | c. 700–650 BC | the Hesiodic corpus is represented only by *Theogony*, *Works and Days*, *Shield* | open |
| Theban cycle: *Oedipodea*, *Thebaid*, *Epigoni*, *Alcmeonis* | 8th–6th c. BC | source material for half the surviving tragedies | open |
| Aratus, *Phaenomena* | c. 270 BC | the most influential didactic poem after Hesiod; chart has no Aratus | open |
| Callimachus, *Aetia* / *Hecale* / *Hymns* | c. 270 BC | Hellenistic epic is represented by Apollonius alone | open |
| Theocritus, *Idylls* | c. 270 BC | bucolic has no entry; no `lyric`/`bucolic` kind exists | open |
| Quintus of Smyrna, *Posthomerica* | 3rd c. AD | in the inventory, absent from the chart | open |
| Nonnus, *Paraphrase of John* | 5th c. AD | only *Dionysiaca* is charted | open |
| *Orphic Argonautica*, *Lithica*, Rhapsodic Theogony | Hellenistic–5th c. AD | Orphic corpus is five cult rows, no Orphic epic | open |
| Pindar, Bacchylides, Sappho, Stesichorus, Anacreon | 7th–5th c. BC | a scope decision: no lyric kind exists, so the archaic lyric gap is structural | open |
| *Batrachomyomachia*, Musaeus, Colluthus, Nicander, Oppian | Hellenistic–5th c. AD | second tier, already inventoried | open |

### A2. Mesopotamia — 25 rows, but the Gilgamesh and Sumerian core is thin

Missing: *Gilgamesh and Huwawa*, *Gilgamesh and the Bull of Heaven*, *Gilgamesh, Enkidu and the
Netherworld*, *Death of Gilgamesh*, the two *Enmerkar* poems, *Lugalbanda in the Mountain Cave*,
*Dumuzid's Dream*, *Return of Dumuzid*, *Enlil and Ninlil*, *Enki and Ninhursag*, *Enki and the World
Order*, *Enki's Journey to Nippur*, *Inanna and Ebih*, *Angim*, *Curse of Agade*, *Lament for Sumer and
Ur*, the Shulgi and Iddin-Dagan hymns, *Farmer's Almanac*, *Schooldays*, the seven debate poems, the
law codes of Ur-Nammu / Lipit-Ishtar / Eshnunna and the Middle Assyrian Laws, *Etana*, *Descent of
Ishtar*, *Nergal and Ereshkigal*, *Dialogue of Pessimism*, the Cuthean and Sargon legends, the Venus
Tablet. Enheduanna is represented by "Temple Hymns" only, not the three named hymns.

### A3. Levant, Anatolia and Egypt

Levant/Anatolia missing: Nikkal hymn (KTU 1.24), Rephaim texts, *Song of Hedammu*, *Song of Silver*,
*Appu and his Sons*, *Tale of Zalpa*, Plague Prayers of Mursili II.

Egypt missing: *Amduat*, *Book of Gates*, *Book of Caverns*, *Book of the Earth*, *Book of the Heavenly
Cow*, *Litany of Re*, *Maxims of Kagemni*, *Instruction of Amenemhat I*, *Loyalist Teaching*, *Satire of
the Trades*, *Two Brothers*, *Doomed Prince*, *Truth and Falsehood*, *Astarte and the Sea*,
*Khonsuemheb and the Ghost*, *Great Hymn to Osiris*, *Hymn to the Nile*, Turin love poems, Ebers and
Kahun medical papyri, Rhind and Moscow mathematical papyri, *Autobiography of Ahmose son of Ibana*,
Coptos decrees, the Egyptian–Hittite treaty.

### A4. Vedic

Chart stops at the Brahmanas. Missing: Aranyakas, the early Upanishads, the Śrauta/Gṛhya/Dharma sutras,
the *Mahabharata* and *Ramayana*. The inventory already calls the Upanishads "at the boundary of this
page", which is the scope decision the chart has silently made.

## B. Bible — canonical and deuterocanonical

Canon is complete (39 + 27). Deuterocanonical gaps:

| Work | Date | Note | Status |
|---|---|---|---|
| Psalm 151 | 2nd–1st c. BC | Orthodox/Ethiopian canon; earliest witness 11Q5 (1st c. BC) | open |
| Psalms 152–155 | 1st c. BC | 11Q5 and the Syriac Psalter | open |
| Letter of Jeremiah | 2nd–1st c. BC | currently only implicit inside Baruch; 7Q2 is the earliest witness | open |
| 5 Maccabees (Arabic) | 1st c. BC–1st c. AD | Ethiopian/Arabic tradition; late witness makes it a good chart case | open |

## C. Bible — outside the canon

### C1. OT pseudepigrapha: 37 present, ~25 significant omissions

Highest priority: **Book of Giants** (distinct Qumran work, 4Q203 etc., normally kept separate from
1 Enoch), **Pseudo-Philo, *Liber Antiquitatum Biblicarum***, **Ezekiel the Tragedian, *Exagoge***,
**Pseudo-Phocylides**, *Treatise of Shem*, *Vision of Ezra*, *Questions of Ezra*, *Revelation of Ezra*,
*Apocalypse of Daniel*, *Ladder of Jacob*, *Jannes and Jambres*, *Eldad and Modad*, *History of Joseph*,
*Sentences of Syriac Menander*, *Hellenistic Synagogal Prayers*, *Prayer of Joseph*, *Prayer of Jacob*,
the Hellenistic Jewish historians and poets (Demetrius, Eupolemus, Pseudo-Eupolemus, Artapanus,
Aristobulus, Aristeas the Exegete, Cleodemus Malchus, Philo the Epic Poet, Theodotus), the Jewish
recension of *Orphica*, *Palaea Historica*, *Sefer Ha-Razim*, *Sword of Moses*, *Tiburtine Sibyl*,
*Josippon*.

The pattern: the corpus is strong on apocalyptic and testaments, but has almost none of the
Greco-Jewish fragmentary literature that survives only in citations — the exact category the chart's
"known from refutations" idea is built for.

### C2. NT apocrypha: 49 present, ~15 notable omissions

*Egerton Gospel* (P. Egerton 2), P. Oxy. 840, the **Greek Gospel of the Egyptians** (the Clement-cited
work — the id `gospel-egyptians` is currently the Nag Hammadi text, so the title is taken),
*Gospel of Matthias* / *Traditions of Matthias* / *Gospel of the Twelve*, the Freer Logion,
*Acts of Andrew and Matthias*, *Acts of John by Prochorus*, *Acts of Xanthippe and Polyxena*,
*Acts of Nereus and Achilleus*, *Acts of Timothy*, *Acts of Titus*, *Acts of Cornelius*,
*Martyrdom of Matthew*, *Passion of Bartholomew*, *Kerygmata Petrou*, *Pseudo-Titus Epistle*,
*Transitus Mariae* / Dormition traditions, *Apocalypse of Pseudo-Methodius*, *Revelation of the Magi*,
*Nativity of Mary* (Arundel 404), *Vindicta Salvatoris*, *Narrative of Joseph of Arimathea*.

### C3. Nag Hammadi: 46 of 52 tractates

Missing the five short liturgical pieces embedded in XI,2: *On the Anointing*, *On Baptism A*,
*On Baptism B*, *On the Eucharist A*, *On the Eucharist B*. (Codex XII,3 fragments and the Plato
excerpt in VI,5 are reasonably excluded.) Everything else in the 13 codices is present, which makes
this the best-covered lane in the corpus.

### C4. Condemned texts: 24 present

Missing: Mani's *Living Gospel*, *Šābuhragān*, *Treasure of Life*, *Book of Mysteries*, *Pragmateia*
and *Epistles* (only *Kephalaia* and psalms are charted); the Mandaean *Qolasta* / *Sidra d-Nišmata*,
*Diwan Abatur* and *Draša d-Yahya*; the Cathar *Liber de duobus principiis*; Wyclif's *De ecclesia* and
*De potestate papae* (only *Trialogus* is charted); Marcion's *Apostolikon* (only the Gospel and
*Antitheses* are charted). The Bogomil side is represented only through the later Cathar texts.

### C5. Ethiopian: 18 present

The page states the Tewahedo canon runs to 81 books, but only 18 Ethiopian rows exist and several
canonical items live in `otapoc` instead (1 Enoch, Jubilees, 4 Baruch, 4 Ezra). Missing as separate
rows: *Mäshafä Aksum*, *Tägsats* (the royal/conciliar collection), and the Ethiopian Didascalia.
The lane's dates are also the weakest in the corpus — most rows are "Ethiopic MSS, 1300–1500", which
is a witness date, not a composition date, so the bars compress three centuries of writing.

## D. Dating and classification flags

| Entry | Issue | Status |
|---|---|---|
| `ahikar` (Story of Ahikar) | `from: -600` sits outside the second chart's `minYear={-400}`; the bar is drawn at x≈158, inside the 250px label gutter, and the diamond falls left of the axis. It is the only out-of-window row in either Bible chart. | open |
| `1enoch` | titled "Book of the Watchers" but dated −300 to −100 (the whole composite); the title implies only chapters 1–36. Its witness (−200) also precedes the composition end (−100), which the tooltip renders as "attested before composed". | open |
| `ezekiel` | witness given as Papyrus 967, AD 200. The Qumran Ezekiel scrolls (1Q9, 3Q1, 4Q73–75, 5Q1) are earlier, so the row likely overstates the gap by ~250 years. Needs verification before changing. | open |
| `2maccabees` | place of composition "Egypt"; the usual attribution is the Greek diaspora, often Antioch. Contested, but "Egypt" is asserted without the range treatment the page promises. | open |
| `ulfilas-bible` | a Gothic Bible translation filed under `heresy` because Ulfilas was Arian. Defensible, but "Heretical" reads as a judgement on the translation. | open |
| genre field | `Apocalypse` (29 entries) and `Apocalyptic` (2) are used for the same thing; the genre column is free text with 41 distinct values, so it does not group. | open |
| `bible-timeline` prose | says "255 books in the canon" — actually 255 rows total, 77 in the canon. The sentence is correct on close reading but easy to misread. | open |
| `/timeline` prose | "every dated work in the corpus" is not true while the before-Homer inventory lists ~75 chartable works with no row. | open |

## E. Suggested order

1. Fix the two rendering-level data bugs: `ahikar` window, `1enoch` title/span.
2. Reconcile `timeline-data.ts` with the before-Homer inventory (the ~75 missing rows are already
   written and dated — this is transcription, not research).
3. Add the Epic Cycle and Hesiodic/Theban fragments; they are the largest visible hole in the Greek chart.
4. Add Psalm 151 + Letter of Jeremiah; both are canon-level, not para-biblical.
5. Book of Giants, Pseudo-Philo, Exagoge, Pseudo-Phocylides.
6. Nag Hammadi XI,2a–e and the Manichaean/Mandaean/Cathar texts.
7. Verify the Ezekiel and 2 Maccabees dating flags.
