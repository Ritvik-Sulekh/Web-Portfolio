// components/navbar/sub/navclock/navclock.js
//
// The visitor's local date and time, in their locale. Ticks on the minute
// boundary rather than every N seconds, so the displayed minute is never late.

import { qs } from '../../../../universal/dom.js';
import { mount as mountCal } from '../navcal/navcal.js';

const FMT = { weekday: 'short', day: 'numeric', month: 'short',
              hour: '2-digit', minute: '2-digit' };

export function mount(root = document) {
  const el = qs('.navclock__now', root);
  if (!el) return () => {};

  const offCal = mountCal(root);

  let timer;
  const tick = () => {
    const now = new Date();
    el.textContent = now.toLocaleString(undefined, FMT);
    el.dateTime = now.toISOString();
    // Re-align each time: an interval drifts, and a wrong minute is the only
    // way a clock can be wrong.
    timer = setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()));
  };
  tick();

  return () => { clearTimeout(timer); offCal(); };
}
