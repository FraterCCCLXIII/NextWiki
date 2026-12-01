import { familySlug, splitLabels, traditionSlug } from "../../sources/_tradition-map.js";
import type { CurationLink, CurationSet } from "../types.js";
import { graphEntities } from "./_graph.js";

/**
 * EVERY SACRED PLACE TO ITS TRADITION — the rule that 40-corridor-sites.ts applied to the corridor
 * only, now for the whole graph.
 *
 *   site_of_tradition   place -> tradition. From the row's own field: `religion` on a site, `tradition`
 *                       on a stupa, the lane of a `temples` or `sacred-architecture` row. A Mithraeum
 *                       is linked by its type. Where a corridor row states nothing, its own name or
 *                       description naming a stupa, monastery or vihāra is taken as Buddhist. A row
 *                       that states several religions is linked to each. A row with nothing is left.
 *   in_family           tradition -> religion family, from the `religionFamily` the site rows give.
 *   branch_of           tradition -> the tradition it is a branch of. Reviewed list below.
 *
 * The node for a label is decided by sources/_tradition-map.ts: a node the deity graph already holds
 * where it holds one, otherwise the node the `traditions` source creates from the site rows.
 */
const BUDDHISM = "tl-pantheons-trad-buddhism";
const BUDDHIST_WORDS = /\bstupas?\b|monaster|vih[aā]ra|buddh|chaitya|chorten|pagoda/i;

/** A `temples` or `sacred-architecture` lane is free text; these are the religions it names. */
const LANE: [RegExp, string][] = [
  [/buddhis/i, "Buddhism"], [/hindu/i, "Hinduism"], [/\bjain/i, "Jainism"], [/jewish|judai|synagogue/i, "Judaism"],
  [/christian|church/i, "Christianity"], [/islam|mosque/i, "Islam"], [/egyptian/i, "Ancient Egyptian religion"],
  [/^greek\b/i, "Greek polytheism"], [/zoroastr/i, "Zoroastrianism"], [/shinto/i, "Shinto"], [/taois|daois/i, "Taoism"],
];

const T = "tl-traditions-";
const PT = "tl-pantheons-trad-";
/** [branch slug, branch name, parent slug, parent name, basis] */
const BRANCHES: [string, string, string, string, string][] = [
  [`${T}catholicism`, "Catholicism", `${PT}christian`, "Christianity", "a Christian church"],
  [`${T}eastern-orthodoxy`, "Eastern Orthodoxy", `${PT}christian`, "Christianity", "a Christian communion"],
  [`${T}oriental-orthodoxy`, "Oriental Orthodoxy", `${PT}christian`, "Christianity", "a Christian communion"],
  [`${T}protestantism`, "Protestantism", `${PT}christian`, "Christianity", "a branch of Christianity"],
  [`${T}anglicanism`, "Anglicanism", `${PT}christian`, "Christianity", "a Christian communion"],
  [`${T}ethiopian-orthodoxy`, "Ethiopian Orthodoxy", `${T}oriental-orthodoxy`, "Oriental Orthodoxy", "an Oriental Orthodox church"],
  [`${T}coptic-orthodoxy`, "Coptic Orthodoxy", `${T}oriental-orthodoxy`, "Oriental Orthodoxy", "an Oriental Orthodox church"],
  [`${T}latter-day-saint-movement`, "Latter Day Saint movement", `${PT}christian`, "Christianity", "a movement that arose within Christianity"],
  [`${T}shia-islam`, "Shia Islam", `${PT}islam`, "Islam", "a branch of Islam"],
  [`${T}sufi-islam`, "Sufi Islam", `${PT}islam`, "Islam", "the mystical tradition within Islam"],
  [`${T}theravada-buddhism`, "Theravada Buddhism", BUDDHISM, "Buddhism", "a branch of Buddhism"],
  [`${T}chan-buddhism`, "Chan Buddhism", `${PT}mahayana`, "Mahāyāna Buddhism", "a Mahāyāna school"],
  [`${T}zen-buddhism`, "Zen Buddhism", `${PT}mahayana`, "Mahāyāna Buddhism", "a Mahāyāna school"],
  [`${T}pure-land-buddhism`, "Pure Land Buddhism", `${PT}mahayana`, "Mahāyāna Buddhism", "a Mahāyāna school"],
  [`${T}tendai-buddhism`, "Tendai Buddhism", `${PT}mahayana`, "Mahāyāna Buddhism", "a Mahāyāna school"],
  [`${T}shingon-buddhism`, "Shingon Buddhism", `${PT}vajrayana`, "Vajrayāna Buddhism", "an esoteric (Vajrayāna) school"],
  [`${T}soto-zen`, "Sōtō Zen", `${T}zen-buddhism`, "Zen Buddhism", "a Zen school"],
  [`${PT}mahayana`, "Mahāyāna Buddhism", BUDDHISM, "Buddhism", "a branch of Buddhism"],
  [`${PT}vajrayana`, "Vajrayāna Buddhism", BUDDHISM, "Buddhism", "a branch of Buddhism"],
  [`${PT}tibetan-buddhist`, "Tibetan Buddhism", BUDDHISM, "Buddhism", "a branch of Buddhism"],
  [`${T}balinese-hinduism`, "Balinese Hinduism", `${PT}hindu`, "Hinduism", "a regional form of Hinduism"],
  [`${T}state-shinto`, "State Shinto", `${PT}shinto`, "Shinto", "a state form of Shinto"],
  [`${T}korean-confucianism`, "Korean Confucianism", `${T}confucianism`, "Confucianism", "a regional form of Confucianism"],
  [`${PT}second-temple`, "Second Temple Judaism", `${T}judaism`, "Judaism", "a period of Judaism"],
  [`${PT}rabbinic`, "Rabbinic Judaism", `${T}judaism`, "Judaism", "the mainstream form of Judaism since late antiquity"],
];

