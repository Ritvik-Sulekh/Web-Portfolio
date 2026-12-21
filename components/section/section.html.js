// components/section/section.html.js

import { esc } from '../../universal/dom.js';
import { SectionHead } from './sub/sectionhead/sectionhead.html.js';

/**
 * @param {{body:string, id?:string, variant?:string, reveal?:boolean,
 *          eyebrow?:string, title?:string, lead?:string, level?:2|3,
 *          action?:string}} p
 */
export const Section = {
  html(p = {}) {
    const { body, id = '', variant = '', reveal = true,
            eyebrow, title, lead, level = 2, action } = p;

    const cls = ['section',
      ...String(variant).split(' ').filter(Boolean).map(v => `section--${v}`),
    ].join(' ');

    const head = title || eyebrow || lead
      ? SectionHead.html({ eyebrow, title, lead, level, action })
      : '';

    return `<section class="${cls}"${id ? ` id="${esc(id)}"` : ''}>
  <div class="section__inner">
    ${head}
    ${body ?? ''}
  </div>
</section>`;
  },
};
