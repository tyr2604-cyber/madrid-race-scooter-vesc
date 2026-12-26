**🇬🇧 English** · Storyboard of the project film · [← README](../../README.md)

# Film storyboard — “Champion of Madrid” (v2)

**Duration:** 02:48.914 · **Format:** 1920×1080, 25 fps, H.264 + AAC · **Language:** English, burned-in subtitles + SRT/VTT · **Narrator:** Astra

Timecodes are `mm:ss.mmm`, generated from the same timeline that rendered the film (1 frame = 40 ms). **Rule of the edit: every sentence gets its own shot, and the shot shows exactly what the sentence says** — hardware sentences show the matching photo, software sentences show the real code from `firmware/vesc/` or an animated curve of what that code does. Illustrative telemetry values are labelled on screen.

## Screen layout

| Zone | Position (px) | Content |
|---|---|---|
| Top bar | y 40–110 | wordmark · tagline · 11-segment chapter progress |
| Stage | x 72–1200, y 132–892 | the shot for the current sentence, 0.45 s cross-fades, caption pill for photos |
| Narrator | x ≈1250–1870, y 112–712 | Astra (cut-out), breathing ±0.6 %, float ±5 px, ear ring and chest lights glow with the voice envelope |
| Name tag | y 726–772 | “ASTRA · AI NARRATOR” + live voice bars |
| Chapter | y 790–900 | `NN/11 — KICKER` + title (auto-fitted to one line) |
| Subtitles | bottom at y 1052 | max 2 lines; long sentences split at the comma nearest the middle |

## Title card — 00:00.000 → 00:02.950

“CHAMPION OF MADRID”, underline sweep, tagline; dissolves 02.550–02.950 into the layout.

## Shot list

### 01 · Champion of Madrid — 00:02.600 → 00:12.786

*A race scooter, rebuilt from the copper up*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 1 | 00:03.100 → 00:04.145 | Hi, I'm Astra. | Stage: “ASTRA — your AI narrator for this build” |
| 2 | 00:04.485 → 00:08.560 | This is the story of how a city e-scooter became a race machine in Madrid. | Photo `01-scooter-workshop.jpg` |
| 3 | 00:08.900 → 00:12.186 | And why, in the end, the software made the difference. | Stage: MKS ESC 75200 floating over a giant “VESC”, orange floor glow |

### 02 · The challenge — 00:12.786 → 00:31.551

*Spain · e-scooter speed racing*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 4 | 00:13.286 → 00:18.057 | In Spain, e-scooter speed racing is real racing, and a friend of mine wanted in. | Photo `16-track-service.jpg` |
| 5 | 00:18.397 → 00:25.061 | His scooter was a stock sixty-volt machine, built for the city, with a sixteen-cell battery and a factory controller. | Photo `03-stock-pack-16s.jpg` |
| 6 | 00:25.401 → 00:30.951 | The goal was clear: maximum launch, stable power, and a battery that lasts the whole race. | Photo `02-cockpit.jpg` |

### 03 · Stock limits — 00:31.551 → 00:54.717

*Why the factory controller had to go*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 7 | 00:32.051 → 00:37.914 | Stock controllers have thin power traces, so first we reinforced them by hand with solid bus bars. | Photo `05-reinforced-power-stage.jpg` → Photo `06-reinforced-phases.jpg` |
| 8 | 00:38.254 → 00:44.373 | It helped, but under race current even a reinforced board burned, and a factory controller can't be reprogrammed. | Photo `04-stock-controller-burnt.jpg` |
| 9 | 00:44.713 → 00:54.117 | So the race build got a new heart: a VESC-based MKS seventy-five two hundred, rated for eighty-four volts and two hundred amps continuous, with open firmware. | Stage: MKS ESC 75200 + spec callouts 84 V · 200 A · 300 A · LispBM |

### 04 · Rewired for current — 00:54.717 → 01:08.266

*Silicone cable · XT90 connectors*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 10 | 00:55.217 → 00:56.354 | Current needs copper. | Photo `09-silicone-wire.jpg` |
| 11 | 00:56.694 → 01:02.705 | The wiring was redone with thick, high-strand silicone cable and high-current XT90 connectors. | Photo `10-xt90-wiring.jpg` |
| 12 | 01:03.045 → 01:07.666 | Less resistance means less heat, less voltage sag, and more power at the wheel. | Stage: “P = I² · R” over the XT90 photo, chips: less resistance → less heat → less sag → more power |

### 05 · A battery built by hand — 01:08.266 → 01:21.969

*Sorting · spot welding · nickel strip*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 13 | 01:08.766 → 01:09.567 | Then the battery. | Photo `11-cell.jpg` |
| 14 | 01:09.907 → 01:14.504 | The cells were sorted, laid out, and spot-welded with nickel strip, cell by cell. | Photo `12-cells-spot-welder.jpg` → Photo `13-nickel-strip.jpg` |
| 15 | 01:14.844 → 01:21.369 | A weld takes milliseconds, so the cells never overheat, and every joint stays strong and low-resistance. | Photo `14-welded-pack.jpg` |

