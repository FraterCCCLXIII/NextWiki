/**
 * Panel ids, read from the atlas itself.
 *
 * Panel ids are `<figure id>-<panel index>`, and the index is 0-based, so an
 * off-by-one in plates.src.json maps a plate onto the neighbouring scene and
 * looks perfectly fine in the UI. Both pipeline steps call assertKnownKeys()
 * before they touch anything, so an unknown key aborts instead of drifting.
 */

import { readFile } from 'node:fs/promises';

export async function panelIds() {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const open = html.indexOf('<script>');
  const close = html.indexOf('</script>', open);
  if (open < 0 || close < 0) throw new Error('no <script> data block in index.html');

  let FIGURES;
  try {
    ({ FIGURES } = new Function(html.slice(open + '<script>'.length, close) + '\nreturn { FIGURES };')());
  } catch (e) {
    throw new Error('could not evaluate the FIGURES data block: ' + e.message);
  }

  const ids = new Set();
  for (const fig of FIGURES) fig.pan.forEach((_, i) => ids.add(fig.id + '-' + i));
  return ids;
}

/** "muhammad 0–8 (9 panels)" per figure, for the error hint. */
function ranges(ids) {
  const by = new Map();
  for (const id of ids) {
    const [, fig, i] = id.match(/^(.*)-(\d+)$/);
    if (!by.has(fig)) by.set(fig, []);
    by.get(fig).push(Number(i));
  }
  return [...by].map(([fig, ix]) => '     ' + fig.padEnd(12) + ' ' + ix[0] + '–' + ix[ix.length - 1]
    + ' (' + ix.length + ' panels)');
}

/** Aborts the run (non-zero exit) if any key is not a real panel id. */
export async function assertKnownKeys(keys, where) {
  const ids = await panelIds();
  const bad = keys.filter(k => !ids.has(k));
  if (bad.length) {
    const msg = [
      '',
      '!! ' + where + ': ' + bad.length + ' key(s) match no panel id.',
      '   Plates would attach to nothing (or to the wrong scene if the index is off by one).',
      '   Panel ids are 0-based and per figure:',
      ...ranges(ids),
      '   Unknown keys:',
      ...bad.map(k => '     ' + k),
      '',
    ].join('\n');
    throw new Error(msg);
  }
  return ids;
}
