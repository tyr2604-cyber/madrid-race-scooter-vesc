**🇬🇧 English** · [🇩🇪 Deutsch](../de/engineering-log.md) · [← Back to README](../../README.md)

# Engineering log — Champion of Madrid

This log documents every phase of the build: the goal, what was done, why it was done that way, and what was learned. It is written so that another engineer can follow the reasoning, not just the result.

| Phase | Topic | Outcome |
|---|---|---|
| [0](#phase-0--requirements) | Requirements | Clear, testable goals with the pilot |
| [1](#phase-1--teardown--failure-analysis) | Teardown & failure analysis | Weak points identified in the current path |
| [2](#phase-2--high-current-rewiring) | High-current rewiring | Lower resistance, less heat, less sag |
| [3](#phase-3--power-stage-reinforcement) | Power-stage reinforcement | Phases U/V/W carry race current |
| [4](#phase-4--battery-pack) | Battery pack | Spot-welded, low-resistance custom pack |
| [5](#phase-5--bms-integration-from-schematics) | BMS integration | BMS ↔ controller link from the schematics |
| [6](#phase-6--vesc-firmware-launch-control) | VESC firmware | Launch without wheelspin |
| [7](#phase-7--bms-firmware-telemetry--thermal-guard) | BMS firmware | Live telemetry, thermal power limit |
| [8](#phase-8--testing--results) | Testing & results | 0–60 km/h 2.52 s · 0–100 km/h < 5.37 s |
| [9](#phase-9--impact) | Impact | Madrid races, team contract, industry requests |

---

## Phase 0 — Requirements

The pilot wanted to race in the Madrid e-scooter speed series. Together we turned "make it fast" into requirements that can be checked on a track:

| ID | Requirement | How it is verified |
|---|---|---|
| R1 | Maximum acceleration off the line | 0–60 and 0–100 km/h times from logs |
| R2 | No wheelspin at launch | Wheel speed vs. ground speed in the first metres |
| R3 | Power available for the whole race | No sag-induced cut-outs, stable lap pace |
| R4 | Battery state visible to the team in real time | Live telemetry during runs |
| R5 | Overheating must not end the race | Progressive power limit instead of shutdown |

**Why it matters:** every later decision traces back to one of these lines. When a trade-off came up (e.g. peak power vs. pack temperature), the requirements decided it — R5 explicitly prefers *finishing* over peak power.

## Phase 1 — Teardown & failure analysis

**What:** the scooter was fully disassembled: deck, controller, cockpit, wiring loom and battery.

**Findings:**
- The stock controller's power stage showed overheated and burnt areas — the classic sign of a current path that is too thin for the load.
- Stock wiring and connectors are sized for city riding; at race currents they become a resistor in series with the motor.
- The stock battery and its protection were not designed for sustained race current.

**Decision:** fix the **current path first** (wiring → power stage → battery), then the **software**. Firmware cannot compensate for copper that turns current into heat.

<img src="../assets/photos/04-stock-controller-burnt.jpg" width="45%" alt="Burnt stock power stage" /> <img src="../assets/photos/03-controller-kit.jpg" width="45%" alt="Stock controller kit" />

## Phase 2 — High-current rewiring

**What:** main battery leads and motor phase wires were replaced with thicker, high-strand **silicone** cable; connections were moved to solid high-current connectors (XT90 class) and soldered properly.

**Why:**
- Resistive loss is **P = I² · R**. Doubling the current quadruples the heat in the same wire — so at race currents, cross-section matters enormously.
- Lower resistance also means **less voltage drop**, so the controller sees a higher, steadier voltage and the motor gets more power.
- Silicone insulation stays flexible and tolerates high temperature, which suits a vibrating, hot deck.

**Lesson:** the cheapest performance gain in an EV is often copper, not code.

<img src="../assets/photos/07-silicone-wire.jpg" width="45%" alt="Silicone wire" /> <img src="../assets/photos/08-xt90-phase-wiring.jpg" width="45%" alt="XT90 and phase wiring" />

## Phase 3 — Power-stage reinforcement

**What:** on the controller board, the copper traces of the three motor phases (**U, V, W**) and the supply rail were reinforced with solid bus bars soldered along their length.

**Why:** PCB traces have a fixed copper cross-section. Under race current they heat up, the resistance rises, and they can burn through. A soldered bus bar adds cross-section exactly where the current flows.

**How:**
1. Clean and expose the trace areas.
2. Pre-tin the traces, lay solid conductors along them, and flow solder to bond them over the full length.
3. Inspect for bridges to neighbouring pads; check continuity and isolation.

<img src="../assets/photos/06-controller-reinforced-traces.jpg" width="60%" alt="U, V, W phases reinforced" />

## Phase 4 — Battery pack

**What:** a custom pack was built from Li-ion cells: cells were sorted, placed in holders, and joined with **nickel strip by spot welding**.

**Why spot welding instead of soldering:**
- A spot weld delivers its energy in milliseconds, so heat does not soak into the cell — soldering directly on a cell can damage it internally.
- Welded joints are mechanically strong under vibration and have low, repeatable resistance.

**Process:**
1. **Sort** the cells so that the parallel groups are matched.
2. **Lay out** the cells in holders according to the series/parallel plan.
3. **Weld** nickel strip on every cell terminal, several welds per contact.
4. **Inspect** each joint, then add balance leads for the BMS.
5. **Insulate** and protect the pack for installation in the deck.

<img src="../assets/photos/10-cell-layout-spot-welder.jpg" width="32%" alt="Cell layout and spot welder" /> <img src="../assets/photos/11-nickel-strip.jpg" width="32%" alt="Nickel strip" /> <img src="../assets/photos/12-welded-pack.jpg" width="32%" alt="Welded pack" />

## Phase 5 — BMS integration from schematics

**What:** the battery management system was wired into the pack and connected to the controller.

**How:** by **reading the schematics** of the BMS board and the controller's connectors, the correct pins for supply, ground and data were identified. Balance leads go to every series group; temperature sensors sit on the cells that run hottest; the data line connects BMS and controller.

**Why:** the BMS knows cell voltages and temperatures, the controller knows current and speed. Only together do they give the full picture — and only when they are connected can software act on it (Phases 6 and 7).

<img src="../assets/photos/13-bms-pack-wiring.jpg" width="32%" alt="BMS wiring" /> <img src="../assets/photos/14-finished-pack.jpg" width="32%" alt="Finished pack" /> <img src="../assets/photos/15-deck-integration.jpg" width="32%" alt="Deck integration" />

## Phase 6 — VESC firmware: launch control

**Problem:** a hub motor at full current produces more torque than the tyre can transfer at standstill. The surplus spins the wheel: time, energy and tyre are wasted.

**Approach (see [`firmware/vesc/launch_control.lisp`](../../firmware/vesc/launch_control.lisp)):**
1. **Current ramp:** during launch, the motor-current limit follows a tuned ramp instead of a step.
2. **Slip detection:** the firmware compares the measured wheel acceleration with the acceleration the current should produce. A sudden jump in wheel speed without matching vehicle acceleration means slip.
3. **Recovery:** on slip, the current limit is cut briefly and then ramped back up — the controller "searches" the grip limit many times per second.
4. **Exit:** above a speed threshold, launch mode hands over to the normal current limits.

**Tuning:** done iteratively on the track — one change per run, with logs compared run against run.

## Phase 7 — BMS firmware: telemetry & thermal guard

**Telemetry:** the custom BMS firmware publishes pack voltage, min/max cell voltage, current, cell temperature and state of charge, which are streamed live so the team can follow the pilot's battery during the race.

**Thermal guard (see [`firmware/vesc/bms_guard.lisp`](../../firmware/vesc/bms_guard.lisp)):**
- Below `T_warn`: full power.
- Between `T_warn` and `T_max`: the controller's current limit is scaled down linearly.
- Above `T_max`: a minimum power floor remains — the pilot can still **reach the finish**.
- The team can additionally lower the limit remotely.

**Why derating instead of shutdown:** a sudden cut at speed is dangerous and ends the race. A progressive limit protects the cells *and* keeps the pilot in the race (requirement R5).

## Phase 8 — Testing & results

Acceleration was measured from logged speed data (`tools/accel_timer.py` computes the times by interpolating the exact crossing of each speed threshold).

| Metric | Result |
|---|---|
| 0 → 60 km/h | **2.52 s** |
| 0 → 100 km/h | **< 5.37 s** |

## Phase 9 — Impact

- The scooter **raced in Madrid**.
- After the build, **companies approached me** to develop software for their own projects.
- The pilot **was signed by a Madrid racing team** and now competes on electric unicycles and e-scooters.

---

### Lessons learned

1. **Fix physics before software.** Copper, joints and cooling set the ceiling; firmware gets you close to it.
2. **Connect the subsystems.** A BMS that only protects is good; a BMS that talks to the controller lets you *manage* power instead of losing it.
3. **Design for finishing.** Graceful degradation (derating) beats hard limits in racing as much as in production systems.
4. **Measure everything.** Every tuning step was judged by logged data, not by feel.
