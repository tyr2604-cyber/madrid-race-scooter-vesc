/* Champion of Madrid — project page behaviour (no dependencies) */
(function () {
  "use strict";

  var PHOTOS = [
    "01-race-scooter-workshop", "02-cockpit-display", "03-controller-kit", "04-stock-controller-burnt",
    "05-controller-power-stage", "06-controller-reinforced-traces", "07-silicone-wire", "08-xt90-phase-wiring",
    "09-cell-ncr18650", "10-cell-layout-spot-welder", "11-nickel-strip", "12-welded-pack",
    "13-bms-pack-wiring", "14-finished-pack", "15-deck-integration", "16-solder-station", "17-tyre-service"
  ];
  var DIMS = {"01-race-scooter-workshop": [1404, 1053], "02-cockpit-display": [1280, 1600], "03-controller-kit": [1600, 1200], "04-stock-controller-burnt": [1188, 1485], "05-controller-power-stage": [1116, 628], "06-controller-reinforced-traces": [1600, 900], "07-silicone-wire": [1280, 1600], "08-xt90-phase-wiring": [1600, 1200], "09-cell-ncr18650": [1600, 1199], "10-cell-layout-spot-welder": [1600, 1200], "11-nickel-strip": [1238, 1548], "12-welded-pack": [1238, 1548], "13-bms-pack-wiring": [1440, 1080], "14-finished-pack": [972, 1296], "15-deck-integration": [1280, 1600], "16-solder-station": [1600, 1067], "17-tyre-service": [1280, 1600]};
  var SRC = function (id) { return "assets/photos/" + id + ".jpg"; };
  var key = function (id) { return "ph." + id.slice(0, 2); };
  var REPO = "https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/blob/main/";
  var lang = "en";

  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || ""; }

  // ---------- language ----------
  function store(v) { try { localStorage.setItem("lang", v); } catch (e) { /* storage unavailable */ } }
  function stored() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }

  function applyLang(next) {
    lang = I18N[next] ? next : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); if (p.length === 2) el.setAttribute(p[0], t(p[1]));
      });
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.querySelectorAll(".ph").forEach(function (fig) {
      var cap = t(key(fig.dataset.id));
      var img = fig.querySelector("img"); img.alt = cap;
      var fc = fig.querySelector("figcaption"); if (fc) fc.textContent = cap;
    });
    var log = document.getElementById("log-link");
    if (log) log.href = REPO + "docs/" + (lang === "de" ? "de" : "en") + "/engineering-log.md";
    buildTranscript();
    var url = new URL(window.location.href);
    if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { store(b.dataset.lang); applyLang(b.dataset.lang); });
  });

  // ---------- photos ----------
  function figure(id) {
    var fig = document.createElement("figure");
    fig.className = "ph"; fig.dataset.id = id; fig.tabIndex = 0; fig.setAttribute("role", "button");
    var img = document.createElement("img");
    img.src = SRC(id); img.loading = "lazy"; img.decoding = "async";
    if (DIMS[id]) { img.width = DIMS[id][0]; img.height = DIMS[id][1]; }
    var fc = document.createElement("figcaption");
    fig.appendChild(img); fig.appendChild(fc);
    return fig;
  }
  function byNum(n) { return PHOTOS.filter(function (p) { return p.slice(0, 2) === n; })[0]; }

  document.querySelectorAll("[data-photos]").forEach(function (box) {
    box.dataset.photos.split(",").forEach(function (n) { box.appendChild(figure(byNum(n.trim()))); });
  });
  var grid = document.getElementById("gallery-grid");
  PHOTOS.forEach(function (id) { grid.appendChild(figure(id)); });

  // ---------- lightbox ----------
  var lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    lbImg.src = SRC(PHOTOS[cur]); lbImg.alt = t(key(PHOTOS[cur]));
    lbCap.textContent = (cur + 1) + " / " + PHOTOS.length + " — " + t(key(PHOTOS[cur]));
  }
  function open(id) {
    lastFocus = document.activeElement; show(PHOTOS.indexOf(id));
    lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus();
  }
  function close() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
    var fig = e.target.closest(".ph"); if (fig) open(fig.dataset.id);
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) {
      var fig = document.activeElement && document.activeElement.closest && document.activeElement.closest(".ph");
      if (fig && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(fig.dataset.id); }
      return;
    }
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "Tab") { // keep focus inside the dialog
      var f = lb.querySelectorAll("button"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  lb.querySelector(".lb-close").addEventListener("click", function (e) { e.stopPropagation(); close(); });
  lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(cur - 1); });
  lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null;
  });

  // ---------- transcript ----------
  function buildTranscript() {
    var ol = document.getElementById("transcript"); if (!ol) return;
    ol.innerHTML = "";
    for (var i = 1; t("tr." + i); i++) {
      var li = document.createElement("li"), b = document.createElement("b");
      b.textContent = t("trh." + i); li.appendChild(b); li.appendChild(document.createTextNode(t("tr." + i)));
      ol.appendChild(li);
    }
  }

  // ---------- reveal, counters, active nav ----------
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function count(el) {
    var to = parseFloat(el.dataset.to); if (reduce) { el.textContent = to.toFixed(2); return; }
    var t0 = null;
    function step(ts) {
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(2); if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll(".count").forEach(count);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    var links = {}; document.querySelectorAll(".nav nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach(function (s) { spy.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  var bar = document.querySelector(".progress span");
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }, { passive: true });

  // ---------- start: ?lang= > saved choice > English ----------
  var q = new URLSearchParams(window.location.search).get("lang");
  applyLang(q || stored() || "en");
})();
