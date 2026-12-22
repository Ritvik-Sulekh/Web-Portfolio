// components/hero/hero.html.js

import { icon } from '../../universal/icons.js';
import { esc } from '../../universal/dom.js';
import { CtaGroup } from './sub/ctagroup/ctagroup.html.js';
// Side effect: registers the server-only category glyphs (the badge's award
// tile). The client packer never reaches this import, so they stay out of
// site.js — same contract as card.html.js.
import '../../universal/icons.categories.js';

/**
 * `aside` is an optional block placed beside the text on its left — the
 * profile picture on home (D97). `trailing` is the mirror on the right (the
 * home page globe). Both wrappers are emitted ONLY when something is passed,
 * so a page using neither renders byte-identical markup to before.
 *
 * `id` is optional and exists for the sidebar panel: a hero only becomes a
 * TOC destination on pages that pass one (the home hero, D42's "hero is a
 * section too" decision). `label` renames that TOC entry when the heading
 * itself is not the right label (home: h1 is a name, the entry should read
 * "Intro"). Without either the markup is byte-identical.
 *
 * @param {{id?:string, label?:string, title:string, lead?:string,
 *          eyebrow?:string, badge?:{icon?:string,text:string}, ctas?:object[],
 *          meta?:Array<{icon?:string,text:string}>, aside?:string,
 *          trailing?:string, variant?:string, level?:1|2}} p
 */
export const Hero = {
  html({ id = '', label = '', title, lead, eyebrow, badge, ctas = [], meta = [],
         aside = '', trailing = '', variant = '', level = 1 } = {}) {
    const cls = ['hero',
      ...String(variant).split(' ').filter(Boolean).map(v => `hero--${v}`),
    ].join(' ');
    const H = `h${level}`;

    const metaRow = meta.length
      ? `<div class="hero__meta">${meta.map(m =>
          `<span>${m.icon ? icon(m.icon, { size: '1em' }) : ''}${m.text}</span>`).join('')}</div>`
      : '';

    /* `eyebrow` is escaped; `title` and `lead` are NOT, because both are
       documented as accepting markup — hero.css styles `.hero__title em`, and
       leads carry the odd <strong>. Eyebrows are short plain labels, and one of
       them is SITE.role, which now contains an ampersand (D100). */
    /* The achievement badge sits between the eyebrow and the title. Text is
       escaped like the eyebrow; the glyph is aria-hidden decoration. The row
       is emitted ONLY when passed, so every other page's markup is
       byte-identical (the component's standing contract). */
    const badgeRow = badge
      ? `<p class="hero__badge">${badge.icon ? icon(badge.icon, { size: '1em' }) : ''}<span>${esc(badge.text)}</span></p>`
      : '';
    const text = `${eyebrow ? `<p class="u-eyebrow hero__eyebrow">${esc(eyebrow)}</p>` : ''}${badgeRow}
    <${H} class="hero__title">${title}</${H}>
    ${lead ? `<p class="hero__lead">${lead}</p>` : ''}
    ${ctas.length ? CtaGroup.html({ ctas }) : ''}
    ${metaRow}`;

    const body = (aside || trailing) ? `<div class="hero__body">${text}</div>` : text;

    return `<section${id ? ` id="${esc(id)}"` : ''}${label ? ` data-label="${esc(label)}"` : ''} class="${cls}">
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="hero__inner">
    ${aside}${body}${trailing}
  </div>
</section>`;
  },
};
