// components/tooltip/tooltip.html.js
//
// One hover label, used by the flag and the logo (D95). It became a component
// the moment a second element needed one: two copies of a positioned, animated
// label is exactly the duplication R1 exists to stop.
//
// aria-hidden, because the host element already carries the same words in an
// `aria-label` or its own text. A tooltip that repeats the accessible name is
// heard twice; one that replaces it disappears for anyone not using a mouse.
// The host owns the name; this is the sighted-mouse rendering of it.
//
// Put `tooltip__host` on the positioned parent. `align: 'end'` pins it to the
// right, for hosts sitting at the right edge of the bar.

import { esc } from '../../universal/dom.js';

/* `cls` adds a caller-owned modifier, for a host carrying more than one label
   and swapping between them — the theme toggle shows a different action per
   mode (D101). The tooltip keeps ownership of its look; the caller only decides
   which of its labels is live. */
export const Tooltip = {
  html({ text, align = 'start', cls = '' } = {}) {
    if (!text) return '';
    const mod = `${align === 'end' ? ' tooltip--end' : ''}${cls ? ` ${cls}` : ''}`;
    return `<span class="tooltip${mod}" aria-hidden="true">${esc(text)}</span>`;
  },
};
