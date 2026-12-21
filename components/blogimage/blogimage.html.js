// components/blogimage/blogimage.html.js
//
// The lead image on a blog post, served from Drive. It earns a folder rather
// than a utility class in base.css because base.css sits at 4.9 of its 5 KB
// ceiling and this needs its own tokens (R8).
//
// width/height are stated so the text below does not jump when the image lands,
// and `loading="lazy"` is deliberately absent: this sits above the fold, where
// lazy loading delays the largest paint instead of helping it.

import { esc } from '../../universal/dom.js';
import { BLOG_IMAGES, driveImage } from '../../universal/docs.js';

export const BlogImage = {
  /** @param {{slug:string, title:string}} page */
  html(page) {
    const id = BLOG_IMAGES[page.slug];
    if (!id) return '';
    return `<figure class="blogimage">
  <img class="blogimage__img" src="${esc(driveImage(id, 1600))}" alt="${esc(page.title)}"
       width="1600" height="600" decoding="async" fetchpriority="high">
</figure>`;
  },
};
