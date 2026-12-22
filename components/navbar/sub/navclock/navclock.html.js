// components/navbar/sub/navclock/navclock.html.js
//
// The <time> renders EMPTY on purpose. A build-time timestamp would be stale
// the moment the page is served, so the value is filled by navclock.js from the
// visitor's own clock. `:empty` hides it, which means no gap when JS is off.
//
// The clock is also the anchor for the calendar (D57): the wrapper is what the
// pointer hovers, so the popover stays open while the cursor travels into it.

import { NavCal } from '../navcal/navcal.html.js';

/* The flag moved out to `navbar/sub/navflag/` (D93): it needed its own hover
   state for the tooltip, and while it was in here, hovering it also opened the
   calendar, which then covered the tooltip. */

export const NavClock = {
  html() {
    return `<div class="navclock">
  <time class="navclock__now" aria-hidden="true"></time>
  ${NavCal.html()}
</div>`;
  },
};
