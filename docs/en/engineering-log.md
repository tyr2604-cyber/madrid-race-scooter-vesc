**🇬🇧 English** · [🇩🇪 Deutsch](../de/engineering-log.md) · [← Back to README](../../README.md)

# Engineering log — Champion of Madrid

Every phase of the build: the goal, what was done, why it was done that way, and what was learned — written so another engineer can follow the reasoning, not just the result.

| Phase | Topic | Outcome |
|---|---|---|
| [0](#phase-0--requirements) | Requirements | Testable goals agreed with the pilot |
| [1](#phase-1--stock-limits) | Stock limits | Reinforced factory boards still burned → controller swap |
| [2](#phase-2--a-vesc-heart) | Controller | VESC-based MKS ESC 75200 |
| [3](#phase-3--high-current-rewiring) | Rewiring | Less resistance, less heat, less sag |
| [4](#phase-4--battery-pack) | Battery | Spot-welded, low-resistance pack |
| [5](#phase-5--schematics--bms-integration) | Integration | BMS ↔ controller link from the schematics |
| [6](#phase-6--vesc-firmware-launch-control) | Launch control | No wheelspin |
| [7](#phase-7--bms-side-firmware-telemetry-thermal-guard-fail-safe) | Telemetry & guard | Live data, derating, fail-safe |
| [8](#phase-8--testing--results) | Results | 0–60 km/h 2.52 s · 0–100 km/h < 5.37 s |
| [9](#phase-9--race-day--impact) | Race day & impact | #043 prize places, racing contract, new firmware orders |

---

## Phase 0 — Requirements

| ID | Requirement | How it is verified |
|---|---|---|
| R1 | Maximum acceleration off the line | 0–60 and 0–100 km/h times from logs |
| R2 | No wheelspin at launch | Wheel acceleration vs. motor current in the first metres |
| R3 | Power available for the whole race | No sag-induced cut-outs, stable pace |
| R4 | Battery state visible to the team in real time | Live telemetry during runs |
| R5 | Overheating must not end the race | Progressive power limit instead of shutdown |

Every later trade-off traces back to this table. R5 explicitly prefers *finishing* over peak power.

## Phase 1 — Stock limits

**Starting point:** a stock 60 V scooter — Minimotors **16S6P, 60 V, 24 Ah** pack and a factory controller.

**What:** the factory controller's power stage has thin copper traces. The phase outputs **U, V, W** and the supply rail were reinforced with solid bus bars soldered along their full length; signal wires were soldered directly to the board's pads where needed.

**Finding:** the reinforcement raised the current a board could carry — but under race current even a reinforced board burned. And a factory controller is a closed box: its control behaviour cannot be changed.

**Decision:** replace the controller. Fix the current path first, then the software — firmware cannot compensate for copper that turns current into heat.

<img src="../assets/photos/05-reinforced-power-stage.jpg" width="32%" alt="Reinforced power stage" /> <img src="../assets/photos/06-reinforced-phases.jpg" width="32%" alt="Phases U, V, W reinforced" /> <img src="../assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Reinforced board burned under race current" />

## Phase 2 — A VESC heart

**What:** the race build moved to a **Makerbase MKS ESC 75200**, a VESC-based controller.

| Spec | Value |
|---|---|
| Voltage | up to 84 V (20S) |
| Current | 200 A continuous (cooling-dependent), 300 A peak |
| MCU | STM32F405 (Cortex-M4F) |
| Firmware | open VESC firmware, LispBM scripting on the controller |

**Why:** current headroom over the stock 16S system, field-oriented control, and — decisive for this project — an open firmware platform that runs my own control logic directly on the controller.

<img src="../assets/photos/08-vesc-mks-75200.jpg" width="55%" alt="MKS ESC 75200" />

## Phase 3 — High-current rewiring

**What:** main battery leads and phase wiring replaced with thick, high-strand **silicone** cable; connections moved to **XT90** high-current connectors and soldered properly.

**Why:** resistive loss is **P = I²·R** — double the current, four times the heat in the same wire. Lower resistance also means less voltage drop, so the controller sees a higher, steadier voltage. Silicone insulation stays flexible and tolerates heat on a vibrating deck.

**Lesson:** the cheapest performance gain in an EV is often copper, not code.

<img src="../assets/photos/09-silicone-wire.jpg" width="40%" alt="Silicone cable" /> <img src="../assets/photos/10-xt90-wiring.jpg" width="40%" alt="XT90 wiring" />

## Phase 4 — Battery pack

**Process:**
1. **Sort** the cells so the parallel groups are matched.
2. **Lay out** the cells in holders according to the series/parallel plan.
3. **Spot-weld** nickel strip onto every terminal, several welds per contact.
4. **Inspect** every joint, add balance leads for the BMS.
5. **Insulate** and protect the pack for the deck.

**Why welding instead of soldering:** a spot weld delivers its energy in milliseconds, so heat does not soak into the cell; joints are strong under vibration and have low, repeatable resistance.

<img src="../assets/photos/12-cells-spot-welder.jpg" width="32%" alt="Cells and spot welder" /> <img src="../assets/photos/13-nickel-strip.jpg" width="32%" alt="Nickel strip" /> <img src="../assets/photos/14-welded-pack.jpg" width="32%" alt="Welded pack" />

## Phase 5 — Schematics & BMS integration

**What:** a smart BMS with 10 AWG silicone leads was mounted on the race pack; working from the schematics, the correct pins for supply, ground and data were identified and the BMS was connected to the controller.

**Why:** the BMS knows cell voltages and temperatures, the controller knows current and speed. Only together do they give the full picture — and only when connected can software act on it (Phases 6–7).

<img src="../assets/img/bms-schematic.svg" width="55%" alt="Schematic: smart BMS on the race pack" /> <img src="../assets/photos/07-controller-signal-pads.jpg" width="45%" alt="Signal wires on controller pads" />

## Phase 6 — VESC firmware: launch control

**Problem:** at standstill a hub motor at full current makes more torque than the tyre can transfer — the surplus spins the wheel.

**Approach ([`launch_control.lisp`](../../firmware/vesc/launch_control.lisp)):**
1. **Current ramp** instead of a step during launch.
2. **Slip detection:** the low-pass filtered wheel acceleration is compared with the acceleration the motor current explains. A jump in wheel acceleration without matching current = slip.
3. **Recovery:** cut the limit briefly, ramp back up — the controller searches the grip limit 200 times a second.
4. **Exit** to normal limits above ~60 km/h.

**Engineering details:** the raw speed derivative at 200 Hz is too noisy, hence the filter; `conf-set` changes the motor configuration, so writes are rate-limited to real changes; the module runs in its own thread so it can be combined with the BMS module into one program (`race.lisp`).

## Phase 7 — BMS-side firmware: telemetry, thermal guard, fail-safe

**Telemetry:** a 28-byte frame at 10 Hz — max cell temperature, pack voltage, min/max cell voltage, current, SoC, applied power scale.

**Thermal guard ([`bms_guard.lisp`](../../firmware/vesc/bms_guard.lisp)):** full power below `T_warn`, linear derating to a **40 % floor** at `T_max` — the pilot can always reach the finish.

**Remote cap:** the team can lower the limit; it expires after 30 s without refresh.

**Fail-safe:** if the BMS stops sending (`bms-msg-age` > 2 s), a conservative fixed limit applies. Missing data reads as zeros — and a 0 V cell would otherwise look like severe sag. Untrusted data is never treated as real.

**Why derating instead of shutdown:** a sudden cut at speed is dangerous and ends the race (R5).

## Phase 8 — Testing & results

Acceleration was measured from logged speed data; `tools/accel_timer.py` interpolates the exact crossing of each speed threshold.

| Metric | Result |
|---|---|
| 0 → 60 km/h | **2.52 s** |
| 0 → 100 km/h | **< 5.37 s** |

## Phase 9 — Race day & impact

<img src="../assets/photos/18-race-number-043.jpg" width="32%" alt="Race number 043" /> <img src="../assets/photos/19-race-scooter-043.jpg" width="32%" alt="Race scooter 043" /> <img src="../assets/photos/20-race-start-grid.jpg" width="32%" alt="Race start, electric unicycle class" />

- The pilot raced as **number 043** and **took prize places** in the races.
- He **signed a contract with a Madrid racing team** and now races electric unicycles and e-scooters.
- After the races, **riders and companies started ordering firmware from me** for their own projects.

---

### Lessons learned

1. **Fix physics before software.** Copper, joints and cooling set the ceiling.
2. **Know when to stop patching.** Reinforcing a factory board is a repair; a race needs headroom and control — that meant a VESC.
3. **Connect the subsystems.** A BMS that talks to the controller lets you manage power instead of losing it.
4. **Design for finishing and for failure.** Derating, timeouts and distrust of missing data beat hard limits.
5. **Measure everything.** Every tuning step was judged by logged data.
