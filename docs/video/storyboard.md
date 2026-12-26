**🇬🇧 English** · Storyboard of the project film · [← README](../../README.md)

# Film storyboard — “Champion of Madrid” (v4)

**Duration:** 03:37.541 · **Format:** 1920×1080, 25 fps, H.264 + AAC · **Language:** English, burned-in subtitles + SRT/VTT · **Narrator:** Astra (animated)

Timecodes are `mm:ss.mmm`, generated from the same timeline that rendered the film (1 frame = 40 ms). **Rule of the edit: every sentence gets its own shot, and the shot shows exactly what the sentence says.** Illustrative telemetry values are labelled on screen.

## Narrator animation (all procedural, frame-exact)

| Motion | Driven by |
|---|---|
| Mouth opens / closes, head nods | voice envelope of the narration (25 values per second) |
| Head turns towards the stage | every new shot (1.8 s ease in/out) |
| Eye blinks | randomised every 2.6–5.2 s, occasional double blink |
| Breathing, body sway, idle head sway | slow sine motions |
| Hand on the chin follows the head, finger taps while silent | rig constraint + idle timer |
| Hand leaves the chin and gestures on longer explanations | every second sentence longer than 2.6 s |
| Music: upbeat 120 BPM track (kick, clap, hats, bass, arpeggio, hook), ducked under the voice | scripts in the film pipeline |
| Ear-ring “processor” spins faster while speaking | voice envelope |

## Shot list

### 01 · Champion of Madrid — 00:02.600 → 00:21.709

*A race scooter, rebuilt from the copper up*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 1 | 00:03.100 → 00:04.342 | Hi, I'm Astra. | Stage: “ASTRA — your AI narrator for this build” |
| 2 | 00:04.682 → 00:08.502 | This scooter had one job: to win e-scooter races in Madrid. | Stage: animated blueprint — the scooter draws itself line by line, wheels turn (no real photo yet) |
| 3 | 00:08.842 → 00:14.345 | That means a hard launch without wheelspin, stable power, and a battery that lasts the whole race. | Stage: blueprint rolls; callouts BATTERY · POWER · LAUNCH |
| 4 | 00:14.685 → 00:16.160 | And here is the real machine. | Photo `17-race-scooter-madrid.jpg` |
| 5 | 00:16.500 → 00:21.109 | This is how we built it, and why, in the end, the software made the difference. | Stage: MKS ESC 75200 floating over a giant “VESC” |

### 02 · The challenge — 00:21.709 → 00:40.519

*Spain · e-scooter speed racing*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 6 | 00:22.209 → 00:26.992 | In Spain, e-scooter speed racing is real racing, and a friend of mine wanted in. | Photo `16-track-service.jpg` |
| 7 | 00:27.332 → 00:34.031 | His scooter was a stock sixty-volt machine, built for the city, with a sixteen-cell battery and a factory controller. | Photo `03-stock-pack-16s.jpg` |
| 8 | 00:34.371 → 00:39.919 | The goal was clear: maximum launch, stable power, and a battery that lasts the whole race. | Photo `02-cockpit.jpg` |

### 03 · Repairs first — 00:40.519 → 00:53.801

*What breaks on race scooters*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 9 | 00:41.019 → 00:45.408 | Before any tuning, there were repairs, the kind every race scooter goes through. | Stage: “REPAIRS FIRST”, a turning wrench |
| 10 | 00:45.748 → 00:53.201 | Burned power transistors, melted connectors, loose phase wires, and tired cells that sag under load. We fixed them one by one. | Stage: four animated failure cards (burned MOSFETs with smoke, melted connector, sparking loose wire, sagging cell), then ticks: fixed |

### 04 · Stock limits — 00:53.801 → 01:16.630

*Why the factory controller had to go*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 11 | 00:54.301 → 01:00.304 | Stock controllers have thin power traces, so first we reinforced them by hand with solid bus bars. | Photo `05-reinforced-power-stage.jpg` → Photo `06-reinforced-phases.jpg` |
| 12 | 01:00.644 → 01:06.217 | It helped, but under race current even a reinforced board burned, and a factory controller can't be reprogrammed. | Photo `04-stock-controller-burnt.jpg` |
| 13 | 01:06.557 → 01:16.030 | So the race build got a new heart: a VESC-based MKS seventy-five two hundred, rated for eighty-four volts and two hundred amps continuous, with open firmware. | Stage: MKS ESC 75200 + spec callouts 84 V · 200 A · 300 A · LispBM |

### 05 · Rewired for current — 01:16.630 → 01:30.078

*Silicone cable · XT90 connectors*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 14 | 01:17.130 → 01:18.245 | Current needs copper. | Photo `09-silicone-wire.jpg` |
| 15 | 01:18.585 → 01:24.425 | The wiring was redone with thick, high-strand silicone cable and high-current XT90 connectors. | Photo `10-xt90-wiring.jpg` |
| 16 | 01:24.765 → 01:29.478 | Less resistance means less heat, less voltage sag, and more power at the wheel. | Stage: “P = I² · R” over the XT90 photo, chips: less resistance → less heat → less sag → more power |

### 06 · A battery built by hand — 01:30.078 → 01:43.688

*Sorting · spot welding · nickel strip*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 17 | 01:30.578 → 01:31.379 | Then the battery. | Photo `21-race-pack-cells.jpg` |
| 18 | 01:31.719 → 01:36.282 | The cells were sorted, laid out, and spot-welded with nickel strip, cell by cell. | Photo `12-cells-spot-welder.jpg` → Photo `13-nickel-strip.jpg` |
| 19 | 01:36.622 → 01:43.088 | A weld takes milliseconds, so the cells never overheat, and every joint stays strong and low-resistance. | Photo `14-welded-pack.jpg` |

