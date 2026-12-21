// components/card/card.html.js

import { CardTag } from './sub/cardtag/cardtag.html.js';
import { Button } from '../button/button.html.js';
import { icon } from '../../universal/icons.js';
import { esc } from '../../universal/dom.js';
// Side effect: registers the server-only category glyphs (icon tiles). The
// client packer never reaches this import, so they stay out of site.js.
import '../../universal/icons.categories.js';

/**
 * A disclosure card: the header (eyebrow + title) is always visible, the body
 * (description, meta, actions) opens on click. One caller (DocFinder), used
 * on every page that lists documents or routes, so a long list scans by
 * title before a reader commits to opening one (R1).
 *
 * Built on native <details>/<summary> rather than a button plus JS: open/
 * close, keyboard handling and the screen-reader state announcement all come
 * from the element for free, so the card ships no script at all (D44, R8).
 * The heading nests INSIDE <summary> — valid per the HTML spec, which allows
 * heading content there specifically so a disclosure header can still be a
 * real heading in the document outline.
 *
 * `actions` renders inside the opened body — the card's only route out, now
 * that the whole card is a toggle rather than a link (see docfinder.html.js).
 *
 * @param {{title:string, desc?:string, eyebrow?:string, tags?:string[],
 *          meta?:string, level?:2|3|4, variant?:string,
 *          actions?:Array<{label:string, href?:string, download?:boolean,
 *                           external?:boolean, variant?:string,
 *                           view?:string, title?:string}>}} p
 */
const metaHtml = (tags, meta) => (tags.length || meta) ? `<div class="card__meta">
    ${tags.map(t => CardTag.html({ label: t })).join('')}
    ${meta ? `<span>${meta}</span>` : ''}
  </div>` : '';

/* One uniform, small button for every destination a card can point at —
   Drive file, a different site, or a page on this one — rather than a
   bespoke text link per caller. The same shape is meant to be dropped onto
   any future "here's the proof" spot (certificates, résumé, internship,
   work experience...) without inventing a new affordance each time (R1).
   An action carrying `view` renders as a button that opens the page's
   viewer overlay instead of navigating (see components/viewer/). */
const actionsHtml = actions => actions.length ? `<div class="card__actions">${actions.map(a =>
    a.view
      ? Button.html({ label: a.label, size: 'sm', variant: a.variant, icon: 'arrow',
          attrs: `data-view="${esc(a.view)}" data-view-title="${esc(a.title || '')}"` })
      : Button.html({ label: a.label, href: a.href, size: 'sm', variant: a.variant,
          icon: a.download ? 'download' : 'arrow', download: a.download, external: a.external })
  ).join('')}</div>` : '';

export const Card = {
  html(p = {}) {
    const { title, desc, eyebrow, tags = [], meta,
            variant = '', level = 3, actions = [], icon: iconName } = p;

    const isFlat = variant.includes('flat');
    /* `story` is its own chrome (prototype port): always-open and flat
       framed, so it drops the accordion/row classes entirely. The row GRID
       still applies because DocFinder keys its wrapper off the same variant
       word, independent of what the card does with it. */
    const isStory = variant.includes('story');
    const cls = isStory
      ? ['card', 'card--flat', 'card--story'].join(' ')
      : ['card',
          isFlat ? 'card--flat' : 'card--accordion',
          ...String(variant).split(' ').filter(Boolean).map(v => `card--${v}`),
        ].join(' ');
    const H = `h${level}`;

    /* Icon tile above the title (the category/contact-card affordance):
       aria-hidden via icon()'s default — it's decoration, the heading text
       carries the accessible name. Unknown names throw at build, so a typo
       in a caller's icon map fails the build instead of rendering nothing. */
    const iconTile = iconName
      ? `<span class="card__icon">${icon(iconName, { size: '1.15rem' })}</span>`
      : '';

    /* The story card: pill + year on the top row, title, an issuer line, then
       a dashed rule over the action foot. The year rides OUT of the eyebrow
       ("Unstop · 2021" -> "2021" top-right, issuer "Unstop · Participant"), so
       no field is ever shown twice; the first tag becomes the pill and any
       remaining tags sit opposite the action. */
    if (isStory) {
      const yearMatch = String(eyebrow || '').match(/\b(20\d{2})\b/);
      const year = yearMatch ? yearMatch[0] : '';
      const place = yearMatch
        ? String(eyebrow).replace(yearMatch[0], '').replace(/[·\s]+$/g, '').trim()
        : String(eyebrow || '').trim();
      const issuer = [place, meta].filter(Boolean).join(' · ');
      const pill = tags[0] || '';
      const restTags = tags.slice(1);

      return `<article class="${cls}">
  <div class="card__header">
    ${pill || year ? `<div class="card__storytop">
      ${pill ? `<span class="card__pill">${pill}</span>` : ''}
      ${year ? `<span class="card__year">${year}</span>` : ''}
    </div>` : ''}
    <${H} class="card__title">
      ${iconTile}
      <span class="card__titletext">${title}</span>
    </${H}>
    ${issuer ? `<p class="card__issuer">${issuer}</p>` : ''}
  </div>
  <div class="card__bodyinner">
    ${desc ? `<p class="card__desc">${desc}</p>` : ''}
    <div class="card__foot">
      ${restTags.length ? `<div class="card__meta">${restTags.map(t => CardTag.html({ label: t })).join('')}</div>` : ''}
      ${actionsHtml(actions)}
    </div>
  </div>
</article>`;
    }

    if (isFlat) {
      return `<article class="${cls}">
  <div class="card__header">
    <${H} class="card__title">
      ${iconTile}
      ${eyebrow ? `<span class="u-eyebrow card__label">${eyebrow}</span>` : ''}
      <span class="card__titletext">${title}</span>
    </${H}>
  </div>
  <div class="card__bodyinner">
    ${desc ? `<p class="card__desc">${desc}</p>` : ''}
    ${metaHtml(tags, meta)}
    ${actionsHtml(actions)}
  </div>
</article>`;
    }

    /* The `row` variant starts CLOSED — a long list of rows (Certifications'
       32, Skills' 20) has to scan as titles first, so the reader opens one
       rather than scrolling past everything expanded. Every other accordion
       keeps `open`: nothing else opts into the collapsed treatment. */
    const startsOpen = !variant.includes('row');

    return `<article class="${cls}">
  <details class="card__disclosure"${startsOpen ? ' open' : ''}>
    <summary class="card__toggle">
      <${H} class="card__title">
        ${iconTile}
        ${eyebrow ? `<span class="u-eyebrow card__label">${eyebrow}</span>` : ''}
        <span class="card__titletext">${title}</span>
      </${H}>
    </summary>
    <div class="card__bodyinner">
      ${desc ? `<p class="card__desc">${desc}</p>` : ''}
      ${metaHtml(tags, meta)}
      ${actionsHtml(actions)}
    </div>
  </details>
</article>`;
  },

  /** Stat tile — same component, different tokens (R1). Not a disclosure. */
  stat: ({ value, label }) =>
    `<article class="card card--stat">
  <p class="card__title">${value}</p>
  <p class="card__desc">${label}</p>
</article>`,
};
