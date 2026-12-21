// content/blog-2.page.js
//
// Blog 2: MBA Graduation from IIM Udaipur.
// File is numbered; the display title is the real post title.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { BlogProofs } from '../components/blogproofs/blogproofs.html.js';
import { Button } from '../components/button/button.html.js';
import { Quote } from '../components/quote/quote.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug['blog-2'];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Blog',
  title: 'A Chapter Complete: MBA from <em>IIM Udaipur</em>',
  lead: 'Reflecting on two transformative years of learning, friendship, and growth at one of India\'s premier institutions.',
  meta: [
    { icon: 'calendar', text: '2024' },
    { icon: 'pin', text: 'IIM Udaipur' },
  ],
})}

${Section.html({
  variant: 'flush',
  body: Prose.html({ body: `
    <p>Dear All, I am jubilant to share that I have successfully completed my post-graduation in MBA from IIM Udaipur. This odyssey has been remarkably nourishing and I am profoundly gratified for the support and encouragement I have received along the way.</p>
  ` }),
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'Gratitude',
  title: 'With Thanks',
  body: `
    ${Prose.html({ body: `
    <p>My professors' fidelity towards our excellence has been pivotal in sculpting both academic and professional growth. Their dedication goes far beyond the classroom. It shaped how I think, how I lead, and how I approach challenges.</p>
  ` })}
    ${Quote.html({
      variant: 'tint',
      body: '"We guffawed, ascertained, flourished. And I carry the contentment of these perpetual experiences wherever I go next."',
    })}
    ${Prose.html({ body: `
    <p>I extend my deepest esteem to Abhishek Sir and the Library Committee for their zeal in cultivating an oasis of exploration and knowledge that embellishes the entire IIMU community. And to my industry mentors: your expertise and guidance have exhilarated us to pursue our careers with purpose and confidence.</p>
  ` })}
  `,
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'Proofs',
  title: 'Graduation Moments',
  body: BlogProofs.html({ slug: 'blog-2', title: page.title }),
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'Links',
  title: 'Original Post',
  body: Button.html({
    label: 'View on LinkedIn',
    href: 'https://www.linkedin.com/posts/ritviks555_dear-all-i-am-jubilant-to-share-that-i-share-7189212897967853568--mj_/?utm_source=share&utm_medium=member_desktop&rcm=ACoAACxh9f0BvKTTz6IrIylNScvD4njh7tGy_GE',
    variant: 'primary',
    external: true,
    icon: 'arrow',
  }),
})}

${Section.html({
  variant: 'tight ruled narrow blog',
  eyebrow: 'Looking Ahead',
  title: 'Family & Future',
  body: Prose.html({ body: `
    <p>I am beholden to my family for their indefatigable support and love. Their conviction in me has been my greatest motivation. As I commence on the new challenges of my career, I am eager to apply everything I have learned to make a meaningful, positive impact on the world.</p>
    <p>I am veritably blessed to have such a spectacular network of professors, peers, mentors, and loved ones. Here's to the journey ahead. With gratitude for everything that brought me here, and excitement for all that lies ahead.</p>
  ` }),
})}
`;
