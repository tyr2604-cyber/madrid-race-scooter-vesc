/**
 * Build steps: an accordion (one step open at a time). On desktop a preview
 * image follows the cursor while hovering a closed step.
 */
import { $, $$ } from "../core/dom.js";

export function initBuildRows({ onLayoutChange = () => {} } = {}) {
  const preview = $(".row-float");
  const rows = $$(".row");

  rows.forEach((row) => {
    const head = $(".row-head", row);
    head.addEventListener("click", () => {
      const opening = !row.classList.contains("open");
      rows.forEach((r) => { r.classList.remove("open"); $(".row-head", r).setAttribute("aria-expanded", "false"); });
      if (opening) {
        row.classList.add("open");
        head.setAttribute("aria-expanded", "true");
        preview.classList.remove("on");
      }
      setTimeout(onLayoutChange, 600);         // after the CSS height transition
    });
    head.addEventListener("mouseenter", () => {
      if (row.classList.contains("open")) return;
      preview.src = row.dataset.img;
      preview.classList.add("on");
    });
    head.addEventListener("mouseleave", () => preview.classList.remove("on"));
  });

  document.addEventListener("mousemove", (e) => {
    if (!preview.classList.contains("on")) return;
    preview.style.left = `${Math.min(e.clientX + 220, window.innerWidth - 190)}px`;
    preview.style.top = `${e.clientY}px`;
  }, { passive: true });
}
