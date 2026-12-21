// content/testimonials.page.js
// Filterable by name (D85). Each quote renders through the standard card
// (D81 — one card design): green mono eyebrow for the org, the person's name
// as the title with the accent bar, the quote as the description, the role
// as a chip. No action button: none of these quotes has a URL to point at.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Card } from '../components/card/card.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug.testimonials;

const QUOTES = [
  { id: 'arihant',
    body: 'You might not know it but you have helped me a lot during the first year. I wish that we hung out more often. Thank you for being a good friend and floormate. I hope that you get all the success and happiness you want :D',
    name: 'Arihant', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'keerthana', tone: 'f',
    body: 'Hey Ritvik, you are a humble, hardworking and a diligent person. I have enjoyed the little moments we shared together on campus, let it be in Sec B or during the 2nd year. You have amazed me with your never give up attitude. All the very best for your future endeavors! Let\'s stay connected',
    name: 'Keerthana', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'arya',
    body: 'As we bid farewell to our MBA journey, I want to express my deepest gratitude. Your dedication, brilliance, and infectious positivity shaped our experience at every turn. From celebratory milestones to our ranting, your presence made the ride unforgettable. Wishing you boundless success ahead, and may our paths cross again soon.',
    name: 'Arya', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'abhimanyu',
    body: 'Ritvik, you are a smooth and clean soul. You are decent and smart. You are low-key and tough. You are a friend who can deal with the sweet and sour of the world. You are a fighter for a fair society.',
    name: 'Abhimanyu', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'kandarp',
    body: 'Hey bhai, we did not get to interact much.. only during our study group submissions and vaise bhi, you are a really kind hearted person, and always so humble. It is what I admire about you. Stay happy brother, keep in touch!',
    name: 'Kandarp', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'abhinav-gupta',
    body: 'You are one of the quietest and simplest guy I have ever met. We only sat together in one course but it was enough to make memories. Best of luck for your future!!',
    name: 'Abhinav Gupta', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'harsh-kumar',
    body: 'Kaafi cheerful bande ho yaar tum. I\'m glad I got to know you; you\'re one of the kindest guys on campus. Hope we stay in touch.',
    name: 'Harsh Kumar', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'himanshu-bhoria',
    body: 'Great guy to talk to. Always super nice. Also the tallest dude I know, his view from up there must be crazy.',
    name: 'Himanshu Bhoria', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'jagjeet-singh',
    body: 'Such a sweet person, introverted by nature by Dil se extroverted!',
    name: 'Jagjeet Singh', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'tanmoy-biswas',
    body: 'You are a really a simple and light hearted person. All the best and hope to see you around.',
    name: 'Tanmoy Biswas', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'atul',
    body: 'It was tough to understand you but I saw a very motivated and happy person in you. Stay same.',
    name: 'Atul', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'pawan',
    body: 'It was nice interacting with you always when we met. I liked your energy in calmness. Keep Shining!',
    name: 'Pawan', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'kamil-akhter',
    body: 'Ritvik all the best for life. It was nice to knowing you. Prepping for managerial accounting exam was fun. Cheers !!',
    name: 'Kamil Akhter', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'shubham-jain',
    body: 'Ritvik bhai!, It was nice knowing you buddy, you are a great personality. Wish you all the very best for future ahead.',
    name: 'Shubham Jain', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'shubham-tayade',
    body: 'Dearest Ritvik, you are one of the sweetest and calm person I know of. It\'s been nice knowing of you. Stay in touch.',
    name: 'Shubham Tayade', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'shubhrajit',
    body: 'Ritvik, you are the most soft spoken & humble guy I have ever met. Der aye par durust aye.',
    name: 'Shubhrajit', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'sujay-bharti',
    body: 'It was a good time with you bro. Cheers to a new journey ahead. Hope we cross paths again.',
    name: 'Sujay Bharti', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'raginee-das', tone: 'f',
    body: 'Ritvik, boy who gives the best CP. I am glad to have met you! May we keep meeting and celebrating our friendship!',
    name: 'Raginee Das', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'tenzing',
    body: 'You\'re a good guy Ritvik. It must not have been easy with an entire new crowd but I admire your dedication. All the best bro.',
    name: 'Tenzing', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'pungken', tone: 'f',
    body: 'Hey, it was fun to sit next to you in IMS, glad it gave me chance to interact with you. You are very kind and helpful, stay the same! And all the very best for your future',
    name: 'Pungken', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'tarun',
    body: 'Lucky to have a friend who\'s so adaptive, and adds a lot of fun to our study group. Your presence makes our time together awesome!',
    name: 'Tarun', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'ankushi', tone: 'f',
    body: 'Hi Ritvik, Thankyou for getting me the Bookmark!! You were truly a great companion! All the best for your future endeavours and stay in touch',
    name: 'Ankushi', role: 'Batchmate', org: 'IIM Udaipur' },
  { id: 'debjit',
    body: 'The tallest guy on campus. Met you in my early days in campus and you were one of the humble person I have ever met. Hope you achieve all the success in life.',
    name: 'Debjit', role: 'Batchmate', org: 'IIM Udaipur' },
];

// Alphabetical by displayed name, so appending a new quote later still lands
// in the right slot.
QUOTES.sort((a, b) => a.name.localeCompare(b.name));

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Testimonials',
  title: 'What people say about working with me',
  lead: 'Unedited messages from people I have studied and worked with.',
})}

${Section.html({
  variant: 'tight',
  body: DocFinder.html({
    id: 'refs',
    docs: QUOTES,
    label: 'Filter by name',
    noun: 'people',
    render: q => Card.html({
      // The layout from the blog card (D81): eyebrow = org, title = name,
      // accent bar, quote as the description, role as the single chip.
      eyebrow: q.org,
      title: q.name,
      desc: q.body,
      tags: [q.role],
      level: 3,
      variant: 'flat compact',
    }),
    find: q => [q.name, q.role, q.org, q.body],
  }),
})}

${Section.html({
  variant: 'surface ruled narrow',
  body: Prose.html({ body: Prose.paras(
    'Each message is shown exactly as it was written.',
  )}),
})}
`;
