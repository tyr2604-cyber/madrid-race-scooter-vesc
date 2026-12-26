**🇬🇧 English** · Storyboard of the project film · [← README](../../README.md)

# Film storyboard — “Champion of Madrid” (v3)

**Duration:** 03:06.585 · **Format:** 1920×1080, 25 fps, H.264 + AAC · **Language:** English, burned-in subtitles + SRT/VTT · **Narrator:** Astra (animated)

Timecodes are `mm:ss.mmm`, generated from the same timeline that rendered the film (1 frame = 40 ms). **Rule of the edit: every sentence gets its own shot, and the shot shows exactly what the sentence says.** Illustrative telemetry values are labelled on screen.

## Narrator animation (all procedural, frame-exact)

| Motion | Driven by |
|---|---|
| Mouth opens / closes, head nods | voice envelope of the narration (25 values per second) |
| Head turns towards the stage | every new shot (1.8 s ease in/out) |
| Eye blinks | randomised every 2.6–5.2 s, occasional double blink |
| Breathing, body sway, idle head sway | slow sine motions |
| Hand on the chin follows the head, finger taps while silent | rig constraint + idle timer |
| Ear-ring “processor” spins faster while speaking | voice envelope |

## Shot list

### 01 · Champion of Madrid — 00:02.600 → 00:13.076

*A race scooter, rebuilt from the copper up*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 1 | 00:03.100 → 00:04.226 | Hi, I'm Astra. | Stage: “ASTRA — your AI narrator for this build” |
| 2 | 00:04.566 → 00:08.827 | This is the story of how a city e-scooter became a race machine in Madrid. | Photo `17-race-scooter-madrid.jpg` |
| 3 | 00:09.167 → 00:12.476 | And why, in the end, the software made the difference. | Stage: MKS ESC 75200 floating over a giant “VESC” |

### 02 · The challenge — 00:13.076 → 00:31.876

*Spain · e-scooter speed racing*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 4 | 00:13.576 → 00:18.371 | In Spain, e-scooter speed racing is real racing, and a friend of mine wanted in. | Photo `16-track-service.jpg` |
| 5 | 00:18.711 → 00:25.572 | His scooter was a stock sixty-volt machine, built for the city, with a sixteen-cell battery and a factory controller. | Photo `03-stock-pack-16s.jpg` |
| 6 | 00:25.912 → 00:31.276 | The goal was clear: maximum launch, stable power, and a battery that lasts the whole race. | Photo `02-cockpit.jpg` |

### 03 · Stock limits — 00:31.876 → 00:54.937

*Why the factory controller had to go*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 7 | 00:32.376 → 00:38.402 | Stock controllers have thin power traces, so first we reinforced them by hand with solid bus bars. | Photo `05-reinforced-power-stage.jpg` → Photo `06-reinforced-phases.jpg` |
| 8 | 00:38.742 → 00:44.756 | It helped, but under race current even a reinforced board burned, and a factory controller can't be reprogrammed. | Photo `04-stock-controller-burnt.jpg` |
| 9 | 00:45.096 → 00:54.337 | So the race build got a new heart: a VESC-based MKS seventy-five two hundred, rated for eighty-four volts and two hundred amps continuous, with open firmware. | Stage: MKS ESC 75200 + spec callouts 84 V · 200 A · 300 A · LispBM |

### 04 · Rewired for current — 00:54.937 → 01:08.223

*Silicone cable · XT90 connectors*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 10 | 00:55.437 → 00:56.470 | Current needs copper. | Photo `09-silicone-wire.jpg` |
| 11 | 00:56.810 → 01:02.604 | The wiring was redone with thick, high-strand silicone cable and high-current XT90 connectors. | Photo `10-xt90-wiring.jpg` |
| 12 | 01:02.944 → 01:07.623 | Less resistance means less heat, less voltage sag, and more power at the wheel. | Stage: “P = I² · R” over the XT90 photo, chips: less resistance → less heat → less sag → more power |

### 05 · A battery built by hand — 01:08.223 → 01:21.786

*Sorting · spot welding · nickel strip*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 13 | 01:08.723 → 01:09.512 | Then the battery. | Photo `21-race-pack-cells.jpg` |
| 14 | 01:09.852 → 01:14.472 | The cells were sorted, laid out, and spot-welded with nickel strip, cell by cell. | Photo `12-cells-spot-welder.jpg` → Photo `13-nickel-strip.jpg` |
| 15 | 01:14.812 → 01:21.186 | A weld takes milliseconds, so the cells never overheat, and every joint stays strong and low-resistance. | Photo `14-welded-pack.jpg` |

### 06 · Schematics & BMS — 01:21.786 → 01:31.957

