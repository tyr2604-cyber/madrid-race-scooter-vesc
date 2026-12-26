/**
 * Scroll-driven motion (GSAP ScrollTrigger + Lenis smooth scrolling).
 * Only loaded when the libraries are present and the visitor allows motion;
 * otherwise the page stays fully usable as a static layout (.static styles).
 */
import { $, $$ } from "../core/dom.js";
import { formatNumber, onLanguageChange } from "../core/i18n.js";

export function initMotion({ firmware }) {
  const { gsap, ScrollTrigger, Lenis } = window;
  gsap.registerPlugin(ScrollTrigger);

  // ---------------------------------------------------------------- smooth scrolling
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  window.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length < 2 || !$(id)) return;
    e.preventDefault();
    lenis.scrollTo(id === "#top" ? 0 : id, { offset: -10 });
  }));

  const mm = gsap.matchMedia();
  const DESKTOP = "(min-width: 861px)", MOBILE = "(max-width: 860px)";

  // ---------------------------------------------------------------- hero
  gsap.from(".hero-word span", { yPercent: 40, opacity: 0, duration: 1.2, stagger: 0.08, ease: "power3.out" });
  gsap.from(".hero-product", { y: 80, opacity: 0, duration: 1.4, ease: "power3.out", delay: 0.2 });
  gsap.from(".hero-copy > *", { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.5 });
  gsap.from(".hero-metrics li", { x: 30, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.7 });
  mm.add(DESKTOP, () => {
    const L = $$(".hero-word span");
    gsap.timeline({ scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "+=120%", scrub: 0.6, pin: true } })
      .to(L[0], { xPercent: -120, opacity: 0.12 }, 0).to(L[1], { xPercent: -40, opacity: 0.12 }, 0)
      .to(L[2], { xPercent: 40, opacity: 0.12 }, 0).to(L[3], { xPercent: 120, opacity: 0.12 }, 0)
      .to(".hero-product", { scale: 1.32, rotate: 8, yPercent: -12, ease: "none" }, 0)
      .to(".hero-glow", { scaleX: 1.4, opacity: 0.5 }, 0)
      .to(".hero-copy", { y: -60, opacity: 0, ease: "power1.in" }, 0)
      .to(".hero-metrics li", { x: 40, opacity: 0, stagger: 0.05 }, 0)
      .to(".scroll-cue", { opacity: 0, duration: 0.2 }, 0);
  });

  // ---------------------------------------------------------------- mask: zoom through the letter I
  const word = $(".mask-word");
  function centreOnLetterI() {
    if (!word.firstChild) return;
    const text = word.textContent;
    let idx = text.lastIndexOf("I");
    if (idx < 0) idx = Math.floor(text.length / 2);
    const r = document.createRange(); r.setStart(word.firstChild, idx); r.setEnd(word.firstChild, idx + 1);
    const b = r.getBoundingClientRect(), w = word.getBoundingClientRect();
    gsap.set(word, { transformOrigin: `${((b.left + b.width / 2 - w.left) / w.width) * 100}% 55%` });
  }
  gsap.timeline({ scrollTrigger: { trigger: ".mask-stage", start: "top top", end: "+=160%", scrub: 0.6, pin: true,
    onRefreshInit: () => gsap.set(word, { scale: 1 }), onRefresh: centreOnLetterI } })
    .to(".mask-kicker", { opacity: 0, y: -30, duration: 0.15 }, 0)
    .to(".mask-sub", { opacity: 0, duration: 0.15 }, 0)
    .to(word, { scale: 22, ease: "power2.in", duration: 0.7 }, 0)
    .to(".mask-photo", { opacity: 1, duration: 0.25 }, 0.45)
    .to(word, { opacity: 0, duration: 0.1 }, 0.62)
    .to(".mask-sub", { opacity: 1, duration: 0.2 }, 0.78);

  // ---------------------------------------------------------------- story: words light up
  let storyTrigger = null;
  function bindStoryWords() {
    storyTrigger?.kill();
    const words = $$(".story-text .w");
    storyTrigger = ScrollTrigger.create({ trigger: ".story-text", start: "top 78%", end: "bottom 45%", scrub: true,
      onUpdate: (s) => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle("on", i < n)); } });
  }
  bindStoryWords();
  onLanguageChange(() => { bindStoryWords(); ScrollTrigger.refresh(); });

  // ---------------------------------------------------------------- numbers: pinned, one figure at a time
  function countUp(panel) {
    const el = $(".num-v", panel), to = Number(el.dataset.to), dec = el.dataset.dec ? Number(el.dataset.dec) : 2, o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.4, ease: "power3.out", onUpdate: () => { el.textContent = formatNumber(o.v, dec); } });
  }
  mm.add(DESKTOP, () => {
    const panels = $$(".num-panel"), dots = $$(".num-dots li");
    let active = 0;
    function go(i) {
      if (i === active) return;
      gsap.to(panels[active], { autoAlpha: 0, y: i > active ? -60 : 60, duration: 0.5, ease: "power2.in", overwrite: true });
      gsap.fromTo(panels[i], { autoAlpha: 0, y: i > active ? 60 : -60 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.15, overwrite: true });
      gsap.fromTo($(".num-img", panels[i]), { scale: 1.08 }, { scale: 1, duration: 1.2, ease: "power3.out" });
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      active = i;
      countUp(panels[i]);
    }
    dots[0].classList.add("on");
    ScrollTrigger.create({ trigger: ".numbers-stage", start: "top top", end: "+=220%", pin: true,
      onEnter: () => countUp(panels[0]),
      onUpdate: (s) => go(Math.min(panels.length - 1, Math.floor(s.progress * panels.length * 0.999))) });
    return () => gsap.set(panels, { clearProps: "all" });
  });
  mm.add(MOBILE, () => {
    $$(".num-panel").forEach((p) => ScrollTrigger.create({ trigger: p, start: "top 80%", once: true, onEnter: () => countUp(p) }));
  });

  // ---------------------------------------------------------------- build rows, gallery
  gsap.from(".row", { scrollTrigger: { trigger: ".rows", start: "top 80%" }, y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" });
  const track = $("#gal-track");
  mm.add(DESKTOP, () => {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    gsap.to(track, { x: () => -distance(), ease: "none",
      scrollTrigger: { trigger: ".gal-stage", start: "top top", end: () => `+=${distance()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true,
        onUpdate: (s) => { $(".gal-bar span").style.transform = `scaleX(${s.progress})`; } } });
  });

  // ---------------------------------------------------------------- firmware rows drive code + chart
  $$(".fw-row").forEach((r) => ScrollTrigger.create({ trigger: r, start: "top 55%", end: "bottom 55%",
    onToggle: (s) => { if (s.isActive) firmware.setStep(Number(r.dataset.step)); } }));

  // ---------------------------------------------------------------- reveals
  $$(".sec-head, .card, .skills > div, .film-grid > *, .poster, .race-grid, .race-stats li").forEach((el) => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: "top 88%" }, y: 50, opacity: 0, duration: 1, ease: "power3.out" });
  });
  gsap.to(".film-robot video", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".film", start: "top bottom", end: "bottom top", scrub: true } });
  ScrollTrigger.create({ trigger: ".giant", start: "top 90%", onEnter: () => $(".giant").classList.add("lit") });
  $$(".nav nav a").forEach((a) => {
    const section = $(a.getAttribute("href"));
    if (section) ScrollTrigger.create({ trigger: section, start: "top 50%", end: "bottom 50%", onToggle: (s) => a.classList.toggle("active", s.isActive) });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
  return { refresh: () => ScrollTrigger.refresh() };
}
