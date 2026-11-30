import { sql } from "drizzle-orm";
import { CORRIDOR_WHERE } from "../corridor.js";
import type { CurationLink, CurationPatch, CurationSet } from "../types.js";

/**
 * SITES AND STUPAS OF THE CORRIDOR: which tradition each belongs to, which site it is part of, which
 * polity held it and which ruler founded or inscribed it.
 *
 *   site_of_tradition   site -> tradition. Rule: from the row's own `religion` / `tradition` field,
 *                       or, where the row has neither, from its own description naming a stupa,
 *                       monastery or vihāra. A site with neither is left unlinked.
 *   part_of             site -> the larger site that contains it. Reviewed list.
 *   within_polity       site -> ruling house. Rule: from the atlas `polity` field. This is political
 *                       control during the site's occupation, not patronage.
 *   patron_of           ruler -> site the ruler founded, built or endowed. Reviewed list; the basis
 *                       quotes the site's own summary, and the weight drops where that summary says
 *                       "traditionally" or "attributed".
 *   inscription_at      ruler -> site where an inscription or pillar of that ruler stands.
 */
const P = "tl-pantheons-";
const BUDDHISM = `${P}trad-buddhism`;
const RELIGION: [RegExp, string][] = [
  [/tibetan buddhism/i, `${P}trad-tibetan-buddhist`],
  [/buddh/i, BUDDHISM],
  [/hindu|vaishnav|shaiv/i, `${P}trad-hindu`],
  [/zoroast/i, `${P}trad-iranian`],
  [/indo-iranian/i, `${P}trad-indo-iranian`],
  [/kushan religion/i, `${P}gandhara-bactria`],
  [/jain/i, "tl-wikidata-q9232"],
  [/islam/i, `${P}trad-islam`],
];
const BUDDHIST_WORDS = /\bstupas?\b|monaster|vih[aā]ra|buddh|chaitya|chorten|pagoda/i;

const POLITY: [RegExp, string, string][] = [
  [/kushan/i, "tl-royals-realm-kushan-empire", "Kushan"],
  [/maurya/i, "tl-royals-maurya", "Mauryan"],
  [/achaemenid/i, "tl-royals-achaemenid", "Achaemenid"],
];

const S = "tl-stupas-";
type Hand = [from: string, fromName: string, type: string, to: string, toName: string, basis: string, weight?: number];
const ASHOKA: [string, string] = ["tl-royals-in-maurya-ashoka", "Ashoka"];
const KANISHKA: [string, string] = ["tl-royals-wd-q312544", "Kanishka"];

