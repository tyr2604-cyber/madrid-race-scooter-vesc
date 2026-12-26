/**
 * Full-screen photo viewer: click / Enter on any photo opens it.
 * Navigate with arrows, keyboard ← →, or swipe (the photo follows the finger);
 * swipe down, Esc or a click on the backdrop closes it.
 */
import { $, $$, lockScroll, onSwipe, trapFocus } from "../core/dom.js";
import { lang } from "../core/i18n.js";
import { PHOTOS, photoSrc } from "./photos.js";

export function initLightbox() {
  const box = $("#lightbox");
  const img = $("img", box);
  const caption = $("figcaption", box);
  let index = 0, unlock = null, returnFocus = null;

  function show(i, direction = 0) {
    index = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[index];
    img.style.transition = "none";
    img.style.transform = `translateX(${direction * 40}px)`;
    img.style.opacity = direction ? "0" : "1";
    img.src = photoSrc(p.id, 1600);
    img.alt = p[lang()];
    caption.textContent = `${index + 1} / ${PHOTOS.length} — ${p[lang()]}`;
    requestAnimationFrame(() => {
      img.style.transition = "";
      img.style.transform = "";
      img.style.opacity = "1";
    });
    // warm the cache for the neighbours, so swiping feels instant
    [index + 1, index - 1].forEach((k) => { new Image().src = photoSrc(PHOTOS[(k + PHOTOS.length) % PHOTOS.length].id, 1600); });
  }

  function open(id) {
    returnFocus = document.activeElement;
    show(PHOTOS.findIndex((p) => p.id === id));
    box.hidden = false;
    unlock = lockScroll();
    $(".lb-close", box).focus();
  }

  function close() {
    box.hidden = true;
    unlock?.();
    returnFocus?.focus();
  }

  document.addEventListener("click", (e) => {
    const fig = e.target.closest(".ph");
    if (fig && !e.target.closest(".lightbox")) open(fig.dataset.id);
  });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) {
      const fig = document.activeElement?.closest?.(".ph");
      if (fig && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(fig.dataset.id); }
      return;
    }
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(index + 1, 1);
    else if (e.key === "ArrowLeft") show(index - 1, -1);
    else trapFocus(box, e);
  });

  $(".lb-close", box).addEventListener("click", (e) => { e.stopPropagation(); close(); });
  $(".lb-prev", box).addEventListener("click", (e) => { e.stopPropagation(); show(index - 1, -1); });
  $(".lb-next", box).addEventListener("click", (e) => { e.stopPropagation(); show(index + 1, 1); });
  box.addEventListener("click", (e) => { if (e.target === box) close(); });

  onSwipe(box, {
    onMove(dx, dy) {
      img.style.transition = "none";
      if (Math.abs(dy) > Math.abs(dx) && dy > 0) {
        img.style.transform = `translateY(${dy}px) scale(${1 - Math.min(dy, 300) / 1500})`;
        box.style.backgroundColor = `rgba(5,6,9,${0.95 - Math.min(dy, 300) / 600})`;
      } else {
        img.style.transform = `translateX(${dx}px)`;
      }
    },
    onEnd(dx, dy, vx, vy) {
      img.style.transition = "";
      box.style.backgroundColor = "";
      if (dy > 120 || vy > 0.6) { img.style.transform = ""; close(); return; }
      if (Math.abs(dx) > 60 || Math.abs(vx) > 0.4) { show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); return; }
      img.style.transform = "";
    },
  });

  // Prev / next buttons are only useful when they can be seen
  $$(".lb-prev, .lb-next", box).forEach((b) => b.setAttribute("aria-hidden", "false"));
}
