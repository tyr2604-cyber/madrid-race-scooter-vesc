// Full-screen photo viewer: buttons, arrow keys and swipe. The tapped photo grows into the viewer.
import { $, $$, reducedMotion, swipe } from '../core.js';

export function viewer() {
  const dialog = $('.viewer');
  if (!dialog) return;
  const image = $('img', dialog);
  const caption = $('figcaption', dialog);
  const buttons = new Map($$('[data-view]').map((b) => [b.dataset.view, b]));
  const ids = [...new Set($$('#photos [data-view]').map((b) => b.dataset.view))];
  let index = 0;

  const url = (i) => `${dialog.dataset.photos}${ids[(i + ids.length) % ids.length]}-1600.avif`;
  image.addEventListener('error', () => {            // browser without AVIF
    if (!image.src.endsWith('.jpg')) image.src = `${dialog.dataset.photos.replace('ph/', 'photos/')}${ids[index]}.jpg`;
  });
  const show = (next) => {
    index = (next + ids.length) % ids.length;
    const thumb = $('img', buttons.get(ids[index]));
    image.src = url(index);
    image.alt = thumb.alt;
    image.width = thumb.width && Number(thumb.getAttribute('width'));
    image.height = Number(thumb.getAttribute('height'));
    caption.textContent = `${thumb.alt} (${index + 1} / ${ids.length})`;
    [index + 1, index - 1].forEach((i) => { new Image().src = url(i); });
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    const open = () => { show(ids.indexOf(button.dataset.view)); dialog.showModal(); };
    if (!document.startViewTransition || reducedMotion()) { open(); return; }
    const thumb = $('img', button);
    thumb.style.viewTransitionName = 'photo';
    const transition = document.startViewTransition(() => {
      thumb.style.viewTransitionName = '';
      open();
      image.style.viewTransitionName = 'photo';
    });
    transition.finished.finally(() => { image.style.viewTransitionName = ''; });
  });
  dialog.addEventListener('click', (event) => {
    const step = event.target.closest('[data-step]');
    if (step) show(index + Number(step.dataset.step));
    else if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  swipe($('figure', dialog), (direction) => show(index + direction));
}
