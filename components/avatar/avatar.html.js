// components/avatar/avatar.html.js
//
// Circular profile picture, with an initials fallback (D97).
//
// R6 bans raster images, and this is the deliberate exception: a headshot is
// content on a portfolio, not decoration standing in for it. The rule exists to
// stop 500 KB of hero photography, not to stop one face.
//
// `src` is passed in only when the file actually exists — index.page.js checks
// at build time. Without that check a missing file ships as a broken-image icon
// on the home page, which is the worst first impression the site can make, and
// CSS cannot detect it to hide it. Same principle as the unset Drive documents
// (D77): degrade to something honest, never to something visibly broken.

import { esc } from '../../universal/dom.js';

/** "Ritvik Sulekh" -> "RS". Two letters max; one for a single-word name. */
const initialsOf = name => name.trim().split(/\s+/).slice(0, 2)
  .map(w => w[0]?.toUpperCase() ?? '').join('');

/** @param {{src?:string, name:string, size?:string}} p */
export const Avatar = {
  html({ src, name, alt } = {}) {
    if (src) {
      // width/height stated so the text beside it does not jump when it loads.
      // Not lazy: it is above the fold, where lazy loading delays the paint.
      return `<img class="avatar avatar--photo" src="${esc(src)}"
    alt="${esc(alt ?? name)}" width="112" height="112" decoding="async" fetchpriority="high">`;
    }
    // aria-hidden: the name is already the <h1> right beside it, so announcing
    // "RS" as well is noise rather than information.
    return `<span class="avatar avatar--initials" aria-hidden="true">${esc(initialsOf(name))}</span>`;
  },
};
