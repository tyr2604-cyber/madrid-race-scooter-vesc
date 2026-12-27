// Tabbed carousel of the scooters; each panel carries its own colour theme.
export function machines() {
  const root = document.querySelector('[data-machines]');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  let index = 0;

  const show = (next, focus = false) => {
    index = (next + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    root.dataset.theme = panels[index].classList[1];
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') show(index + 1, true);
      if (event.key === 'ArrowLeft') show(index - 1, true);
    });
  });
  let startX = null;
  root.addEventListener('pointerdown', (event) => { startX = event.target.closest('button') ? null : event.clientX; });
  root.addEventListener('pointerup', (event) => {
    if (startX !== null && Math.abs(event.clientX - startX) > 60) show(index + (event.clientX < startX ? 1 : -1));
    startX = null;
  });
  show(0);
}
