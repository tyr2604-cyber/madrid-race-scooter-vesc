// Same linear derating as thermal-scale in firmware/vesc/bms_guard.lisp.
const T_WARN = 50;
const T_MAX = 60;
const FLOOR = 0.4;

export function heat() {
  const root = document.querySelector('[data-heat]');
  if (!root) return;
  const input = root.querySelector('input');
  const temp = root.querySelector('[data-temp]');
  const power = root.querySelector('[data-power]');
  const bar = root.querySelector('[data-powerbar]');
  const update = () => {
    const t = Number(input.value);
    const scale = Math.min(1, Math.max(FLOOR, 1 - (1 - FLOOR) * ((t - T_WARN) / (T_MAX - T_WARN))));
    temp.textContent = `${t} °C`;
    power.textContent = `${Math.round(scale * 100)} %`;
    bar.style.transform = `scaleX(${scale})`;
    root.classList.toggle('hot', t > T_WARN);
  };
  input.addEventListener('input', update);
  update();
}
