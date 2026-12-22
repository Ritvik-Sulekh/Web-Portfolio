// universal/icons.categories.js — server-only category glyphs for card icon
// tiles. Deliberately NOT in icons.js: build/bundle.js packs that file whole
// into the client (no tree-shaking), so these paths would ship to the browser
// for nothing. Importing this module registers them for build-time rendering;
// the client bundle never imports it.

import { extendIcons, ICON_NAMES } from './icons.js';

const CATEGORY_STROKE = {
  doc:      '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/>',
  database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  wallet:   '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M16.5 14.5h2"/>',
  decision: '<circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v5m0 0-5 5m5-5 5 5"/>',
  compass:  '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3z"/>',
  cpu:      '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5v2.5M15 2.5v2.5M9 19v2.5M15 19v2.5M2.5 9H5M2.5 15H5M19 9h2.5M19 15h2.5"/>',
  shield:   '<path d="M12 3 5 6v5c0 4.4 2.9 7.9 7 9.5 4.1-1.6 7-5.1 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  loop:     '<path d="M4 12a8 8 0 0 1 13.6-5.7L20 8"/><path d="M20 3.5V8h-4.5"/><path d="M20 12a8 8 0 0 1-13.6 5.7L4 16"/><path d="M4 20.5V16h4.5"/>',
  layers:   '<path d="m12 3 9 4.8-9 4.8-9-4.8z"/><path d="m3 12.5 9 4.8 9-4.8"/><path d="m3 16.8 9 4.8 9-4.8"/>',
  users:    '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4"/><path d="M17.5 14.3A6 6 0 0 1 21 20"/>',
  chat:     '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20.5l1.6-4.4A8.5 8.5 0 1 1 21 11.5z"/>',
  award:    '<circle cx="12" cy="9" r="5"/><path d="m8.6 13.2-1.4 7.3 4.8-2.8 4.8 2.8-1.4-7.3"/>',
  chart:    '<path d="M4 20h16"/><path d="M7 20v-6"/><path d="M12 20V7"/><path d="M17 20v-9"/>',
  grid:     '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  send:     '<path d="M21 3 10.5 13.5"/><path d="M21 3 14.5 21l-4-7.5L3 9.5z"/>',
  box:      '<path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2z"/><path d="m4 7.2 8 4.3 8-4.3"/><path d="M12 11.5V21"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="m7.5 9.5 3 2.5-3 2.5"/><path d="M13 15h4"/>',
  code:     '<path d="m8.5 8-4.5 4 4.5 4"/><path d="m15.5 8 4.5 4-4.5 4"/><path d="m13.5 5-3 14"/>',
  palette:  '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2.2-.9 2.2-1.9 0-.7-.5-1.2-.5-1.8 0-.8.6-1.4 1.4-1.4h1.7A4.7 4.7 0 0 0 21 11.2C21 6.7 17 3 12 3z"/><circle cx="7.8" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="14.8" cy="7.7" r="1"/>',
};

extendIcons(CATEGORY_STROKE);

/** Every resolvable name, for build-time validation if a caller needs it. */
export const CATEGORY_ICON_NAMES = [
  ...ICON_NAMES,
  ...Object.keys(CATEGORY_STROKE),
];
