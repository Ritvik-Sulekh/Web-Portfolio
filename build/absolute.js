// build/absolute.js
//
// Build-time only. Lives here rather than in universal/pages.js because that
// module is bundled whole into the client — the packer does not tree-shake — so
// a helper only render.js calls was being served to every visitor (D96).
//
// Still reads SITE from the registry, so origin and base are declared once (R1).

import { SITE } from '../universal/pages.js';

/** Absolute URL. canonical tags, og:url and sitemap.xml only. */
export const absolute = slug => slug === 'index'
  ? `${SITE.origin}${SITE.base}/index.html`
  /* The deck viewer sits at the output ROOT (like index), not in pages/ —
     render.js writes slides.html there, so its canonical must match. */
  : slug === 'slides'
  ? `${SITE.origin}${SITE.base}/slides.html`
  : `${SITE.origin}${SITE.base}/pages/${slug}.html`;
