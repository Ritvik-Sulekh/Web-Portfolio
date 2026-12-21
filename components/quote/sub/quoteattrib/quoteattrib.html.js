// components/quote/sub/quoteattrib/quoteattrib.html.js

import { html, raw } from '../../../../universal/dom.js';

const initialsOf = name =>
  name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();

/** @param {{name:string, role?:string, org?:string, initials?:string}} p */
export const QuoteAttrib = {
  html({ name, role, org, initials } = {}) {
    const sub = [role, org].filter(Boolean).join(', ');
    return html`<figcaption class="quoteattrib">
  <span class="quoteattrib__avatar" aria-hidden="true">${initials ?? initialsOf(name)}</span>
  <span class="quoteattrib__text">
    <span class="quoteattrib__name">${name}</span>
    ${sub ? raw(`<span class="quoteattrib__role">${sub}</span>`) : ''}
  </span>
</figcaption>`;
  },
};
