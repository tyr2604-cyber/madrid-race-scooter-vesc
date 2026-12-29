**🇬🇧 English** · [🇩🇪 Deutsch](#-deutsch) · [← README](../README.md)

# Firmware

Two LispBM modules for the VESC-based **MKS ESC 75200** document the control approach of the race scooter.

| File | Purpose |
|---|---|
| [`vesc/launch_control.lisp`](vesc/launch_control.lisp) | Launch / traction: ramps the motor-current limit at a standing start, detects slip from filtered wheel acceleration vs. motor current, backs off and recovers, hands over to normal limits above ~60 km/h |
| [`vesc/bms_guard.lisp`](vesc/bms_guard.lisp) | Reads BMS data, streams a 28-byte telemetry frame at 10 Hz, derates the battery-current limit with temperature (40 % floor), accepts a remote power cap, fails safe when BMS data or the team link disappears |
| [`vesc/race.lisp`](vesc/race.lisp) | **Generated** — both modules as the single program VESC Tool uploads (`python scripts/build_firmware.py`; CI fails if it is stale) |

> **Status:** documented reference implementation of the approach. All thresholds are placeholders and **must** be tuned on the actual vehicle (motor, wheel, tyre, rider, surface). Closed track only.

## Why one combined program

VESC runs one LispBM program at a time. Each module therefore starts its own thread with `(spawn …)` instead of blocking in a top-level loop, so the two files can simply be concatenated.

## Try it without a scooter

`python tools/launch_model.py` simulates a start with these constants, and the [configurator](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/#use) writes your own values into `race.lisp`.

## Launch logic

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Launch: speed < arm speed
    Launch --> Launch: grip → scale += ramp·dt
    Launch --> Launch: slip (a_filt > ratio·a_exp) → scale ×= cut
    Launch --> Cruise: speed > exit speed
    Cruise --> Idle: stop
```

| Parameter | Meaning | How to tune |
|---|---|---|
| `lc-ramp-start` | current scale at the first instant | raise until the first metre starts to slip, then back off |
| `lc-ramp-rate` | how fast the limit climbs while gripping | faster = more aggressive; watch logs for repeated slip events |
| `lc-slip-ratio` | filtered / expected acceleration that counts as slip | lower = more sensitive; too low causes false cuts |
| `lc-slip-cut` | reduction factor on slip | 0.6–0.8 is a typical starting range |
| `lc-k-accel` | expected m/s² per motor amp | fit from a clean (no-slip) log: acceleration vs. current |
| `lc-alpha` | low-pass factor of the acceleration estimate | higher = faster but noisier |
| `lc-write-step` | minimum change before `conf-set` is called | keeps configuration writes rare |

## Telemetry frame (`bms_guard.lisp`, 10 Hz)

| Offset | Type | Field |
|---|---|---|
| 0 | f32 | max cell temperature (°C) |
| 4 | f32 | pack voltage (V) |
| 8 | f32 | min cell voltage (V) |
| 12 | f32 | max cell voltage (V) |
| 16 | f32 | pack current (A) |
| 20 | f32 | state of charge (0–1) |
| 24 | f32 | applied power scale (0–1) |

All measurement fields are `-1.0` while BMS data is missing. `tools/telemetry.py` decodes the frames. Remote command (app → controller): **1 byte**, `0…100` = power cap in percent (clamped to the floor, expires after 30 s).

## Requirements

- VESC firmware **7.01+** for `l-in-current-max-scale` (older firmware: use `l-current-max-scale`)
- `bms-v-cell-min/max` need **6.06+**
- Motor poles, wheel diameter and gearing configured (needed for `get-speed`)

---

## 🇩🇪 Deutsch

Zwei LispBM-Module für den VESC-basierten **MKS ESC 75200** dokumentieren den Regelungsansatz des Renn-Scooters.

| Datei | Zweck |
|---|---|
| [`vesc/launch_control.lisp`](vesc/launch_control.lisp) | Launch/Traktion: Motorstromlimit als Rampe beim stehenden Start, Schlupferkennung aus gefilterter Radbeschleunigung vs. Motorstrom, Zurücknehmen und Erholen, Übergabe an normale Limits ab ca. 60 km/h |
| [`vesc/bms_guard.lisp`](vesc/bms_guard.lisp) | Liest BMS-Daten, sendet einen 28-Byte-Telemetrierahmen mit 10 Hz, reduziert das Akkustromlimit temperaturabhängig (Untergrenze 40 %), nimmt ein Fernlimit an, reagiert ausfallsicher, wenn BMS-Daten oder die Teamverbindung fehlen |
| [`vesc/race.lisp`](vesc/race.lisp) | **Erzeugt** — beide Module als ein Programm für VESC Tool (`python scripts/build_firmware.py`; die CI schlägt fehl, wenn die Datei veraltet ist) |

> **Status:** dokumentierte Referenzimplementierung des Ansatzes. Alle Schwellwerte sind Platzhalter und **müssen** am echten Fahrzeug abgestimmt werden. Nur auf abgesperrter Strecke.

**Warum ein kombiniertes Programm:** VESC führt immer nur ein LispBM-Programm aus. Jedes Modul startet daher einen eigenen Thread mit `(spawn …)`, sodass beide Dateien einfach aneinandergehängt werden können.

**Abstimmung in Kürze:** `lc-ramp-start` erhöhen, bis der erste Meter zu rutschen beginnt, dann zurücknehmen · `lc-ramp-rate` bestimmt die Aggressivität · `lc-slip-ratio` ist die Empfindlichkeit · `lc-k-accel` aus einem sauberen Log bestimmen · `lc-alpha` ist der Tiefpassfaktor.

**Voraussetzungen:** VESC-Firmware **7.01+** für `l-in-current-max-scale` (ältere Firmware: `l-current-max-scale`), `bms-v-cell-min/max` ab **6.06**, korrekt eingestellte Polzahl, Raddurchmesser und Übersetzung.
