/** Top bar: becomes solid after the first scroll; the orange line shows reading progress. */
import { $ } from "../core/dom.js";

export function initNav() {
  const nav = $(".nav"), bar = $(".progress span");
  let queued = false;
  function update() {
    queued = false;
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("solid", y > 40);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