### 07 · Schematics & BMS — 01:43.688 → 01:57.351

*The brain of the battery*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 20 | 01:44.188 → 01:49.703 | Then the brain of the battery: a smart BMS, connected to the controller from the schematics. | Stage: schematic — cells appear group by group, the smart BMS board drops onto the pack, balance leads draw in |
| 21 | 01:50.043 → 01:52.847 | It watches every cell group and keeps them balanced. | Stage: BMS LEDs blink, per-group voltage bars balance to 3.93 V |
| 22 | 01:53.187 → 01:56.751 | Now battery and controller share one live picture of the pack. | Stage: BMS ⇄ VESC ⇄ TEAM diagram with data pulses |

### 08 · Launch control — 01:57.351 → 02:21.661

*Custom VESC firmware · LispBM*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 23 | 01:57.851 → 01:58.861 | Now the software. | Stage: real code — launch_control.lisp header, typed in |
| 24 | 01:59.201 → 02:04.263 | I wrote custom firmware logic for the VESC, in LispBM, running on the controller itself. | Stage: real code — launch_control.lisp tunables, ramp/slip lines highlighted |
| 25 | 02:04.603 → 02:09.131 | At launch, it ramps the motor current instead of stepping it, and it watches the wheel. | Stage: launch chart — current ramp to the first slip point |
| 26 | 02:09.471 → 02:15.903 | If the wheel accelerates faster than the current can explain, that's slip, so it backs off for a moment and ramps up again. | Stage: real code — lc-step, slip test highlighted |
| 27 | 02:16.243 → 02:21.061 | No wheelspin, no wasted energy. All the power goes into acceleration. | Stage: launch chart — full curve, two slip recoveries, “NO WHEELSPIN” |

### 09 · Battery telemetry — 02:21.661 → 02:41.428

*Custom BMS firmware · thermal guard*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 28 | 02:22.161 → 02:24.471 | The battery side got custom firmware too. | Stage: real code — bms_guard.lisp header & thresholds |
| 29 | 02:24.811 → 02:31.081 | It streams live data from the pilot's pack: voltage, cell voltages, current, temperature and charge. | Stage: telemetry dashboard (labelled “visualisation — values illustrative”) |
| 30 | 02:31.421 → 02:38.038 | If the cells get too hot, power is reduced step by step, never cut, so the pilot still reaches the finish. | Stage: derating curve, temperature marker sweeps to the 40 % floor |
| 31 | 02:38.378 → 02:40.828 | And the team can lower the limit remotely from the pit. | Stage: dashboard + team remote power cap 100 % → 70 % |

### 10 · The numbers — 02:41.428 → 02:52.042

*Measured from speed logs*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 32 | 02:41.928 → 02:42.741 | Then we measured. | Photo `02-cockpit.jpg` |
| 33 | 02:43.081 → 02:47.005 | Zero to sixty kilometres per hour: two point five two seconds. | Stage: “0 → 60 km/h 2.52 s” counter |
| 34 | 02:47.345 → 02:51.442 | Zero to one hundred: under five point three seven seconds. On a scooter. | Stage: + “0 → 100 km/h < 5.37 s” counter |

### 11 · Race day — 02:52.042 → 03:05.791

*Number 043 · prize places*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 35 | 02:52.542 → 02:55.898 | Then came race day. My friend lined up as number zero four three. | Photo `18-race-number-043.jpg` |
| 36 | 02:56.238 → 03:02.879 | On the track, the scooter did exactly what it was built for: clean launches, and full power all the way to the finish. | Photo `19-race-scooter-043.jpg` |
| 37 | 03:03.219 → 03:05.191 | He took prize places in the races. | Stage: podium rises, “043 · PRIZE PLACES IN THE RACES”, confetti |

### 12 · What it led to — 03:05.791 → 03:26.174

*Firmware orders · new skills · racing contract*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 38 | 03:06.291 → 03:08.451 | Those results opened doors for both of us. | Stage: “WHAT IT LED TO” |
| 39 | 03:08.791 → 03:14.038 | First, I started getting a lot of orders to write controller firmware for other riders and companies. | Stage: card 01 LOTS OF FIRMWARE ORDERS (pulsing chip) |
| 40 | 03:14.378 → 03:18.546 | Second, I learned a huge amount, from power electronics to embedded code. | Stage: + card 02 LEARNED A LOT (glowing bulb) |
| 41 | 03:18.886 → 03:25.574 | And third, my friend signed a racing contract with a Madrid team. Today he races electric unicycles and scooters. | Stage: + card 03 RACING CONTRACT (signature draws itself) over the race-start photo |

### 13 · Hardware. Firmware. Results. — 03:26.174 → 03:37.541

*Full documentation in the repository*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 42 | 03:26.674 → 03:29.309 | Hardware, firmware, real results. | Stage: HARDWARE. FIRMWARE. RESULTS. |
| 43 | 03:29.649 → 03:33.341 | Every step is documented in this repository. Thanks for watching. | Stage: + repository URL |

## Title and end cards

Title card 00:00.000 → 00:02.950. End card from 03:33.741: avatar, “HARDWARE. FIRMWARE. RESULTS.”, repository URL; music fades out over the last 2.8 s.

