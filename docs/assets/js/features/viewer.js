// Full-screen photo viewer: arrows, swipe and keyboard over every photo of the project.
export function viewer() {
  const dialog = document.querySelector('.viewer');
  const data = document.getElementById('photos');
  if (!dialog || !data) return;
  const photos = JSON.parse(data.textContent);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const base = document.querySelector('source[type="video/mp4"]').getAttribute('src').replace(/video\/.*$/, 'ph/');
  let index = 0;

  const show = (next) => {
    index = (next + photos.length) % photos.length;
    image.src = `${base}${photos[index].id}-1600.webp`;
    image.alt = photos[index].caption;
    caption.textContent = `${photos[index].caption} (${index + 1} / ${photos.length})`;
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');
    if (!button) return;
    show(photos.findIndex((p) => p.id === button.dataset.view));
    dialog.showModal();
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

  let startX = null;
  dialog.addEventListener('pointerdown', (event) => { startX = event.clientX; });
  dialog.addEventListener('pointerup', (event) => {
    if (startX !== null && Math.abs(event.clientX - startX) > 60) show(index + (event.clientX < startX ? 1 : -1));
    startX = null;
  });
}
