// components/bizcard/bizcard.html.js
//
// A compact, shareable summary card. Every field is SITE data (R1) — never a
// second, differently-worded copy of the name, role, phone or email that the
// rest of the site already states.
//
// `logoSrc` is the one field NOT read from SITE: the centre mark is meant to
// become a real image later (dropped into assets/), so the caller does the
// same build-time existence check index.page.js already does for the avatar
// photo and passes a path only once the file is really there. Until then the
// slot renders empty on purpose — reserving its space, not a placeholder
// graphic — rather than falling back to some other mark that would need
// swapping out again later.

import { esc } from '../../universal/dom.js';
import { SITE } from '../../universal/pages.js';

export const BizCard = {
  /** @param {{logoSrc?:string}} p */
  html({ logoSrc } = {}) {
    const linkedin = SITE.socials.find(s => s.icon === 'linkedin')?.href;

    return `<div class="bizcard">
  <div class="bizcard__inner">
    <div class="bizcard__top">
      <p class="bizcard__name">${esc(SITE.name)}</p>
      <p class="bizcard__role">${esc(SITE.role)}</p>
    </div>

    <div class="bizcard__logo">${logoSrc
      ? `<img src="${esc(logoSrc)}" alt="" width="72" height="72">`
      : ''}</div>

    <p class="bizcard__tagline">${esc(SITE.ctaText)}</p>

    <div class="bizcard__bottom">
      <p><a href="mailto:${esc(SITE.email)}">Email</a></p>
      ${linkedin ? `<p><a href="${esc(linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>` : ''}
      <p class="bizcard__location">Amdavad, India</p>
    </div>
  </div>
</div>`;
  },
};