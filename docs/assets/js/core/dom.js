/** Small DOM and environment helpers shared by every feature module. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

/** True when the user asked the OS for less motion. */
export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** GSAP, ScrollTrigger and Lenis are self-hosted and loaded with `defer`. */
export const motionLibs = () => Boolean(window.gsap && window.ScrollTrigger && window.Lenis);

/** localStorage can throw (private mode, blocked cookies) — never let it break the page. */
export const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage unavailable */ } },
};

/**
 * Lock page scrolling while an overlay is open (works with and without Lenis).
 * Returns an unlock function.
 */
export function lockScroll() {
  document.documentElement.style.overflow = "hidden";
  window.lenis?.stop();
  return () => { document.documentElement.style.overflow = ""; window.lenis?.start(); };
}

/** Keep keyboard focus inside `root` while it is open (Tab / Shift+Tab wrap around). */
export function trapFocus(root, event) {
  if (event.key !== "Tab") return;
  const items = $$("button, [href], video, [tabindex]:not([tabindex='-1'])", root).filter((el) => !el.hidden);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

/**
 * Pointer-based swipe recogniser with live drag feedback.
 * onMove(dx, dy) is called while dragging; onEnd(dx, dy, velocityX, velocityY) when released.
 */
export function onSwipe(el, { onMove = () => {}, onEnd = () => {} } = {}) {
  let start = null;
  el.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest("button, video")) return;
    start = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  });
  el.addEventListener("pointermove", (e) => {
    if (!start || e.pointerId !== start.id) return;
    onMove(e.clientX - start.x, e.clientY - start.y);
  });
  const finish = (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dt = Math.max(1, performance.now() - start.t);
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    onEnd(dx, dy, dx / dt, dy / dt);
  };
  el.addEventListener("pointerup", finish);
  el.addEventListener("pointercancel", finish);
}
