#!/usr/bin/env node
/**
 * Plate pipeline for the Panel Atlas.
 *
 *   node tools/plates.mjs search            # probe Commons for candidate objects
 *   node tools/plates.mjs cat <Category>    # list the files in a Commons category
 *   node tools/plates.mjs pref <prefix>     # list files by filename prefix
 *   node tools/plates.mjs verify            # resolve plates.src.json -> embeddable JSON
 *
 * plates.src.json  = { "<panelId>": "<Commons File title>" }
 * verify prints a `const PLATES = {...}` block to paste into index.html, plus
 * a report of anything that could not be resolved.
 *
 * Only open-access collections are queried (Wikimedia Commons). Every entry
 * keeps its object page, author, date and licence so the atlas can credit it.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { assertKnownKeys } from './panels.mjs';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'PanelAtlasPrototype/0.1 (research prototype; contact: local)';

/** Commons echoes titles back with its own spacing and apostrophes; compare
    every title on one normalised spelling so a real file is not skipped. */
const norm = s => String(s || '').normalize('NFC').replace(/_/g, ' ')
  .replace(/[\u2018\u2019\u02bc]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();

async function api(params) {
  const url = API + '?' + new URLSearchParams({ format: 'json', origin: '*', ...params });
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429) throw new Error('HTTP 429');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch (e) {
      if (attempt === 5) throw e;
      await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
}

/* ---------------------------------------------------------------- search -- */

const QUERIES = [
  /* Still unplated in the two thin traditions — keyword leads for next pass.
     Keep queries short: Commons search ANDs the words it indexes. */
  ['muhammad-1', 'Siyer-i Nebi believers'],
  ['muhammad-2', 'Bilal persecution Mecca'],
  ['muhammad-5', 'Zubdat Tawarikh'],
  ['muhammad-7', 'Arafat sermon'],
  ['husayn-0', 'Karbala Yazid'],
  ['husayn-1', 'Karbala caravan'],
  ['husayn-2', 'Karbala water'],
  ['husayn-3', 'Karbala night'],
  ['husayn-7', 'Karbala captives'],
  ['zarathustra-0', 'Zartosht namag'],
  ['zarathustra-2', 'Amesha Spenta'],
  ['zarathustra-3', 'Ahriman'],
  ['zarathustra-5', 'Vishtaspa'],
  ['zarathustra-6', 'Zoroastrian fire altar'],
  ['zarathustra-8', 'Frashokereti'],
  ['rostam-7', 'Rustam Isfandiyar'],
  ['francis-1', 'Giotto Legend of St Francis Bardi fresco palace dream'],
  ['francis-3', 'Giotto San Damiano crucifix speaks Francis'],
  ['francis-5', 'Giotto sermon to the birds Assisi'],
  ['francis-8', 'Giotto stigmata La Verna Assisi fresco'],
  ['buddha-1', "Maya's dream white elephant Gandhara"] ,
  ['buddha-6', 'Mara attack Buddha sculpture'],
  ['gilgamesh-4', 'Gilgamesh Humbaba seal cylinder'],
  ['gilgamesh-5', 'Ishtar Bull of Heaven Gilgamesh relief'],
  ['gilgamesh-2', 'Enkidu Gilgamesh tablet'],
  ['rostam-7', 'Rostam Sohrab Shahnama painting'],
  ['rostam-1', 'Rostam birth Shahnama miniature'],
  ['muhammad-1', 'Muhammad first revelation Jami al-Tawarikh'],
  ['muhammad-5', 'Miraj nameh Muhammad ascension'],
  ['moses-5', 'Dura Europos crossing Red Sea'],
  ['esther-7', 'Dura Europos Esther throne'],
  ['zarathustra-2', 'Ardashir Ahura Mazda investiture Naqsh-e Rostam'],
  ['osiris-6', 'judgement Osiris Book of the Dead papyrus'],
  ['osiris-7', 'Osiris resurrection relief'],
  ['christ-20', 'Pentecost Codex Purpureus Rossanensis'],
  ['christ-3', 'Apollinare Nuovo temptation Christ mosaic'],
  ['christ-4', 'Apollinare Nuovo calling Peter Andrew mosaic'],
  ['christ-5', 'Apollinare Nuovo Sermon on the Mount mosaic'],
  ['christ-7', 'Apollinare Nuovo Lazarus mosaic'],
  ['christ-10', 'Apollinare Nuovo entry Jerusalem mosaic'],
  ['christ-11', 'Apollinare Nuovo Last Supper mosaic'],
  ['christ-14', 'Rabbula Gospels women at the tomb'],
  ['christ-19', 'Rossanensis Pentecost gospel'],
  ['francis-2', 'Giotto Bardi chapel Francis leper'],
  ['buddha-5', 'Buddha enlightenment Gandhara schist'],
  ['buddha-6', 'Mara Buddha Amaravati'],
  ['buddha-10', 'Buddha parinirvana Gandhara'],
  ['milarepa-1', 'Milarepa thangka'],
  ['moses-2', 'Dura Europos Moses burning bush'],
  ['moses-4', 'Dura Europos Moses rock water'],
  ['moses-9', 'Dura Europos Moses scroll law'],
  ['esther-3', 'Dura Europos Esther Ahasuerus'],
  ['muhammad-1', 'Muhammad cave Hira'],
  ['muhammad-6', 'Miraj Muhammad ascension Topkapi'],
  ['husayn-3', 'Karbala Husayn battle painting'],
  ['zarathustra-1', 'Zoroaster investiture relief'],
  ['zarathustra-4', 'Sasanian fire altar relief'],
  ['rostam-2', 'Rostam Div Shahnama'],
  ['rostam-5', 'Rostam seven trials Shahnama'],
  ['osiris-1', 'Osiris Abydos relief'],
];

const UNUSED = [
  ['christ-1', 'Catacomb of Priscilla Annunciation fresco'],
  ['christ-2', 'Arian Baptistery baptism mosaic Ravenna'],
  ['christ-3', 'Sant Apollinare Nuovo temptation of Christ mosaic'],
  ['christ-4', 'Sant Apollinare Nuovo calling of Peter and Andrew'],
  ['christ-5', 'Sant Apollinare Nuovo Sermon on the Mount mosaic'],
  ['christ-6', 'Tabgha multiplication of loaves mosaic'],
  ['christ-7', 'Sant Apollinare Nuovo raising of Lazarus mosaic'],
  ['christ-10', 'Sant Apollinare Nuovo entry into Jerusalem mosaic'],
  ['christ-11', 'Sant Apollinare Nuovo Last Supper mosaic'],
  ['christ-13', 'Rabbula Gospels crucifixion'],
  ['christ-14', 'Rabbula Gospels holy women at the tomb'],
  ['christ-17', 'Rabbula Gospels ascension'],
  ['christ-19', 'Codex Purpureus Rossanensis Pentecost'],
  ['francis-2', 'Giotto Bardi chapel Francis leper'],
  ['francis-9', 'Giotto stigmatization of Saint Francis Louvre'],
  ['catherine-2', 'Catherine of Alexandria medieval manuscript miniature'],
  ['buddha-1', 'Gandhara birth of the Buddha relief'],
  ['buddha-2', 'Gandhara great departure Siddhartha relief'],
  ['buddha-5', 'Gandhara Buddha enlightenment under bodhi tree relief'],
  ['buddha-6', 'Mara assault Buddha Amaravati relief'],
  ['buddha-7', 'Sarnath first sermon Buddha'],
  ['buddha-10', 'Gandhara parinirvana Buddha relief'],
  ['milarepa-1', 'Milarepa thangka painting'],
  ['moses-2', 'Dura Europos Moses burning bush fresco'],
  ['moses-4', 'Dura Europos Moses striking the rock'],
  ['moses-9', 'Dura Europos Moses lawgiver'],
  ['esther-3', 'Esther Ahasuerus Dura Europos fresco'],
  ['muhammad-1', 'Muhammad cave of Hira miniature'],
  ['muhammad-6', 'Muhammad night journey miraj Topkapi'],
  ['husayn-3', 'Battle of Karbala manuscript painting'],
  ['zarathustra-1', 'Zoroaster Achaemenid relief investiture'],
  ['zarathustra-4', 'Zoroastrian fire altar relief Sasanian'],
  ['rostam-2', 'Shahnama Rostam and the white div manuscript'],
  ['rostam-5', 'Shahnama Rostam seven trials manuscript'],
  ['osiris-1', 'Osiris sarcophagus relief ancient Egypt'],
  ['osiris-5', 'weighing of the heart Book of the Dead papyrus'],
  ['gilgamesh-1', 'Gilgamesh flood tablet British Museum'],
  ['gilgamesh-4', 'Gilgamesh epic tablet Assyrian'],
];

async function search() {
  for (const [id, q] of QUERIES) {
    let data;
    try {
      data = await api({ action: 'query', list: 'search', srsearch: q + ' filetype:bitmap', srnamespace: '6', srlimit: '5' });
    } catch (e) {
      console.log(id, '— request failed:', e.message);
      continue;
    }
    console.log('\n### ' + id + '  ‹' + q + '›');
    const hits = data.query?.search || [];
    if (!hits.length) { console.log('   (no files)'); continue; }
    for (const h of hits) console.log('   - ' + h.title + (h.size ? '  [' + Math.round(h.size / 1024) + 'kB]' : ''));
    await new Promise(r => setTimeout(r, 2500));   // Commons 429s on tight loops
  }
}

/* ---------------------------------------------------------------- verify -- */

async function verify() {
  const src = JSON.parse(await readFile(new URL('../plates.src.json', import.meta.url), 'utf8'));
  const ids = Object.keys(src);
  await assertKnownKeys(ids, 'plates.src.json');   // no unknown keys reach the network
  const out = {};
  const failed = [];

  for (let i = 0; i < ids.length; i += 20) {
    const batch = ids.slice(i, i + 20);
    const data = await api({
      action: 'query',
      titles: batch.map(id => 'File:' + src[id]).join('|'),
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '900',
    });
    const pages = data.query?.pages || {};
    for (const page of Object.values(pages)) {
      const id = batch.find(b => norm(page.title) === norm('File:' + src[b]));
      if (!id) continue;
      if (page.missing !== undefined || !page.imageinfo?.[0]) { failed.push(id + ' (missing)'); continue; }
      const ii = page.imageinfo[0];
      const m = ii.extmetadata || {};
      const strip = s => (s?.value || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      // Commons appends machine-readable wikidata qualifiers to these fields.
      const clean = s => strip(s).split('date QS:')[0].split('wga QS:')[0].split('QS:P')[0].replace(/[,\s]+$/, '').trim();
      const file = page.title.replace(/^File:/, '').replace(/_/g, ' ');
      const art = clean(m.Artist);
      out[id] = {
        file,
        thumb: (ii.thumburl || ii.url).split('?')[0],
        page: ii.descriptionurl,
        w: ii.width,
        h: ii.height,
        object: clean(m.ObjectName) || file.replace(/\.[a-z]+$/i, '').replace(/[_-]+/g, ' '),
        date: clean(m.DateTimeOriginal),
        artist: /^(formerly|unknown|anonymous)/i.test(art) ? '' : art.slice(0, 90),
        lic: clean(m.LicenseShortName) || 'see file page',
      };
    }
  }

  console.log('resolved ' + Object.keys(out).length + '/' + ids.length);
  for (const [id, v] of Object.entries(out)) {
    if (v.w < 500) console.log('  small: ' + id + ' ' + v.w + 'x' + v.h);
  }
  if (failed.length) console.log('failed: ' + failed.join(', '));
  // A title that Commons returns under a slightly different spelling never
  // matches its key, so the plate would vanish with no other sign: say so.
  const unresolved = ids.filter(id => !out[id]);
  if (unresolved.length) {
    console.log('UNRESOLVED (' + unresolved.length + '): these keys got no imageinfo page');
    for (const id of unresolved) console.log('  ' + id + '  <- ' + src[id]);
    process.exitCode = 1;
  }
  const json = JSON.stringify(out, null, 1);
  await writeFile(new URL('../plates.out.json', import.meta.url), json + '\n');
  console.log('written to plates.out.json');
}

/* ---------------------------------------------------------------- prefix -- */

async function pref() {
  const p = process.argv[3];
  let cont = null;
  let n = 0;
  do {
    const data = await api({
      action: 'query', list: 'allimages', aiprefix: p, ailimit: '100',
      aiprop: 'url|size|mime', ...(cont ? { aicontinue: cont } : {}),
    });
    for (const im of data.query?.allimages || []) {
      if (!/^image\/(jpeg|png|gif|webp|tiff?)$/.test(im.mime || '')) continue;
      console.log(im.name + '  [' + im.width + 'x' + im.height + ']');
      n++;
    }
    cont = data.continue?.aicontinue;
    await new Promise(r => setTimeout(r, 500));
  } while (cont);
  console.log('-- ' + n + ' files');
}

/* ------------------------------------------------------------ category -- */

/* Curated Commons categories are far more reliable than free-text search for
   manuscript sets: the whole Siyer-i Nebi cycle, a Tahmasp Shahnama, etc. */
async function cat() {
  const name = process.argv[3];
  if (!name) throw new Error('usage: node tools/plates.mjs cat <Category name>');
  const title = /^Category:/.test(name) ? name : 'Category:' + name;
  let cont = null;
  let n = 0;
  do {
    const data = await api({
      action: 'query', list: 'categorymembers', cmtitle: title, cmtype: 'file', cmlimit: '200',
      ...(cont ? { cmcontinue: cont } : {}),
    });
    for (const m of data.query?.categorymembers || []) {
      console.log(m.title.replace(/^File:/, ''));
      n++;
    }
    cont = data.continue?.cmcontinue;
    await new Promise(r => setTimeout(r, 600));
  } while (cont);
  console.log('-- ' + n + ' files in ' + title);
}

const mode = process.argv[2];
if (mode === 'search') await search();
else if (mode === 'verify') await verify();
else if (mode === 'cat') await cat();
else if (mode === 'pref') await pref();
else console.log('usage: node tools/plates.mjs search|cat <Category>|pref <prefix>|verify');
