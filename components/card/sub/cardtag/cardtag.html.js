// components/card/sub/cardtag/cardtag.html.js

import { html, raw } from '../../../../universal/dom.js';

/** @param {{label:string, variant?:string}} p */
export const CardTag = {
  html({ label, variant = '' } = {}) {
    const cls = ['cardtag', variant && `cardtag--${variant}`].filter(Boolean).join(' ');
    return html`<span class="${raw(cls)}">${label}</span>`;
  },
};
