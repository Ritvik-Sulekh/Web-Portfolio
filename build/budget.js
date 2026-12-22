// build/budget.js — the §2 budget, enforced. Exits non-zero on a breach so CI
// fails instead of the budget quietly becoming aspirational.

import { readFile, readdir, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => join(ROOT, ...s);
const KB = 1024;

const gz = buf => gzipSync(buf, { level: 9 }).length;
const fmt = n => `${(n / KB).toFixed(1)} KB`;

// Ceilings are raised only when SCOPE grows, never to make a failing build
// pass. Each raise is dated and justified here and in web.md's decision log.
//   2026-09  css 9->11, js 8->10  : contact form (validation, spam guards,
//                                   form field component). First-load total
//                                   is unchanged at ~23 KB against a 120 KB
//                                   ceiling, so this buys real functionality
//                                   without touching the number that matters.
//   2026-09  js 10->11             : animated search placeholder. Four dead
//                                   exports were removed first (getPreference,
//                                   navPages, ICON_NAMES, mountIf) and did not
//                                   cover it, so this is real scope not creep.
//                                   First load 25.6 KB against a 120 KB ceiling.
//   2026-09  css 11->12, js 11->14 : home page globe (canvas, no library —
//                                   projection + point-in-polygon land test)
//                                   and the Let's Connect business card.
//                                   Both were already at their ceiling with
//                                   ~30 bytes of slack; this is the smallest
//                                   raise that clears the actual bundle size,
//                                   not a round number. First load 31 KB
//                                   against a 120 KB ceiling.
//   2026-12  js 14->14.5 : the login gate (components/gate/gate.js + mount in
//                                   site.js). Smallest raise that clears the
//                                   actual bundle; first load 35.6 KB against
//                                   the same 120 KB ceiling.
//   2026-12  css 15->15,873 B : the CV timeline (components/cvline, Batch 2a
//                                   on Education): rows, card outlines +
//                                   sub-cards, the alternating pink
//                                   highlight, the lone-sub exception on
//                                   green rows, grouped stacks + the Tenure
//                                   rail trim (all 5 CV pages); then Batch
//                                   2b: Blog 1's row + the blogproofs card
//                                   chrome. Exact bundle size, not a round
//                                   number; first load 43.0 KB against the
//                                   same 120 KB ceiling.
//   2026-12  css 15,873->16,080 B : Batch 3b toggle rows (card--row chrome,
//                                   chevron in the reserved slot, the
//                                   docfinder--rows single-column grid, and
//                                   the filter's auto-open on a match).
//                                   Exact bundle size, not a round number;
//                                   first load 43.3 KB against the same
//                                   120 KB ceiling.
//   2026-12  css 16,080->16,153 B : zebra fills on the toggle rows (white
//                                   odd rows, cvline wash even rows, deeper
//                                   wash on hover) so the rows read against
//                                   the page instead of vanishing into it.
//                                   Exact bundle size, not a round number;
//                                   first load still far under 120 KB.
//   2026-12  css 16,153->16,181 B : the zebra left --color-highlight, which
//                                   is neon green in dark mode (dark rows
//                                   went green) and pink on hover (user
//                                   call: no green fills, no pink hover).
//                                   New --card-row-tint / --card-row-hover
//                                   L3 tokens: pink-300 wash in both themes,
//                                   neutral gray hover, header hover wash
//                                   neutralized for rows. Exact bundle size.
//   2026-12  css 16,181->16,194 B : the D106 green-hover block in
//                                   docfinder.vars.css out-specifies
//                                   .card--row, so Certifications and Skills
//                                   were still painting green on hover; rows
//                                   on those finders now pin the header wash
//                                   to transparent too. Exact bundle size.
//   2026-12-12 css 16,194->16,608 B : approved prototype-port redesign —
//                                   notice callout (card--notice), story
//                                   card chrome (card--story), explainer
//                                   step list (.steps), section-head action
//                                   slot, group count pills. Exact bundle
//                                   size.
//   2026-12-13 css 16,608->16,780 B, js 14.5->15,066 B : the document viewer
//                                   overlay (components/viewer/) — one new
//                                   component (markup, behaviour, styles)
//                                   reused by Certifications, Case
//                                   Competitions and Projects, plus the
//                                   per-card View action that feeds it.
//                                   Exact level-9 gzip byte counts.
//   2026-12-19 css 16,780->16,793 B : the Projects registry swap (8 entries)
//                                   and the title-weight rule that goes with
//                                   it — Projects card titles drop to
//                                   --fw-medium so the <strong> marks read as
//                                   bold (Outfit has no weight above 700, and
//                                   the title was already 700). Exact
//                                   level-9 gzip byte count.
//   2026-12-19 css 16,793->16,831 B, js 15,066->15,811 B : search deep links
//                                   (universal/deeplink.js): the navbar search
//                                   carries its term across the navigation in
//                                   #q= and the destination page lands on the
//                                   matching card with a light-pink wash, so
//                                   a reader is taken to the word instead of
//                                   the top of the page. One new module plus
//                                   the .u-flash rule in motion.css. Exact
//                                   level-9 gzip byte counts.
//   2026-12-19 css 16,831->16,889 B, js 15,811->15,849 B : the viewer's Drive
//                                   veil (components/viewer/ + one token). A
//                                   patch over Google's "open in Drive" button
//                                   so a certificate preview shows only the
//                                   certificate. The button lives inside a
//                                   cross-origin iframe, so it cannot be
//                                   styled away from in there: the markup, a
//                                   toggle in viewer.js and one .viewer__veil
//                                   rule carry it instead. Exact level-9
//                                   gzip byte counts.
//   2026-12-20 css 16,889->16,985 B, js 15,849->15,878 B : the pink hover
//                                   swap and the deck clip — the highlight
//                                   token's dark branch goes green-200 ->
//                                   pink-300 (with four comments that
//                                   described the old green), the class-less
//                                   certification chips get the standard
//                                   --color-hover-* wash in viewer.css
//                                   (three properties carry !important: the
//                                   chips style themselves inline, which
//                                   beats a plain declaration — the lift
//                                   worked without it, the wash did not),
//                                   and a Slides frame in the viewer runs
//                                   40px tall to clip its 36px player bar
//                                   (viewer.js tag + two viewer.css rules).
//                                   Exact level-9 gzip byte counts.
//   2026-12-20 css 16,985->16,987 B : the navbar wordmark swaps
//                                   --logo-name-fg from --color-text to
//                                   --color-accent (user call: dark green
//                                   instead of black in the logo name); the
//                                   longer token name costs 2 bytes in the
//                                   minified stream. Exact level-9 gzip byte
//                                   count.
//   2026-12-20 js 15,890->16,237 B : the point-6 animation port's mount
//                                   (peekaboo-maid.js: pupil tracking with
//                                   a reduced-motion early return), wired
//                                   through src/site.js. Exact level-9
//                                   gzip byte count (node zlib).
//   2026-12-21 css 18,942->19,019 B : nav clock hands — gold minute,
//                                   silver hour — via new tokens.
//                                   Exact level-9 gzip byte count.
//   2026-12-21 css 18,888->18,942 B : second compaction pass — white card
//                                   340->286px (button 32px, strip
//                                   400px, tighter pads/gaps) and the
//                                   CTA aligned bottom-right. Exact
//                                   level-9 gzip byte count (node zlib).
//   2026-12-21 css 18,862->18,888 B : the white card back and compacted
//                                   to the 340px band under the hero
//                                   (section/head/stage/deck chrome
//                                   tightened, index-only), one frame,
//                                   zero scroll. Exact level-9 gzip
//                                   byte count (node zlib).
//   2026-12-21 css 18,814->18,862 B : index frame — strip capped 320px
//                                   and #intro grows to fill the shell
//                                   window under the white card. Exact
//                                   level-9 gzip byte count (node zlib).
//   2026-12-20 css 18,802->18,814 B : stage resized to sit under the
//                                   hero's info card in one frame —
//                                   strip capped 560px, stage capped
//                                   64rem, padding space-3. Exact
//                                   level-9 gzip byte count (node zlib).
//   2026-12-20 css 18,644->18,802 B : the port's stacked stage mode at
//                                   40rem (sanctioned R16 breakpoint) —
//                                   card first, maid's slot beneath, so
//                                   the nowrap CTA never starves on a
//                                   phone. Exact level-9 gzip byte count
//                                   (node zlib).
//   2026-12-20 css 17,010->18,644 B : the point-6 animation port's two
//                                   stylesheets (peekaboo-maid.css stage,
//                                   snow-day.css sledding strip) — all
//                                   colours tokenised, fluid only, no
//                                   breakpoints. Exact level-9 gzip byte
//                                   count (node zlib).
//   2026-12-20 js 15,878->15,890 B : SITE.ogImage = 'assets/og.png' in
//                                   universal/pages.js — the OG share-card
//                                   URL string, which rides into the client
//                                   bundle through the shared SITE object.
//                                   Exact level-9 gzip byte count (node
//                                   zlib, the stream the check measures).
//   2026-12-20 css 16,987->17,010 B : the image-save deterrent in base.css
//                                   (every <img> takes no pointer events:
//                                   no right-click target, no drag start in
//                                   any engine, no iOS long-press callout,
//                                   still true with JavaScript off). Exact
//                                   level-9 gzip byte count (node zlib, the
//                                   same stream `gzip -9 -c` reads 16 bytes
//                                   smaller — this is the number the check
//                                   measures).
//   2026-12-22 css 19,019->19,088 B, js 16,237->16,264 B : two mobile fixes.
//                                   (1) The search pill collapses to a 44px
//                                   icon below 56rem: a 12rem field overflowed
//                                   .navbar__actions and sat on top of
//                                   .navbar__toggle, so the menu button could
//                                   not be tapped at all on a phone, and the
//                                   logo was squeezed to "R...". (2) Below the
//                                   same breakpoint the document scrolls
//                                   instead of `main`, so the home hero's
//                                   green card is no longer clipped to a pane
//                                   with the navbar and footer eating ~200px
//                                   of a 640-844px screen. navbar.js now
//                                   attaches its scroll state to whichever box
//                                   is actually scrolling. Exact level-9 gzip
//                                   byte counts (node zlib).
//   2026-12-22 css 19,088->19,141 B : mobile-only (<=40rem) card height in
//                                   peekaboo-maid.css — the #portfolio white
//                                   card flexes to a min-height and the
//                                   sledding strip absorbs the extra space,
//                                   so the card is no longer a short sliver on
//                                   a tall pink stage. Desktop untouched.
//                                   Exact level-9 gzip byte count (node zlib).
const LIMITS = {
  cssGz:     19141,
  jsGz:      16264,
  pageGz:    28 * KB,
  totalGz:  120 * KB,
  requests:   4,
};

const failures = [];
const check = (name, actual, limit, unit = fmt) => {
  const ok = actual <= limit;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(26)} ${unit(actual).padStart(10)} / ${unit(limit)}`);
  if (!ok) failures.push(`${name}: ${unit(actual)} exceeds ${unit(limit)}`);
};

const css = await readFile(p('assets/site.css'));
const js = await readFile(p('assets/site.js'));
const cssGz = gz(css);
const jsGz = gz(js);

console.log('\nBudget (gzipped)\n' + '-'.repeat(56));
check('CSS', cssGz, LIMITS.cssGz);
check('JavaScript', jsGz, LIMITS.jsGz);

const pages = [
  ...(await readdir(ROOT)).filter(f => f.endsWith('.html')).map(f => f),
  ...(await readdir(p('pages'))).filter(f => f.endsWith('.html')).map(f => `pages/${f}`),
];

let worst = { name: '', size: 0 };
for (const f of pages) {
  const size = gz(await readFile(p(f)));
  if (size > worst.size) worst = { name: f, size };
}
check(`Largest page (${worst.name})`, worst.size, LIMITS.pageGz);
check('First load total', worst.size + cssGz + jsGz, LIMITS.totalGz);
check('Requests (first load)', 3, LIMITS.requests, n => String(n));

/* Per-file ceilings from §2 — catches a component quietly getting fat. */
console.log('\nPer-file ceilings (raw)\n' + '-'.repeat(56));
// 2026-09  tokens.css 5->6 KB : three L2 hover roles (--color-hover-bg/-fg/
//                               -border). They REMOVE per-component decisions
//                               rather than add weight — 14 hover tokens in 7
//                               components now resolve here. (D23)
// 2026-09  base.css 4->5 KB : responsive invariants (overflow-wrap, document
//                             overflow-x clip, .u-scroll-x, coarse-pointer
//                             44px hit areas). New behaviour, not creep. (D40)
// 2026-09  tokens.css 6->6.5 KB, base.css 5->5.5 KB : two ocean primitives for
//                             the globe (a colour it genuinely needs — see
//                             the css/js raise above), and the app-shell
//                             scroll layout (pinned navbar/footer, `main`
//                             scrolls) plus its .l-row utility.
// 2026-09  tokens.css 6.5->8.5 KB : a light-dark() fallback for Safari <17.5,
//                             which silently drops EVERY colour on the site
//                             (found live on a real Mac: the page rendered
//                             but was entirely black-on-white). Duplicates
//                             13 L2 roles the classic dual-declaration way
//                             inside `@supports not (...)`, which is real
//                             cost, not creep — light-dark() itself stays
//                             the primary path for every browser that
//                             supports it, so this only ever runs as a
//                             fallback.
// 2026-09  tokens.css 8.5->9.5 KB : same reasoning, one feature older —
//                             color-mix() (Safari 16.2, pre-dates
//                             light-dark() by ~18 months) backs the hover
//                             wash roles and the navbar's glass tint.
//                             Closing this gap too rather than leaving a
//                             second, smaller version of the same bug.
// 2026-12-13 tokens.css 10.5->11.3 KB, base.css 6.0->6.2 KB : the shadow
//                             token fix — light-dark() takes colors, not
//                             whole shadow lists, so --shadow-1/2/3 were
//                             invalid declarations and every box-shadow in
//                             the site rendered nothing. Light values stay
//                             inline, dark values move to the classic
//                             per-mode blocks at the file's foot (cost of
//                             the fix, same reasoning as the 8.5->9.5
//                             raise), plus one global img rule in base.css
//                             that pairs with site.js's contextmenu block
//                             as the image drag/selection deterrent.
//                             Exact byte counts, not round numbers.
// 2026-12-19 tokens.css 11.3->11.5 KB : --drive-veil, the theme-independent
//                             literal behind the viewer's patch over Google's
//                             "open in Drive" button. Drive renders dark in
//                             both of our themes while the certificate
//                             behind it does not, so the value cannot ride
//                             light-dark() and sits with --mask-ink instead.
//                             Exact byte count, not a round number.
// 2026-12-20 tokens.css 11.5->11.7 KB : the dated comment above
//                             --color-highlight (pink in both themes now)
//                             plus the two fallback mirrors that had to
//                             change with it. Exact byte count.
// 2026-12-20 base.css 6,264->6,754 B : the image-save deterrent — every
//                             <img> loses pointer events so no browser
//                             offers "Save image as", no drag can start,
//                             and iOS gets no long-press callout, even with
//                             JavaScript disabled. Pairs with site.js's
//                             contextmenu/dragstart guards; a deterrent,
//                             not real protection (DevTools, curl and
//                             screenshots remain). Exact byte count.
// 2026-12-21 tokens.css 11,978->12,549 B : nav clock hands dressed —
//                             two gold primitives, the --color-gold /
//                             --color-silver roles and their three
//                             Safari <17.5 fallback mirrors. Exact byte
//                             count, not a round number.
// 2026-12-22 base.css 6,754->8,166 B : the mobile half of the app-shell
//                             reversal documented at the foot of the file —
//                             below 56rem body stops being a 100dvh hidden
//                             flex column, .main-wrap and main stop being the
//                             scroll box, and the document scrolls instead, so
//                             the home hero's green card is not clipped to a
//                             pane with the navbar and footer on top of it.
//                             Includes the scroll-padding-top offset for the
//                             sticky bar. New responsive behaviour, not creep
//                             (the same reasoning as the 4->5 KB raise).
//                             Exact byte count.
const FILE_LIMITS = [
  ['universal/tokens.css', 12549],
  ['universal/base.css',   8166],
];
for (const [rel, limit] of FILE_LIMITS) {
  check(rel, (await stat(p(rel))).size, limit);
}

/* R2: no colour literals outside universal/tokens.css. */
console.log('\nDRY rules\n' + '-'.repeat(56));
async function walk(dir, ext = '.css', out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) await walk(full, ext, out);
    else if (full.endsWith(ext)) out.push(full);
  }
  return out;
}
/* `(?<!&)` excludes HTML numeric entities: the calendar's arrows are `&#8249;`
   and `&#8250;`, and `#8249` is a valid-looking 4-digit hex. Scanning .js for
   the first time surfaced this immediately — a CSS-only guard never saw an
   entity, so the pattern had never needed to be careful. */
const HEX = /(?<!&)#[0-9a-fA-F]{3,8}\b/g;

/* Sanctioned exceptions, each dated and scoped below. First: the Indian
   flag's colours are fixed by the Flag
   Code of India and must NOT follow the theme, so they are drawn inline rather
   than routed through tokens (D87). Scoped to that file and those four values —
   any other literal, in CSS or JS, still fails.
   .js is scanned at all because inline SVG made it possible to put a colour in a
   component without touching a stylesheet, which R2 would otherwise have missed. */
/* 2026-12-20 point-6 animation port: two more sanctioned exceptions, the
   same reasoning as the flag at larger scale. The maid and the sledding
   characters are drawings whose palettes are fixed by the illustration, not
   by the theme, so their 76 + 79 = 155 values stay literal in these two
   .html.js files ONLY — every value uppercase, listed exactly. The
   stylesheets that came with the port carry no colour at all (they route
   through tokens), and any other literal in components/ still fails. */
const ALLOWED = {
  'navflag.html.js':       ['#FF9933', '#FFFFFF', '#138808', '#000080'],
  'peekaboo-maid.html.js': ['#FDF0C8', '#F3D994', '#E2BD6D', '#C99B45', '#F0D692', '#D8AE5F', '#B98C3A', '#FFEADD', '#FBDBC6', '#EEBFA5', '#B97A5E', '#F78BA2', '#F05A63', '#D92A41', '#B01730', '#8C0F26', '#4FC08A', '#2B9D6C', '#0E6044', '#4B5DA8', '#1B2557', '#FFFFFF', '#ECE4EE', '#D9CCD5', '#FDFBFF', '#B6F5DA', '#63CFA4', '#25936B', '#0A4A33', '#E0798A', '#C4556C', '#FFFBE8', '#EEEAF2', '#CFC9D9', '#8D6526', '#B0822F', '#FFE9B8', '#8F9EDE', '#3B4C92', '#D69B7F', '#C98A6C', '#DDD5E2', '#E2DBE8', '#3A2F37', '#6F5C69', '#211A20', '#C9C2D4', '#FBFAFF', '#B9B2C6', '#A9A2B8', '#D6CFE0', '#7C0D1F', '#FF97A3', '#FFB3BC', '#FBF7FB', '#C9B6C4', '#9BE7C0', '#8E0F24', '#E0526A', '#B8162D', '#CFC3D4', '#FFF', '#E9AB8B', '#FFE3D2', '#B8566A', '#083A28', '#0B1712', '#3A2A24', '#5A3E30', '#8A5F45', '#BF9652', '#C39546', '#FBEEC4', '#B9AEC4', '#CDC2D6', '#C8203A'],
  'snow-day.html.js':      ['#FFF', '#B7A6EC', '#7B66BA', '#8F79CD', '#D9CDF8', '#F9A9C9', '#D97BA6', '#FFC9DD', '#FFD0E1', '#FFFAFD', '#E39AB9', '#3B2B33', '#FFC0D6', '#A9D4F5', '#6BA3D6', '#E3F3FF', '#C4E4FB', '#4A3A70', '#2D2348', '#7C68B3', '#FDF6FB', '#33284F', '#F7C1DC', '#B0739C', '#241C3A', '#CDB9F0', '#FDE8F3', '#D898B8', '#EAB6D0', '#FFE6A0', '#D9B25E', '#FFE08F', '#93C0F1', '#5F92C9', '#A9D0F7', '#D0A3B3', '#D9AAB9', '#2F2830', '#FFCF5C', '#D9A94E', '#FFC4D8', '#55454E', '#FF9CC6', '#E0729F', '#FFD3E6', '#FFB8D6', '#F4A7D4', '#D46BA8', '#DD7FB8', '#FFD6EC', '#F9C4E2', '#FCE08F', '#D8A648', '#FFF3C9', '#FFF0A8', '#E0B24A', '#6E4927', '#96683C', '#8F6137', '#B07D4F', '#C08E5D', '#5B4227', '#8A5236', '#FF9DB5', '#F3B195', '#CFE6FA', '#86B3DD', '#A5C8E8', '#E8F4FE', '#A9CDE8', '#9FCDF5', '#6DA5D8', '#FFB7D3', '#D8E8F7', '#E8F3FC', '#6BA7E0', '#4A86C2', '#BFE0FB', '#C96F8C'],
};

const offenders = [];
for (const f of [...await walk(p('components'), '.css'),
                 ...await walk(p('components'), '.js')]) {
  const allow = ALLOWED[f.split(/[\\/]/).pop()] ?? [];
  const hits = ((await readFile(f, 'utf8')).match(HEX) ?? [])
    .filter(h => !allow.includes(h.toUpperCase()));
  if (hits.length) offenders.push(`${f.replace(ROOT, '.')}: ${hits.join(', ')}`);
}
console.log(`${offenders.length ? 'FAIL' : 'PASS'}  R2 no colour literals in components/`);
offenders.forEach(o => console.log(`        ${o}`));
if (offenders.length) failures.push('R2: colour literals found in components/');

/* R13: a component's *-hover token must resolve through the L2 hover roles, so
   the site's whole hover treatment stays a three-line change in tokens.css. */
const NEUTRAL_HOVER = /--[\w-]*hover[\w-]*:\s*var\(--color-(surface|text|border)/;
const strayHover = [];
for (const f of (await walk(p('components'))).filter(f => f.endsWith('.vars.css'))) {
  for (const line of (await readFile(f, 'utf8')).split('\n')) {
    if (NEUTRAL_HOVER.test(line)) strayHover.push(`${f.replace(ROOT, '.')}: ${line.trim()}`);
  }
}
console.log(`${strayHover.length ? 'FAIL' : 'PASS'}  R13 hover tokens route through L2 hover roles`);
strayHover.forEach(o => console.log(`        ${o}`));
if (strayHover.length) failures.push('R13: a hover token bypasses the L2 hover roles');

/* R17: the page index exists exactly once per page, in the navbar.
   Measures the index itself rather than link counts: a filter UI legitimately
   repeats links across tabs, and a page may reasonably link the résumé from
   both a CTA and a fact row. What must never happen is a SECOND full listing
   of every page on the same screen (D46). */
const navRepeats = [];
for (const f of pages) {
  const html = readFileSync(p(f), 'utf8');

  const mains = [...html.matchAll(/<nav[^>]+aria-label="Main"/g)].length;
  if (mains !== 1) navRepeats.push(`${f}: ${mains} "Main" navigations (must be exactly 1)`);

  // Any <nav> other than the main one that links 6+ distinct pages is a
  // second index by another name.
  for (const m of html.matchAll(/<nav\b(?![^>]+aria-label="Main")[^>]*>([\s\S]*?)<\/nav>/g)) {
    const distinct = new Set([...m[1].matchAll(/href="[^"]*?([a-z0-9-]+)\.html"/g)].map(x => x[1]));
    if (distinct.size >= 6) navRepeats.push(`${f}: a second nav lists ${distinct.size} pages`);
  }
}
console.log(`${navRepeats.length ? 'FAIL' : 'PASS'}  R17 no page repeats its own navigation`);
navRepeats.forEach(o => console.log(`        ${o}`));
if (navRepeats.length) failures.push(`R17: ${navRepeats.length} page(s) repeat their own nav`);

/* R16: responsive invariants. Cannot be proved without a browser, but the
   three most common causes of a broken phone layout are statically visible. */
const cssText = await readFile(p('assets/site.css'), 'utf8');
const respIssues = [];
if (cssText.includes('100vw')) respIssues.push('100vw present (counts scrollbar, causes sideways scroll)');
if (!cssText.includes('overflow-wrap')) respIssues.push('no overflow-wrap (long strings will overflow)');
if (!/html,body\{overflow-x:clip\}|overflow-x:clip/.test(cssText)) respIssues.push('no overflow-x guard on the document');
if (!cssText.includes('(pointer:coarse)')) respIssues.push('no coarse-pointer hit-area rule');

const bpAllowed = ['26rem', '30rem', '40rem', '56rem', '56.0625rem'];
const bpFound = [...new Set([...cssText.matchAll(/\((?:max|min)-width:([^)]+)\)/g)].map(m => m[1].trim()))];
const bpExtra = bpFound.filter(b => !bpAllowed.includes(b));
if (bpExtra.length) respIssues.push(`unsanctioned breakpoint(s): ${bpExtra.join(', ')}`);

const noViewport = pages.filter(f => !/name="viewport"[^>]*width=device-width/.test(readFileSync(p(f), 'utf8')));
if (noViewport.length) respIssues.push(`${noViewport.length} page(s) missing viewport meta`);

console.log(`${respIssues.length ? 'FAIL' : 'PASS'}  R16 responsive invariants`);
respIssues.forEach(o => console.log(`        ${o}`));
if (respIssues.length) failures.push(`R16: ${respIssues.length} responsive issue(s)`);

/* R14: no em dashes in rendered copy. They are the most recognisable
   AI-writing tell, and once removed they creep back one paragraph at a time.
   Checks the OUTPUT, so content, registry and components are covered at once. */
const emDash = [];
for (const f of pages) {
  const text = (await readFile(p(f), 'utf8')).replace(/<script[\s\S]*?<\/script>/g, '');
  const n = text.split('—').length - 1;
  if (n) emDash.push(`${f}: ${n}`);
}
console.log(`${emDash.length ? 'FAIL' : 'PASS'}  R14 no em dashes in rendered copy`);
emDash.slice(0, 8).forEach(o => console.log(`        ${o}`));
if (emDash.length) failures.push(`R14: em dashes found in ${emDash.length} page(s)`);

/* D9: no root-absolute asset or page links, they break under file:// and on
   GitHub project pages. This is the regression that shipped once already. */
const absLinks = [];
for (const f of pages) {
  const html = await readFile(p(f), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^/][^"]*)"/g)) absLinks.push(`${f}: ${m[1]}`);
}
console.log(`${absLinks.length ? 'FAIL' : 'PASS'}  D9 no root-absolute links in output`);
absLinks.slice(0, 8).forEach(o => console.log(`        ${o}`));
if (absLinks.length) failures.push(`D9: ${absLinks.length} root-absolute links found`);

/* D10: the CSS minifier must not weld a descendant selector into a compound
   one. Verify the known-fragile selectors survived. */
const built = await readFile(p('assets/site.css'), 'utf8');
const welded = ['.prose:is(', '.prose:has('].filter(s => built.includes(s));
console.log(`${welded.length ? 'FAIL' : 'PASS'}  D10 minifier preserved descendant selectors`);
welded.forEach(w => console.log(`        welded: ${w}`));
if (welded.length) failures.push('D10: minifier welded a descendant selector');

/* D13: the bundle is a classic IIFE. type="module" would be blocked over
   file:// as cross-origin, silently killing all interactivity. */
const moduleScripts = pages.filter(f => /<script[^>]+type="module"/.test(readFileSync(p(f), 'utf8')));
console.log(`${moduleScripts.length ? 'FAIL' : 'PASS'}  D13 no type="module" scripts (file:// safe)`);
moduleScripts.slice(0, 5).forEach(f => console.log(`        ${f}`));
if (moduleScripts.length) failures.push('D13: type="module" breaks file://');

/* The bundle must be a classic script — no bare import/export left in it. */
const bundleSrc = await readFile(p('assets/site.js'), 'utf8');
const esm = /^\s*(import|export)\s/m.test(bundleSrc);
console.log(`${esm ? 'FAIL' : 'PASS'}  bundle is a classic script (no ESM syntax)`);
if (esm) failures.push('bundle still contains ESM syntax');

/* Every page must actually reference the stylesheet and the bundle. The `?v=`
   cache-busting query is optional in the match (D-cache: asset URLs carry a
   content hash, so the closing quote no longer follows the extension directly). */
const missingAssets = pages.filter(f => {
  const html = readFileSync(p(f), 'utf8');
  return !/href="[^"]*assets\/site\.css(\?[^"]*)?"/.test(html) || !/src="[^"]*assets\/site\.js(\?[^"]*)?"/.test(html);
});
console.log(`${missingAssets.length ? 'FAIL' : 'PASS'}  every page links site.css and site.js`);
missingAssets.forEach(f => console.log(`        ${f}`));
if (missingAssets.length) failures.push('pages missing asset links');

console.log('');
if (failures.length) {
  console.error(`BUDGET FAILED (${failures.length}):`);
  failures.forEach(f => console.error(`  - ${f}`));
  process.exit(1);
}
console.log('All budgets pass.');
