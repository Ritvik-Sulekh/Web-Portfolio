// universal/icons.js — inline SVG geometry, keyed. Replaces an icon font
// (50–200 KB) with ~1.5 KB of path data that ships only when referenced.
// `fill: true` marks a brand glyph; everything else is a 24px stroke icon.

const STROKE = {
  search:  '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  sun:     '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon:    '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  arrow:   '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mail:    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  download:'<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  close:   '<path d="M6 6l12 12M18 6L6 18"/>',
  menu:    '<path d="M3 6h18M3 12h18M3 18h18"/>',
  pin:     '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',

  spark:   '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/>',
};

const FILL = {

  linkedin:'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z',

};

/* Server-only glyphs register here at build time (icons.categories.js).
   This file is packed whole into the client — the packer does not
   tree-shake — so anything added directly to STROKE would ship to the
   browser for nothing. The client never imports the registrar. */
const EXTRA = {};
export const extendIcons = map => Object.assign(EXTRA, map);

/**
 * @param {string} name  key from STROKE, FILL, or a registered EXTRA map
 * @param {{size?:number|string, cls?:string, label?:string}} o
 *   label omitted -> aria-hidden (decorative, the default and usually correct)
 */
export function icon(name, o = {}) {
  const { size = '1em', cls = '', label } = o;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  const common = `width="${size}" height="${size}" viewBox="0 0 24 24" class="icon ${cls}" ${a11y}`;

  if (FILL[name]) return `<svg ${common} fill="currentColor"><path d="${FILL[name]}"/></svg>`;

  const body = STROKE[name] || EXTRA[name];
  if (!body) throw new Error(`icon: unknown "${name}"`);
  return `<svg ${common} fill="none" stroke="currentColor" stroke-width="1.75" ` +
         `stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

export const ICON_NAMES = [...Object.keys(STROKE), ...Object.keys(FILL)];
