// components/blogproofs/blogproofs.html.js
//
// A vertical stack of proof images for a blog post: each photo sits in a
// card-chrome frame (radius-4, hairline, soft shadow) that holds its shape
// before the photo arrives, with an optional "Official Website Link" button
// under the photo that carries a `link`. Drive IDs are pasted into
// universal/docs.js (BLOG_PROOFS) when available; until then the frame
// shows a placeholder. Styles live in blogproofs.css.

import { esc } from '../../universal/dom.js';
import { BLOG_PROOFS, driveImage } from '../../universal/docs.js';
import { asset } from '../../universal/pages.js';
import { Button } from '../button/button.html.js';

/**
 * @param {{slug:string, title:string }} page
 */
export const BlogProofs = {
  html(page) {
    const entries = BLOG_PROOFS[page.slug];
    if (!entries || !entries.length) return '';

    const cells = entries.map((e, i) => {
      // String entries keep the old 3:2 default; { id, w, h } entries size the
      // frame to the photo's real ratio, so a wide shot shows whole instead of
      // losing both sides to object-fit: cover.
      const { file, id, w, h, link } = typeof e === 'string' ? { id: e, w: 1200, h: 800 } : { w: 1200, h: 800, ...e };
      // Local file first (self-hosted, A2); the Drive id form stays as fallback.
      const src = file ? asset(file) : (id === 'PASTE_DRIVE_FILE_ID' ? null : driveImage(id, 1200));
      const label = `${page.title} - proof ${i + 1}`;
      // Eager on purpose: the owner's rule is "when the page loads, the image
      // must load properly" — no lazy flag, so the proof fetches with the
      // page and can never sit empty below the fold.
      const img = src
        ? `<img src="${esc(src)}" alt="${esc(label)}" width="${w}" height="${h}" decoding="async" class="blogproofs__img">`
        : `<div class="blogproofs__ph"><span>Image ${i + 1}</span><small>Drive link coming soon</small></div>`;
      const figure = `<figure class="blogproofs__frame" style="aspect-ratio:${w}/${h}">${img}</figure>`;
      const button = link
        ? `<div class="blogproofs__action">${Button.html({ label: 'Official Website Link', href: link, variant: 'primary', external: true, icon: 'arrow' })}</div>`
        : '';
      return `<div class="blogproofs__item">${figure}${button}</div>`;
    }).join('');

    return `<div class="blogproofs">${cells}</div>`;
  },
};
