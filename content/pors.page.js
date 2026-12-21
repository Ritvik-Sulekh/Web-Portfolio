// content/pors.page.js

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { CardTag } from '../components/card/sub/cardtag/cardtag.html.js';
import { Cvline } from '../components/cvline/cvline.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug.pors;

/* One entry per organisation. Each becomes its OWN timeline row below —
   white / green / white / green alternating by index — so the sidebar panel
   lists every role instead of one "All positions" bucket.

   Row anatomy, mirrored from the education cards:
     when    — the date span + build-time duration badge on the rail's node
     rail    — a dot per entry on one continuous vertical line
     card    — the career-stage stamp (eyebrow), the organisation name
               (h2; also the sidebar label), the location, keyword chips,
               then one sub-card per responsibility: its group label as an
               h3 over its own stack of sub-cards, each role an h4 header
               with the date right-aligned (h1 page → h2 org → h3 group →
               h4 role) and its detail bullets beneath
*/
const ROLES = [
  {
    id: 'harleys-fine-baking', title: "Harley's Fine Baking", credential: 'Professional',
    org: 'Hyderabad', date: 'Oct 2024 to Dec 2024',
    positions: [
      { title: 'Program Manager (Primary Liaison), Nov 2024 to Dec 2024', points: ['Broke Guinness World Record in 1st attempt on 06 Dec 2024'], group: 'Guinness World Record' },
      { title: 'Project Manager, Oct 2024 to Oct 2024', points: ['Handled a budget of ₹1 Cr+ (INR)'], group: 'Guinness World Record' },
    ],
    tags: ['Guinness World Record', '₹1 Cr+ Budget'],
  },
  {
    id: 'iim-udaipur', title: 'IIM Udaipur', credential: 'Postgraduate',
    org: 'Udaipur', date: '2022 to 2024',
    positions: [
      { title: 'Subject Representative (Senior), Business Relationships & Networks, 2023 to 2024', points: [], group: 'Business Relationships & Networks' },
      { title: 'Senior Student Representative, 2023 to 2024', points: ['Led library initiatives and represented student interests at senior level.'], group: 'Library Committee' },
      { title: 'Junior Student Representative, 2022 to 2023', points: ['Assisted in library operations and student representation.'], group: 'Library Committee' },
      { title: 'Design Vertical Head, 2023 to 2024', points: ['Led the design vertical for the annual sports festival.'], group: 'Utkrisht Sports Fest.' },
      { title: 'Junior Team Member, Design Vertical, 2021 to 2022', points: ['Contributed to design work for the sports festival as a junior member.'], group: 'Utkrisht Sports Fest.' },
    ],
    tags: ['Leadership', 'Representation'],
  },
  {
    id: 'srmuh', title: 'SRMUH', credential: 'Undergraduate',
    org: 'Sonipat', date: '2017 to 2020',
    positions: [
      { title: 'Coordinator, Convocation, 2020', points: [], group: 'Events' },
      { title: 'Organizer, Times Conference, 2019', points: [], group: 'Events' },
      { title: 'Industrial Visit Coordinator, Doordarshan Kendra Kasauli, 2018', points: [], group: 'Events' },
      { title: 'Volunteer, AAGAAZ College Fest., 2018', points: [], group: 'College Fests' },
      { title: 'Volunteer, Club 101 College Fest., 2017', points: [], group: 'College Fests' },
      { title: 'Class Representative, CSE Department, 2017 to 2020', points: [], group: 'Department' },
    ],
    tags: ['Coordination', 'Leadership'],
  },
  {
    id: 'ryan-international-school', title: 'Ryan International School', credential: 'Schooling',
    org: 'Mumbai', date: '2013 to 2015',
    positions: [
      { title: 'Volunteer, Social Service Camp (Daman & Diu), 2015', points: [], group: 'Social Service' },
      { title: 'School Representative (Global Level), Worlds Scholar Cup, 2014', points: [], group: 'Representation' },
      { title: 'Volunteer, Social Service Camp (Aurangabad), 2013', points: [], group: 'Social Service' },
    ],
    tags: ['Volunteering', 'Representation'],
  },
];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page',
  eyebrow: 'Positions of Responsibility',
  title: 'Roles where someone was counting on me',
  lead: 'From school to IIM Udaipur. Every role involved being accountable for something other people depended on.',
})}
${ROLES.map((role, i) => {
  const tags = `<div class="l-cluster">${role.tags
    .map(t => CardTag.html({ label: t, variant: 'outline' })).join('')}</div>`;
  return Section.html({
    id: role.id,
    variant: i % 2 ? 'cvline green' : 'cvline',
    body: Cvline.html({
      date: role.date,
      eyebrow: role.credential,
      title: role.title,
      lead: role.org,
      tags,
      positions: role.positions,
    }),
  });
}).join('\n')}
`;
