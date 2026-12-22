// components/navbar/navbar.js — scroll state + the mobile panel.
// Delegates all link, search and theme behaviour to its sub-components.

import { qs, on } from '../../universal/dom.js';
import { icon } from '../../universal/icons.js';
import { mount as mountNavLinks } from './sub/navlinks/navlinks.js';
import { mount as mountSearchBar } from './sub/searchbar/searchbar.js';
import { mount as mountThemeToggle } from './sub/themetoggle/themetoggle.js';
import { mount as mountNavClock } from './sub/navclock/navclock.js';

export function mount(root = document) {
  const nav = qs('.navbar', root);
  if (!nav) return () => {};

  const toggle = qs('.navbar__toggle', nav);
  const offs = [];

  // Scroll state — passive listener, one class flip, no layout read per frame.
  // Which box scrolls depends on the breakpoint: base.css pins the navbar and
  // footer and gives `main` its own scrollbar on desktop, and below 56rem
  // hands the scrolling back to the document. `window`'s listener alone would
  // never fire on desktop and `main`'s alone would never fire on a phone, so
  // both are attached and whichever one has moved decides the state.
  const main = qs('main');
  const onScroll = () => {
    if (Math.max(main?.scrollTop ?? 0, window.scrollY) > 8) nav.setAttribute('data-scrolled', '');
    else nav.removeAttribute('data-scrolled');
  };
  onScroll();
  for (const scroller of [main, window]) {
    if (scroller) offs.push(on(scroller, 'scroll', onScroll, { passive: true }));
  }

  // Mobile panel
  const setOpen = open => {
    nav.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = icon(open ? 'close' : 'menu');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };

  offs.push(on(toggle, 'click', () => setOpen(!nav.hasAttribute('data-open'))));
  offs.push(on(document, 'keydown', e => {
    if (e.key === 'Escape' && nav.hasAttribute('data-open')) { setOpen(false); toggle.focus(); }
  }));
  offs.push(on(nav, 'click', e => {
    if (e.target.closest('.navbar__nav a')) setOpen(false);
  }));
  offs.push(on(matchMedia('(min-width: 56.0625rem)'), 'change', e => {
    if (e.matches) setOpen(false);
  }));

  const subs = [mountNavLinks(nav), mountSearchBar(nav), mountThemeToggle(nav), mountNavClock(nav)];

  return () => { offs.forEach(o => o()); subs.forEach(u => u?.()); };
}
