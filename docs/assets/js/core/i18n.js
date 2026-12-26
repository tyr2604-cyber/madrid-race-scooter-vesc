/**
 * Language state (EN / DE). The dictionary is generated into window.I18N by
 * scripts/build_site.py. Features subscribe with onLanguageChange() and are
 * re-rendered whenever the visitor switches language.
 */
import { $$, storage } from "./dom.js";

const DATA = window.I18N;
const listeners = new Set();
let current = "en";

export const data = DATA;
export const lang = () => current;

/** Translate a key, falling back to English. */
export const t = (key) => DATA[current]?.[key] || DATA.en[key] || "";

/** Locale-aware decimal: 2.52 → "2,52" in German. */
export const formatNumber = (value, decimals) => {
  const s = Number(value).toFixed(decimals);
  return current === "de" ? s.replace(".", ",") : s;
};

export function onLanguageChange(fn) { listeners.add(fn); }

function applyStaticText() {
  document.documentElement.lang = current;
  $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (v) el.textContent = v; });
  $$("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === current)));
}

function syncUrl() {
  const url = new URL(window.location.href);
  if (current === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", current);
  history.replaceState(null, "", url.pathname + url.search + url.hash);
}

export function setLanguage(next) {
  current = DATA[next] ? next : "en";
  applyStaticText();
  listeners.forEach((fn) => fn(current));
  syncUrl();
}

/** Start language: ?lang= beats the saved choice, which beats English. */
export function initLanguage() {
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    storage.set("lang", b.dataset.lang);
    setLanguage(b.dataset.lang);
  }));
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  setLanguage(fromUrl || storage.get("lang") || "en");
}