### 06 · Schematics & BMS — 01:21.969 → 01:30.340

*Two brains that talk to each other*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 16 | 01:22.469 → 01:26.509 | I read the schematics to connect the battery management system to the controller. | Photo `07-controller-signal-pads.jpg` |
| 17 | 01:26.849 → 01:29.740 | Now both sides share one live picture of the pack. | Stage: BMS ⇄ VESC ⇄ TEAM diagram, CAN / app-link pulses |

### 07 · Launch control — 01:30.340 → 01:54.859

*Custom VESC firmware · LispBM*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 18 | 01:30.840 → 01:31.955 | Now the software. | Stage: real code — launch_control.lisp, header (lines 1–17), typed in |
| 19 | 01:32.295 → 01:37.310 | I wrote custom firmware logic for the VESC, in LispBM, running on the controller itself. | Stage: real code — launch_control.lisp tunables (19–31), ramp/slip lines highlighted |
| 20 | 01:37.650 → 01:42.074 | At launch, it ramps the motor current instead of stepping it, and it watches the wheel. | Stage: launch chart — current ramp drawn to the first slip point |
| 21 | 01:42.414 → 01:49.217 | If the wheel accelerates faster than the current can explain, that's slip, so it backs off for a moment and ramps up again. | Stage: real code — lc-step (52–72), slip test highlighted |
| 22 | 01:49.557 → 01:54.259 | No wheelspin, no wasted energy. All the power goes into acceleration. | Stage: launch chart — full curve, two slip recoveries, “NO WHEELSPIN” |

### 08 · Battery telemetry — 01:54.859 → 02:14.427

*Custom BMS firmware · thermal guard*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 23 | 01:55.359 → 01:57.693 | The battery side got custom firmware too. | Stage: real code — bms_guard.lisp header & thresholds |
| 24 | 01:58.033 → 02:04.291 | It streams live data from the pilot's pack: voltage, cell voltages, current, temperature and charge. | Stage: telemetry dashboard (labelled “visualisation — values illustrative”) |
| 25 | 02:04.631 → 02:10.981 | If the cells get too hot, power is reduced step by step, never cut, so the pilot still reaches the finish. | Stage: derating curve, temperature marker sweeps to the 40 % floor |
| 26 | 02:11.321 → 02:13.827 | And the team can lower the limit remotely from the pit. | Stage: dashboard + team remote power cap 100 % → 70 % |

### 09 · The numbers — 02:14.427 → 02:25.248

*Measured from speed logs*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 27 | 02:14.927 → 02:15.694 | Then we measured. | Photo `02-cockpit.jpg` |
| 28 | 02:16.034 → 02:20.097 | Zero to sixty kilometres per hour: two point five two seconds. | Stage: “0 → 60 km/h 2.52 s” counter |
| 29 | 02:20.437 → 02:24.648 | Zero to one hundred: under five point three seven seconds. On a scooter. | Stage: + “0 → 100 km/h < 5.37 s” counter |

### 10 · What happened next — 02:25.248 → 02:37.663

*Madrid · new team · new projects*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 30 | 02:25.748 → 02:27.246 | The scooter raced in Madrid. | Photo `16-track-service.jpg` |
| 31 | 02:27.586 → 02:31.104 | Companies started asking me to build software for their own projects. | Stage: impact cards — 01 raced in Madrid, 02 industry requests |
| 32 | 02:31.444 → 02:37.063 | And my friend was signed by a Madrid racing team. Today he races electric unicycles and scooters. | Stage: impact cards — 03 signed by a team |

### 11 · Hardware. Firmware. Results. — 02:37.663 → 02:48.914

*Full documentation in the repository*

| # | Voice in → out | Narration | Picture |
|---|---|---|---|
| 33 | 02:38.163 → 02:40.717 | Hardware, firmware, real results. | Stage: HARDWARE. FIRMWARE. RESULTS. |
| 34 | 02:41.057 → 02:44.714 | Every step is documented in this repository. Thanks for watching. | Stage: + repository URL |

## End card

From 02:45.114: avatar, “HARDWARE. FIRMWARE. RESULTS.”, repository URL; music fades out over the last 2.8 s.

## Production

1. **Narrator:** Astra cut out from the provided robot image (background removal), lit with a warm rim glow; speech drives the ear-ring and chest light glow.
2. **Voice:** neural TTS sentence by sentence — each sentence's measured duration sets its shot and subtitle timing; light robotic timbre (55 Hz ring-mod, 6 ms comb).
3. **Music:** procedural pad and soft pulse, ducked under the voice.
4. **Pictures:** photos cropped and graded consistently; portrait photos on a blurred fill; code shown is read from the repository at render time.
5. **Render:** OpenCV + Cairo compositor, frame-exact, x264 CRF 24, AAC 160 kbit/s.
