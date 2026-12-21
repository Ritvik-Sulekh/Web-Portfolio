// content/blogs.page.js. Index of blog posts, with the same filter box the
// document pages use (D85). Titles and descriptions come from the registry (R5)
// so a renamed post never disagrees with its own listing.

import { Hero } from '../components/hero/hero.html.js';
import { Section } from '../components/section/section.html.js';
import { DocFinder } from '../components/docfinder/docfinder.html.js';
import { bySlug, href, pageIcon } from '../universal/pages.js';

const page = bySlug.blogs;

// `href` marks these as internal pages, so the cards open in the same tab
// rather than a new one.
const POSTS = [
  { slug: 'blog-1', eyebrow: 'Dec 2024', meta: 'Program Manager (Primary Liaison)', tags: ['Guinness', '1st Attempt', '₹1 Cr+ Budget'] },
  { slug: 'blog-2', eyebrow: '2024', meta: 'Milestone', tags: ['MBA'] },
  // `eyebrow` is split by the story card into year + place (first 20xx wins),
  // so a range like "2022 to 2024" rendered as year 2022 with an issuer of
  // "to 2024". Single year in, clean issuer out; the year itself was
  // corrected to 2021, the CAT attempt, on user instruction 2026-12-13.
  { slug: 'blog-3', eyebrow: '2021', meta: 'Journey', tags: ['CAT'] },
].map(p => ({
  id: p.slug,
  title: bySlug[p.slug].title,
  desc: bySlug[p.slug].desc,
  eyebrow: p.eyebrow,
  meta: p.meta,
  tags: p.tags,
  href: href(p.slug),
}));

export const head = { title: page.title, desc: page.desc };

export const body = () => `
${Hero.html({
  variant: 'page compact',
  eyebrow: `${pageIcon(page, true)} Blogs`,
  title: 'Learning in public',
  lead: 'Posts about milestones, learning, and the moments that shaped my journey.',
})}

${Section.html({
  variant: 'flush',
  body: DocFinder.html({ id: 'posts', docs: POSTS, variant: 'row story',
    label: 'Filter posts', noun: 'posts' }),
})}
`;
