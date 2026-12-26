/**
 * The film opens in a cinema overlay above the page: click the poster →
 * the video loads (nothing is downloaded before that) and starts playing.
 * Close with ×, Esc, a click on the backdrop or a swipe down.
 * The transcript under the poster follows the page language.
 */
import { $, escapeHtml, lockScroll, onSwipe, trapFocus } from "../core/dom.js";
import { data, onLanguageChange } from "../core/i18n.js";

export function initFilm() {
  const trigger = $("#film-open");
  const overlay = $("#cinema");
  const video = $("video", overlay);
  const frame = $(".cinema-frame", overlay);
  let unlock = null, returnFocus = null;

  function open(e) {
    e?.preventDefault();
    returnFocus = document.activeElement;
    if (!video.src) video.src = video.dataset.src;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("on"));
    unlock = lockScroll();
    video.play().catch(() => video.load());   // autoplay refused → still load, the play button is ready
    $(".cinema-close", overlay).focus();
  }

  function close() {
    video.pause();
    overlay.classList.remove("on");
    frame.style.transform = "";
    setTimeout(() => { overlay.hidden = true; }, 250);
    unlock?.();
    returnFocus?.focus();
  }

  [trigger, ...document.querySelectorAll("[data-film-open]")].forEach((el) => el.addEventListener("click", open));
  $(".cinema-close", overlay).addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", (e) => {
    if (overlay.hidden) return;
    if (e.key === "Escape") close();
    else trapFocus(overlay, e);
  });
  onSwipe(overlay, {
    onMove(dx, dy) { if (dy > 0) { frame.style.transition = "none"; frame.style.transform = `translateY(${dy}px)`; } },
    onEnd(dx, dy, vx, vy) { frame.style.transition = ""; if (dy > 120 || vy > 0.6) close(); else frame.style.transform = ""; },
  });

  const list = $("#transcript");
  onLanguageChange((lang) => {
    list.innerHTML = data.transcript
      .map((s) => `<li><b>${escapeHtml(s[`title_${lang}`])}</b>${escapeHtml(s[lang])}</li>`)
      .join("");
  });
}

/** The narrator loop next to the film only downloads and plays while it is on screen. */
export function initNarratorLoop() {
  const loop = $(".astra-loop");
  if (!loop || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loop.play().catch(() => {});
    else loop.pause();
  }, { rootMargin: "200px" }).observe(loop);
}
