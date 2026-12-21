// content/internship.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { Cvline } from '../components/cvline/cvline.html.js';
import { Tenure } from '../components/tenure/tenure.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug.internship;

/* One entry per internship. Each becomes its OWN timeline row below — the
   white / green tint alternates on the CONTENT block while one rail runs
   down the page through every entry — so the sidebar panel lists every
   company. The Tenure stat keeps its own tight section above the rows.

   Row anatomy (identical to education.page.js):
     when   — the date span + build-time duration badge on the rail's node
     rail   — a dot per entry on one continuous vertical line
     card   — the "Internship" stamp, the company (h2; also the sidebar
              label), the location, keyword chips, then one sub-card per
              position: the role as its header (h3 under the h2) with its
              bullet below
*/
const ROLES = [
  {
    id: 'splenora-textures', title: 'Splenora Textures',
    org: 'Morbi/Rajkot, Gujarat, India', date: 'Apr 2023 to Jun 2023',
    from: '2023-04', to: '2023-06',
    positions: [
      { title: 'Project Intern', points: ['Worked on Google Analytics & Excel to increase automation.'] },
    ],
    tags: ['Google Analytics', 'Excel', 'Automation'],
  },
  {
    id: 'brillare', title: 'Brillare',
    org: 'Ahmedabad, Gujarat, India', date: 'Apr 2022 to Jun 2022',
    from: '2022-04', to: '2022-06',
    positions: [
      { title: 'Customer Retention Intern, "IIM Summers"', points: ['Improved retention by increasing customers using various Retention related Analysis.'] },
    ],
    tags: ['Customer Retention', 'Analysis'],
  },
  {
    id: 'dasoff-petroleum', title: 'DASOFF Petroleum',
    org: 'UAE', date: 'Jun 2020 to Jul 2020',
    from: '2020-06', to: '2020-07',
    positions: [
      { title: 'Project Intern', points: ['Ensured operational efficiency of Crude Oil.'] },
    ],
    tags: ['Operations', 'Crude Oil'],
  },
  {
    id: 'webteks-labs', title: 'Webteks Labs',
    org: 'Rajouri Garden, New Delhi, India', date: 'Jun 2019 to Jul 2019',
    from: '2019-06', to: '2019-07',
    positions: [
      { title: 'Project Intern', points: ['Learnt ML Engineering with Scikit, NumPy, Pandas & etc.'] },
    ],
    tags: ['ML Engineering', 'Python'],
  },
  {
    id: 'qutone-ceramics', title: 'Qutone Ceramics',
    org: 'Morbi/Rajkot, Gujarat, India', date: 'Dec 2018 to Jan 2019',
    from: '2018-12', to: '2019-01',
    positions: [
      { title: 'Project Intern', points: ['Assisted in Blueprint Reading, Pattern Design, Material Inspection & Handling.'] },
    ],
    tags: ['Blueprint Reading', 'Pattern Design'],
  },
  {
    id: 'maruti-spintex', title: 'Maruti Spintex',
    org: 'Morbi/Rajkot, Gujarat, India', date: 'Dec 2018 to Jan 2019',
    from: '2018-12', to: '2019-01',
    positions: [
      { title: 'Project Intern', points: ['Understood Cotton Yarn Processing, Quality Checks, Fabric Testing & Defect Analysis.'] },
    ],
    tags: ['Quality Checks', 'Fabric Testing'],
  },
  {
    id: 'shaktiman-agro', title: 'ShaktimanAgro',
    org: 'Gondal/Rajkot, Gujarat, India', date: 'Jun 2018 to Jul 2018',
    from: '2018-06', to: '2018-07',
    positions: [
      { title: 'Project Intern', points: ['Implemented World-class & Complete Farming Solutions to boost farming efficiency.'] },
    ],
    tags: ['Farming Solutions', 'Efficiency'],
  },
];

// Qutone and Maruti overlap (both Dec 2018 - Jan 2019); the merge in tenure.js
// counts that shared window once, so concurrency never inflates the total.
const SPANS = ROLES.map(({ from, to }) => ({ from, to }));

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page',
  eyebrow: 'Internships',
  title: 'Seven internships, seven lessons',
  lead: 'Each one taught me something different. Together they show a pattern of curiosity.',
})}

${Section.html({
  variant: 'tight',
  body: Tenure.html({
    label: 'Total internship experience',
    spans: SPANS,
    note: 'Overlapping stints count once.',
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
      eyebrow: 'Internship',
      title: job.title,
      lead: job.org,
      tags,
      positions: job.positions,
    }),
  });
}).join('\n')}
`;
