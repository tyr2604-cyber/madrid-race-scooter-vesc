// JavaScript port of tools/launch_model.py. The controller constants come from the firmware file.
const G = 9.81;
const DT = 0.0005;
const TARGET = 60 / 3.6;
const SURFACES = { asphalt: [0.92, 0.66], gravel: [0.6, 0.42] };
const CAR = { mass: 120, radius: 0.14, inertia: 0.11, currentMax: 520, baseSpeed: 17.5, drag: 0.42 };

function grip(slip, peak, sliding) {
  const s = Math.abs(slip);
  const best = 0.12;
  const mu = s < best
    ? (peak * 2 * (s / best)) / (1 + (s / best) ** 2)
    : sliding + (peak - sliding) * Math.exp(-(s - best) / 0.18);
  return Math.sign(slip) * mu;
}

function launchControl(p) {
  let scale = p['lc-ramp-start'];
  let active = true;
  let previous = 0;
  let filtered = 0;
  return (v, current) => {
    filtered += p['lc-alpha'] * ((v - previous) / p['lc-dt'] - filtered);
    previous = v;
    const expected = p['lc-k-accel'] * current;
    if (!active) return scale;
    if (v > p['lc-exit-speed']) { active = false; scale = 1; }
    else if (expected > p['lc-a-min'] && filtered > p['lc-slip-ratio'] * expected) {
      scale = Math.max(p['lc-min-scale'], scale * p['lc-slip-cut']);
    } else scale = Math.min(1, scale + p['lc-ramp-rate'] * p['lc-dt']);
    return scale;
  };
}

/** Returns { t60, spin, trace: [{ t, ground, wheel, distance }] }, speeds in km/h, 100 points per second. */
export function simulate(params, surface, controlled, seconds = 8) {
  const [peak, sliding] = SURFACES[surface];
  const control = controlled ? launchControl(params) : null;
  const every = Math.round(params['lc-dt'] / DT);
  const trace = [];
  let v = 0; let omega = 0; let current = 0; let spin = 0; let scale = 1; let distance = 0;
  for (let i = 0; i < seconds / DT; i += 1) {
    const wheel = Math.max(omega * CAR.radius, 0);
    if (control && i % every === 0) scale = control(wheel, current);
    const demand = scale * CAR.currentMax * Math.min(1, CAR.baseSpeed / Math.max(wheel, 0.1));
    current += ((demand - current) * DT) / 0.008;
    const slip = (wheel - v) / Math.max(wheel, v, 0.6);
    const force = grip(slip, peak, sliding) * CAR.mass * G;
    const torque = params['lc-k-accel'] * current * CAR.mass * CAR.radius;
    omega += ((torque - force * CAR.radius) / CAR.inertia) * DT;
    v += ((force - CAR.drag * v * v) / CAR.mass) * DT;
    distance += v * DT;
    if (slip > 0.2) spin += DT;
    if (i % 20 === 0) trace.push({ t: i * DT, ground: v * 3.6, wheel: wheel * 3.6, distance });
    if (v >= TARGET) return { t60: i * DT, spin, trace };
  }
  return { t60: seconds, spin, trace };
}
