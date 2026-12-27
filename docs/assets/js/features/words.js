// The statement text darkens word by word as it is scrolled through.
export function words() {
  const text = document.querySelector('[data-reveal-words]');
  if (!text || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spans = text.textContent.trim().split(/\s+/).map((word) => {
    const span = document.createElement('span');
    span.textContent = `${word} `;
    return span;
  });
  text.replaceChildren(...spans);
  let queued = false;
  const update = () => {
    queued = false;
    const box = text.getBoundingClientRect();
    const progress = (innerHeight * 0.9 - box.top) / (box.height + innerHeight * 0.3);
    spans.forEach((span, i) => span.classList.toggle('dim', i / spans.length > progress));
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}
