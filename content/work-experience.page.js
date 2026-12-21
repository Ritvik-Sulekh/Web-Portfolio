// content/work-experience.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { Cvline } from '../components/cvline/cvline.html.js';
import { Tenure } from '../components/tenure/tenure.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug['work-experience'];

/* One entry per engagement. Each becomes its OWN timeline row below — the
   white / green tint alternates on the CONTENT block while one rail runs
   down the page through every entry — so the sidebar panel lists every
   role instead of one "Career progression" bucket. The Tenure stat keeps
   its own tight section above the rows.

   Row anatomy (identical to education.page.js):
     when   — the date span + build-time duration badge on the rail's node
     rail   — a dot per entry on one continuous vertical line
     card   — employment stamp, company (h2; also the sidebar label),
              location, keyword chips, then one sub-card per position:
              role + date header (h3 under the h2) with its bullets
*/
const ROLES = [
  {
    id: '7span', title: '7Span', stamp: 'Current Role',
    org: 'Ahmedabad, Gujarat, India', date: 'Mar 2026 to Present',
    from: '2026-03',   // ongoing (no `to`) => counts to the current month
    positions: [
      { title: 'Senior Business Analyst (A3), Apr 2026 to Present', points: ['Conducting audits with relevant reports in IT Sales and Operations'] },
      { title: 'Marketing Associate (A2), Mar 2026 to Mar 2026', points: ['Optimized IT Sales by creating and implementing industry standard-wise SOPs and structures'] },
    ],
    tags: ['Promotion', 'IT Sales', 'Audit'],
  },
  {
    id: 'career-gap', title: 'Career Gap', stamp: 'Career Break',
    // Career Gap carries no `from`, so it is excluded from the experience total.
    org: 'Job/AI Preparation & Travel', date: '2025',
    positions: [
      { title: 'Career Break', points: ['Took a planned career break to care for my aunt while continuing to learn and explore emerging technologies, particularly Artificial Intelligence (AI), to enhance my skills and prepare for future career opportunities.'] },
    ],
    tags: [],
  },
  {
    id: 'harleys-fine-baking', title: "Harley's Fine Baking", stamp: 'Previous Role',
    org: 'Hyderabad, Telangana, India', date: 'Sept 2024 to Dec 2024',
    from: '2024-09', to: '2024-12',
    positions: [
      { title: 'Program Manager, Dec 2024 to Dec 2024', points: ['Won Guinness World Record on Dec 06, 2024 for Harley\'s'] },
      { title: 'Finance and Operations Manager, Oct 2024 to Nov 2024', points: ['Handled a budget of 1 Cr+ across finance and operations'] },
      { title: 'Marketing Manager, Sept 2024 to Sept 2024', points: ['Built various Master files for tracking multiple activities'] },
    ],
    tags: ['Promotion', 'Guinness World Record'],
  },
];

// Only roles with a `from` contribute; the client recomputes this total against
// today so it grows as the 7Span role continues.
const SPANS = ROLES.filter(r => r.from).map(({ from, to }) => ({ from, to }));

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page',
  eyebrow: 'Work Experience',
  title: 'Growth, not just roles',
  lead: 'Each company shows where I started and where I got to.',
})}

${Section.html({
  variant: 'tight',
  body: Tenure.html({
    label: 'Total experience',
    spans: SPANS,
    note: 'Real roles only. Grows as I stay in role.',
  }),
})}
${ROLES.map((job, i) => {
  const tags = `<div class="l-cluster">${job.tags
    .map(t => CardTag.html({ label: t, variant: 'outline' })).join('')}</div>`;
  return Section.html({
    id: job.id,
    variant: i % 2 ? 'cvline green' : 'cvline',
    body: Cvline.html({
      date: job.date,
      eyebrow: job.stamp,
      title: job.title,
      lead: job.org,
      tags,
      positions: job.positions,
    }),
  });
}).join('\n')}
`;
