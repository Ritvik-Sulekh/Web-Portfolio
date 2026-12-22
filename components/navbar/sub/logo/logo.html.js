// components/navbar/sub/logo/logo.html.js
// ── SWAP THE LOGO HERE ──────────────────────────────────────────────────────
// Replace MARK below with any inline <svg> (or an <img> pointing at
// /assets/img/logo.svg). navbar.html.js, navbar.css and all 17 pages are
// untouched, because the navbar only ever calls Logo.html(). (R4)
// ────────────────────────────────────────────────────────────────────────────

import { html, raw } from '../../../../universal/dom.js';
import { SITE, href } from '../../../../universal/pages.js';
import { Tooltip } from '../../../tooltip/tooltip.html.js';

/** The mark's geometry — the single definition of the logo shape.
 *  Colourless (uses currentColor) so the navbar and the generated favicon
 *  share one source. build/render.js reads this to emit assets/favicon.svg,
 *  so the tab icon can never drift from the header logo. (R1) */
/* Concentric rings. Two strokes, two hues, no fill and no text, so it reads
   at 16px in a browser tab and never needs a wordmark to explain it.
   `currentColor` is the green; `--mark-2` is the pink. Both consumers fill
   those: logo.css for the page, render.js for the standalone favicon. */
export const MARK_GEOMETRY = `<circle cx="16" cy="16" r="13"
        stroke="currentColor" stroke-width="2.5"/>
  <circle cx="16" cy="16" r="6.25"
        stroke="var(--mark-2, currentColor)" stroke-width="2.5"/>`;

export const MARK_VIEWBOX = '0 0 32 32';

/* The aura lives HERE and not in MARK_GEOMETRY, so the generated favicon stays
   two static rings. An animated filter in a 16px tab icon would cost bytes to
   render something nobody can see. */
const MARK = `<svg class="logo__mark" viewBox="${MARK_VIEWBOX}" fill="none" aria-hidden="true">
  <g class="logo__aura">
    <circle cx="16" cy="16" r="9.6" stroke-width="3.4" stroke-linecap="round"
            stroke="var(--logo-aura-a)" stroke-dasharray="11 49"/>
    <circle cx="16" cy="16" r="9.6" stroke-width="3.4" stroke-linecap="round"
            stroke="var(--logo-aura-b)" stroke-dasharray="11 49" stroke-dashoffset="30"/>
  </g>
  ${MARK_GEOMETRY}
</svg>`;

/** @param {{current?:string}} p */
export const Logo = {
  html({ current } = {}) {
    const isHome = current === 'index';
    // Same hover label as the flag, via the shared component (D95). It repeats
    // what `aria-label` already says, so it is aria-hidden and exists only as
    // the sighted-mouse rendering of a name screen readers already get.
    return html`<a class="logo tooltip__host" href="${href('index')}"
   aria-label="${SITE.name}, home"${raw(isHome ? ' aria-current="page"' : '')}>
  ${raw(MARK)}
  <span class="logo__name">${SITE.name.split(' ')[0]}</span>
  ${raw(Tooltip.html({ text: 'Go to home' }))}
</a>`;
  },
};
