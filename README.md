<div align="center">

**🇬🇧 English** · [🇩🇪 Deutsch](README.de.md)

<img src="docs/assets/img/astra-avatar.png" width="120" alt="Astra, the AI narrator of this project" />

# Champion of Madrid

### A stock e-scooter rebuilt into a race machine — from the copper up to the firmware

**VESC-based controller · Custom LispBM launch control · BMS telemetry with thermal power limiting · Spot-welded battery · High-current rewiring**

[![0–60 km/h](https://img.shields.io/badge/0%E2%80%9360_km%2Fh-2.52_s-ff8a00?style=for-the-badge)](#-results)
[![0–100 km/h](https://img.shields.io/badge/0%E2%80%93100_km%2Fh-%3C5.37_s-ff8a00?style=for-the-badge)](#-results)
[![Race number](https://img.shields.io/badge/%23043-prize_places-111?style=for-the-badge)](#-race-day)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)
![VESC](https://img.shields.io/badge/VESC-LispBM-1f6feb)
![Python](https://img.shields.io/badge/tools-Python_3.10%2B-3776ab)
![License](https://img.shields.io/badge/license-MIT-green)

[**🌐 Interactive project page**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/) · [**▶ Film (3:37)**](docs/assets/video/champion-of-madrid.mp4) · [**📓 Engineering log**](docs/en/engineering-log.md)

<img src="docs/assets/img/poster.jpg" width="860" alt="Frame from the project film: animated blueprint of the scooter, Astra narrating on the right" />

</div>

---

## TL;DR

A friend wanted to race in Madrid's e-scooter speed scene. His scooter was a stock **60 V** machine built for the city: a **16S6P** pack and a factory controller. Under race current the wiring heats up, the voltage sags and the controller burns. I rebuilt the electrical system end to end and wrote the software that controls it:

| Layer | What I did | Why it mattered |
|---|---|---|
| **Repairs first** | Fixed what breaks on race scooters: burned MOSFETs, melted connectors, loose phase wires, sagging cells | A reliable base before any tuning |
| **Stock limits** | Reinforced factory controller traces with hand-soldered bus bars — they still burned | Proved the factory controller had to go: no headroom, no reprogramming |
| **Controller** | Swapped in a **VESC-based MKS ESC 75200** (84 V / 20S, 200 A continuous, 300 A peak) | Open firmware I can program, real current capability |
| **Copper** | Thick high-strand silicone cable, XT90 high-current connectors | Less resistance → less heat and sag, more power at the wheel |
| **Battery** | Sorted cells and **spot-welded** a custom pack with nickel strip | Strong, low-resistance joints without heat-damaging the cells |
| **Integration** | Smart BMS (10 AWG leads) on the race pack, wired to the controller from the schematics | Both sides share one live picture of the pack |
| **Firmware (VESC)** | **Launch control** in LispBM: current ramp, slip detection, recovery | No wheelspin — all power goes into acceleration |
| **Firmware (BMS side)** | **Live telemetry** + **thermal derating** + **remote power cap**, fail-safe | The team sees the pack in real time; the pilot reaches the finish |

**Result:** 0–60 km/h in **2.52 s**, 0–100 km/h in **under 5.37 s**. Racing as **number 043**, the pilot took **prize places** — and the results paid off for both of us: **he signed a contract with a Madrid racing team** (today he races electric unicycles and e-scooters), and **I started receiving new orders to develop firmware** for other riders and companies.

---

## Contents

1. [System architecture](#-system-architecture)
2. [The build, step by step](#-the-build-step-by-step)
3. [Firmware](#-firmware)
4. [Results](#-results)
5. [Race day](#-race-day)
6. [Impact](#-impact)
7. [The film](#-the-film)
8. [Repository structure](#-repository-structure)
9. [Skills demonstrated](#-skills-demonstrated)

---

## 🧩 System architecture

```mermaid
flowchart LR
    subgraph Pack["Race battery (spot-welded)"]
        CELLS["Li-ion cells<br/>nickel-strip groups"]
        BMS["BMS"]
        CELLS -- "cell voltages<br/>temperatures" --> BMS
    end
    subgraph Drive["Drivetrain"]
        VESC["MKS ESC 75200 (VESC)<br/>launch_control.lisp<br/>bms_guard.lisp"]
        MOTOR["Hub motor"]
        VESC -- "U / V / W" --> MOTOR
    end
    THROTTLE["Throttle / brake"] --> VESC
    Pack -- "main current<br/>silicone cable + XT90" --> VESC
    BMS -- "data link: voltages, temps, SoC" --> VESC
    VESC -- "telemetry 10 Hz" --> TEAM["Team / pit<br/>phone app"]
    TEAM -. "remote power cap" .-> VESC
```

The key design decision: **the BMS and the motor controller talk to each other.** The BMS knows cell temperatures and voltages; the controller knows current and speed. Combining both lets the firmware react *before* the pack is damaged — by scaling the current limit instead of cutting power.

## 🔧 The build, step by step

> Every decision and lesson in detail: **[Engineering log →](docs/en/engineering-log.md)**

### 1 · Stock limits — why the factory controller had to go

<img src="docs/assets/photos/05-reinforced-power-stage.jpg" width="32%" alt="Factory controller power stage reinforced with hand-soldered bus bars" /> <img src="docs/assets/photos/06-reinforced-phases.jpg" width="32%" alt="Phases U, V, W reinforced" /> <img src="docs/assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Reinforced factory controller that burned under race current" />

Factory controllers have thin power traces. I reinforced them by hand with solid bus bars along every phase — it helped, but under race current even a reinforced board burned, and a factory controller cannot be reprogrammed. That decided it: **new controller, then new software.**

### 2 · A VESC heart

<img src="docs/assets/photos/08-vesc-mks-75200.jpg" width="49%" alt="MKS ESC 75200, a VESC-based motor controller" /> <img src="docs/assets/photos/03-stock-pack-16s.jpg" width="24%" alt="Stock 16S6P 60 V 24 Ah battery pack" />

The race build got a **Makerbase MKS ESC 75200** — a VESC-based controller rated for 84 V (20S), 200 A continuous and 300 A peak, with an STM32F405 running open VESC firmware. That gave current headroom over the stock 16S system *and* a platform for my own control logic (LispBM scripts run on the controller itself).

### 3 · New copper

<img src="docs/assets/photos/09-silicone-wire.jpg" width="32%" alt="High-strand silicone cable" /> <img src="docs/assets/photos/10-xt90-wiring.jpg" width="32%" alt="XT90 main connector and new wiring" />

Thick high-strand silicone cable and XT90 high-current connectors replaced the original wiring. Resistive loss grows with the **square** of the current (P = I²·R) — at race currents every milliohm becomes heat and voltage sag.

### 4 · A battery built by hand

<img src="docs/assets/photos/21-race-pack-cells.jpg" width="24%" alt="Race pack cells in assembly" /> <img src="docs/assets/photos/12-cells-spot-welder.jpg" width="24%" alt="Cells laid out next to the spot welder" /> <img src="docs/assets/photos/13-nickel-strip.jpg" width="24%" alt="Nickel strip" /> <img src="docs/assets/photos/14-welded-pack.jpg" width="24%" alt="Spot-welded parallel groups" />

Cells were sorted, laid out and **spot-welded** with nickel strip. A weld delivers its energy in milliseconds, so the cells never heat up the way they would under a soldering iron, and the joints stay strong and low-resistance.

### 5 · Schematics & BMS

<img src="docs/assets/img/bms-schematic.svg" width="56%" alt="Schematic: smart BMS on the race pack, balance leads to every cell group, 10 AWG main leads" /> <img src="docs/assets/photos/07-controller-signal-pads.jpg" width="40%" alt="Signal wires soldered to controller pads" />

A smart BMS with 10 AWG silicone leads went onto the race pack. Working from the schematics, I connected it to the controller, so battery and controller share one picture of the system — the basis for the firmware below.

## 💻 Firmware

> Code, tuning guide and telemetry format: **[`firmware/`](firmware/)**

Two LispBM modules run on the VESC. Each starts its own thread, and [`race.lisp`](firmware/vesc/race.lisp) combines them into the single program VESC Tool uploads (generated by `scripts/build_firmware.py`, checked in CI).

**[`launch_control.lisp`](firmware/vesc/launch_control.lisp) — no wheelspin at the start**

1. **Ramp** the motor-current limit along a tuned profile instead of a step.
2. **Detect slip**: compare the (low-pass filtered) wheel acceleration with what the motor current can explain.
3. **Back off and recover**: on slip, scale the limit down briefly, then ramp back to the grip limit — 200 times a second.
4. Hand over to normal limits above ~60 km/h. Config writes are rate-limited, so the controller is not flooded with `conf-set` calls.

**[`bms_guard.lisp`](firmware/vesc/bms_guard.lisp) — telemetry, thermal guard, fail-safe**

- **Telemetry:** pack voltage, min/max cell voltage, current, max cell temperature, SoC and the applied power scale as a 28-byte frame at 10 Hz.
- **Thermal guard:** linear derating between `T_warn` and `T_max`, never below a 40 % floor — the pilot always reaches the finish.
- **Remote cap:** the team can lower the limit from the pit; the cap expires if the link goes quiet.
- **Fail-safe:** if BMS messages stop (`bms-msg-age`), a conservative fixed limit applies — zeros from a missing BMS are never trusted.

```text
power limit
100 % ┤━━━━━━━━━━━━━━━┓
      │               ┗━━━━┓           derating starts at T_warn
 70 % ┤                    ┗━━━━┓
 40 % ┤                         ┗━━━━━ floor (never 0 → reach the finish)
      └──────────────┬─────────┬──────▶ cell temperature
                   T_warn    T_max
```

`tools/accel_timer.py` measures 0–60 / 0–100 times from a speed log (crossing times interpolated between samples), with a pytest suite in `tests/`.

## 📈 Results

| Metric | Result |
|---|---|
| 0 → 60 km/h | **2.52 s** |
| 0 → 100 km/h | **< 5.37 s** |
| Launch | All power into acceleration — no wheelspin |
| Race | Finished with live battery monitoring and thermal protection |

<img src="docs/assets/photos/02-cockpit.jpg" width="32%" alt="Cockpit with display, thumb throttle and voltmeter" /> <img src="docs/assets/photos/16-track-service.jpg" width="32%" alt="Track-side service on the race deck marked VESC" /> <img src="docs/assets/photos/01-scooter-workshop.jpg" width="32%" alt="The race scooter in the workshop" />

## 🏁 Race day

<img src="docs/assets/photos/18-race-number-043.jpg" width="32%" alt="The pilot on the rebuilt scooter with race number 043" /> <img src="docs/assets/photos/19-race-scooter-043.jpg" width="32%" alt="The race scooter with number plate 043" /> <img src="docs/assets/photos/17-race-scooter-madrid.jpg" width="32%" alt="The race scooter in Madrid" />

On race day the scooter did exactly what it was built for: clean launches without wheelspin, stable power and a battery that lasted to the finish. The pilot lined up as **number 043** and **took prize places in the races**.

## 🏆 Impact

| | What happened | |
|---|---|---|
| 01 ⚡ | **Lots of firmware orders** | After the races, riders and companies started ordering controller firmware from me for their own projects |
| 02 💡 | **Learned a lot** | Power electronics, battery management and embedded LispBM — every repair and test run taught me something new |
| 03 🤝 | **Racing contract** | My friend (number 043, prize places) signed a contract with a Madrid racing team and now races electric unicycles and e-scooters |

<img src="docs/assets/photos/20-race-start-grid.jpg" width="66%" alt="Race start of the electric unicycle class at a circuit" />

## 🎬 The film

A 3:37 English film with subtitles, narrated by **Astra** — an animated robot: lip-sync, blinks, head and body motion, and the hand leaves the chin to gesture while explaining. It opens with an animated blueprint of the scooter before the first real photo, shows the typical repairs, draws the smart BMS on the cells as a schematic, and ends with what the project led to. Every sentence is matched to the picture on screen; the soundtrack is an upbeat 120 BPM track generated for the film.

- 🎞️ [`champion-of-madrid.mp4`](docs/assets/video/champion-of-madrid.mp4) (1080p, burned-in English subtitles)
- 💬 Subtitles: [`.srt`](docs/assets/video/champion-of-madrid.en.srt) · [`.vtt`](docs/assets/video/champion-of-madrid.en.vtt) · transcript EN/DE on the [project page](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/#film)
- 🗒️ [Storyboard with millisecond timecodes](docs/video/storyboard.md)

## 🗂 Repository structure

```text
.
├── README.md / README.de.md          ← you are here (EN / DE)
├── docs/                             ← GitHub Pages site (bilingual, English default)
│   ├── index.html                    ← generated by scripts/build_site.py
│   ├── en/ · de/engineering-log.md   ← full process documentation
│   ├── video/storyboard.md           ← timecoded storyboard · narration.json (EN/DE)
│   └── assets/
│       ├── js/main.js · core/ · features/   ← ES modules, one feature per file
│       ├── photos/ (originals) · ph/ (WebP 800/1600)
│       └── img · video · css · fonts · vendor
├── firmware/
│   ├── README.md                     ← parameters, tuning, telemetry frame
│   └── vesc/
│       ├── launch_control.lisp       ← launch / traction logic
│       ├── bms_guard.lisp            ← telemetry, thermal guard, fail-safe
│       └── race.lisp                 ← both modules as one program (generated)
├── tools/accel_timer.py              ← 0–60 / 0–100 from speed logs
├── tests/                            ← pytest suite
├── scripts/                          ← site + firmware builders, CI checks (links, i18n, Lisp)
├── ARCHITECTURE.md                   ← how the pieces fit together
└── .github/workflows/                ← CI + Pages deployment
```

## 🧠 Skills demonstrated

**Embedded & firmware:** VESC / LispBM, motor-current control, slip detection with filtering, BMS integration, telemetry framing, fail-safe design (derating, timeouts, untrusted-data handling)
**Power electronics:** high-current wiring, PCB power-stage rework, Li-ion pack design, spot welding, reading schematics
**Engineering practice:** requirements from a real user, iterative track testing, measurable results, documentation in two languages
**Tooling:** Python with tests, generated-and-verified artifacts, CI on GitHub Actions, GitHub Pages

---

<div align="center">

**Safety note:** high-current Li-ion packs and modified controllers can cause fire and injury. This repository documents a race build for closed tracks; it is not a guide for road use. The firmware files are a documented reference implementation of the approach — every threshold must be tuned on the actual vehicle.

Made with solder, code and a lot of track time · [MIT License](LICENSE)

</div>
