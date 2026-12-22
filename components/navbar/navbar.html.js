// components/navbar/navbar.html.js
// The navbar composes its sub-components and never reaches inside them (R4).

import { icon } from '../../universal/icons.js';
import { Logo } from './sub/logo/logo.html.js';
import { NavLinks } from './sub/navlinks/navlinks.html.js';
import { SearchBar } from './sub/searchbar/searchbar.html.js';
import { ThemeToggle } from './sub/themetoggle/themetoggle.html.js';
import { NavClock } from './sub/navclock/navclock.html.js';
import { NavFlag } from './sub/navflag/navflag.html.js';

/** @param {{current:string}} p — current page slug, for aria-current */
export const Navbar = {
  html({ current } = {}) {
    // ONE nav element, not two (D42). It was rendered twice, dropdowns for
    // desktop and a stacked copy for the mobile panel, which put 32 link
    // entries in every page and gave screen readers two "Main" navigations.
    // CSS now turns the same markup into the mobile panel below 56rem.
    return `<header class="navbar">
  <div class="navbar__inner">
    ${/* Order, left to right: logo, theme toggle beside it, then the spacer,
          then search, the menus, and the clock hard right (D58). One nav
          element that becomes the dropdown panel below 56rem; no CTA button,
          because "Contact" is already a menu item (D47). */''}
    ${Logo.html({ current })}
    ${ThemeToggle.html()}
    <div class="navbar__spacer"></div>
    <div class="navbar__actions">
      ${SearchBar.html()}
    </div>
    <div class="navbar__nav" id="nav-panel">${NavLinks.html({ current })}</div>
    ${NavClock.html()}
    ${NavFlag.html()}
    <button class="btn btn--quiet btn--icon navbar__toggle" type="button"
            aria-expanded="false" aria-controls="nav-panel" aria-label="Menu">
      ${icon('menu')}
    </button>
  </div>
</header>`;
  },
};