const HAND: Hand[] = [
  // ---- part_of ----
  [`${S}india-dhamek-stupa`, "Dhamek Stupa", "part_of", "tl-sites-sarnath", "Sarnath", "stands in the Deer Park at Sarnath (0.3 km from the site point)"],
  [`${S}india-dharmarajika-stupa-sarnath`, "Dharmarajika Stupa, Sarnath", "part_of", "tl-sites-sarnath", "Sarnath", "stands in the Deer Park at Sarnath (0.3 km from the site point)"],
  [`${S}india-chaukhandi-stupa`, "Chaukhandi Stupa", "part_of", "tl-sites-sarnath", "Sarnath", "the southern approach monument of the Sarnath complex (0.8 km)"],
  [`${S}india-vikramashila-central-stupa-antichak`, "Vikramashila central stupa (Antichak)", "part_of", "tl-sites-vikramashila", "Vikramashila", "summary: 'central stupa-temple of the Vikramashila Mahavihara'"],
  [`${S}afghanistan-nava-vihara-balkh`, "Nava Vihara (Balkh)", "part_of", "tl-sites-bactra", "Bactra (Balkh)", "the Naw Bahar monastery of Balkh (0.7 km from the city point)"],
  ["tl-sites-tapa-shotor", "Tapa Shotor", "part_of", `${S}afghanistan-hadda-stupas`, "Hadda stupas", "summary: 'a Hadda monastery'"],
  ["tl-sites-pippala", "Pippala stupa", "part_of", "tl-temples-temples-8b82f5-r14", "Dharmarajika Stupa", "summary: 'small stupa on the Dharmarajika ridge, part of the' Taxila complex"],
  [`${S}pakistan-mohenjo-daro-buddhist-stupa`, "Mohenjo-daro Buddhist Stupa", "part_of", "tl-sites-mohenjo-daro", "Mohenjo-daro", "summary: 'raised on top of the Indus-period' citadel mound"],
  [`${S}pakistan-kanishka-stupa-shah-ji-ki-dheri`, "Kanishka Stupa (Shah-ji-ki-Dheri)", "part_of", "tl-sites-purushapura", "Purushapura", "Purushapura's summary: 'the city of Kanishka's tower-stupa'"],
  [`${S}india-sanchi-stupa-2`, "Sanchi Stupa 2", "part_of", `${S}india-great-stupa-of-sanchi-stupa-1`, "Great Stupa of Sanchi (Stupa 1)", "the same hill at Sanchi; no separate entity exists for the Sanchi complex, so the Great Stupa stands for it"],
  [`${S}india-sanchi-stupa-3`, "Sanchi Stupa 3", "part_of", `${S}india-great-stupa-of-sanchi-stupa-1`, "Great Stupa of Sanchi (Stupa 1)", "the same hill at Sanchi; no separate entity exists for the Sanchi complex, so the Great Stupa stands for it"],
  // ---- patron_of: Ashoka ----
  [...ASHOKA, "patron_of", `${S}india-great-stupa-of-sanchi-stupa-1`, "Great Stupa of Sanchi (Stupa 1)", "summary: 'original brick core commissioned by Ashoka'", 1],
  [...ASHOKA, "patron_of", "tl-temples-temples-8b82f5-r14", "Dharmarajika Stupa", "summary: 'built by Ashoka in Taxila'", 0.8],
  [...ASHOKA, "patron_of", "tl-sites-mahabodhi-temple", "Mahabodhi Temple", "summary: the present temple stands 'on an Ashokan foundation'", 0.7],
  [...ASHOKA, "patron_of", `${S}india-dharmarajika-stupa-sarnath`, "Dharmarajika Stupa, Sarnath", "summary: 'traditionally founded by Ashoka'", 0.6],
  [...ASHOKA, "patron_of", `${S}india-dhamek-stupa`, "Dhamek Stupa", "summary: 'the oldest layers traditionally linked to Ashoka'", 0.5],
  [...ASHOKA, "patron_of", `${S}india-mahaparinirvana-parinirvana-stupa-kushinag`, "Mahaparinirvana (Parinirvana) Stupa, Kushinagar", "summary: 'origin often attributed to Ashoka'", 0.5],
  [...ASHOKA, "patron_of", `${S}pakistan-shingardar-stupa`, "Shingardar Stupa", "summary: 'attributed in tradition to Ashoka'", 0.4],
  [...ASHOKA, "patron_of", `${S}nepal-ashoka-stupas-of-patan`, "Ashoka Stupas of Patan", "summary: 'attributed to Ashoka's visit in 250 BCE'; the summary notes the mounds are older", 0.4],
  // ---- inscription_at: Ashoka's edicts and pillars ----
  [...ASHOKA, "inscription_at", "tl-sites-mansehra", "Mansehra", "summary: 'Ashokan edicts on three boulders'", 1],
  [...ASHOKA, "inscription_at", "tl-temples-temples-8b82f5-r17", "Shahbaz Garhi", "summary: 'Ashokan rock edicts in Kharosthi script'", 1],
  [...ASHOKA, "inscription_at", "tl-sites-lumbini", "Lumbini", "summary: 'the Mauryan Ashoka pillar marking the site'", 1],
  [...ASHOKA, "inscription_at", "tl-sites-sarnath", "Sarnath", "summary: 'with Ashokan pillar'", 1],
  [...ASHOKA, "inscription_at", `${S}india-kolhua-stupa-vaishali`, "Kolhua Stupa (Vaishali)", "summary: 'stupa beside the Ashokan lion pillar'", 0.9],
  [...ASHOKA, "inscription_at", `${S}india-lauriya-nandangarh-stupa`, "Lauriya Nandangarh Stupa", "summary: 'near the Ashokan pillar at Lauriya Nandangarh'", 0.9],
  [...ASHOKA, "inscription_at", `${S}nepal-gotihawa-stupa-and-pillar`, "Gotihawa Stupa and pillar", "summary: 'broken Ashokan pillar'", 0.9],
  // ---- Kanishka ----
  [...KANISHKA, "patron_of", `${S}pakistan-kanishka-stupa-shah-ji-ki-dheri`, "Kanishka Stupa (Shah-ji-ki-Dheri)", "summary: 'immense stupa built under Kanishka'", 1],
  [...KANISHKA, "patron_of", `${S}pakistan-mankiala-stupa`, "Mankiala Stupa", "summary: 'relics were deposited under the Kushan king Kanishka'", 0.8],
  [...KANISHKA, "patron_of", `${S}india-kanika-chorten-sani`, "Kanika Chorten (Sani)", "summary: 'traditionally ascribed to Kushan king Kanishka'; the summary itself rates this low", 0.3],
  [...KANISHKA, "inscription_at", "tl-sites-surkh-kotal", "Surkh Kotal", "summary: 'a bilingual Bactrian inscription of Kanishka'", 1],
  [...KANISHKA, "inscription_at", "tl-sites-rabatak", "Rabatak", "findspot of the Rabatak inscription, which Kanishka issued", 1],
  // ---- Tibet and the Pāla east ----
  ["tl-royals-tb-songtsen", "Songtsen Gampo", "patron_of", "tl-sites-jokhang", "Jokhang", "summary: 'founded by Songtsen Gampo'", 1],
  ["tl-royals-tb-trisong", "Trisong Detsen", "patron_of", "tl-sites-samye-monastery", "Samye Monastery", "summary: 'founded under Trisong Detsen'", 1],
  ["tl-royals-in-pala-dharmapala", "Dharmapala", "patron_of", "tl-sites-vikramashila", "Vikramashila", "summary: 'founded by Dharmapala'", 1],
  ["tl-royals-in-pala-dharmapala", "Dharmapala", "patron_of", `${S}india-vikramashila-central-stupa-antichak`, "Vikramashila central stupa (Antichak)", "summary: 'founded by Dharmapala (late 8th century) of the Pala dynasty'", 1],
];

