// build/render.js — generates the static HTML.
//
//   /index.html          the home page (root, as GitHub Pages expects)
//   /pages/<slug>.html   the other 16
//   /404.html            root, so GitHub Pages can serve it
//   /assets/*            written by bundle.js
//
// Every link is RELATIVE and built from <html data-root>, so the output works
// from file://, a user page, and a project page with no configuration (D9).
//
// The bundle is loaded as a CLASSIC deferred script, never type="module":
// browsers block module scripts over file:// as a cross-origin request, which
// kills all JS (search, theme, tabs) with no visible error. bundle.js emits a
// plain IIFE, so type="module" bought nothing and cost file:// support. (D13)
//
// The shell below is the only repeated HTML in the project and is never
// hand-edited (R7).

import { writeFile, readFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

import { PAGES, SITE, href, asset, setRoot } from '../universal/pages.js';
import { absolute } from './absolute.js';
import { Navbar } from '../components/navbar/navbar.html.js';
import { Footer } from '../components/footer/footer.html.js';
import { Panel } from '../components/panel/panel.html.js';
import { MARK_GEOMETRY, MARK_VIEWBOX } from '../components/navbar/sub/logo/logo.html.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => join(ROOT, ...s);
const OUT_SUBDIR = 'pages';

/* Was a local `esc` that replaced ONLY `"`. It shadowed the real escaper in
   dom.js while carrying the same name, so `<title>` and every meta tag emitted
   raw `&`, `<` and `>` — which surfaced the moment a role contained an
   ampersand. Author-controlled values, so never an injection, but `<` in a
   description would have broken the head outright. (D100)

   A half-escaper named `esc` is worse than no escaper: it reads as handled. */
import { esc } from '../universal/dom.js';

/* Read brand colours out of tokens.css rather than restating them here — the
   favicon and the theme-color meta must track the palette, not shadow it (R1). */
const tokensCss = await readFile(p('universal/tokens.css'), 'utf8');
const token = name => {
  const m = tokensCss.match(new RegExp(`--${name}:\\s*([^;]+);`));
  if (!m) throw new Error(`render: token --${name} not found in tokens.css`);
  return m[1].trim();
};

const BRAND = { light: token('green-600'),  dark: token('green-300') };
const MARK2 = { light: token('pink-500'),   dark: token('pink-300') };
const PAPER = { light: token('neutral-0'),  dark: token('neutral-900') };

/* Cache-bust the two assets that change on every rebuild. The link/script hrefs
   carry a short content hash, so a returning browser fetches the fresh bundle
   instead of a stale cached one (the CSS ships as a plain `site.css` with no
   version in its path, so without this a hard-refresh was the only way to see
   a change). Images and favicons are stable and left unversioned. */
const hashOf = async file =>
  createHash('sha256').update(await readFile(p(file))).digest('hex').slice(0, 8);
const CSS_V = await hashOf('assets/site.css');
const JS_V  = await hashOf('assets/site.js');

/* JSON-LD on the home page only. Google reads this for the knowledge panel and
   several applicant-tracking systems parse it when they crawl a candidate URL,
   which is the whole audience of this site. Built from SITE (R5) so it cannot
   drift from the visible copy the way a hand-written block would.
   JSON.stringify escapes the values; the `</` guard stops a stray sequence in
   the data from closing the script tag early. */
const personSchema = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.tagline,
    email: `mailto:${SITE.email}`,

    url: `${SITE.origin}${SITE.base}/`,
    address: { '@type': 'PostalAddress', addressLocality: SITE.location.split(' · ')[0] },
    sameAs: SITE.socials
      .filter(s => /^https?:/.test(s.href))
      .map(s => s.href),
  };
  return `<script type="application/ld+json">${
    JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;
};

/* assets/favicon.svg — generated from the SAME geometry the navbar renders,
   so the tab icon can never drift from the header logo. Theme-aware, and one
   cached request shared by all 17 pages. */
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}" fill="none">
<style>svg{color:${BRAND.light};--mark-2:${MARK2.light}}` +
`@media(prefers-color-scheme:dark){svg{color:${BRAND.dark};--mark-2:${MARK2.dark}}}</style>
${MARK_GEOMETRY}
</svg>
`;

/** The 12-line shell. `dataRoot` is the only structural variable.
    `noindex` is set for pages that exist but must not be indexed (the
    deck viewer: reachable only through the home button). */
