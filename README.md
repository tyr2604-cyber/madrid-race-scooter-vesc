<div align="center">

**🇬🇧 English** · [🇩🇪 Deutsch](README.de.md)

<img src="docs/assets/img/astra-avatar.png" width="120" alt="Astra, the AI narrator of this project" />

# Champion of Madrid

### A street e-scooter rebuilt into a race machine — from the copper up to the firmware

**Custom VESC firmware · BMS telemetry with thermal power limiting · Spot-welded race battery · High-current rewiring**

[![0–60 km/h](https://img.shields.io/badge/0%E2%80%9360_km%2Fh-2.52_s-ff8a00?style=for-the-badge)](#-results)
[![0–100 km/h](https://img.shields.io/badge/0%E2%80%93100_km%2Fh-%3C5.37_s-ff8a00?style=for-the-badge)](#-results)
[![Raced in](https://img.shields.io/badge/raced_in-Madrid-111?style=for-the-badge)](#-impact)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)
![VESC](https://img.shields.io/badge/VESC-LispBM-1f6feb)
![Python](https://img.shields.io/badge/tools-Python_3.10%2B-3776ab)
![License](https://img.shields.io/badge/license-MIT-green)

[**▶ Watch the 3-minute film**](docs/assets/video/champion-of-madrid.mp4) · [**🌐 Interactive project page**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/) · [**📓 Engineering log**](docs/en/engineering-log.md)

<img src="docs/assets/img/poster.jpg" width="860" alt="Frame from the project film: the race scooter on the left, Astra narrating on the right" />

</div>

---

## TL;DR

A friend wanted to race in Madrid's electric-scooter speed series. A stock scooter is built for the city: under race loads its wiring heats up, the voltage sags and the controller's power stage burns. I rebuilt the electrical system end to end and wrote the software that controls it:

| Layer | What I did | Why it mattered |
|---|---|---|
| **Copper** | Replaced the wiring with thicker high-strand silicone cable and high-current connectors | Less resistance → less heat and voltage drop, more energy reaches the motor |
| **Power stage** | Reinforced the controller's phase traces with hand-soldered bus bars | Phases U/V/W carry race current without acting like a fuse |
| **Battery** | Sorted cells and **spot-welded** a custom pack with nickel strip | Strong, low-resistance joints without heat-damaging the cells |
| **Integration** | Read the schematics and wired the **BMS ↔ controller** link | Both sides share state; the pack is protected and observable |
| **Firmware (VESC)** | **Custom launch logic**: current shaped to the grip limit, no wheelspin | All power goes into acceleration |
| **Firmware (BMS)** | **Live battery telemetry** + **remote thermal power limit** | The team sees the pack in real time; the pilot reaches the finish |

**Result:** 0–60 km/h in **2.52 s**, 0–100 km/h in **under 5.37 s**. The scooter raced in Madrid, companies started asking me to build software for their projects, and the pilot was signed by a Madrid racing team — he now races electric unicycles and scooters.

---

## Contents

1. [The challenge](#-the-challenge)
2. [System architecture](#-system-architecture)
3. [The build, step by step](#-the-build-step-by-step)
4. [Firmware](#-firmware)
5. [Results](#-results)
6. [Impact](#-impact)
7. [The film](#-the-film)
8. [Repository structure](#-repository-structure)
9. [Skills demonstrated](#-skills-demonstrated)

---

## 🎯 The challenge

Electric scooters are everywhere in Spain — and so are real speed races. The pilot's requirements were simple to say and hard to build:

- **Maximum launch** off the line, without losing time to wheelspin
- **Stable power** for the entire race, not just the first straight
- **A battery that survives** race current and heat, and that the team can watch live
- **A safety net:** if the pack overheats, reduce power instead of retiring the scooter

## 🧩 System architecture

```mermaid
flowchart LR
    subgraph Pack["Race battery (spot-welded)"]
        CELLS["Li-ion cells<br/>nickel-strip groups"]
        BMS["BMS<br/>custom firmware"]
        CELLS -- "cell voltages<br/>temperatures" --> BMS
    end
    subgraph Drive["Drivetrain"]
        VESC["VESC controller<br/>custom firmware"]
        MOTOR["Hub motor"]
        VESC -- "U / V / W<br/>reinforced phases" --> MOTOR
    end
    THROTTLE["Throttle / brake"] --> VESC
    Pack -- "main current<br/>silicone wire + XT90" --> VESC
    BMS <-- "UART / CAN<br/>telemetry + power-limit" --> VESC
    VESC -- "live telemetry" --> TEAM["Team / pit<br/>phone app"]
    TEAM -. "power-limit command" .-> VESC
```

The key design decision: **the BMS and the motor controller talk to each other.** The BMS knows the cell temperatures and voltages; the controller knows the current. Combining both lets the firmware react *before* the pack is damaged — by scaling the current limit instead of cutting power.

## 🔧 The build, step by step

> Full details, decisions and lessons learned: **[Engineering log →](docs/en/engineering-log.md)**

### 1 · Teardown — where the stock electronics fail

<img src="docs/assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Stock controller board with burnt power stage" /> <img src="docs/assets/photos/03-controller-kit.jpg" width="32%" alt="Stock controller and cockpit kit laid out" /> <img src="docs/assets/photos/01-race-scooter-workshop.jpg" width="32%" alt="The race scooter in the workshop" />

Everything came apart first. The stock power stage showed the classic failure mode: thin traces and joints overheating until they burn. That defined the plan — **fix the current path first, then the software.**

### 2 · Rewiring for current

<img src="docs/assets/photos/07-silicone-wire.jpg" width="32%" alt="Bundle of high-strand silicone wire" /> <img src="docs/assets/photos/08-xt90-phase-wiring.jpg" width="32%" alt="XT90 main connector and new phase wiring" />

Thicker, high-strand silicone cable and high-current connectors replaced the original wiring. Resistive loss grows with the **square** of the current (P = I²·R), so at race currents every milliohm turns into heat and voltage drop.

### 3 · Reinforcing the power stage

<img src="docs/assets/photos/06-controller-reinforced-traces.jpg" width="49%" alt="Controller board with U, V, W phase traces reinforced by soldered bus bars" /> <img src="docs/assets/photos/05-controller-power-stage.jpg" width="49%" alt="Close-up of the reinforced power stage" />

The PCB copper of the phase outputs (U / V / W) and the supply rail was built up with solid bus bars soldered along each trace, so the board carries race current instead of behaving like a fuse.

### 4 · Building the battery

<img src="docs/assets/photos/09-cell-ncr18650.jpg" width="24%" alt="Li-ion cell used in the pack" /> <img src="docs/assets/photos/10-cell-layout-spot-welder.jpg" width="24%" alt="Cells laid out next to the spot welder" /> <img src="docs/assets/photos/11-nickel-strip.jpg" width="24%" alt="Roll of nickel strip" /> <img src="docs/assets/photos/12-welded-pack.jpg" width="24%" alt="Spot-welded cell groups in holders" />

Cells were sorted, laid out in holders and **spot-welded** with nickel strip. Spot welding puts energy into the joint for milliseconds, so the cell never heats up the way it would under a soldering iron — and the joints are mechanically strong and low-resistance.

### 5 · Schematics, BMS and integration

<img src="docs/assets/photos/13-bms-pack-wiring.jpg" width="32%" alt="BMS balance and sense wiring on the pack" /> <img src="docs/assets/photos/14-finished-pack.jpg" width="32%" alt="Finished and insulated race battery" /> <img src="docs/assets/photos/15-deck-integration.jpg" width="32%" alt="Controller and battery integrated into the scooter deck" />

Working from the wiring diagrams, the BMS was wired into the pack (balance leads, sense lines, temperature sensors) and connected to the controller's data port, so battery and controller share one picture of the system. Then everything was packed into the deck.

## 💻 Firmware

> Code & parameter guide: **[`firmware/`](firmware/)**

### Custom VESC firmware — launch control

At launch, a hub motor can produce more torque than the tyre can transfer. The excess becomes **wheelspin**: lost time, heat and tyre wear. The launch logic shapes the motor current during the first metres:

1. **Ramp** the current along a tuned profile instead of a step.
2. **Detect slip** by comparing the measured wheel acceleration with what the current *should* produce.
3. **Back off and recover**: on slip, scale the current down briefly, then ramp back up to the grip limit.

The result is the maximum torque the tyre can hold — and not a bit more.

### Custom BMS firmware — live telemetry & thermal guard

- **Telemetry:** pack voltage, min/max cell voltage, current, cell temperature and state of charge are streamed live, so the team sees what happens inside the pilot's battery during the race.
- **Thermal guard:** above a warning temperature, the controller's current limit is scaled down progressively (derating curve). The pilot keeps moving and reaches the finish instead of the pack shutting off.
- **Remote limit:** the team can lower the power limit from the pit if the data says so.

```text
current limit
100 % ┤━━━━━━━━━━━━━━━┓
      │               ┗━━━━┓          derating starts at T_warn
 60 % ┤                    ┗━━━━┓
      │                         ┗━━━━ floor (never 0 → reach the finish)
      └──────────────┬─────────┬──────▶ cell temperature
                   T_warn    T_max
```

`tools/accel_timer.py` measures 0–60 / 0–100 times from a speed log, with unit tests in `tests/`.

## 📈 Results

| Metric | Result |
|---|---|
| 0 → 60 km/h | **2.52 s** |
| 0 → 100 km/h | **< 5.37 s** |
| Launch | Clean start, all power into acceleration (no wheelspin) |
| Race | Finished with live battery monitoring and thermal protection |

<img src="docs/assets/photos/02-cockpit-display.jpg" width="32%" alt="Cockpit with display, throttle and voltmeter" /> <img src="docs/assets/photos/17-tyre-service.jpg" width="32%" alt="Tyre service on the race deck marked VESC" /> <img src="docs/assets/photos/16-solder-station.jpg" width="32%" alt="Workbench with soldering station" />

## 🏁 Impact

- 🏎️ **Raced in Madrid** with the rebuilt scooter.
- 💼 **Industry interest:** after the build, companies approached me to develop software for their own projects.
- 🤝 **The pilot was signed by a Madrid racing team** and now competes on electric unicycles and e-scooters.

## 🎬 The film

A 3-minute English film with subtitles, narrated by **Astra** — the robot character from my own animation, turned into an avatar for this project.

- 🎞️ [`champion-of-madrid.mp4`](docs/assets/video/champion-of-madrid.mp4) (1080p, burned-in English subtitles)
- 💬 Subtitles: [`.srt`](docs/assets/video/champion-of-madrid.en.srt) · [`.vtt`](docs/assets/video/champion-of-madrid.en.vtt)
- 🗒️ [Storyboard with millisecond timecodes](docs/video/storyboard.md)

## 🗂 Repository structure

```text
.
├── README.md / README.de.md        ← you are here (EN / DE)
├── docs/                           ← GitHub Pages site (bilingual, EN default)
│   ├── index.html
│   ├── en/engineering-log.md       ← full process documentation (EN)
│   ├── de/engineering-log.md       ← vollständige Dokumentation (DE)
│   ├── video/storyboard.md         ← timecoded storyboard of the film
│   └── assets/{photos,video,img,css,js}
├── firmware/
│   ├── README.md                   ← parameter & tuning guide
│   └── vesc/
│       ├── launch_control.lisp     ← launch / traction logic (LispBM)
│       └── bms_guard.lisp          ← telemetry + thermal power limit (LispBM)
├── tools/accel_timer.py            ← 0–60 / 0–100 from speed logs
├── tests/                          ← pytest suite for the tools
└── .github/workflows/              ← CI (tests, lint) + Pages deployment
```

## 🧠 Skills demonstrated

**Embedded & firmware:** VESC / LispBM scripting, motor-current control, traction/slip detection, BMS integration over UART/CAN, telemetry protocols, fail-safe design (derating instead of shutdown)
**Power electronics:** high-current wiring, PCB power-stage rework, Li-ion pack design, spot welding, reading schematics
**Engineering practice:** requirements from a real user, iterative track testing, measurable results, documentation in two languages
**Tooling:** Python data tools with tests, CI on GitHub Actions, GitHub Pages

---

<div align="center">

**Safety note:** high-current Li-ion packs and modified controllers can cause fire and injury. This repository documents a race build for closed tracks; it is not a guide for road use.

Made with solder, code and a lot of track time · [MIT License](LICENSE)

</div>
