// components/button/button.html.js — markup + ARIA only. No styles, no logic.

import { html, raw, esc } from '../../universal/dom.js';
import { icon } from '../../universal/icons.js';

/**
 * @param {{label:string, href?:string, variant?:string, size?:string,
 *          icon?:string, iconStart?:string, external?:boolean,
 *          block?:boolean, copy?:string, download?:boolean, attrs?:string}} p
 */
export const Button = {
  html(p = {}) {
    const {
      label, href, variant = '', size = '', icon: iconEnd, iconStart,
      external = false, block = false, copy = '', download = false, attrs = '',
      type = 'button', cls: extraCls = '',
    } = p;

    const cls = ['btn',
      variant && `btn--${variant}`,
      size && `btn--${size}`,
      block && 'btn--block',
      extraCls,
    ].filter(Boolean).join(' ');

    const inner = html`${iconStart ? raw(icon(iconStart)) : ''}<span>${label}</span>${iconEnd ? raw(icon(iconEnd)) : ''}`;

    if (href) {
      const rel = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const dl  = download ? ' download' : '';
      return `<a class="${cls}" href="${esc(href)}"${rel}${dl} ${attrs}>${inner}</a>`;
    }

    const data = copy ? ` data-copy="${esc(copy)}"` : '';
    return `<button class="${cls}" type="${esc(type)}"${data} ${attrs}>${inner}</button>`;
  },
};
