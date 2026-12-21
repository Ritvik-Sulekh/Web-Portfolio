// components/navbar/sub/navcal/navcal.html.js
//
// Shell only. The month is drawn by navcal.js from the visitor's clock: a
// build-time month would be wrong for anyone visiting in a later month (D57).
//
// aria-hidden, and the arrows are tabindex="-1", because this shows no
// information the clock beside it does not already give. It is a flourish, so
// it stays out of the tab order and out of the accessibility tree rather than
// adding two focus stops that lead nowhere.

import { NavDial } from '../navdial/navdial.html.js';

export const NavCal = {
  html() {
    return `<div class="navcal" aria-hidden="true">
  <div class="navcal__head">
    <button class="navcal__nav" type="button" tabindex="-1" data-step="-1">&#8249;</button>
    <span class="navcal__month"></span>
    <button class="navcal__nav" type="button" tabindex="-1" data-step="1">&#8250;</button>
  </div>
  <div class="navcal__dow"></div>
  <div class="navcal__grid"></div>
  ${NavDial.html()}
</div>`;
  },
};
