// components/footer/footer.html.js

import { FooterLinks } from './sub/footerlinks/footerlinks.html.js';
import { FooterMeta } from './sub/footermeta/footermeta.html.js';

/**
 * One row: the meta line on the left, social icons on the right (D90).
 *
 * Swapped in the MARKUP rather than with CSS `order`, so reading order, tab
 * order and visual order stay the same thing. Reversing them visually while
 * leaving the DOM alone is the version of this change that quietly breaks
 * keyboard and screen-reader users.
 *
 * The page index is in the NAVBAR, which lists every page in its dropdowns.
 * A footer directory repeated that index a second time on the same screen, so
 * it was removed and the `directory` component deleted (R8).
 *
 * @param {{current?:string}} p
 */
export const Footer = {
  html({ current } = {}) {
    return `<footer class="footer">
  <div class="footer__inner">
    ${FooterMeta.html()}
    ${FooterLinks.html({ current })}
  </div>
</footer>`;
  },
};
