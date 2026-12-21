// components/navbar/sub/navdial/navdial.html.js
//
// Analog clock, shown below the calendar inside the same hover popover.
//
// Hands render pointing at 12 and are rotated by navdial.js; there is no
// build-time position, for the same reason the digital clock ships empty (D56).
// aria-hidden, because it repeats the time already printed in the bar.

/* Twelve Roman numerals, positioned by trigonometry rather than typed out as
   coordinates: twelve hand-written pairs is twelve chances to mistype one, and
   an off-centre numeral is invisible in review and obvious on screen.

   IV, not the IIII that traditional clockmakers use. IIII balances VIII visually
   on a large face; on an 8px glyph it just reads as an error.

   The numerals stay UPRIGHT rather than radiating outward. A true radial face
   puts VI upside down, which is fine at watch size and unreadable here. They
   also replace the tick marks entirely: with a numeral at every hour, a tick
   beside it is the same information twice (D92). */
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
const R_NUM = 37;

const NUMERALS = ROMAN.map((n, i) => {
  const a = (i * 30) * Math.PI / 180;
  const x = (50 + R_NUM * Math.sin(a)).toFixed(2);
  const y = (50 - R_NUM * Math.cos(a)).toFixed(2);
  return `<text class="navdial__num" x="${x}" y="${y}"
      text-anchor="middle" dominant-baseline="central">${n}</text>`;
}).join('');

export const NavDial = {
  html() {
    return `<svg class="navdial" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <circle class="navdial__face" cx="50" cy="50" r="46"/>
  <g class="navdial__nums">${NUMERALS}</g>
  ${/* Hand tips stop short of R_NUM so they never cross a numeral. */''}
  <line class="navdial__hand navdial__hour" x1="50" y1="50" x2="50" y2="31"/>
  <line class="navdial__hand navdial__min"  x1="50" y1="50" x2="50" y2="23"/>
  <line class="navdial__hand navdial__sec"  x1="50" y1="50" x2="50" y2="20"/>
  <circle class="navdial__pin" cx="50" cy="50" r="2.4"/>
</svg>`;
  },
};