const shell = ({ title, desc, slug, body, dataRoot, noindex = false }) => `<!doctype html>
<html lang="en" data-root="${dataRoot}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${absolute(slug)}">
${/* A portfolio's most common first impression is a link pasted into LinkedIn,
      WhatsApp or an email client, NOT a Google result. og:url is what those
      resolve against, and without og:image they render a blank grey card.
      The image tag is emitted only when SITE.ogImage is set: a tag pointing at
      a missing file produces a broken preview, which is worse than none. */''}
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${slug === 'index' ? 'profile' : 'article'}">
<meta property="og:url" content="${absolute(slug)}">
${SITE.ogImage ? `<meta property="og:image" content="${esc(SITE.origin)}${esc(SITE.base)}/${esc(SITE.ogImage)}">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}
<meta name="theme-color" content="${PAPER.light}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="${PAPER.dark}" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${/* The deck is the only page that waits on Google's network: open those
      connections while the HTML parses so the lotus clears sooner (A3). */''}${slug === 'slides' ? '<link rel="preconnect" href="https://docs.google.com">\n<link rel="preconnect" href="https://lh3.googleusercontent.com">\n' : ''}
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset('site.css')}?v=${CSS_V}">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
${slug === 'index' ? personSchema() : ''}</head>
<body>
<a class="u-skip" href="#main">Skip to content</a>
${Navbar.html({ current: slug })}
<div class="main-wrap">
${Panel.html()}
<main id="main">
${body}
</main>
</div>
${Footer.html({ current: slug })}
<script defer src="${asset('site.js')}?v=${JS_V}"></script>
</body>
</html>
`;

/* Rebuild the pages/ output directory from scratch so a renamed or deleted
   slug cannot leave an orphan HTML file behind. */
await rm(p(OUT_SUBDIR), { recursive: true, force: true });
await mkdir(p(OUT_SUBDIR), { recursive: true });

const written = [];

for (const page of PAGES) {
  const atRoot = page.slug === 'index';

  // MUST be set before importing/rendering: templates resolve links through it.
  setRoot(atRoot ? '.' : '..');

  const mod = await import(`../content/${page.slug}.page.js`);
  const head = mod.head ?? { title: page.title, desc: page.desc };

  const html = shell({
    title: head.title,
    desc: head.desc,
    slug: page.slug,
    body: mod.body(),
    dataRoot: atRoot ? '.' : '..',
  });

  const file = atRoot ? p('index.html') : p(OUT_SUBDIR, `${page.slug}.html`);
  await writeFile(file, html, 'utf8');
  written.push([atRoot ? 'index.html' : `${OUT_SUBDIR}/${page.slug}.html`, html.length]);
}

/* 404 lives at the root — GitHub Pages only serves /404.html. */
setRoot('.');
await writeFile(p('404.html'), shell({
  title: `Page not found · ${SITE.name}`,
  desc: 'That page does not exist. Use the search in the header to find what you were after.',
  slug: 'index',
  dataRoot: '.',
  body: `<section class="hero hero--page hero--center">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="hero__inner">
    <p class="u-eyebrow hero__eyebrow">404</p>
    <h1 class="hero__title">That page does not exist</h1>
    <p class="hero__lead">Press <kbd class="searchbar__kbd">/</kbd> to search all ${PAGES.length} pages, or head back to the start.</p>
    <div class="ctagroup ctagroup--center">
      <a class="btn btn--primary btn--lg" href="${href('index')}"><span>Back to home</span></a>
    </div>
  </div>
</section>`,
}), 'utf8');

/* The deck viewer is a body FRAGMENT, not a PAGES slug: render.js wraps it
   in the same shell as every other page, so navbar, footer and theme come
   from one place and can never drift. It still stays out of
   PAGES, hence out of the navbar menu, sitemap and search index — the only
   way in is the index button. Lives at the OUTPUT ROOT (absolute()
   special-cases the slug), so every relative href resolves one level up.
   Source: src/slides-preview.html. */
setRoot('.');
const deckBody = await readFile(p('src', 'slides-preview.html'), 'utf8');
await writeFile(p('slides.html'), shell({
  title: `PPT Portfolio · ${SITE.name}`,
  desc: 'Ten slides, always live: a view-only walk through Ritvik Sulekh\'s portfolio deck.',
  slug: 'slides',
  body: deckBody,
  dataRoot: '.',
  noindex: true,
}), 'utf8');

/* sitemap.xml + robots.txt — generated from PAGES (R5), absolute by spec. */
const today = new Date().toISOString().slice(0, 10);
await writeFile(p('sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(pg => `  <url><loc>${absolute(pg.slug)}</loc><lastmod>${today}</lastmod>` +
  `<priority>${pg.slug === 'index' ? '1.0' : '0.7'}</priority></url>`).join('\n')}
</urlset>
`, 'utf8');

await writeFile(p('robots.txt'),
`User-agent: *\nAllow: /\nSitemap: ${SITE.origin}${SITE.base}/sitemap.xml\n`, 'utf8');

await mkdir(p('assets'), { recursive: true });
await writeFile(p('assets/favicon.svg'), favicon, 'utf8');

/* Stops GitHub Pages running Jekyll over a pre-built site. */
await writeFile(p('.nojekyll'), '', 'utf8');

const total = written.reduce((n, [, b]) => n + b, 0);
console.log(`render: index.html + ${written.length - 1} in ${OUT_SUBDIR}/ + 404 + slides + sitemap + robots`);
console.log(`render: avg page ${(total / written.length / 1024).toFixed(1)} KB, ` +
            `largest ${(Math.max(...written.map(w => w[1])) / 1024).toFixed(1)} KB`);
