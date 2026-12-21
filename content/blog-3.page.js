// content/blog-3.page.js
//
// Blog 3: CAT to IIM Udaipur journey.
// File is numbered; the display title is the real post title.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { Prose } from '../components/prose/prose.html.js';
import { bySlug } from '../universal/pages.js';

const page = bySlug['blog-3'];

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: 'Blog',
  title: 'My Journey from CAT to <em>IIM Udaipur</em>',
  lead: 'Step by step, from 229,969 registered candidates to one seat at IIM Udaipur.',
  meta: [
    { icon: 'calendar', text: '2021-2024' },
    { icon: 'pin', text: 'IIM Udaipur' },
  ],
})}

${Section.html({
  variant: 'flush',
  body: Prose.html({ body: `
    <p>Every year, nearly 230,000 students register for the CAT. Fewer than 1% make it to an IIM. This is the funnel, step by step, that brought me to IIM Udaipur.</p>
  ` }),
})}

${Section.html({
  variant: 'tight blog',
  eyebrow: 'The Funnel',
  title: 'From 229,969 to One Seat',
  body: `<div style="display:flex;flex-direction:column;gap:var(--space-4)">
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-surface);border-radius:var(--radius-2);border:1px solid var(--color-border)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-text);min-width:5em">229,969</span>
      <span style="color:var(--color-text-soft)">Registered for CAT Examination</span>
      <span style="margin-left:auto;color:var(--color-text-muted);font-size:var(--step--1)">100%</span>
    </div>
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-surface);border-radius:var(--radius-2);border:1px solid var(--color-border)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-text);min-width:5em">191,660</span>
      <span style="color:var(--color-text-soft)">Appeared for CAT Examination</span>
      <span style="margin-left:auto;color:var(--color-text-muted);font-size:var(--step--1)">83%</span>
    </div>
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-surface);border-radius:var(--radius-2);border:1px solid var(--color-border)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-text);min-width:5em">30,000 to 40,000</span>
      <span style="color:var(--color-text-soft)">Received Interview Calls</span>
      <span style="margin-left:auto;color:var(--color-text-muted);font-size:var(--step--1)">15% – 21%</span>
    </div>
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-surface);border-radius:var(--radius-2);border:1px solid var(--color-border)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-text);min-width:5em">~5,000 to 5,500</span>
      <span style="color:var(--color-text-soft)">Secured Final Admission (All IIMs)</span>
      <span style="margin-left:auto;color:var(--color-text-muted);font-size:var(--step--1)">2.6% – 2.9%</span>
    </div>
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-surface);border-radius:var(--radius-2);border:1px solid var(--color-border)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-text);min-width:5em">~305</span>
      <span style="color:var(--color-text-soft)">Admitted to IIM Udaipur</span>
      <span style="margin-left:auto;color:var(--color-text-muted);font-size:var(--step--1)">0.16%</span>
    </div>
    <div style="display:flex;align-items:baseline;gap:var(--space-3);padding:var(--space-4);background:var(--color-accent-soft);border-radius:var(--radius-2);border:1px solid var(--color-accent)">
      <span style="font-size:var(--step-2);font-weight:700;color:var(--color-accent);min-width:5em">Me</span>
      <span style="color:var(--color-text)">Admitted to IIM Udaipur</span>
      <span style="margin-left:auto;color:var(--color-accent);font-size:var(--step--1);font-weight:600">Top 0.33%</span>
    </div>
  </div>`,
})}

${Section.html({
  variant: 'surface ruled narrow blog',
  eyebrow: 'Reflection',
  title: 'What It Took',
  body: Prose.html({ body: `
    <p>The CAT is not just an exam. It is a funnel that tests consistency, speed, and decision-making under pressure. From the first mock to the final admission letter, every stage demanded more than the last.</p>
    <p>I am grateful for the mentors, friends, and family who made this journey possible. Here is to the next chapter.</p>
  ` }),
})}
`;
