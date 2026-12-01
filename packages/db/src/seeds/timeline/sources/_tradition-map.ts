/**
 * Which tradition node a religion label points at. Shared by the `traditions` source (which creates a
 * node for every label that has none) and by curation/sets/42-site-traditions.ts (which links places
 * to the node), so the two can never disagree about a slug.
 *
 * HELD lists the labels whose tradition the deity graph (`pantheons`) already holds under a different
 * name. Each line is a claim that the two names mean the same religion, so it is kept short and
 * literal: a label that is only close ("Chinese folk religion" beside "Chinese religion") is not
 * listed and gets a node of its own.
 */
const P = "tl-pantheons-trad-";

/** [label pattern, slug of the held node, the held node's name]. Matched against the whole label. */
export const HELD: [RegExp, string, string][] = [
  [/^tibetan buddhis(m|t)$/i, `${P}tibetan-buddhist`, "Tibetan Buddhism"],
  [/^mah[aā]y[aā]na buddhism$/i, `${P}mahayana`, "Mahāyāna Buddhism"],
  [/^buddhis(m|t)$/i, `${P}buddhism`, "Buddhism"],
  [/^hindu(ism)?$/i, `${P}hindu`, "Hinduism"],
  [/^islam$/i, `${P}islam`, "Islam"],
  [/^christian(ity)?$/i, `${P}christian`, "Christianity"],
  [/^shinto$/i, `${P}shinto`, "Shinto"],
  [/^sikh(ism)?$/i, `${P}sikh`, "Sikhism"],
  [/^bah[aá][ʼ']í faith$/i, `${P}bahai`, "Baháʼí Faith"],
  [/^greek polytheism$/i, `${P}greek`, "Greek religion"],
  [/^roman polytheism$/i, `${P}roman`, "Roman religion"],
  [/^ancient egyptian religion$/i, `${P}egyptian`, "Egyptian religion"],
  [/^celtic religion$/i, `${P}celtic`, "Celtic religion"],
  [/^slavic paganism$/i, `${P}slavic`, "Slavic religion"],
  [/^inca religion$/i, `${P}inca`, "Inca religion"],
  [/^mesopotamian religion$/i, `${P}mesopotamian`, "Mesopotamian religion"],
  [/^canaanite religion$/i, `${P}canaanite`, "Canaanite religion"],
  [/^indo-iranian religion$/i, `${P}indo-iranian`, "Indo-Iranian religion"],
  [/^aztec religion$/i, `${P}aztec`, "Aztec religion"],
  [/^m[aā]ori religion$/i, `${P}maori`, "Māori religion"],
  [/^second temple judaism$/i, `${P}second-temple`, "Second Temple Judaism"],
  [/^(norse|germanic) paganism$/i, `${P}germanic`, "Germanic and Norse religion"],
  [/^celtic polytheism$/i, `${P}celtic`, "Celtic religion"],
  [/^baltic paganism$/i, `${P}baltic`, "Baltic religion"],
  [/^armenian paganism$/i, `${P}armenian`, "Armenian religion"],
  [/^kushan religion$/i, "tl-pantheons-gandhara-bactria", "Bactrian & Kushan cults"],
  [/^zoroastrian(ism)?$/i, `${P}iranian`, "Iranian religion (Avestan and Zoroastrian)"],
];

/** Labels that name no religion. */
const NONE = /^(unspecified|unknown|unclassified|none|)$/i;

export const traditionKey = (label: string) =>
  label.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

/** A stated label may hold several religions ("Hinduism, Jainism"). */
export const splitLabels = (label: string | null | undefined) =>
  (label ?? "").split(/\s*[,;/]\s*/).map((s) => s.trim()).filter((s) => !NONE.test(s));

export function traditionSlug(label: string): { slug: string; held?: string } | null {
  const l = label.trim();
  if (NONE.test(l)) return null;
  const held = HELD.find(([re]) => re.test(l));
  if (held) return { slug: held[1], held: held[2] };
  const key = traditionKey(l);
  return key ? { slug: `tl-traditions-${key}` } : null;
}

export const familySlug = (family: string) => `tl-traditions-family-${traditionKey(family)}`;
