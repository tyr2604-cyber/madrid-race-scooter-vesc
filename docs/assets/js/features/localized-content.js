/**
 * Language-dependent pieces that are not plain [data-i18n] text:
 * decimal separators in the numbers, the story text split into words
 * (lit up on scroll) and the link to the engineering log in the right language.
 */
import { $, $$ } from "../core/dom.js";
import { formatNumber, onLanguageChange } from "../core/i18n.js";

const REPO = "https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/blob/main/";

function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.replaceChildren(...words.flatMap((w, i) => {
    const span = document.createElement("span");
    span.className = "w";
    span.textContent = w;
    return i < words.length - 1 ? [span, document.createTextNode(" ")] : [span];
  }));
}

export function initLocalizedContent() {
  onLanguageChange((lang) => {
    $$(".num-v").forEach((el) => { el.textContent = formatNumber(el.dataset.to, el.dataset.dec ? Number(el.dataset.dec) : 2); });
    $$(".hero-metrics strong").forEach((el) => { el.innerHTML = el.innerHTML.replace(/(\d)[.,](\d)/, `$1${lang === "de" ? "," : "."}$2`); });
    $$("[data-split]").forEach(splitWords);
    const log = $("#log-link");
    if (log) log.href = `${REPO}docs/${lang}/engineering-log.md`;
  });
}
