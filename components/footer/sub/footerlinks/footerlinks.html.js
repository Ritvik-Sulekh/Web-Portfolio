// components/footer/sub/footerlinks/footerlinks.html.js
//
// Social icons only, no labels and no heading (D46). The icon plus an
// accessible name is the whole content; "ELSEWHERE / GitHub / LinkedIn /
// Email" spelled out was three words doing one icon's job.

import { esc } from '../../../../universal/dom.js';
import { icon } from '../../../../universal/icons.js';
import { SITE } from '../../../../universal/pages.js';

export const FooterLinks = {
  html() {
    const links = SITE.socials.map(s => {
      const ext = s.href.startsWith('http') ? ' target="_blank"' : '';
      return `<li>
    <a class="footerlinks__icon" href="${esc(s.href)}" rel="me noopener"${ext}
       aria-label="${esc(s.label)}" title="${esc(s.label)}">
      ${icon(s.icon, { size: '1.15em' })}
    </a></li>`;
    }).join('');

    return `<nav class="footerlinks" aria-label="Elsewhere">
  <ul class="footerlinks__list">${links}</ul>
</nav>`;
  },
};
