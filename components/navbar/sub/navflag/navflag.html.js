// components/navbar/sub/navflag/navflag.html.js
//
// Indian flag with a hover label, at the right end of the bar.
//
// It lives OUTSIDE `.navclock` on purpose (D93). While it was inside, hovering
// the flag also opened the calendar popover, which then covered the very label
// the hover was meant to reveal. Two hover targets in one element cannot both
// own the space beneath them.
//
// Drawn rather than fetched: R6 bans raster images, and the emoji flag is not
// usable because Windows ships no flag glyphs and renders 🇮🇳 as the letters
// "IN".
//
// The four colours are FIXED BY THE FLAG CODE OF INDIA and are deliberately not
// tokens (D87). A flag whose colours follow the theme is simply a wrong flag.
// The hairline around it and the tooltip ARE themed, in navflag.css.
//
// Circular crop: bands are equal thirds, and the chakra's diameter matches the
// white band's height, which is the proportion that makes it read as a wheel
// rather than a dot. 12 spokes, not the true 24, which merge at this size.
//
// role="img" + aria-label, so a screen reader gets "Bharat" without needing the
// hover. No tabindex: it does nothing when activated, and a focus stop that
// leads nowhere is noise (same call as the calendar arrows, D57).

const DIAL = `<svg class="navflag__svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs><clipPath id="navflag-clip"><circle cx="12" cy="12" r="12"/></clipPath></defs>
      <g clip-path="url(#navflag-clip)">
        <rect width="24" height="8" fill="#FF9933"/>
        <rect y="8" width="24" height="8" fill="#FFFFFF"/>
        <rect y="16" width="24" height="8" fill="#138808"/>
      </g>
      <g stroke="#000080" fill="none">
        <circle cx="12" cy="12" r="3.9" stroke-width=".85"/>
        <g stroke-width=".5">
          <path d="M8.1 12h7.8M12 8.1v7.8"/>
          <path d="M8.62 10.05l6.76 3.9M8.62 13.95l6.76-3.9"/>
          <path d="M10.05 8.62l3.9 6.76M13.95 8.62l-3.9 6.76"/>
        </g>
      </g>
      <circle cx="12" cy="12" r=".75" fill="#000080"/>
    </svg>`;

import { Tooltip } from '../../../tooltip/tooltip.html.js';

export const NavFlag = {
  // The country's own name, as the user asked for it (2026-12-18): one default
  // feeds both the aria-label and the hover tooltip, so they cannot drift.
  html({ label = 'Bharat' } = {}) {
    return `<span class="navflag tooltip__host" role="img" aria-label="${label}">
    ${DIAL}
    ${Tooltip.html({ text: label, align: 'end' })}
  </span>`;
  },
};
