// Simplified model of firmware/vesc/launch_control.lisp with the same constants.
// The tyre is reduced to one grip limit: more current scale than that and the wheel slips.
const LC = { rampStart: 0.45, rampRate: 1.6, slipCut: 0.7, minScale: 0.35, dt: 0.005 };
const SECONDS = 2.5;

function simulate(grip) {
  const withLc = [];
  let scale = LC.rampStart;
  let slips = 0;
  let spinning = 0;
  let delay = 0; // the filtered acceleration needs a few loops to see a slip
  for (let i = 0; i <= SECONDS / LC.dt; i += 1) {
    const t = i * LC.dt;
    const limit = grip + 0.12 * (t / SECONDS); // a little more grip as speed builds
    if (scale > limit) {
      spinning += LC.dt;
      delay += 1;
      if (delay > 8) { scale = Math.max(LC.minScale, scale * LC.slipCut); slips += 1; delay = 0; }
    } else {
      delay = 0;
      scale = Math.min(1, scale + LC.rampRate * LC.dt);
    }
    withLc.push({ scale, limit });
  }
  const without = withLc.filter((p) => p.limit < 1).length * LC.dt;
  return { withLc, slips, spinning, without };
}

export function launchSim() {
  const root = document.querySelector('[data-sim]');
  if (!root) return;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const out = (name) => root.querySelector(`[data-out="${name}"]`);
  let grip = 0.82;
  let run = 0;

  const line = (points, value, color, dash = []) => {
    ctx.beginPath();
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    points.forEach((p, i) => {
      const x = 20 + (i / 500) * (canvas.width - 40);
      const y = canvas.height - 30 - value(p) * (canvas.height - 70);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  };

  const draw = (result, count) => {
    const points = result.withLc.slice(0, count);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 2;
    line(result.withLc, (p) => p.limit, '#8a929b', [10, 8]);
    ctx.lineWidth = 6;
    line(points, () => 1, '#d8362f');
    line(points, (p) => p.scale, '#1c2024');
  };

  const start = () => {
    const result = simulate(grip);
    const id = ++run;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const began = performance.now();
    const frame = (now) => {
      if (id !== run) return;
      const count = still ? 501 : Math.min(501, Math.ceil(((now - began) / (SECONDS * 1000)) * 501) + 1);
      draw(result, count);
      if (count < 501) { requestAnimationFrame(frame); return; }
      out('slips-with').textContent = result.slips;
      out('slips-without').textContent = '1';
      out('spin-with').textContent = `${result.spinning.toFixed(2)} s`;
      out('spin-without').textContent = `${result.without.toFixed(2)} s`;
    };
    requestAnimationFrame(frame);
  };

  root.querySelector('[data-go]').addEventListener('click', start);
  root.querySelectorAll('[data-grip]').forEach((button) => button.addEventListener('click', () => {
    grip = Number(button.dataset.grip);
    root.querySelectorAll('[data-grip]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    start();
  }));
  draw(simulate(grip), 0);
}
