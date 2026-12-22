// components/hero/sub/ctagroup/ctagroup.html.js

import { Button } from '../../../button/button.html.js';

/** @param {{ctas:object[], variant?:string}} p — each cta is Button.html props */
export const CtaGroup = {
  html({ ctas = [], variant = '' } = {}) {
    const cls = ['ctagroup', variant && `ctagroup--${variant}`].filter(Boolean).join(' ');
    return `<div class="${cls}">${ctas.map(c => Button.html(c)).join('')}</div>`;
  },
};
