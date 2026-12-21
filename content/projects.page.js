// content/projects.page.js
// The viewer IS the page (D69). The tab filter and the six description cards
// were removed: the doclist filter already narrows the same six items, and two
// filters over one set is a choice the reader should not have to make.
//
// Prototype port (approved): the on-request notice, the section head with the
// copy-email action, the "How access works" explainer and the walkthrough CTA
// band — existing components, site tokens, ported copy scrubbed of em
// dashes (R14).

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { Card } from '../components/card/card.html.js';
import { Viewer } from '../components/viewer/viewer.html.js';
import { bySlug } from '../universal/pages.js';
import { DOCS } from '../universal/docs.js';

const page = bySlug.projects;

export const head = { title: page.title, desc: page.desc };

/* No `hideLinks` here any more (user decision, 2026-12-13): the embed URLs
   ship in the registry and open in the page's overlay (`viewer: true` below)
   rather than as bare links. The email/request flow was removed the same day
   — the panel is the route in now, so nothing on this page asks the reader
   to write first. */
const notice = Card.html({
  variant: 'flat notice',
  icon: 'shield',
  title: 'Project files you can open here',
  desc: "Every project on this page opens in the preview panel straight from its card, no request needed. Anything carrying third-party or proprietary data isn't published at all.",
});

const docs = DOCS.projects;

/* Two groups, derived from the registry's own tags rather than a new `cat`
   field: docs.js already carries the answer in `tags`. The section lead below
   says "Open a category", which was promising nothing while the list was
   flat — and the cards now start closed behind the same bars Case
   Competitions uses (R1), so both viewer pages behave alike. */
const sections = [
  { title: 'Dashboards',   docs: docs.filter(d => (d.tags ?? []).includes('Dashboard')) },
  { title: 'Case Studies', docs: docs.filter(d => (d.tags ?? []).includes('Case Study')) },
];

/* A project whose tags change would otherwise drop out of every group and
   disappear from the page while still sitting in the registry. Fail loudly
   instead, the way skills fails on a category with no icon. */
const grouped = sections.reduce((n, s) => n + s.docs.length, 0);
if (grouped !== docs.length) {
  throw new Error(`projects: ${docs.length - grouped} of ${docs.length} in no group`);
}

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Projects',
  title: 'Work worth your time',
  lead: 'Eight projects with the method and the numbers.',
})}

${Section.html({
  variant: 'flush',
  body: notice,
})}

${Section.html({
  variant: 'tight',
  title: 'All projects',
  lead: 'Open a category, or search by tool and problem.',
  body: DocFinder.html({ id: 'proj', docs, sections,
    variant: 'row story', viewer: true,
    label: 'Filter projects', noun: 'projects' }),
})}

${Section.html({
  variant: 'surface',
  title: 'How access works',
  body: `
    <ol class="steps">
      <li>
        <h3>Open it from the card</h3>
        <p>Every project carries a “View” button that loads the file into the preview panel, in place.</p>
      </li>
      <li>
        <h3>Read it where it lives</h3>
        <p>Dashboards and reports render live, so the numbers you see are the ones the file holds.</p>
      </li>
      <li>
        <h3>Nothing leaves the page</h3>
        <p>The panel shows the file only. Anything private stays off the site entirely.</p>
      </li>
    </ol>`,
})}
${Viewer.html()}
`;
