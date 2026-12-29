import { $ } from '../core.js';

export function menu() {
  const button = $('.menu-btn');
  const nav = $('#menu');
  if (!button || !nav) return;
  const set = (open) => {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) set(false); });
  addEventListener('keydown', (event) => { if (event.key === 'Escape') set(false); });
}