/**
 * A row whose coordinates belong to a different place. The description is right; the point is not.
 * Ajina Tepe used to be patched here too; its point is now corrected in the atlas layer itself.
 */
const FIXES: CurationPatch[] = [
  {
    slug: "tl-sites-sri-maha-bodhi",
    name: "Sri Maha Bodhi",
    basis: "the row describes the tree at Anuradhapura, Sri Lanka, but carried the coordinates of Bodh Gaya (0.01 km from the Mahabodhi Temple) and country India",
    set: { region: "South Asia", data: { lat: 8.3448, lon: 80.3967, country: "Sri Lanka", place: "Anuradhapura" } },
  },
];

const set: CurationSet = {
  id: "corridor-sites",
  label: "Corridor sites and stupas: tradition, parent site, polity, founder and inscriptions",
  async load(db) {
    const res = (await db.execute(sql`
      select e.slug, e.name, e.type, e.summary, e.data->>'religion' as religion, e.data->>'tradition' as tradition, e.data->>'polity' as polity
      from kosmo_entities e where e.data->>'dataset' in ('sites','stupas','temples') and ${CORRIDOR_WHERE}`)) as unknown;
    const rows = (Array.isArray(res) ? res : ((res as { rows?: unknown[] }).rows ?? [])) as Record<string, string | null>[];
    const links: CurationLink[] = [];
    for (const r of rows) {
      const stated = [r.religion, r.tradition].filter(Boolean).join(" / ");
      let target = RELIGION.find(([re]) => re.test(stated))?.[1];
      let basis = `the row's own religion/tradition field: "${stated}"`;
      if (!target && BUDDHIST_WORDS.test(`${r.name} ${r.type ?? ""} ${r.summary ?? ""}`)) {
        target = BUDDHISM;
        basis = "the row has no religion field; its own name or description names a stupa, monastery or vihāra";
      }
      if (target) links.push({ type: "site_of_tradition", cat: "theological", from: r.slug!, to: target, basis });
      for (const [re, house, label] of POLITY) {
        if (r.polity && re.test(r.polity)) links.push({ type: "within_polity", cat: "other", from: r.slug!, to: house, basis: `atlas polity field: "${r.polity}" (${label} control during occupation, not patronage)` });
      }
    }
    for (const [from, fromName, type, to, toName, basis, weight] of HAND) {
      links.push({ type, cat: type === "part_of" ? "other" : "influence", from, fromName, to, toName, basis, weight });
    }
    return { links, patches: FIXES };
  },
};
export default set;
