/**
 * Photo figures. Every [data-photos="18,20"] box and the gallery track are
 * filled from the generated photo list. Thumbnails are 800 px WebP with a
 * 1600 px source for large screens; the lightbox opens the 1600 px file.
 */
import { $, $$ } from "../core/dom.js";
import { data, lang, onLanguageChange } from "../core/i18n.js";

export const PHOTOS = data.photos;

export const photoSrc = (id, width) => `assets/ph/${id}-${width}.webp`;
export const captionOf = (id) => PHOTOS.find((p) => p.id === id)?.[lang()] || "";
const byNumber = (n) => PHOTOS.find((p) => p.id.startsWith(n.trim()));

function createFigure(photo) {
  const fig = document.createElement("figure");
  fig.className = "ph";
  fig.dataset.id = photo.id;
  fig.tabIndex = 0;
  fig.setAttribute("role", "button");
  const img = document.createElement("img");
  img.src = photoSrc(photo.id, 800);
  img.srcset = `${photoSrc(photo.id, 800)} 800w, ${photoSrc(photo.id, 1600)} 1600w`;
  img.sizes = "(max-width: 860px) 90vw, 40vw";
  img.loading = "lazy";
  img.decoding = "async";
  fig.append(img, document.createElement("figcaption"));
  return fig;
}

function updateCaptions() {
  $$(".ph").forEach((fig) => {
    const text = captionOf(fig.dataset.id);
    $("img", fig).alt = text;
    $("figcaption", fig).textContent = text;
  });
}

export function initPhotos() {
  $$("[data-photos]").forEach((box) => {
    box.dataset.photos.split(",").map(byNumber).filter(Boolean).forEach((p) => box.append(createFigure(p)));
  });
  const track = $("#gal-track");
  PHOTOS.forEach((p) => track.append(createFigure(p)));
  onLanguageChange(updateCaptions);
}
