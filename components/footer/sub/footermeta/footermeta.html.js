// components/footer/sub/footermeta/footermeta.html.js
// Year is fixed at 2021 (owner's choice, kept in the copy, not stamped).

import { html, raw } from '../../../../universal/dom.js';
import { SITE } from '../../../../universal/pages.js';

/** @param {{status?:string}} p */
export const FooterMeta = {
  html({ status = 'Available for new work' } = {}) {
    return html`<div class="footermeta">
  <span>This is an Open-Source Website (Open For All) by Ritvik Sulekh · © Ritvik Sulekh All Rights Reserved 2021 · Note: structure &amp; design are open to reuse, all content &amp; achievements are Ritvik Sulekh's only, not to duplicate without his permission or behind the scenes · ${SITE.location.replace('Remote or Onsite', '(Remote or Onsite)')}</span>
  <span class="footermeta__status">
    ${raw('<span class="footermeta__sep" aria-hidden="true">·</span><span class="footermeta__dot" aria-hidden="true"></span>')}${status}
  </span>
</div>`;
  },
};
