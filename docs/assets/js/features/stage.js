// The 3D scooter comes apart while the page scrolls.
// Frames load coarse to fine (every 16th, 8th, 4th ...), so scrubbing works after a few of them;
// until a frame has arrived, the nearest loaded one is shown.
import { $, $$, reducedMotion, slowNetwork } from '../core.js';

const PARALLEL = 6;

function loadOrder(count, finest) {
  const order = [];
  for (let stride = 16; stride >= finest; stride /= 2) {
    for (let i = 0; i < count; i += stride) if (!order.includes(i)) order.push(i);
  }
  if (!order.includes(count - 1)) order.splice(3, 0, count - 1);
  return order;
}

export function stage() {
  const root = $('.stage');
  if (!root || reducedMotion()) return;

  const canvas = $('canvas', root);
  const context = canvas.getContext('2d', { alpha: false });
  const captions = $$('.cap', root);
  const count = Number(root.dataset.frames);
  const folder = `${root.dataset.seq}${matchMedia('(max-width:760px)').matches ? 'm' : 'd'}/`;
  const frames = new Array(count);
  let shown = -1;
  let current = 0;
  let running = false;

  const progress = () => {
    const box = root.getBoundingClientRect();
    return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
  };

  const nearest = (index) => {
    for (let d = 0; d < count; d += 1) {
      if (frames[index - d]) return index - d;
      if (frames[index + d]) return index + d;
    }
    return -1;
  };

  const paint = () => {
    const index = nearest(Math.round(current * (count - 1)));
    if (index < 0 || index === shown) return;
    if (canvas.width !== frames[index].width) {
      canvas.width = frames[index].width;
      canvas.height = frames[index].height;
    }
    context.drawImage(frames[index], 0, 0);
    root.classList.add('live');
    shown = index;
  };

  const tick = () => {
    const target = progress();
    current += (target - current) * 0.22;           // eases the scrub between wheel steps
    if (Math.abs(target - current) < 0.002) current = target;
    captions.forEach((caption) => {
      caption.classList.toggle('on', target >= Number(caption.dataset.from) && target <= Number(caption.dataset.to));
    });
    paint();
    running = current !== target;
    if (running) requestAnimationFrame(tick);
  };
  const wake = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

  const queue = loadOrder(count, slowNetwork() ? 8 : 1);
  const next = async () => {
    const index = queue.shift();
    if (index === undefined) return;
    try {
      const response = await fetch(`${folder}${String(index).padStart(3, '0')}.avif`, { priority: 'low' });
      frames[index] = await createImageBitmap(await response.blob());
      wake();
    } catch { /* a missing frame is replaced by its neighbour */ }
    next();
  };
  const start = () => { for (let i = 0; i < PARALLEL; i += 1) next(); };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  wake();
}
