<div align="center">

**🇬🇧 English** · [🇩🇪 Deutsch](README.de.md)

# Champion of Madrid

### Firmware, wiring and battery of a racing e-scooter in Madrid

**Built and programmed by tyr26**

[**Project page**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/) · [**Film (3:17)**](docs/assets/video/champion-of-madrid.mp4) · [**Engineering log**](docs/en/engineering-log.md)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)

<a href="docs/assets/video/champion-of-madrid.mp4"><img src="docs/assets/img/poster.jpg" width="860" alt="Champion of Madrid, Film (3:17)" /></a>

</div>

A friend of mine wanted to race electric scooters in Madrid. I wrote the complete firmware for his VESC controller, replaced the wiring with better cable, spot-welded the battery and connected the BMS to the controller from the schematics.

## Results

| Metric | Result |
|---|---|
| 0 → 60 km/h | **2.52 s** |
| 0 → 100 km/h | **under 5.37 s** |
| Race number 043 | prize places |

## What I built

| Part | What was done |
|---|---|
| **Repairs first** | Typical race-scooter failures fixed one by one: burned power transistors, melted connectors, loose phase wires, tired cells |
| **Controller** | VESC-based MKS ESC 75200 (by its data sheet 84 V / 20S, 200 A continuous, 300 A peak) |
| **Wiring** | Thin leads replaced with heavy silicone cable |
| **Battery** | Built by hand: cells laid out and spot welded with nickel strip |
| **BMS link** | Smart BMS connected to the controller from the schematics |
| **Launch control** | LispBM on the controller: current ramp, slip detection, recovery. A sharp start without wheelspin |
| **Battery guard** | Live data for the team; power is limited when the battery gets too hot, so the rider reaches the finish |

## The race scooter

An ICe Q5 with yellow swing arms and “VESC” written on the deck.

<img src="docs/assets/photos/q5-vesc.jpg" width="32%" alt="“VESC” on the deck, two controllers on the stem" /> <img src="docs/assets/photos/rider-q5.jpg" width="32%" alt="Rider with the yellow-armed race scooter" /> <img src="docs/assets/photos/q5-city.jpg" width="32%" alt="The race scooter and a helmet in the city" />

## A battery built by hand

<img src="docs/assets/photos/cell.jpg" width="19%" alt="A lithium-ion cell" /> <img src="docs/assets/photos/cells-welder.jpg" width="19%" alt="Cells next to the spot welder" /> <img src="docs/assets/photos/nickel-strip.jpg" width="19%" alt="Nickel strip for welding" /> <img src="docs/assets/photos/welded-groups.jpg" width="19%" alt="Spot-welded cell groups" /> <img src="docs/assets/photos/pack-assembly.jpg" width="19%" alt="The pack in assembly" />

## Firmware

Two LispBM modules run on the VESC. [`race.lisp`](firmware/vesc/race.lisp) combines them into the one program VESC Tool uploads.

- [`launch_control.lisp`](firmware/vesc/launch_control.lisp): ramps the motor-current limit, treats “wheel accelerates faster than the current explains” as slip, backs off and ramps again.
- [`bms_guard.lisp`](firmware/vesc/bms_guard.lisp): 10 Hz telemetry, linear derating from `T_warn` to a 40 % floor at `T_max`, remote cap from the pit, fixed safe limit if BMS data stops.

> The firmware files are a documented reference implementation of the approach. Every threshold must be tuned on the actual vehicle. Closed track only.

## Race day

My friend raced with start number 043 and took prize places.

<img src="docs/assets/photos/rider-043.jpg" width="32%" alt="Race number 043" /> <img src="docs/assets/photos/night-043.jpg" width="32%" alt="Scooters at night, number 043" /> <img src="docs/assets/photos/start-grid.jpg" width="32%" alt="Start line, electric unicycles" />

## What it led to

1. Many orders for controller firmware from riders and companies.
2. I learned a great deal, from power electronics to embedded code.
3. My friend signed with a Madrid racing team and now races electric unicycles and e-scooters.

## More machines of this class

High-power scooters from the same scene.

<img src="docs/assets/photos/nami-front-1.jpg" width="24%" alt="Nami in dry grass" /> <img src="docs/assets/photos/ewatts-side.jpg" width="24%" alt="Dualtron with a gold deck, side view" /> <img src="docs/assets/photos/red-bar.jpg" width="24%" alt="Bare-metal scooter with heavy phase cables" /> <img src="docs/assets/photos/dualtron-kerb.jpg" width="24%" alt="Dualtron on a kerb" />

## The film

Three minutes with Astra, an animated robot narrator: synthetic English voice, English subtitles, generated music. [MP4](docs/assets/video/champion-of-madrid.mp4) · [subtitles](docs/assets/video/champion-of-madrid.en.srt) · [storyboard](docs/video/storyboard.md)

## Run it locally

```bash
pip install -r requirements-dev.txt
pytest -q
python scripts/build_firmware.py
python scripts/build_site.py
python -m http.server -d docs 8000
```

## Repository

```text
docs/          project page (EN at /, DE at /de/), photos, film, engineering logs
firmware/      VESC LispBM modules and tuning notes
scripts/       page and firmware builders, CI checks
tools/, tests/ acceleration timer and its tests
```

[ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md) · [THIRD_PARTY.md](THIRD_PARTY.md)

## Author

Project, hardware and firmware: **tyr26**. Code under the MIT license; photos, film and texts © tyr26.
