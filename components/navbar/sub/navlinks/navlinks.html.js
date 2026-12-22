// components/navbar/sub/navlinks/navlinks.html.js
// Reads PAGES (R5). Adding a page to the registry adds it to the nav here with
// no edit to this file.

import { esc } from '../../../../universal/dom.js';
import { icon } from '../../../../universal/icons.js';
import { PAGES, SECTIONS, href, pageIcon } from '../../../../universal/pages.js';

/** @param {{current?:string, variant?:string}} p */
export const NavLinks = {
  html({ current, variant = '' } = {}) {
    const cls = ['navlinks', variant && `navlinks--${variant}`].filter(Boolean).join(' ');
    const idFor = s => `navmenu-${s.toLowerCase().replace(/\W+/g, '')}`;

    const groups = SECTIONS.map(section => {
      // nav:false pages stay real and stay searchable, they just are not
      // listed. The three case studies route through Projects instead (D45).
      const items = PAGES.filter(p => p.section === section && p.nav !== false);
      const id = idFor(section);

      const links = items.map(p => {
        const cur = p.slug === current ? ' aria-current="page"' : '';
        // Emoji is decorative; the title already names the page for a screen reader.
        const ic = pageIcon(p);
      const badge = ic ? `<span class="navlinks__emoji" aria-hidden="true">${ic}</span>` : '';
        // Title only, same reason as the directory (D44).
        return `<li><a class="navlinks__item" href="${href(p.slug)}"${cur}>${badge}${p.title}</a></li>`;
      }).join('');

      return `<li class="navlinks__group">
  <button class="navlinks__trigger" type="button"
          aria-expanded="false" aria-controls="${id}">
    ${section}${icon('arrow', { size: '.85em', cls: 'navlinks__chev' })}
  </button>
  <ul class="navlinks__menu" id="${id}">${links}</ul>
</li>`;
    }).join('');

    // Pages with no section render as flat links, so a two-item dropdown is
    // never created. Grouping fewer than three items adds a click, not order.
    const flat = PAGES.filter(p => !p.section && p.nav !== false).map(p => {
      const cur = p.slug === current ? ' aria-current="page"' : '';
      const ic = pageIcon(p);
      const badge = ic ? `<span class="navlinks__emoji" aria-hidden="true">${ic}</span>` : '';
      return `<li class="navlinks__flat">
  <a class="navlinks__trigger" href="${href(p.slug)}"${cur}>${badge}${p.title}</a>
</li>`;
    }).join('');

    return `<nav class="${cls}" aria-label="Main">
  <ul class="navlinks__list">${groups}${flat}</ul>
</nav>`;
  },
};
