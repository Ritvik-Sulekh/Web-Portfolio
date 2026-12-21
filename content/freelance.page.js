// content/freelance.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { Cvline } from '../components/cvline/cvline.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug.freelance;

/* One entry per engagement. Each becomes its OWN timeline row — the same
   card system as Education, Work Experience and the other Experience pages,
   so the sidebar panel lists the client by name.

   Row anatomy (identical to education.page.js):
     when   — the date span + build-time duration badge on the rail's node
     rail   — a dot per entry on one continuous vertical line
     card   — the "Freelance" stamp, the client (h2; also the sidebar
              label), keyword chips, then one sub-card per position: the
              engagement type as its header (h3 under the h2) with its
              bullet below. The trailing Scope note stays a plain card.
*/
const ROLES = [
  {
    id: 'fisc-capital', title: 'FISC Capital', org: '', date: 'Mar 2025 to Apr 2025',
    positions: [
      { title: 'Design & Branding', points: ['Crafting visual identities that speak: logos, brand decks, and design systems that turn ideas into memorable brands.'] },
    ],
    tags: ['Branding', 'Design', 'Visual Identity'],
  },
];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Freelance',
  title: 'One paid engagement',
  lead: 'Small, scoped, and finished.',
})}
${ROLES.map((job, i) => {
  const tags = `<div class="l-cluster">${job.tags
    .map(t => CardTag.html({ label: t, variant: 'outline' })).join('')}</div>`;
  return Section.html({
    id: job.id,
    variant: i % 2 ? 'cvline green' : 'cvline',
    body: Cvline.html({
      date: job.date,
      eyebrow: 'Freelance',
      title: job.title,
      lead: job.org,
      tags,
      positions: job.positions,
    }),
  });
}).join('\n')}

${Section.html({
  variant: 'surface ruled narrow',
  eyebrow: 'Scope',
  title: 'What this was and was not',
  body: `<p class="u-measure">A single deliverable with a named owner and a deadline under two months. Evidence of finishing work unsupervised, not of handling organisational complexity.</p>`,
})}
`;
