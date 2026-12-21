// content/blog-1.page.js
//
// Blog 1: Guinness World Record at Harley's Fine Baking.
// File is numbered; the display title is the real post title.
//
// Structure follows the post's editorial arc: badge + accent title, the
// opening, the four-fact role grid (l-grid + flat cards, R1 — no bespoke
// markup), proofs, the reflection with its pull-quote, and a POR card that
// routes the reader to the Positions of Responsibility page.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { Card } from '../components/card/card.html.js';
import { Quote } from '../components/quote/quote.html.js';
import { BlogProofs } from '../components/blogproofs/blogproofs.html.js';
import { bySlug, href } from '../universal/pages.js';

const page = bySlug['blog-1'];

export const head = { title: page.title, desc: page.desc };

/* One tile of the "My Role" grid: the existing flat card with the `fact`
   modifier (accent title), so the grid is data, not markup. */
const fact = (iconName, title, desc) =>
  Card.html({ variant: 'flat fact', icon: iconName, title, desc });

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Blog',
  badge: { icon: 'award', text: 'Guinness World Record' },
  title: 'How I Was Part of a <em>Guinness World Record</em>',
  lead: 'The story behind the record attempt, what it took to get there, and what I learned from being part of something historic.',
  meta: [
    { icon: 'calendar', text: '06 December 2024' },
    { icon: 'pin', text: "Harley's Fine Baking" },
  ],
})}

${Section.html({
  variant: 'flush',
  body: Prose.html({ body: `
    <p>On 06 December 2024, I was part of a team that made history. We broke the Guinness World Record in our 1st attempt with Harley's Fine Baking. As Program Manager, I led the coordination, logistics, and execution that made this incredible feat possible.</p>
  ` }),
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'My Role',
  title: 'Program Manager (Primary Liaison)',
  lead: "Harley's Fine Baking",
  body: `<div class="l-grid" style="--grid-min: 24rem">
    ${fact('users', 'Program Manager', 'Nov 2024 to Dec 2024 · Led end-to-end program coordination and on-ground execution for the record attempt.')}
    ${fact('compass', 'Project Manager', 'Oct 2024 · Managed a budget of ₹1 Cr+ and built the operational framework from scratch.')}
    ${fact('award', 'The Record', "Guinness World Record officially broken in the 1st attempt on 06 Dec 2024 by producing 2,254kg Honey Cake at Harley's Fine Baking. A moment etched in history.")}
    ${fact('wallet', 'Budget Managed', 'Handled a budget of ₹1 Crore+ (INR), overseeing vendor management, logistics, and resource allocation.')}
  </div>`,
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'Proofs',
  title: 'Record Day Moments',
  body: BlogProofs.html({ slug: 'blog-1', title: page.title }),
})}

${Section.html({
  variant: 'tight ruled narrow blog',
  eyebrow: 'Reflection',
  title: 'What I Learned',
  body: `
    ${Prose.html({ body: `
    <p>Being a Program Manager on a Guinness World Record attempt is unlike anything else. Every detail matters, from the timing and logistics to team coordination and compliance with official Guinness adjudicator requirements. The pressure is real, but so is the reward.</p>
  ` })}
    ${Quote.html({
      variant: 'tint',
      body: '"It wasn\'t just about breaking a record. It was about leading a team under pressure and delivering something the world would remember."',
    })}
    ${Prose.html({ body: `
    <p>Managing a ₹1 Crore+ budget while simultaneously coordinating hundreds of moving parts taught me more about program management in three months than I could have learned in a classroom. The experience sharpened my ability to think on my feet, manage stakeholders, and drive execution at scale.</p>
    <p>Records are broken by teams, not individuals. Every volunteer, every vendor, every stakeholder played a role in making 06 December 2024 a historic day. I am deeply grateful to Harley's Fine Baking for trusting me with this responsibility and to every person who showed up and gave their best.</p>
    <p>This achievement is a testament to what is possible when you combine ambition, meticulous planning, and a team that refuses to give up. I carry this experience as one of the proudest milestones of my career.</p>
  ` })}`,
})}

${Section.html({
  variant: 'tight',
  body: Card.html({
    variant: 'flat',
    level: 2,
    icon: 'pin',
    eyebrow: 'Position of Responsibility',
    title: "Guinness World Record @ Harley's Fine Baking",
    actions: [{ label: 'View POR', href: href('pors'), variant: 'primary' }],
  }),
})}
`;
