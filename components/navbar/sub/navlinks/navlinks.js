// components/navbar/sub/navlinks/navlinks.js
// Open/close is CSS (:hover, :focus-within). This adds only what CSS cannot do:
// touch toggling, Escape, arrow-key roving, and aria-expanded truth.

import { qsa, on } from '../../../../universal/dom.js';

export function mount(root = document) {
  const groups = qsa('.navlinks__group', root);
  const offs = [];

  const close = g => {
    g.removeAttribute('data-open');
    g.querySelector('.navlinks__trigger')?.setAttribute('aria-expanded', 'false');
  };
  const closeAll = except => groups.forEach(g => g !== except && close(g));

  groups.forEach(group => {
    const trigger = group.querySelector('.navlinks__trigger');
    const items = () => qsa('.navlinks__item', group);

    offs.push(on(trigger, 'click', () => {
      const open = !group.hasAttribute('data-open');
      closeAll(group);
      group.toggleAttribute('data-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }));

    // Keep aria-expanded honest when CSS opens the menu on pointer/focus.
    offs.push(on(group, 'pointerenter', () => trigger.setAttribute('aria-expanded', 'true')));
    offs.push(on(group, 'pointerleave', () => { if (!group.hasAttribute('data-open')) close(group); }));
    offs.push(on(group, 'focusin',  () => trigger.setAttribute('aria-expanded', 'true')));
    offs.push(on(group, 'focusout', e => {
      if (!group.contains(e.relatedTarget)) close(group);
    }));

    offs.push(on(group, 'keydown', e => {
      const list = items();
      const i = list.indexOf(document.activeElement);

      if (e.key === 'Escape') { close(group); trigger.focus(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); (list[i + 1] ?? list[0])?.focus(); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); (list[i - 1] ?? list.at(-1))?.focus(); }
      if (e.key === 'Home')      { e.preventDefault(); list[0]?.focus(); }
      if (e.key === 'End')       { e.preventDefault(); list.at(-1)?.focus(); }
    }));
  });

  offs.push(on(document, 'pointerdown', e => {
    if (!e.target.closest('.navlinks__group')) closeAll();
  }));

  return () => offs.forEach(o => o());
}
