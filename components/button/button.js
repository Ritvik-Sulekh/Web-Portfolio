// components/button/button.js — behaviour. The only thing a button owns is
// copy-to-clipboard for [data-copy] (used by the contact page).

import { qsa, on } from '../../universal/dom.js';

export function mount(root = document) {
  const offs = qsa('.btn[data-copy]', root).map(btn =>
    on(btn, 'click', async () => {
      const text = btn.dataset.copy;
      const span = btn.querySelector('span');
      const original = span.textContent;
      try {
        await navigator.clipboard.writeText(text);
        span.textContent = 'Copied';
      } catch {
        span.textContent = text;         // clipboard blocked — reveal it instead
      }
      btn.classList.add('btn__copied');
      setTimeout(() => {
        span.textContent = original;
        btn.classList.remove('btn__copied');
      }, 1600);
    })
  );

  return () => offs.forEach(off => off());
}
