// Two scooters start side by side: with launch control and with full current at once.
import { $, $$, decimal, reducedMotion } from '../core.js';
import { simulate } from './launch-model.js';

const CHART_MAX = 100;                              // km/h at the top edge

export function simulator() {
  const root = $('[data-sim]');
  if (!root) return;
  const params = JSON.parse(root.dataset.sim);
  const svg = $('.trace svg', root);
  let surface = 'asphalt';
  let run = 0;

  const seconds = (value) => `${decimal(value, 2)} s`;
  const points = (trace, key, duration) => trace
    .filter((_, i) => i % 3 === 0)
    .map((p) => `${((p.t / duration) * 1000).toFixed(1)},${(300 - (Math.min(p[key], CHART_MAX) / CHART_MAX) * 300).toFixed(1)}`)
    .join(' ');

  const start = () => {
    const id = run += 1;
    const lanes = ['on', 'off'].map((name) => {
      const lane = $(`[data-lane="${name}"]`, root);
      return { name, result: simulate(params, surface, name === 'on'), lane, img: $('img', lane), t60: $('[data-t60]', lane), spin: $('[data-spin]', lane) };
    });
    const duration = Math.max(...lanes.map((l) => l.result.t60));
    const finish = Math.min(...lanes.map((l) => l.result.trace.at(-1).distance));
    const began = performance.now();

    const frame = (now) => {
      if (id !== run) return;
      const t = reducedMotion() ? duration : Math.max(0, now - began) / 1000;
      lanes.forEach(({ name, result, img, t60, spin }) => {
        const { trace } = result;
        const seen = trace.slice(0, Math.max(1, Math.min(trace.length, Math.round(t * 100))));
        const last = seen.at(-1);
        const room = img.parentElement.clientWidth - img.clientWidth;
        const shake = last.wheel - last.ground > 8 && t < result.t60 ? Math.sin(t * 90) * 1.5 : 0;
        img.style.transform = `translate(${Math.min(1, last.distance / finish) * room}px, ${shake}px)`;
        t60.textContent = seconds(Math.min(t, result.t60));
        if (t >= result.t60) spin.textContent = seconds(result.spin);
        $(`.${name}:not(.wheel)`, svg).setAttribute('points', points(seen, 'ground', duration));
        $(`.${name}.wheel`, svg).setAttribute('points', points(seen, 'wheel', duration));
      });
      if (t < duration) requestAnimationFrame(frame);
    };
    lanes.forEach((lane) => { lane.spin.textContent = '–'; });
    requestAnimationFrame(frame);
  };

  // first run starts by itself once the lanes are on screen
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (!run) start();
  }, { threshold: 0.6 });
  observer.observe($('.lanes', root));

  $('[data-go]', root).addEventListener('click', start);
  $$('[data-surface]', root).forEach((button) => button.addEventListener('click', () => {
    surface = button.dataset.surface;
    $$('[data-surface]', root).forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    start();
  }));
}
