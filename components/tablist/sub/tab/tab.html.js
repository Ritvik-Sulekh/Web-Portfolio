// components/tablist/sub/tab/tab.html.js

import { html, raw } from '../../../../universal/dom.js';

/** @param {{id:string, group:string, label:string, count?:number, selected?:boolean}} p */
export const Tab = {
  html({ id, group, label, count, selected = false } = {}) {
    return html`<button class="tab" type="button" role="tab"
        id="${raw(`${group}-tab-${id}`)}"
        aria-controls="${raw(`${group}-panel-${id}`)}"
        aria-selected="${raw(String(selected))}"
        tabindex="${raw(selected ? '0' : '-1')}">
  <span>${label}</span>${count != null ? raw(`<span class="tab__count">${count}</span>`) : ''}
</button>`;
  },
};
