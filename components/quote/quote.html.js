// components/quote/quote.html.js

import { QuoteAttrib } from './sub/quoteattrib/quoteattrib.html.js';

/** @param {{body:string, name?:string, role?:string, org?:string,
 *           initials?:string, variant?:string}} p */
export const Quote = {
  html({ body, name, role, org, initials, variant = '' } = {}) {
    const cls = ['quote',
      ...String(variant).split(' ').filter(Boolean).map(v => `quote--${v}`),
    ].join(' ');

    return `<figure class="${cls}">
  <blockquote class="quote__body">${body}</blockquote>
  ${name ? QuoteAttrib.html({ name, role, org, initials }) : ''}
</figure>`;
  },
};
