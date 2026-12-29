**English** · [Deutsch](README.de.md)

# Champion of Madrid

A race e-scooter in Madrid: I wrote the controller firmware, rebuilt the wiring, welded the battery and connected live battery monitoring.

Built and programmed by **tyr26** · [**Project page**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/) · [**Film, 3 min**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/#film) · [**Try the simulator**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/#simulator) · [**Engineering log**](docs/en/engineering-log.md)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)

<a href="https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/"><img src="docs/assets/img/scooter-render.jpg" width="100%" alt="3D render, modelled from photos of the real scooter" /></a>

<sub>3D render, modelled from photos of the real scooter</sub>

## Summary

| | |
|---|---|
| **Goal** | Win time at the start, keep full power to the finish, never strand the rider |
| **My role** | All electrical work: firmware, repairs, wiring, battery, battery monitoring. My friend rides |
| **Result** | 0 to 60 km/h in **2.52 s**, 0 to 100 km/h in **under 5.37 s**; start number 043 took **prize places** |
| **What followed** | Many orders for controller firmware; a contract with a Madrid racing team for my friend |
| **Tools** | VESC, LispBM on STM32F405, Python, spot welding, soldering, schematics |

## Problems and solutions

| Problem | What I did | Where |
|---|---|---|
| The wheel spins at the start | Launch control: current ramp, slip detection from filtered wheel acceleration, short cuts, recovery | [`launch_control.lisp`](firmware/vesc/launch_control.lisp) |
| The battery overheats before the finish | Gradual power reduction above 50 °C with a 40 % floor; fixed safe limit when battery data is missing | [`bms_guard.lisp`](firmware/vesc/bms_guard.lisp) |
| Power is lost in thin wires | Repairs, thicker silicone cable, spot-welded pack with nickel strip | [Engineering log](docs/en/engineering-log.md) |
| The team is blind during the race | BMS connected from the schematics; 10 Hz telemetry; remote power limit from the pit | [Telemetry frame](firmware/README.md#telemetry-frame-bms_guardlisp-10-hz) |

## Use it

1. Open the [configurator](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/#use), set your limits and download `race.lisp`, or take [`firmware/vesc/race.lisp`](firmware/vesc/race.lisp).
2. In VESC Tool (firmware 7.01 or newer) open the LispBM tab and upload the file.
3. Lift the wheel, check that the limits react, then tune one value at a time on a closed track. [All parameters](firmware/README.md)

> The firmware files are a documented reference implementation of the approach. Every threshold has to be tuned on the actual vehicle. Wrong limits can cause a fall or a battery fire.

## Tools in this repository

```bash
pip install -r requirements-dev.txt
python tools/launch_model.py --surface gravel   # simulate a start with and without launch control
python tools/telemetry.py capture.bin           # decode telemetry frames to CSV
python tools/accel_timer.py --help              # 0-60 and 0-100 km/h times from a speed log
pytest -q
```

The simulation reads its constants directly from the firmware file. It compares strategies; it is not a measurement of the race scooter.

## Real photos

<img src="docs/assets/photos/rider-043.jpg" width="24%" alt="Race number 043" /> <img src="docs/assets/photos/q5-vesc.jpg" width="24%" alt="“VESC” on the deck, two controllers on the stem" /> <img src="docs/assets/photos/rider-q5.jpg" width="24%" alt="Rider with the yellow-armed race scooter" /> <img src="docs/assets/photos/start-grid.jpg" width="24%" alt="Start line, electric unicycles" />

<img src="docs/assets/photos/cells-welder.jpg" width="24%" alt="Cells next to the spot welder" /> <img src="docs/assets/photos/nickel-strip.jpg" width="24%" alt="Nickel strip for welding" /> <img src="docs/assets/photos/welded-groups.jpg" width="24%" alt="Spot-welded cell groups" /> <img src="docs/assets/photos/pack-assembly.jpg" width="24%" alt="The pack in assembly" />

## How it fits together

```text
firmware/      LispBM modules for the VESC, parameters explained
tools/         launch simulation, telemetry decoder, acceleration timer
tests/         tests for the tools
scripts/       builders for the page and race.lisp, CI checks
docs/          project page (EN /, DE /de/), film, photos, engineering logs
```

[ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md) · [THIRD_PARTY.md](THIRD_PARTY.md)

## Contact

Need firmware for your controller? [Open an issue](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/issues/new) with your controller, motor and battery.

Code under the [MIT license](LICENSE); photos, renders, film and texts © tyr26.
