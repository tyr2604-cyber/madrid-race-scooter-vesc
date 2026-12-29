// Replays the launch in real time: 60 km/h after 2.52 s, 100 km/h after 5.37 s.
import { $, $$ } from '../core.js';

const POINTS = [[0, 0], [2.52, 60], [5.37, 100]];

function speedAt(t) {
  for (let i = 1; i < POINTS.length; i += 1) {
    const [t0, v0] = POINTS[i - 1];
    const [t1, v1] = POINTS[i];
    if (t <= t1) return v0 + ((t - t0) / (t1 - t0)) * (v1 - v0);
  }
  return 100;
}

export function launch() {
  const root = $('[data-launch]');
  if (!root) return;
  const button = $('[data-run]', root);
  const output = $('[data-speed]', root);
  const bar = $('[data-bar]', root);
  const marks = $$('[data-mark]', root);

  const paint = (speed) => {
    output.textContent = Math.floor(speed);
    bar.style.transform = `scaleX(${speed / 100})`;
    marks.forEach((mark) => mark.classList.toggle('hit', speed >= Number(mark.dataset.mark)));
  };

  button.addEventListener('click', () => {
    button.disabled = true;
    const start = performance.now();
    const frame = (now) => {
      const t = Math.max(0, now - start) / 1000;
      paint(speedAt(t));
      if (t < POINTS[2][0]) { requestAnimationFrame(frame); return; }
      button.disabled = false;
      button.textContent = root.dataset.again;
    };
    requestAnimationFrame(frame);
  });
}
