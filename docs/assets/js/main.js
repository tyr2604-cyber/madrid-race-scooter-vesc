/**
 * Champion of Madrid — project page entry point.
 *
 *   core/dom.js                 helpers: query, storage, scroll lock, focus trap, swipe
 *   core/i18n.js                EN / DE state, t(), number format, change events
 *   features/photos.js          photo figures (responsive WebP)
 *   features/lightbox.js        full-screen viewer with swipe
 *   features/film.js            film in a cinema overlay, transcript, narrator loop
 *   features/build-rows.js      build-step accordion with hover preview
 *   features/firmware.js        real firmware excerpts + chart
 *   features/localized-content  numbers, story words, log link per language
 *   features/nav.js             top bar state + reading progress
 *   features/motion.js          scroll scenes (only when motion is allowed)
 */
import { motionLibs, reducedMotion } from "./core/dom.js";
import { initLanguage } from "./core/i18n.js";
import { initPhotos } from "./features/photos.js";
import { initLightbox } from "./features/lightbox.js";
import { initFilm, initNarratorLoop } from "./features/film.js";
import { initBuildRows } from "./features/build-rows.js";
import { initFirmware } from "./features/firmware.js";
import { initLocalizedContent } from "./features/localized-content.js";
import { initNav } from "./features/nav.js";

const animated = motionLibs() && !reducedMotion;
if (!animated) document.documentElement.classList.add("static");

let motion = null;
initPhotos();
initLightbox();
initFilm();
initNarratorLoop();
initLocalizedContent();
initNav();
initBuildRows({ onLayoutChange: () => motion?.refresh() });
const firmware = initFirmware({ animated });
initLanguage();                       // renders all language-dependent content once

if (animated) {
  const { initMotion } = await import("./features/motion.js");
  motion = initMotion({ firmware });
} else {
  document.querySelector(".giant")?.classList.add("lit");
}
