// components/tablist/sub/tabpanel/tabpanel.html.js

import { esc } from '../../../../universal/dom.js';

/** @param {{id:string, group:string, body:string, hidden?:boolean}} p */
export const TabPanel = {
  html({ id, group, body = '', hidden = false } = {}) {
    return `<div class="tabpanel" role="tabpanel" tabindex="0"
     id="${esc(`${group}-panel-${id}`)}"
     aria-labelledby="${esc(`${group}-tab-${id}`)}"${hidden ? ' hidden' : ''}>
  ${body}
</div>`;
  },
};
