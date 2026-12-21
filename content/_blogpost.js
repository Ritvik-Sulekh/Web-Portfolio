// content/_blogpost.js. ONE post layout, four data files (R1).
// Adding a fifth post is a data file plus a registry line, never a layout copy.
// Same contract as _casestudy.js.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { Button } from '../components/button/button.html.js';
import { href } from '../universal/pages.js';
import { BlogImage } from '../components/blogimage/blogimage.html.js';
import { esc } from '../universal/dom.js';

/**
 * @param {{page:object, date:string, read:string, lead:string,
 *          body:string, next:{slug:string,label:string}}} d
 */
export const blogPost = d => `
${Hero.html({
  variant: 'page',
  eyebrow: `Blog · ${d.date} · ${d.read} read`,
  title: d.page.title,
  lead: d.lead,
})}

${BlogImage.html(d.page) ? Section.html({ variant: 'tight', body: BlogImage.html(d.page) }) : ''}

${Section.html({
  variant: 'narrow flush',
  body: Prose.html({ body: d.body }),
})}

${/* The button label is a short, fixed verb, never the post title (D101):
      `.btn` is `white-space: nowrap` by design (one line, no ragged wrap), so
      a long title AS the label doesn't wrap on a narrow screen either — it
      just pushes the button past the viewport, invisibly, since it sits
      inside the site-wide overflow-x:clip guard. The title is plain text
      instead, which wraps like any other paragraph. */''}
${Section.html({
  variant: 'surface ruled tight',
  body: `<div class="l-split">
  <div class="u-measure">
    <p class="u-eyebrow">Next post</p>
    <p class="u-lead">${esc(d.next.label)}</p>
  </div>
  ${Button.html({ label: 'Continue', href: href(d.next.slug), variant: 'primary', icon: 'arrow' })}
</div>`,
})}
`;
