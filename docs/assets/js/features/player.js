// The film opens in an overlay; without JavaScript the links simply open the MP4.
export function player() {
  const dialog = document.querySelector('.player');
  if (!dialog) return;
  const video = dialog.querySelector('video');
  document.querySelectorAll('[data-film]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
    for (const track of video.textTracks) track.mode = 'showing';
    video.play().catch(() => {});
  }));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('close', () => video.pause());
}
