// build/deploy-check.js — verifies the output is servable by GitHub Pages.
//
// The dangerous class here is Windows-vs-Linux: this machine's filesystem is
// case-INsensitive, GitHub Pages is case-SENSITIVE. A link to "About.html"
// resolves locally and 404s in production. So every internal link is checked
// against the real directory listing, character for character.

import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, resolve, join, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PLACEHOLDER_ORIGIN } from '../universal/pages.js';
import { DOCS, BLOG_PROOFS } from '../universal/docs.js';

/* The denominator counts only entries that DECLARE a destination (a Drive id
   or a url). An entry with neither is unlinked by design (D85 — the résumé is
   deliberately not published), not an id awaiting configuration, so putting
   it in the denominator would report it missing forever. */
const DOC_TOTAL = Object.values(DOCS).reduce((n, d) => n + d.filter(x => x.drive || x.url).length, 0)
                + Object.values(BLOG_PROOFS).reduce((n, arr) => n + arr.length, 0);

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => join(ROOT, ...s);

const problems = [];
const warnings = [];
const say = (ok, label, detail = '') =>
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);

/* ── 1. Files GitHub Pages requires or treats specially ─────────────────── */
console.log('\nGitHub Pages requirements\n' + '-'.repeat(58));

for (const f of ['index.html', '404.html', '.nojekyll']) {
  let ok = true;
  try { await stat(p(f)); } catch { ok = false; }
  say(ok, `${f} present at publish root`);
  if (!ok) problems.push(`${f} missing`);
}

/* Without .nojekyll, Jekyll silently drops files and folders starting with
   "_" or ".". Confirm nothing depends on that behaviour either way. */
const underscored = [];
async function scan(dir, out) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) await scan(full, out);
    else if (e.name.startsWith('_')) out.push(relative(ROOT, full));
  }
}
await scan(ROOT, underscored);
say(true, 'underscore-prefixed files', `${underscored.length} (safe — .nojekyll present)`);

/* ── 2. Case-sensitive link resolution ──────────────────────────────────── */
console.log('\nLink integrity (case-sensitive, as Pages serves)\n' + '-'.repeat(58));

/** Real on-disk names for a directory, cached. */
const dirCache = new Map();
const namesIn = async dir => {
  if (!dirCache.has(dir)) {
    try { dirCache.set(dir, new Set(await readdir(dir))); }
    catch { dirCache.set(dir, null); }
  }
  return dirCache.get(dir);
};

/** Resolve a relative URL against a page, then verify exact-case existence. */
async function resolves(fromFile, url) {
  const clean = url.split('#')[0].split('?')[0];
  if (!clean) return true;
  const target = resolve(dirname(fromFile), clean);
  const names = await namesIn(dirname(target));
  if (!names) return false;
  return names.has(posix.basename(target.replace(/\\/g, '/')));
}

const htmlFiles = [
  ...(await readdir(ROOT)).filter(f => f.endsWith('.html')),
  ...(await readdir(p('pages'))).filter(f => f.endsWith('.html')).map(f => `pages/${f}`),
];

let checked = 0;
const broken = [];
for (const rel of htmlFiles) {
  const file = p(rel);
  const html = await readFile(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    // Skip anything not a same-origin relative path.
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(url)) continue;
    checked++;
    if (!(await resolves(file, url))) broken.push(`${rel} -> ${url}`);
  }
}
say(broken.length === 0, `${checked} internal links resolve exact-case`);
broken.slice(0, 12).forEach(b => console.log(`        ${b}`));
if (broken.length) problems.push(`${broken.length} broken internal link(s)`);

/* ── 3. Pages limits ────────────────────────────────────────────────────── */
console.log('\nPages limits\n' + '-'.repeat(58));

let total = 0, biggest = { f: '', n: 0 };
async function measure(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) { await measure(full); continue; }
    const { size } = await stat(full);
    total += size;
    if (size > biggest.n) biggest = { f: relative(ROOT, full), n: size };
  }
}
await measure(ROOT);
const MB = 1024 * 1024;
say(biggest.n < 100 * MB, 'largest file < 100 MB', `${biggest.f} ${(biggest.n / 1024).toFixed(1)} KB`);
say(total < 1024 * MB, 'repo < 1 GB', `${(total / MB).toFixed(2)} MB`);

/* ── 4. Configuration that must be set before going live ────────────────── */
console.log('\nConfiguration\n' + '-'.repeat(58));

/* Compare against the exported default, not a name substring: the old check
   grepped for the owner's surname, so renaming the site would have turned the
   guard off and reported the placeholder as configured (D83). */
if (SITE.origin === PLACEHOLDER_ORIGIN || /example\.com/i.test(SITE.origin)) {
  warnings.push(`SITE.origin is still the placeholder "${SITE.origin}" — canonical tags and sitemap.xml will point at a domain you do not own.`);
}
say(!warnings.length, 'SITE.origin set to the real Pages URL');

console.log(`      SITE.base = "${SITE.base}" — must be "/repo-name" for a project page, "" for a user page`);

/* Every document still carrying the placeholder id renders an iframe that
   loads nothing. A blank preview pane looks like a broken page, not like
   unfinished configuration, so the build has to name them. Raw placeholder
   match, not isUnset(): a doc with no destination at all is finished-by-
   design (D85) and must pass, while a doc holding the PASTE string is not. */
const unset = [];
for (const [slug, docs] of Object.entries(DOCS))
  for (const d of docs) if (d.drive === 'PASTE_DRIVE_FILE_ID') unset.push(`${slug} / ${d.id}`);
for (const [slug, ids] of Object.entries(BLOG_PROOFS))
  for (const id of ids) if (id === 'PASTE_DRIVE_FILE_ID') unset.push(`${slug} / proof image`);

say(!unset.length, `Drive file ids set  ${DOC_TOTAL - unset.length} of ${DOC_TOTAL}`);
if (unset.length) {
  warnings.push(`${unset.length} document(s) still carry PASTE_DRIVE_FILE_ID. They render as inert cards labelled "file not linked yet" rather than as broken links (D77), so the site is safe to publish, but those files are unreachable: ${unset.slice(0, 4).join(', ')}${unset.length > 4 ? `, +${unset.length - 4} more` : ''}`);
}

/* ── Verdict ────────────────────────────────────────────────────────────── */
console.log('');
warnings.forEach(w => console.log(`WARN  ${w}`));
if (problems.length) {
  console.error(`\nNOT DEPLOYABLE (${problems.length}):`);
  problems.forEach(f => console.error(`  - ${f}`));
  process.exit(1);
}
console.log(`\nDeployable to GitHub Pages${warnings.length ? ' (after the warning above)' : ''}.`);
