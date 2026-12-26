/**
 * Firmware section: three steps, each shows a real excerpt of the firmware
 * (typed in with syntax highlighting) and drives the chart next to it.
 * Excerpts come from firmware/vesc/*.lisp, extracted by scripts/build_site.py.
 */
import { $, $$ } from "../core/dom.js";
import { data, t, onLanguageChange } from "../core/i18n.js";

const KEYWORDS = /^(def|defun|let|if|progn|loopwhile|setq|spawn|and|or|recv|free)$/;
const TOKEN = /(\(|\))|('[\w-]+)|(-?\b\d+(?:\.\d+)?\b)|([A-Za-z][\w-]*)/g;
const escapeCode = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

/** One line of LispBM → highlighted HTML (comments start at ';'). */
export function highlightLine(line) {
  const cut = line.indexOf(";");
  const code = cut >= 0 ? line.slice(0, cut) : line;
  const comment = cut >= 0 ? line.slice(cut) : "";
  const html = escapeCode(code).replace(TOKEN, (m, paren, sym, num, word) => {
    if (paren) return `<span class="pa">${paren}</span>`;
    if (sym) return `<span class="sy">${sym}</span>`;
    if (num) return `<span class="nu">${num}</span>`;
    if (word && KEYWORDS.test(word)) return `<span class="kw">${word}</span>`;
    return m;
  });
  return html + (comment ? `<span class="cm">${escapeCode(comment)}</span>` : "");
}

export function initFirmware({ animated }) {
  const codeEl = $("#code"), fileName = $("#code-name"), chart = $(".chart"), chartCap = $("#chart-cap");
  let typing = null, step = 0;

  function renderCode(snippet, upto) {
    codeEl.innerHTML = snippet.lines.slice(0, upto).map((line, i) => {
      const n = snippet.start + i;
      const row = `<span class="ln">${n}</span>${highlightLine(line)}`;
      return snippet.hl.includes(n) ? `<span class="hl">${row}</span>` : row;
    }).join("\n") + '<span class="caret"></span>';
  }

  function drawCurve(selector) {
    const curve = $(`${selector} .curve`, chart);
    if (!animated) { curve.style.strokeDashoffset = 0; return; }
    gsap.fromTo(curve, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" });
  }

  function sweepTemperature() {
    const dot = $(".temp", chart), o = { p: 0 };
    gsap.to(o, {
      p: 1, duration: 2.2, ease: "power1.inOut",
      onUpdate() {
        const x = 40 + 350 * o.p;
        const y = x < 190 ? 30 : x > 300 ? 104 : 30 + 74 * (x - 190) / 110;   // follows the derating curve
        dot.setAttribute("cx", x); dot.setAttribute("cy", y);
      },
    });
  }

  function setStep(n) {
    if (n === step) return;
    step = n;
    $$(".fw-row").forEach((r) => r.classList.toggle("on", Number(r.dataset.step) === n));
    const snippet = data.code[n - 1];
    fileName.textContent = snippet.file;
    clearInterval(typing);
    if (!animated) renderCode(snippet, snippet.lines.length);
    else {
      let k = 0;
      typing = setInterval(() => { renderCode(snippet, ++k); if (k >= snippet.lines.length) clearInterval(typing); }, 45);
    }
    const derate = n >= 3;
    chart.classList.toggle("derate", derate);
    chartCap.dataset.i18n = derate ? "fw.c2" : "fw.c1";
    chartCap.textContent = t(chartCap.dataset.i18n);
    if (n === 1) drawCurve(".c-launch");
    if (n === 3) { drawCurve(".c-derate"); if (animated) sweepTemperature(); }
  }

  onLanguageChange(() => { chartCap.textContent = t(chartCap.dataset.i18n); });
  setStep(1);
  if (!animated) $$(".fw-row").forEach((r) => r.classList.add("on"));
  return { setStep };
}
