// src/site.js — the single client entry point.
// Only components that actually own behaviour are imported; the rest are pure
// CSS and ship no JavaScript at all.

import { mount as mountNavbar } from '../components/navbar/navbar.js';
import { mount as mountButton } from '../components/button/button.js';
import { mount as mountTabList } from '../components/tablist/tablist.js';
import { mount as mountDocFinder } from '../components/docfinder/docfinder.js';
import { mount as mountGlobe } from '../components/globe/globe.js';
import { mount as mountTenure } from '../components/tenure/tenure.js';
import { mount as mountPeekabooMaid } from '../components/peekaboo-maid/peekaboo-maid.js';
import { mountPanel } from '../components/panel/panel.js';
import { mount as mountViewer } from '../components/viewer/viewer.js';
import { readQuery, locate } from '../universal/deeplink.js';

// contactform was removed with the Contact page (D62). It shipped in every
// page's JS while being reachable from none of them, which is exactly the dead
// weight R8 exists to catch. Files are retired, not deleted, under
// portfolio-content-backup-2026-09-07/retired-components/.

const unmounts = [
  mountNavbar(),
  mountButton(),
  mountTabList(),
  mountDocFinder(),
  mountGlobe(),
  mountTenure(),
  mountPeekabooMaid(),
  mountPanel(),
  mountViewer(),
];

// A `#q=<term>` arrives with the navigation from the navbar search (see
// universal/deeplink.js): locate the word in the rendered text, open whatever
// hides it, and wash the card it sits in. Finder pages handle their own
// fragment inside docfinder.js instead, because only there can the term also
// filter the list down to the matching cards.
const deepTerm = readQuery();
if (deepTerm && !document.querySelector('.docfinder')) locate(deepTerm);

// Prefetch on hover: makes cross-page navigation feel instant for ~0 cost.
// The browser already has the CSS/JS cached, so this is one small HTML fetch.
const seen = new Set();
addEventListener('pointerover', e => {
  const a = e.target.closest?.('a[href$=".html"], a[href="/"]');
  if (!a || a.origin !== location.origin || seen.has(a.href)) return;
  seen.add(a.href);
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = a.href;
  document.head.append(link);
}, { passive: true });

// Disable right-click context menu site-wide to deter casual image saving.
// NOTE: this is a deterrent only, not real protection — anyone can bypass it
// via DevTools, disabling JavaScript, or taking a screenshot.
addEventListener('contextmenu', e => e.preventDefault());

// And block dragging images out of the page (the CSS -webkit-user-drag is
// WebKit/Blink only, so this event guard is the real barrier everywhere else).
addEventListener('dragstart', e => { if (e.target.closest?.('img')) e.preventDefault(); });

addEventListener('pagehide', () => unmounts.forEach(u => u?.()));
