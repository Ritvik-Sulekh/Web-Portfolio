// components/navbar/sub/themetoggle/themetoggle.html.js

import { icon } from '../../../../universal/icons.js';
import { Tooltip } from '../../../tooltip/tooltip.html.js';

/* Two labels, one per mode, swapped by the same CSS that swaps the glyphs
   (D101). The icon shows the mode you are IN (D94), so the label has to say
   what a click DOES — otherwise the button states the obvious and explains
   nothing.

   The native `title` attribute is gone: it duplicated this in a slower,
   unstyleable box, and two tooltips on one control is a bug, not a fallback.
   `aria-label` still carries the accessible name, so nothing is lost when the
   styled label cannot be seen. */

export const ThemeToggle = {
  html() {
    return `<button class="themetoggle tooltip__host" type="button"
        aria-label="Switch colour theme" aria-pressed="false">
  <span class="themetoggle__thumb">
    ${icon('sun',  { size: '.8em',  cls: 'themetoggle__sun'  })}
    ${icon('moon', { size: '.72em', cls: 'themetoggle__moon' })}
  </span>
  ${Tooltip.html({ text: 'Switch to dark',  cls: 'themetoggle__tip--dark' })}
  ${Tooltip.html({ text: 'Switch to light', cls: 'themetoggle__tip--light' })}
</button>`;
  },
};
