/* Champion of Madrid — project page v2 (GSAP ScrollTrigger + Lenis, both self-hosted) */
(function () {
  "use strict";

  var D = window.I18N;
  var REPO = "https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/blob/main/";
  var lang = "en";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.Lenis);
  var animated = hasGsap && !reduce;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || ""; }
  function fmt(v, dec) { var s = v.toFixed(dec); return lang === "de" ? s.replace(".", ",") : s; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  if (!animated) document.documentElement.classList.add("static");

  // ------------------------------------------------------------ language
  function store(v) { try { localStorage.setItem("lang", v); } catch (e) { /* storage unavailable */ } }
  function stored() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }

  function splitWords(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = "";
    words.forEach(function (w, i) {
      var s = document.createElement("span"); s.className = "w"; s.textContent = w;
      el.appendChild(s); if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  function applyLang(next) {
    lang = D[next] ? next : "en";
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.dataset.i18n); if (v) el.textContent = v; });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        var p = pair.split(":"); if (p.length === 2) el.setAttribute(p[0], t(p[1]));
      });
    });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $$(".ph").forEach(function (fig) { var c = caption(fig.dataset.id); fig.querySelector("img").alt = c; fig.querySelector("figcaption").textContent = c; });
    $$(".num-v").forEach(function (el) { var d = el.dataset.dec ? +el.dataset.dec : 2; el.textContent = fmt(+el.dataset.to, d); });
    $$(".hero-metrics strong").forEach(function (el) { el.innerHTML = el.innerHTML.replace(/(\d)[.,](\d)/, "$1" + (lang === "de" ? "," : ".") + "$2"); });
    $$("[data-split]").forEach(splitWords);
    var log = $("#log-link"); if (log) log.href = REPO + "docs/" + lang + "/engineering-log.md";
    var ol = $("#transcript");
    if (ol) ol.innerHTML = D.transcript.map(function (s) { return "<li><b>" + esc(s["title_" + lang]) + "</b>" + esc(s[lang]) + "</li>"; }).join("");
    var cap = $("#chart-cap"); if (cap) cap.textContent = t(cap.dataset.i18n);
    if (window.storyWords) window.storyWords();
    if (window.ScrollTrigger && animated) ScrollTrigger.refresh();
    var url = new URL(window.location.href);
    if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { store(b.dataset.lang); applyLang(b.dataset.lang); }); });

  // ------------------------------------------------------------ photos
  var PH = D.photos;
  function byNum(n) { return PH.filter(function (p) { return p.id.slice(0, 2) === n; })[0]; }
  function caption(id) { var p = PH.filter(function (x) { return x.id === id; })[0]; return p ? p[lang] : ""; }
  function figure(p) {
    var fig = document.createElement("figure"); fig.className = "ph"; fig.dataset.id = p.id; fig.tabIndex = 0; fig.setAttribute("role", "button");
    var img = document.createElement("img"); img.src = "assets/photos/" + p.id + ".jpg"; img.loading = "lazy"; img.decoding = "async";
    var fc = document.createElement("figcaption"); fig.appendChild(img); fig.appendChild(fc); return fig;
  }
  $$("[data-photos]").forEach(function (box) { box.dataset.photos.split(",").forEach(function (n) { box.appendChild(figure(byNum(n.trim()))); }); });
  var track = $("#gal-track"); PH.forEach(function (p) { track.appendChild(figure(p)); });

  // ------------------------------------------------------------ lightbox
  var lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb), cur = 0, lastFocus = null;
  function show(i) { cur = (i + PH.length) % PH.length; lbImg.src = "assets/photos/" + PH[cur].id + ".jpg"; lbImg.alt = PH[cur][lang]; lbCap.textContent = (cur + 1) + " / " + PH.length + " — " + PH[cur][lang]; }
  function open(id) {
    lastFocus = document.activeElement; show(PH.map(function (p) { return p.id; }).indexOf(id));
    lb.hidden = false; document.documentElement.style.overflow = "hidden"; if (window.lenis) window.lenis.stop(); $(".lb-close", lb).focus();
  }
  function close() { lb.hidden = true; document.documentElement.style.overflow = ""; if (window.lenis) window.lenis.start(); if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) { var f = e.target.closest(".ph"); if (f && !e.target.closest(".lightbox")) open(f.dataset.id); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) {
      var f = document.activeElement && document.activeElement.closest && document.activeElement.closest(".ph");
      if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(f.dataset.id); }
      return;
    }
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "Tab") {
      var b = $$("button", lb), first = b[0], last = b[b.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $(".lb-close", lb).addEventListener("click", function (e) { e.stopPropagation(); close(); });
  $(".lb-prev", lb).addEventListener("click", function (e) { e.stopPropagation(); show(cur - 1); });
  $(".lb-next", lb).addEventListener("click", function (e) { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });

  // ------------------------------------------------------------ build rows (accordion + floating preview)
  var float = $(".row-float");
  $$(".row").forEach(function (row) {
    var head = $(".row-head", row);
    head.addEventListener("click", function () {
      var openNow = !row.classList.contains("open");
      $$(".row").forEach(function (r) { r.classList.remove("open"); $(".row-head", r).setAttribute("aria-expanded", "false"); });
      if (openNow) { row.classList.add("open"); head.setAttribute("aria-expanded", "true"); float.classList.remove("on"); }
      if (window.ScrollTrigger && animated) setTimeout(function () { ScrollTrigger.refresh(); }, 600);
    });
    head.addEventListener("mouseenter", function () { if (!row.classList.contains("open")) { float.src = row.dataset.img; float.classList.add("on"); } });
    head.addEventListener("mouseleave", function () { float.classList.remove("on"); });
  });
  document.addEventListener("mousemove", function (e) {
    if (float.classList.contains("on")) { float.style.left = Math.min(e.clientX + 220, window.innerWidth - 190) + "px"; float.style.top = e.clientY + "px"; }
  }, { passive: true });

  // ------------------------------------------------------------ firmware: the real code, typed
  var codeEl = $("#code"), codeName = $("#code-name"), chart = $(".chart"), chartCap = $("#chart-cap"), typing = null, step = 0;
  var KW = /^(def|defun|let|if|progn|loopwhile|setq|spawn|and|or|recv|free)$/;
  function e2(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function hiLine(line) {
    var ci = line.indexOf(";"), code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : "";
    var out = e2(code).replace(/(\(|\))|('[\w-]+)|(-?\b\d+(?:\.\d+)?\b)|([A-Za-z][\w-]*)/g, function (m, p, sy, nu, w) {
      if (p) return '<span class="pa">' + p + "</span>";
      if (sy) return '<span class="sy">' + sy + "</span>";
      if (nu) return '<span class="nu">' + nu + "</span>";
      if (w && KW.test(w)) return '<span class="kw">' + w + "</span>";
      return m;
    });
    return out + (com ? '<span class="cm">' + e2(com) + "</span>" : "");
  }
  function renderCode(snip, upto) {
    codeEl.innerHTML = snip.lines.slice(0, upto).map(function (l, i) {
      var n = snip.start + i, row = '<span class="ln">' + n + "</span>" + hiLine(l);
      return snip.hl.indexOf(n) >= 0 ? '<span class="hl">' + row + "</span>" : row;
    }).join("\n") + '<span class="caret"></span>';
  }
  function drawCurve(sel) {
    var c = $(sel + " .curve", chart);
    if (!animated) { c.style.strokeDashoffset = 0; return; }
    gsap.fromTo(c, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" });
  }
  function setStep(n) {
    if (n === step) return; step = n;
    $$(".fw-row").forEach(function (r) { r.classList.toggle("on", +r.dataset.step === n); });
    var snip = D.code[n - 1]; codeName.textContent = snip.file;
    clearInterval(typing);
    if (!animated) renderCode(snip, snip.lines.length);
    else { var k = 0; typing = setInterval(function () { k++; renderCode(snip, k); if (k >= snip.lines.length) clearInterval(typing); }, 45); }
    var derate = n >= 3; chart.classList.toggle("derate", derate);
    chartCap.dataset.i18n = derate ? "fw.c2" : "fw.c1"; chartCap.textContent = t(chartCap.dataset.i18n);
    if (n === 1) drawCurve(".c-launch");
    if (n === 3) {
      drawCurve(".c-derate");
      if (animated) {
        var dot = $(".temp", chart), o = { p: 0 };
        gsap.to(o, { p: 1, duration: 2.2, ease: "power1.inOut", onUpdate: function () {
          var x = 40 + 350 * o.p, y = x < 190 ? 30 : x > 300 ? 104 : 30 + 74 * (x - 190) / 110;
          dot.setAttribute("cx", x); dot.setAttribute("cy", y);
        } });
      }
    }
  }

  // ------------------------------------------------------------ nav state & progress
  var nav = $(".nav"), bar = $(".progress span");
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("solid", y > 40); bar.style.width = (h > 0 ? y / h * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ------------------------------------------------------------ start: ?lang= > saved > English
  var q = new URLSearchParams(window.location.search).get("lang");
  applyLang(q || stored() || "en");
  setStep(1);

  if (!animated) {
    $$(".fw-row").forEach(function (r) { r.classList.add("on"); });
    $(".giant").classList.add("lit");
    return;
  }

  // ------------------------------------------------------------ motion
  gsap.registerPlugin(ScrollTrigger);
  var lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  window.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2 || !$(id)) return;
      e.preventDefault(); lenis.scrollTo(id === "#top" ? 0 : id, { offset: -10 });
    });
  });

  var mm = gsap.matchMedia();

  // intro
  gsap.from(".hero-word span", { yPercent: 40, opacity: 0, duration: 1.2, stagger: .08, ease: "power3.out" });
  gsap.from(".hero-product", { y: 80, opacity: 0, duration: 1.4, ease: "power3.out", delay: .2 });
  gsap.from(".hero-copy > *", { y: 30, opacity: 0, duration: 1, stagger: .1, ease: "power3.out", delay: .5 });
  gsap.from(".hero-metrics li", { x: 30, opacity: 0, duration: .9, stagger: .1, ease: "power3.out", delay: .7 });

  // hero — letters spread, product rises and turns
  mm.add("(min-width: 861px)", function () {
    var L = $$(".hero-word span");
    gsap.timeline({ scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "+=120%", scrub: 0.6, pin: true } })
      .to(L[0], { xPercent: -120, opacity: .12 }, 0).to(L[1], { xPercent: -40, opacity: .12 }, 0)
      .to(L[2], { xPercent: 40, opacity: .12 }, 0).to(L[3], { xPercent: 120, opacity: .12 }, 0)
      .to(".hero-product", { scale: 1.32, rotate: 8, yPercent: -12, ease: "none" }, 0)
      .to(".hero-glow", { scaleX: 1.4, opacity: .5 }, 0)
      .to(".hero-copy", { y: -60, opacity: 0, ease: "power1.in" }, 0)
      .to(".hero-metrics li", { x: 40, opacity: 0, stagger: .05 }, 0)
      .to(".scroll-cue", { opacity: 0, duration: .2 }, 0);
  });

  // mask — zoom through the letter I into the photo
  (function () {
    var word = $(".mask-word");
    function setOrigin() {
      var text = word.textContent, idx = text.lastIndexOf("I"); if (idx < 0) idx = Math.floor(text.length / 2);
      if (!word.firstChild) return;
      var r = document.createRange(); r.setStart(word.firstChild, idx); r.setEnd(word.firstChild, idx + 1);
      var b = r.getBoundingClientRect(), w = word.getBoundingClientRect(), s = gsap.getProperty(word, "scale") || 1;
      gsap.set(word, { transformOrigin: ((b.left + b.width / 2 - w.left) / w.width * 100) + "% 55%" });
      return s;
    }
    gsap.timeline({ scrollTrigger: { trigger: ".mask-stage", start: "top top", end: "+=160%", scrub: 0.6, pin: true, onRefreshInit: function () { gsap.set(word, { scale: 1 }); }, onRefresh: setOrigin } })
      .to(".mask-kicker", { opacity: 0, y: -30, duration: .15 }, 0)
      .to(".mask-sub", { opacity: 0, duration: .15 }, 0)
      .to(word, { scale: 22, ease: "power2.in", duration: .7 }, 0)
      .to(".mask-photo", { opacity: 1, duration: .25 }, .45)
      .to(word, { opacity: 0, duration: .1 }, .62)
      .to(".mask-sub", { opacity: 1, duration: .2 }, .78);
  })();

  // story — words light up
  var stw = null;
  window.storyWords = function () {
    if (stw) stw.kill();
    var words = $$(".story-text .w");
    stw = ScrollTrigger.create({ trigger: ".story-text", start: "top 78%", end: "bottom 45%", scrub: true,
      onUpdate: function (s) { var n = Math.round(s.progress * words.length); words.forEach(function (w, i) { w.classList.toggle("on", i < n); }); } });
  };
  window.storyWords();

  // numbers — pinned, one figure at a time
  function count(panel) {
    var el = $(".num-v", panel), to = +el.dataset.to, dec = el.dataset.dec ? +el.dataset.dec : 2, o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.4, ease: "power3.out", onUpdate: function () { el.textContent = fmt(o.v, dec); } });
  }
  mm.add("(min-width: 861px)", function () {
    var panels = $$(".num-panel"), dots = $$(".num-dots li"), active = 0;
    function go(i) {
      if (i === active) return;
      gsap.to(panels[active], { autoAlpha: 0, y: i > active ? -60 : 60, duration: .5, ease: "power2.in", overwrite: true });
      gsap.fromTo(panels[i], { autoAlpha: 0, y: i > active ? 60 : -60 }, { autoAlpha: 1, y: 0, duration: .7, ease: "power3.out", delay: .15, overwrite: true });
      gsap.fromTo($(".num-img", panels[i]), { scale: 1.08 }, { scale: 1, duration: 1.2, ease: "power3.out" });
      dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
      active = i; count(panels[i]);
    }
    dots[0].classList.add("on");
    ScrollTrigger.create({ trigger: ".numbers-stage", start: "top top", end: "+=220%", pin: true,
      onEnter: function () { count(panels[0]); },
      onUpdate: function (s) { go(Math.min(panels.length - 1, Math.floor(s.progress * panels.length * 0.999))); } });
    return function () { gsap.set(panels, { clearProps: "all" }); };
  });
  mm.add("(max-width: 860px)", function () {
    $$(".num-panel").forEach(function (p) { ScrollTrigger.create({ trigger: p, start: "top 80%", once: true, onEnter: function () { count(p); } }); });
  });

  // build rows — slide in
  gsap.from(".row", { scrollTrigger: { trigger: ".rows", start: "top 80%" }, y: 60, opacity: 0, duration: .9, stagger: .1, ease: "power3.out" });

  // gallery — horizontal scroll
  mm.add("(min-width: 861px)", function () {
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
    gsap.to(track, { x: function () { return -dist(); }, ease: "none",
      scrollTrigger: { trigger: ".gal-stage", start: "top top", end: function () { return "+=" + dist(); }, scrub: 0.6, pin: true, invalidateOnRefresh: true,
        onUpdate: function (s) { $(".gal-bar span").style.width = s.progress * 100 + "%"; } } });
  });

  // firmware — each row drives the code and the chart
  $$(".fw-row").forEach(function (r) {
    ScrollTrigger.create({ trigger: r, start: "top 55%", end: "bottom 55%", onToggle: function (s) { if (s.isActive) setStep(+r.dataset.step); } });
  });

  // headings & cards
  $$(".sec-head, .card, .skills > div, .film-grid > *, .player").forEach(function (el) {
    gsap.from(el, { scrollTrigger: { trigger: el, start: "top 85%" }, y: 50, opacity: 0, duration: 1, ease: "power3.out" });
  });
  gsap.to(".film-robot img", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".film", start: "top bottom", end: "bottom top", scrub: true } });

  // footer wordmark fills in
  ScrollTrigger.create({ trigger: ".giant", start: "top 90%", onEnter: function () { $(".giant").classList.add("lit"); } });

  // active nav link
  $$(".nav nav a").forEach(function (a) {
    var sec = $(a.getAttribute("href"));
    if (sec) ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: function (s) { a.classList.toggle("active", s.isActive); } });
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
