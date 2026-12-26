# Changelog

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