*Two brains that talk to each other*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 16 | 01:22.286 → 01:27.870 | A smart BMS went onto the race pack, and I read the schematics to connect it to the controller. | Photo `22-race-pack-bms.jpg` |
| 17 | 01:28.210 → 01:31.357 | Now both sides share one live picture of the pack. | Stage: BMS ⇄ VESC ⇄ TEAM diagram with data pulses |

### 07 · Launch control — 01:31.957 → 01:56.209

*Custom VESC firmware · LispBM*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 18 | 01:32.457 → 01:33.502 | Now the software. | Stage: real code — launch_control.lisp header, typed in |
| 19 | 01:33.842 → 01:38.938 | I wrote custom firmware logic for the VESC, in LispBM, running on the controller itself. | Stage: real code — launch_control.lisp tunables, ramp/slip lines highlighted |
| 20 | 01:39.278 → 01:43.702 | At launch, it ramps the motor current instead of stepping it, and it watches the wheel. | Stage: launch chart — current ramp to the first slip point |
| 21 | 01:44.042 → 01:50.706 | If the wheel accelerates faster than the current can explain, that's slip, so it backs off for a moment and ramps up again. | Stage: real code — lc-step, slip test highlighted |
| 22 | 01:51.046 → 01:55.609 | No wheelspin, no wasted energy. All the power goes into acceleration. | Stage: launch chart — full curve, two slip recoveries, “NO WHEELSPIN” |

### 08 · Battery telemetry — 01:56.209 → 02:16.399

*Custom BMS firmware · thermal guard*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 23 | 01:56.709 → 01:59.031 | The battery side got custom firmware too. | Stage: real code — bms_guard.lisp header & thresholds |
| 24 | 01:59.371 → 02:05.698 | It streams live data from the pilot's pack: voltage, cell voltages, current, temperature and charge. | Stage: telemetry dashboard (labelled “visualisation — values illustrative”) |
| 25 | 02:06.038 → 02:12.916 | If the cells get too hot, power is reduced step by step, never cut, so the pilot still reaches the finish. | Stage: derating curve, temperature marker sweeps to the 40 % floor |
| 26 | 02:13.256 → 02:15.799 | And the team can lower the limit remotely from the pit. | Stage: dashboard + team remote power cap 100 % → 70 % |

### 09 · The numbers — 02:16.399 → 02:27.360

*Measured from speed logs*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 27 | 02:16.899 → 02:17.723 | Then we measured. | Photo `02-cockpit.jpg` |
| 28 | 02:18.063 → 02:22.208 | Zero to sixty kilometres per hour: two point five two seconds. | Stage: “0 → 60 km/h 2.52 s” counter |
| 29 | 02:22.548 → 02:26.760 | Zero to one hundred: under five point three seven seconds. On a scooter. | Stage: + “0 → 100 km/h < 5.37 s” counter |

### 10 · Race day — 02:27.360 → 02:41.433

*Number 043 · prize places*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 30 | 02:27.860 → 02:31.448 | Then came race day. My friend lined up as number zero four three. | Photo `18-race-number-043.jpg` |
| 31 | 02:31.788 → 02:38.464 | On the track, the scooter did exactly what it was built for: clean launches, and full power all the way to the finish. | Photo `19-race-scooter-043.jpg` |
| 32 | 02:38.804 → 02:40.833 | He took prize places in the races. | Stage: card 01 PRIZE PLACES (number 043) over photo 18 |

### 11 · What it led to — 02:41.433 → 02:55.403

*Racing contract · new firmware orders*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 33 | 02:41.933 → 02:44.081 | Those results opened doors for both of us. | Stage: + card 02 RACING CONTRACT over the race-start photo |
| 34 | 02:44.421 → 02:50.191 | My friend signed a contract with a Madrid racing team. Today he races electric unicycles and scooters. | Photo `20-race-start-grid.jpg` |
| 35 | 02:50.531 → 02:54.803 | And I started receiving new orders to develop firmware for other riders and companies. | Stage: + card 03 NEW FIRMWARE ORDERS (highlighted) |

### 12 · Hardware. Firmware. Results. — 02:55.403 → 03:06.585

*Full documentation in the repository*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 36 | 02:55.903 → 02:58.551 | Hardware, firmware, real results. | Stage: HARDWARE. FIRMWARE. RESULTS. |
| 37 | 02:58.891 → 03:02.385 | Every step is documented in this repository. Thanks for watching. | Stage: + repository URL |

## Title and end cards

Title card 00:00.000 → 00:02.950. End card from 03:02.785: avatar, “HARDWARE. FIRMWARE. RESULTS.”, repository URL; music fades out over the last 2.8 s.

