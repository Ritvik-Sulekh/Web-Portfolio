// content/education.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { Cvline } from '../components/cvline/cvline.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug.education;

/* One entry per institute. Each becomes its OWN timeline row below — the
   white / green tint alternates on the CONTENT block while a single rail
   runs down the page through every entry — so the sidebar panel lists
   every institute instead of one "All institutions" bucket.

   Row anatomy, left to right:
     when   — the date span plus a build-time duration badge
              ("2021 to 2024" / "3 yrs"), sitting on the rail's node
     rail   — a dot per entry on one continuous vertical line
     card   — eyebrow, the institute name (h2; also the sidebar label),
              the location, degree/keyword chips, then one sub-card per
              year block: role + date as its header (h3 under the h2,
              proper heading hierarchy: h1 page → h2 institute → h3 year)
              with the block's bullet pointers inside
*/
const EDUCATION = [
  {
    id: 'iim-udaipur', title: 'IIM Udaipur', credential: 'Postgraduate',
    org: 'Udaipur, Rajasthan', date: '2021 to 2024',
    positions: [
      { title: 'Final Year, 2023 to 2024', points: ['<strong>Graduated from IIM Udaipur.</strong> Specialisation in Marketing & Consulting.'] },
      { title: 'R. Year, 2022 to 2023', points: ['Uprising, Resilience & Self Developments. Dedicated my year to bounce back with personal developments.'] },
      { title: 'First Year, 2021 to 2022', points: ['<strong>Clear CAT in 1st attempt!</strong> Secured <strong>17 IIM calls & 11 IIM conversions out of 20 IIMs</strong>. That\'s a <strong>64.7% conversion rate</strong>.'] },
    ],
    tags: ['MBA', 'Marketing', 'Consulting'],
  },
  {
    id: 'srm-university', title: 'SRM University', credential: 'Undergraduate',
    org: 'Sonipat, Haryana', date: '2016 to 2020',
    positions: [
      { title: 'B.Tech, 2016 to 2020', points: ['Specialisation in Computer Science & Engineering (CSE). <strong>Graduated with distinction.</strong>', 'Active member of the coding and entrepreneurship clubs. Final year project on Cyber-Security & Systems.', 'With my major in <strong>(DSA + AI)</strong> & minor in <strong>Network Security</strong>, I build each project with my passion.'] },
    ],
    tags: ['B.Tech', 'CSE', 'Distinction'],
  },
  {
    id: 'ryan-international-school', title: 'Ryan International School', credential: 'Schooling',
    org: 'Kandivali (E), Mumbai', date: '2014 to 2016',
    positions: [
      { title: 'XII Standard (PCM), 2016', points: ['I participated in <strong>World Scholar Cup</strong> & Social Service Camp.', 'In classical group dance, we secured <strong>3rd position</strong> in the inter-school competitions.'] },
      { title: 'X Standard, 2014', points: ['Led the Green House Team on Inter-School Sports Day, in absence of actual Green House Captain.'] },
    ],
    tags: ['PCM', 'School'],
  },
];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page',
  eyebrow: 'Education',
  title: 'The full path',
  lead: 'From school to IIM Udaipur. Every step, not just the degree.',
})}
${EDUCATION.map((inst, i) => {
  const tags = `<div class="l-cluster">${inst.tags
    .map(t => CardTag.html({ label: t, variant: 'outline' })).join('')}</div>`;
  return Section.html({
    id: inst.id,
    variant: i % 2 ? 'cvline green' : 'cvline',
    body: Cvline.html({
      date: inst.date,
      eyebrow: inst.credential,
      title: inst.title,
      lead: inst.org,
      tags,
      positions: inst.positions,
    }),
  });
}).join('\n')}
`;
