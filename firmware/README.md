**🇬🇧 English** · [🇩🇪 Deutsch](#-deutsch) · [← README](../README.md)

# Firmware

Two LispBM scripts run on the VESC motor controller and document the control approach used on the race scooter.

| File | Purpose |
|---|---|
| [`vesc/launch_control.lisp`](vesc/launch_control.lisp) | Launch / traction logic: ramps the motor-current limit at a standing start, detects wheel slip and backs off, hands over to normal limits above ~60 km/h |
| [`vesc/bms_guard.lisp`](vesc/bms_guard.lisp) | Reads BMS data, streams a 28-byte telemetry frame to the app at 10 Hz, derates the battery-current limit with temperature, accepts a remote power cap from the team |

> **Status:** reference implementation of the approach. All thresholds are placeholders — they **must** be tuned on the actual vehicle (motor, wheel, tyre, rider, surface). Never test on public roads.

## How the launch logic works

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Launch: speed < arm speed
    Launch --> Launch: grip → scale += ramp·dt
    Launch --> Launch: slip (a_meas > k·a_exp) → scale ×= cut
    Launch --> Cruise: speed > exit speed
    Cruise --> Idle: stop
```

| Parameter | Meaning | How to tune |
|---|---|---|
| `lc-ramp-start` | current scale at the first instant | raise until the first metre starts to slip, then back off |
| `lc-ramp-rate` | how fast the limit climbs while gripping | faster = more aggressive; watch logs for repeated slip events |
| `lc-slip-ratio` | measured / expected acceleration that counts as slip | lower = more sensitive; too low causes false cuts |
| `lc-slip-cut` | reduction factor on slip | 0.6–0.8 is a typical starting range |
| `lc-k-accel` | expected m/s² per motor amp | fit from a clean (no-slip) log: acceleration vs. current |

## Telemetry frame (`bms_guard.lisp`)

| Offset | Type | Field |
|---|---|---|
| 0 | f32 | max cell temperature (°C) |
| 4 | f32 | pack voltage (V) |
| 8 | f32 | min cell voltage (V) |
| 12 | f32 | max cell voltage (V) |
| 16 | f32 | pack current (A) |
| 20 | f32 | state of charge (0–1) |
| 24 | f32 | applied power scale (0–1) |

Remote command (app → controller): **1 byte**, `0…100` = power cap in percent (clamped to the floor).

## Requirements

- VESC firmware **7.01+** for `l-in-current-max-scale` (on older firmware use `l-current-max-scale`)
- `bms-v-cell-min/max` require firmware **6.06+**
- Motor poles, wheel diameter and gearing set correctly (needed for `get-speed`)

---

## 🇩🇪 Deutsch

Zwei LispBM-Skripte laufen auf dem VESC-Motorcontroller und dokumentieren den Regelungsansatz des Renn-Scooters.

| Datei | Zweck |
|---|---|
| [`vesc/launch_control.lisp`](vesc/launch_control.lisp) | Launch-/Traktionslogik: fährt das Motorstromlimit beim stehenden Start als Rampe hoch, erkennt Radschlupf und nimmt zurück, übergibt oberhalb von ca. 60 km/h an die normalen Limits |
| [`vesc/bms_guard.lisp`](vesc/bms_guard.lisp) | Liest BMS-Daten, sendet mit 10 Hz einen 28-Byte-Telemetrierahmen an die App, reduziert das Akkustromlimit temperaturabhängig und nimmt ein Leistungslimit des Teams aus der Ferne an |

> **Status:** Referenzimplementierung des Ansatzes. Alle Schwellwerte sind Platzhalter und **müssen** am echten Fahrzeug abgestimmt werden (Motor, Rad, Reifen, Fahrer, Untergrund). Niemals im öffentlichen Straßenverkehr testen.

**Abstimmung in Kürze:** `lc-ramp-start` erhöhen, bis der erste Meter zu rutschen beginnt, dann zurücknehmen · `lc-ramp-rate` bestimmt die Aggressivität · `lc-slip-ratio` ist die Empfindlichkeit der Schlupferkennung · `lc-k-accel` aus einem sauberen Log (Beschleunigung vs. Strom) bestimmen.

**Voraussetzungen:** VESC-Firmware **7.01+** für `l-in-current-max-scale` (ältere Firmware: `l-current-max-scale`), `bms-v-cell-min/max` ab **6.06**, korrekt eingestellte Polzahl, Raddurchmesser und Übersetzung.
