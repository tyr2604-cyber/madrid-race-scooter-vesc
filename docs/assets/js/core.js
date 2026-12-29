// Small helpers shared by the features.
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True on data-saver or 2G/3G connections: heavy extras are skipped. */
export function slowNetwork() {
  const net = navigator.connection;
  return Boolean(net && (net.saveData || /(^|-)[23]g$/.test(net.effectiveType || '')));
}

/** 2.52 in English, 2,52 in German. */
export const decimal = (value, digits) => value.toLocaleString(document.documentElement.lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Call onSwipe(+1 | -1) after a horizontal drag. */
export function swipe(element, onSwipe) {
  let startX = null;
  element.addEventListener('pointerdown', (event) => { startX = event.clientX; });
  element.addEventListener('pointerup', (event) => {
    if (startX !== null && Math.abs(event.clientX - startX) > 50) onSwipe(event.clientX < startX ? 1 : -1);
    startX = null;
  });
}
