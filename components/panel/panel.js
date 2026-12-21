// components/panel/panel.js — runtime behaviour for the page-sections panel.

/**
 * Mounts the page-sections panel. Auto-detects sections in <main>, builds
 * the nav list, wires scroll-spy and the collapse toggle.
 *
 * @returns {() => void} unmount function
 */
export function mountPanel() {
  const panel = document.querySelector('#page-panel');
  if (!panel) return;

  const toggle = panel.querySelector('.panel__toggle');
  const list = panel.querySelector('#panel-list');
  const main = document.querySelector('#main');

  /* Find all content sections (skip the hero UNLESS it carries an explicit
     id — the home page's hero is its "Intro" section and must appear in the
     sidebar like every other section, while every other page's hero stays out
     exactly as before). A <section> that only wraps other <section>s is a
     container, not a destination — the Certifications docfinder groups sit
     inside their page Section, and without this filter the wrapper borrowed
     the first group's heading and listed it twice. Keeping only leaf sections
     means the themed groups appear once each. */
  const sections = [...main.querySelectorAll('section')]
    .filter(s => (!s.classList.contains('hero') || s.id)
      && !s.querySelector('section'));
  const items = [];

  sections.forEach(section => {
    const heading = section.querySelector('.sectionhead__title, h1, h2, h3');
    if (!heading) return;

    let id = section.id;
    if (!id) {
      id = 'section-' + items.length;
      section.id = id;
    }

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + id;
    a.className = 'panel__link';
    /* A section may name itself in the sidebar with data-label when its
       heading is not the right label (the home hero's h1 is a person's
       name; the TOC entry should read "Intro"). Everything else falls back
       to the visible heading, unchanged. */
    a.textContent = section.dataset.label || heading.textContent;
    a.dataset.target = id;
    li.appendChild(a);
    list.appendChild(li);
    items.push({ id, el: section, link: a });
  });

  /* Scroll-spy: highlight the section currently in view. */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const item = items.find(i => i.id === entry.target.id);
      if (!item) return;
      if (entry.isIntersecting) {
        items.forEach(i => i.link.classList.remove('panel__link--active'));
        item.link.classList.add('panel__link--active');
      }
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });

  items.forEach(item => observer.observe(item.el));

  /* Smooth scroll on click. */
  list.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });

  /* Collapse/expand toggle. */
  toggle.addEventListener('click', () => {
    const isCollapsed = panel.classList.toggle('panel--collapsed');
    toggle.setAttribute('aria-expanded', String(!isCollapsed));
  });

  return () => observer.disconnect();
}
