# Changelog

## 5.0.0 (2026-12-29)
The project is now a case study that others can use.
- **3D scooter:** a detailed model built from photos of the real scooter replaces the drawing. It comes apart while scrolling and opens the film. Renders are labelled as renders.
- **Page:** rewritten around goal, role, problems, solutions and results. The first screen needs about 100 KB; images are AVIF, the page works offline after the first visit.
- **Simulator:** launch control against full current, with the constants of the firmware. Python version in `tools/launch_model.py`.
- **Configurator:** set your own limits and download `race.lisp`.
- **Tools:** `tools/telemetry.py` decodes the 28-byte telemetry frames; tests for both tools.
- **Film:** new opening, title and end card; 720p and 480p versions for phones and slow connections.
- Firmware logic unchanged.

## 4.0.0 — 2026-12-27
Rebuilt by tyr26 around new photos.
- **What did not work before:** the first screen showed a controller instead of the scooter; a zoom effect turned into huge pixels; build photos were hidden behind arrows; counters showed wrong numbers while running; the phone layout had no menu; animation libraries weighed about 260 KB; the story attributed parts of another scooter to the race scooter and claimed timing logs that were never part of the project.
- **Story corrected:** the race scooter is an ICe Q5 with VESC; unsupported statements removed.
- **Photos:** 44 photos, all on the page, EXIF-free.
- **Film (3:17):** re-made with the new photos, a new voice, new music and tyr26 as creator.
- **Page:** two static pages (EN `/`, DE `/de/`), no JavaScript libraries, launch replay, launch-control and heat-protection simulations, scooter carousel, photo viewer, film overlay.

## 3.0.0 — 2026-12-26
- **Film v4 (3:37):** opens with an animated blueprint of the scooter (the real photo comes after it); new "Repairs first" chapter with animated failure cards; the BMS is drawn as a schematic on the cells (photo removed); animated podium; ending reordered: 01 lots of firmware orders · 02 learned a lot · 03 racing contract.
- **Astra** now has two layers: the hand leaves the chin and gestures while explaining, on top of lip-sync, blinks, head and body motion.
- **New soundtrack:** upbeat 120 BPM track (kick, clap, hats, bass, arpeggio, hook) instead of the slow pad.
- **Project page:** film opens in a cinema overlay and loads only on click; swipe in the photo viewer (left/right, down to close) and in the overlay; responsive WebP photos; narrator loop plays only on screen; impact cards in the new order; BMS schematic instead of the photo.
- **Code:** page script split into ES modules (`core/`, `features/`); new `ARCHITECTURE.md`; CI also lints `scripts/`, parses the JavaScript and checks every local link.

## 2.1.0 — 2026-12-26
- **Race results added everywhere** (README EN/DE, logs, site, film): number 043, prize places, the pilot's racing contract with a Madrid team, and the new firmware orders that followed.
- **Six new photos** from the race and the race pack: race number 043, the 043 scooter, race start (unicycle class), the race scooter in Madrid, cells in assembly, smart BMS with 10 AWG leads. New "Race day" section on the site; photo inventory in `docs/assets/photos/README.md`.
- **Astra is now an animated character**: a 2D rig moves head, eyes (blinks), mouth (lip-sync to the voice), hand and body; she turns to the screen at every new shot. Idle loop on the site (VP9 with alpha, static fallback).
- Film v3 (3:07): new race-day and "what it led to" chapters.
- BMS link described accurately (smart BMS data link instead of a CAN claim).

## 2.0.0 — 2026-12-26
**Story & accuracy**
- The story now follows the hardware: reinforced factory boards still burned → swap to a VESC-based **MKS ESC 75200** (84 V / 200 A) → custom firmware. v1 claimed VESC firmware but never showed VESC hardware.
- Photo captions corrected: the "BMS wiring" photo shows signal wires on a controller board; the "finished race pack" was the stock Minimotors 16S6P pack. Two photos unrelated to this scooter were removed.

**Film (v2, 2:49)**
- New narrator (Astra, new robot) with voice-driven glow; one shot per sentence, matched to what is said; the real firmware code on screen for software sentences; illustrative telemetry labelled; subtitles never split mid-word; chapter titles fit one line.

**Project page (v2)**
- Scroll-driven, cinematic design: product hero on a giant word, zoom through "MADRID", word-by-word story, pinned figures, big build list with floating previews, horizontal gallery, firmware rows that type the real code and draw the curves, giant footer wordmark. GSAP/Lenis self-hosted, reduced-motion and no-JS fallbacks.
- HTML generated from one bilingual string table, English prefilled (readable without JS); CI fails if stale.

**Firmware**
- `bms_guard.lisp`: fail-safe when BMS data stops (`bms-msg-age`) — v1 treated missing data as 0 V and permanently derated; remote cap expires; length check on app data.
- `launch_control.lisp`: low-pass filtered acceleration for the slip test; `conf-set` only on real changes (v1 wrote the config 200×/s).
- Both modules run in their own thread; `race.lisp` combines them (VESC runs one LispBM program) — generated and checked in CI.

## 1.0.0 — 2026-12-26
- First version: bilingual docs, project page, film, reference firmware, accel_timer tool, CI.
