// content/publications.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { SITE, bySlug } from '../universal/pages.js';

const page = bySlug.publications;

const WORKS = [
  { title: 'Something is cooking up',
    eyebrow: 'In progress', meta: '', tags: ['First author', 'Observational'],
    desc: 'Full title shared once published. An upcoming paper.' },
];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Publications',
  title: 'Publications',
  lead: 'One paper in progress.',
})}

${/* These have no file link by design — copies are on request — so the cards
      render unlinked and DocFinder does not label them as pending (D85). */''}
${Section.html({
  variant: 'tight',
  body: DocFinder.html({ id: 'pubs', docs: WORKS, variant: 'row', label: 'Filter publications', noun: 'items' }),
})}

${Section.html({
  variant: 'surface ruled narrow',
  eyebrow: 'Status',
  title: 'Work in progress',
  body: `<p class="u-measure">This paper is currently being written. Happy to share the working draft or discuss the method with anyone who asks, via <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>`,
})}
`;
