// The film opens in an overlay. The size is picked by screen and connection; loading starts as soon
// as the pointer reaches the button. Without JavaScript the links open the 720p file.
import { $, $$, slowNetwork } from '../core.js';

export function player() {
  const dialog = $('.player');
  if (!dialog) return;
  const video = $('video', dialog);
  const folder = dialog.dataset.video;
  let ready = false;

  const prepare = () => {
    if (ready) return;
    ready = true;
    const size = slowNetwork() ? 480 : innerWidth * devicePixelRatio > 1500 ? 1080 : 720;
    video.src = `${folder}film-${size}.mp4`;
    video.preload = slowNetwork() ? 'metadata' : 'auto';
    video.load();
  };

  $$('[data-film]').forEach((link) => {
    link.addEventListener('pointerenter', prepare, { once: true });
    link.addEventListener('focus', prepare, { once: true });
    link.addEventListener('click', (event) => {
      event.preventDefault();
      prepare();
      dialog.showModal();
      for (const track of video.textTracks) track.mode = 'hidden';   // subtitles are part of the picture
      video.play().catch(() => {});
    });
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('close', () => video.pause());
}
