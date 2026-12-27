// Arrow buttons for the horizontally scrolling photo strip (touch swipes natively).
export function strip() {
  const list = document.querySelector('.strip');
  if (!list) return;
  document.querySelectorAll('[data-strip]').forEach((button) => button.addEventListener('click', () => {
    list.scrollBy({ left: Number(button.dataset.strip) * list.clientWidth * 0.8, behavior: 'smooth' });
  }));
}
