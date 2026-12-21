// components/section/sub/sectionhead/sectionhead.html.js

import { html, raw } from '../../../../universal/dom.js';

/** @param {{eyebrow?:string,title?:string,lead?:string,level?:2|3,
 *           action?:string,variant?:string}} p */
export const SectionHead = {
  html(p = {}) {
    const { eyebrow, title, lead, level = 2, action, variant = '' } = p;
    const cls = ['sectionhead', variant && `sectionhead--${variant}`].filter(Boolean).join(' ');
    const H = `h${level}`;

    return html`<div class="${raw(cls)}">
  <div class="sectionhead__text">
    ${eyebrow ? raw(`<p class="u-eyebrow">${eyebrow}</p>`) : ''}
    ${title ? raw(`<${H} class="sectionhead__title">${title}</${H}>`) : ''}
    ${lead ? raw(`<p class="sectionhead__lead">${lead}</p>`) : ''}
  </div>
  ${action ? raw(`<div class="sectionhead__action">${action}</div>`) : ''}
</div>`;
  },
};
