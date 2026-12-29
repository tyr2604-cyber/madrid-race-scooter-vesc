// Turns the sliders into a ready race.lisp: only the (def name value) lines of the original change.
import { $, $$, decimal } from '../core.js';

export function applyParams(source, values) {
  return Object.entries(values).reduce((text, [name, value]) => {
    const line = new RegExp(`^(\\(def\\s+${name}\\s+)-?[\\d.]+(\\))`, 'm');
    if (!line.test(text)) throw new Error(`${name} not found in the firmware`);
    return text.replace(line, `$1${value.toFixed(3)}$2`);
  }, source);
}

export function configurator() {
  const root = $('[data-tune]');
  if (!root) return;
  const inputs = $$('input[type=range]', root);
  const button = $('[data-get]', root);
  const status = $('.status', root);
  const curve = $('.curve polyline', root);
  const value = (name) => Number(inputs.find((input) => input.name === name).value);

  const update = () => {
    inputs.forEach((input) => { input.previousElementSibling.textContent = `${decimal(Number(input.value), input.step < 1 ? 2 : 0)} ${input.dataset.unit}`; });
    const [warn, max, floor] = [value('t-warn'), value('t-max'), value('p-floor')];
    const x = (celsius) => (celsius - 30) * 10;     // 30..70 degrees over 400 units
    const low = 110 - floor * 0.9;
    curve.setAttribute('points', `0,20 ${x(warn)},20 ${x(max)},${low} 400,${low}`);
    const valid = max >= warn + 2;
    button.disabled = !valid;
    status.textContent = valid ? '' : root.dataset.order;
  };

  button.addEventListener('click', async () => {
    try {
      const response = await fetch(root.dataset.tune);
      if (!response.ok) throw new Error(response.status);
      const values = Object.fromEntries(inputs.map((i) => [i.name, Number(i.value) / Number(i.dataset.factor)]));
      const url = URL.createObjectURL(new Blob([applyParams(await response.text(), values)], { type: 'text/plain' }));
      Object.assign(document.createElement('a'), { href: url, download: 'race.lisp' }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      status.textContent = root.dataset.done;
    } catch {
      status.textContent = root.dataset.err;
    }
  });
  root.addEventListener('input', update);
  update();
}