const set: CurationSet = {
  id: "site-traditions",
  label: "Every site, stupa and temple to its tradition; traditions to families and parent traditions",
  async load(db) {
    const ents = await graphEntities(db);
    const have = new Set(ents.map((e) => e.slug));
    const links: CurationLink[] = [];
    const family = new Map<string, Map<string, number>>();
    const add = (from: string, label: string, basis: string) => {
      const t = traditionSlug(label);
      if (!t || !have.has(t.slug)) return false;
      links.push({ type: "site_of_tradition", cat: "theological", from, to: t.slug, basis });
      return true;
    };
    for (const e of ents) {
      if (!["sites", "stupas", "temples", "sacred-architecture"].includes(e.dataset)) continue;
      const d = e.data as { religion?: string; tradition?: string; religionFamily?: string; corpus?: string; gandharaAtlas?: unknown };
      let linked = false;
      if (e.dataset === "sites" || e.dataset === "stupas") {
        const stated = [d.religion, d.tradition].filter((s): s is string => !!s);
        for (const s of stated) {
          for (const label of splitLabels(s)) {
            if (add(e.slug, label, `the row's own ${s === d.religion ? "religion" : "tradition"} field: "${s}"`)) {
              linked = true;
              const slug = traditionSlug(label)!.slug;
              if (d.religionFamily && s === d.religion) {
                const m = family.get(slug) ?? new Map<string, number>();
                m.set(d.religionFamily, (m.get(d.religionFamily) ?? 0) + 1);
                family.set(slug, m);
              }
            }
          }
        }
      } else {
        if (e.type === "mithraeum") linked = add(e.slug, "Mithraism", "a Mithraeum");
        if (!linked) for (const [re, label] of LANE) if (re.test(e.lane)) { linked = add(e.slug, label, `the row's lane: "${e.lane}"`) || linked; }
      }
      if (!linked && (d.corpus === "gandhara" || d.gandharaAtlas) && BUDDHIST_WORDS.test(`${e.name} ${e.type ?? ""} ${e.summary ?? ""}`))
        links.push({ type: "site_of_tradition", cat: "theological", from: e.slug, to: BUDDHISM, basis: "the row has no religion field; its own name or description names a stupa, monastery or vihāra" });
    }
    for (const [slug, m] of family) {
      const [fam, n] = [...m.entries()].sort((a, b) => b[1] - a[1])[0]!;
      const to = familySlug(fam);
      if (have.has(to)) links.push({ type: "in_family", cat: "theological", from: slug, to, basis: `${n} site rows of this religion give the family "${fam}"` });
    }
    for (const [from, fromName, to, toName, basis] of BRANCHES)
      if (have.has(from) && have.has(to)) links.push({ type: "branch_of", cat: "theological", from, fromName, to, toName, basis });
    return { links };
  },
};
export default set;
