// components/tenure/tenure.html.js

import { esc } from '../../universal/dom.js';
import { totalMonths, formatMonths } from '../../universal/tenure.js';

/**
 * A "total experience" stat that sits at the top of a section. The spans are
 * embedded as JSON so the client can recompute the figure against the viewer's
 * clock (an ongoing role keeps growing); the build prints the same value as the
 * no-JS fallback, so the block is never empty.
 *
 * @param {{label?:string, spans:Array<{from:string,to?:string}>, note?:string}} p
 */
export const Tenure = {
  html({ label = 'Total experience', spans = [], note = '' } = {}) {
    const fallback = formatMonths(totalMonths(spans));  // computed at build time
    const data = esc(JSON.stringify(spans));

    return `<div class="tenure" data-tenure="${data}">
  <span class="tenure__label">${esc(label)}</span>
  <span class="tenure__value" data-tenure-value>${fallback}</span>
  ${note ? `<span class="tenure__note">${esc(note)}</span>` : ''}
</div>`;
  },
};
