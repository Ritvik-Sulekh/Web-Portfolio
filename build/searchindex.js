// build/searchindex.js — emits assets/search-index.js, the content half of
// the navbar search. Every built page's <main> text, stripped of markup,
// collapsed and lowercased: skills chips, certificate names, blog prose,
// project numbers. Any word on the site matches, now or added later, because
// the index is regenerated from the rendered HTML on every build — there is
// no keyword list to maintain.
//
// Runs after render.js (it reads the built HTML) and before smoke.js.
// Emitted as a plain script setting window.__SEARCH_IDX rather than JSON
// fetched at runtime: the site must work under file://, where fetch() is
// blocked. searchbar.js loads it lazily on first focus, so it never counts
// against first-load requests.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../universal/pages.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const p = f => join(ROOT, f);

const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '\u00b7',
  lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201c', rdquo: '\u201d',
  hellip: '\u2026', ndash: '\u2013', mdash: '\u2014',
};
const decode = s => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);

/** The page's visible text: <main> only (nav, footer and shell boilerplate
 *  stay out), tags and attributes dropped, entities decoded, whitespace
 *  collapsed, lowercased so the client matches without re-normalising. */
const textOf = html => {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const noEmbed = main
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decode(noEmbed.replace(/\s+/g, ' ').trim()).replace(/\s+/g, ' ').toLowerCase();
};

const slugs = new Set(PAGES.map(pg => pg.slug));
const files = [
  'index.html',
  ...(await readdir(p('pages'))).filter(f => f.endsWith('.html')).map(f => `pages/${f}`),
];

const idx = {};
for (const f of files) {
  const slug = f === 'index.html' ? 'index' : f.replace(/^pages\//, '').replace(/\.html$/, '');
  if (!slugs.has(slug)) continue; // 404, off-registry
  idx[slug] = textOf(await readFile(p(f), 'utf8'));
}

const out = `window.__SEARCH_IDX=${JSON.stringify(idx)};\n`;
await writeFile(p('assets/search-index.js'), out, 'utf8');
const kb = (Buffer.byteLength(out) / 1024).toFixed(1);
console.log(`      search-index.js  ${Object.keys(idx).length} pages  ${kb} KB`);
