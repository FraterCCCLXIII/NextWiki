/** Year formatting shared by the corpus and biblical charts: negative years are BC. */
export const yearLabel = (year: number) => (year < 0 ? `${-year} BC` : year === 0 ? "AD 1" : `${year} AD`);

/** A span, collapsed to one year when the range has no width. */
export const yearSpan = (from: number, to: number) =>
  from === to ? yearLabel(from) : `${yearLabel(from)} – ${yearLabel(to)}`;
