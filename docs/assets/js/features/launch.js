// Replays the measured launch in real time: 0 -> 60 km/h at 2.52 s, 100 km/h at 5.37 s.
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
  const root = document.querySelector('[data-launch]');
  if (!root) return;
  const button = root.querySelector('[data-run]');
  const output = root.querySelector('[data-speed]');
  const bar = root.querySelector('[data-bar]');
  const marks = root.querySelectorAll('[data-mark]');

  const paint = (speed) => {
    output.textContent = Math.floor(speed);
    bar.style.transform = `scaleX(${speed / 100})`;
    marks.forEach((m) => m.classList.toggle('hit', speed >= Number(m.dataset.mark)));
  };

  button.addEventListener('click', () => {
    button.disabled = true;
    const start = performance.now();
    const frame = (now) => {
      const t = (now - start) / 1000;
      paint(speedAt(t));
      if (t < POINTS[2][0]) requestAnimationFrame(frame);
      else { button.disabled = false; button.textContent = root.dataset.again; }
    };
    requestAnimationFrame(frame);
  });
  paint(0);
}
