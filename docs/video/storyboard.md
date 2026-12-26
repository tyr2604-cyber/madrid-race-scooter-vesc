**🇬🇧 English** · Storyboard of the project film · [← README](../../README.md)

# Film storyboard — “Champion of Madrid”

**Duration:** 02:56.276 (176.276 s) · **Format:** 1920×1080, 25 fps, H.264 + AAC · **Language:** English, burned-in subtitles + SRT/VTT · **Narrator:** Astra (avatar built from my own animation)

All timecodes are `mm:ss.mmm` and were generated from the same timeline that rendered the film, so they match the video to the millisecond (1 frame = 40 ms).

## Screen layout (constant)

| Zone | Position (px) | Content |
|---|---|---|
| Top bar | y 40–110 | “CHAMPION OF MADRID” wordmark · tech tagline · 12-segment chapter progress bar |
| Photo card | x 72–1200, y 132–892 | Project photo, rounded 26 px, slow Ken Burns push-in, 0.6 s cross-fades, caption pill bottom-left |
| Narrator card | x 1248–1848, y 132–632 | Astra, lip-sync: 4 mouth states driven by the voice envelope (closed/half/mid/open), idle bob ±8 px at 0.27 Hz |
| Chapter block | x 1248–1848, y 672–890 | `NN/12 — KICKER` (mono, orange) + chapter title (Anton 72 px), slides up 18 px & fades in over 0.55 s |
| Subtitles | centred, bottom at y 1052 | Inter SemiBold 40 px, max 2 lines × 1500 px, black box 72 % |

## Global timeline

| # | Chapter | In | Voice in | Out | Length |
|---|---|---|---|---|---|
| 0 | Title card | 00:00.000 | — | 00:03.500 | 3.500 s |
| 1 | Champion of Madrid | 00:03.200 | 00:03.750 | 00:14.718 | 11.518 s |
| 2 | The challenge | 00:14.718 | 00:15.268 | 00:34.342 | 19.624 s |
| 3 | Where it started | 00:34.342 | 00:34.892 | 00:48.582 | 14.240 s |
| 4 | Rewired for current | 00:48.582 | 00:49.132 | 01:04.276 | 15.694 s |
| 5 | Power stage reinforced | 01:04.276 | 01:04.826 | 01:17.855 | 13.579 s |
| 6 | A battery built by hand | 01:17.855 | 01:18.405 | 01:33.315 | 15.460 s |
| 7 | Schematics & BMS | 01:33.315 | 01:33.865 | 01:46.899 | 13.584 s |
| 8 | Custom VESC firmware | 01:46.899 | 01:47.449 | 02:03.644 | 16.745 s |
| 9 | Live battery telemetry | 02:03.644 | 02:04.194 | 02:19.365 | 15.721 s |
| 10 | The numbers | 02:19.365 | 02:19.915 | 02:30.027 | 10.662 s |
| 11 | What happened next | 02:30.027 | 02:30.577 | 02:45.052 | 15.025 s |
| 12 | Hardware. Firmware. Results. | 02:45.052 | 02:45.602 | 02:56.276 | 11.224 s |

## Shot-by-shot

### 0 · Title card — 00:00.000 → 00:03.500

| Time | Event |
|---|---|
| 00:00.000 | Black frame, orange radial glow starts to rise (ease-in-out, 1.4 s) |
| 00:00.000 → 00:01.400 | “CHAMPION OF MADRID” (Anton 190 px) fades in while rising 30 px |
| 00:00.400 → 00:01.600 | Orange underline sweeps open from the centre |
| 00:00.900 → 00:01.800 | Tagline “Custom VESC firmware · BMS telemetry · Race battery” and kicker “an engineering story, told by Astra” fade in |
| 00:00.000 → 00:00.800 | Music fades in: soft pad (A–G–F–G progression, 4 s per chord) + quiet pulse |
| 00:02.700 → 00:03.500 | Title card dissolves into the main layout |

### 1 · Champion of Madrid — 00:03.200 → 00:14.718

*Kicker:* A race scooter, rebuilt from the firmware up

| Time | Visual | Audio / subtitle |
|---|---|---|
| 00:03.200 | Chapter block 01/12 slides in (0.55 s); progress segment 1 starts filling | — |
| 00:03.200 → 00:14.718 | Photo `01-race-scooter-workshop.jpg` — push-in, pan right & down | |
| 00:03.750 → 00:04.888 | Astra speaks (lip-sync) | “Hi, I'm Astra.” |
| 00:05.208 → 00:10.072 | Astra speaks (lip-sync) | “Today I want to show you how an ordinary electric scooter became a race machine in Madrid.” |
| 00:10.392 → 00:13.968 | Astra speaks (lip-sync) | “And why, in the end, it was the software that made the difference.” |

### 2 · The challenge — 00:14.718 → 00:34.342

*Kicker:* Spain · e-scooter speed racing

| Time | Visual | Audio / subtitle |
|---|---|---|
| 00:14.718 | Chapter block 02/12 slides in (0.55 s); progress segment 2 starts filling | — |
| 00:14.718 → 00:24.530 | Photo `01-race-scooter-workshop.jpg` — push-in, pan left; cross-fade in 0.6 s | |
| 00:24.530 → 00:34.342 | Photo `17-tyre-service.jpg` — push-in, pan up; cross-fade in 0.6 s | |
| 00:15.268 → 00:19.425 | Astra speaks (lip-sync) | “In Spain, electric scooters are everywhere, and so are real speed races.” |
| 00:19.745 → 00:22.531 | Astra speaks (lip-sync) | “A friend of mine wanted to compete more than anything.” |
| 00:22.851 → 00:23.501 | Astra speaks (lip-sync) | “The problem?” |
| 00:23.821 → 00:27.919 | Astra speaks (lip-sync) | “A stock scooter is built for the city, not for full power on a race track.” |
| 00:28.239 → 00:33.592 | Astra speaks (lip-sync) | “So the goal was clear: maximum launch, stable power, and a battery that survives the whole race.” |

### 3 · Where it started — 00:34.342 → 00:48.582

*Kicker:* Stock electronics hit their limits

| Time | Visual | Audio / subtitle |
|---|---|---|
| 00:34.342 | Chapter block 03/12 slides in (0.55 s); progress segment 3 starts filling | — |
| 00:34.342 → 00:41.462 | Photo `03-controller-kit.jpg` — push-in, pan up-left; cross-fade in 0.6 s | |
| 00:41.462 → 00:48.582 | Photo `04-stock-controller-burnt.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 00:34.892 → 00:36.738 | Astra speaks (lip-sync) | “We started by taking everything apart.” |
| 00:37.058 → 00:40.007 | Astra speaks (lip-sync) | “Under race loads, the stock electronics simply give up.” |
| 00:40.327 → 00:43.775 | Astra speaks (lip-sync) | “Wires get hot, voltage sags, and power stages burn.” |
| 00:44.095 → 00:47.832 | Astra speaks (lip-sync) | “This board shows exactly what happens when current has nowhere to go.” |

### 4 · Rewired for current — 00:48.582 → 01:04.276

*Kicker:* Thicker silicone wire · XT90 connectors

| Time | Visual | Audio / subtitle |
|---|---|---|
| 00:48.582 | Chapter block 04/12 slides in (0.55 s); progress segment 4 starts filling | — |
| 00:48.582 → 00:56.429 | Photo `07-silicone-wire.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 00:56.429 → 01:04.276 | Photo `08-xt90-phase-wiring.jpg` — push-in, pan left; cross-fade in 0.6 s | |
| 00:49.132 → 00:50.467 | Astra speaks (lip-sync) | “So step one was copper.” |
| 00:50.787 → 00:57.030 | Astra speaks (lip-sync) | “The original wiring was replaced with thicker, high quality silicone cable and solid high current connectors.” |
| 00:57.350 → 01:03.526 | Astra speaks (lip-sync) | “Lower resistance means less heat, less voltage drop, and more of the battery's energy actually reaching the motor.” |

### 5 · Power stage reinforced — 01:04.276 → 01:17.855

*Kicker:* Solder-filled bus bars on every phase

| Time | Visual | Audio / subtitle |
|---|---|---|
| 01:04.276 | Chapter block 05/12 slides in (0.55 s); progress segment 5 starts filling | — |
| 01:04.276 → 01:11.066 | Photo `05-controller-power-stage.jpg` — push-in, pan up; cross-fade in 0.6 s | |
| 01:11.066 → 01:17.855 | Photo `06-controller-reinforced-traces.jpg` — push-in, pan up-left; cross-fade in 0.6 s | |
| 01:04.826 → 01:12.245 | Astra speaks (lip-sync) | “On the controller, the thin copper traces of the power stage were reinforced with solid bus bars, soldered by hand along every phase.” |
| 01:12.565 → 01:17.105 | Astra speaks (lip-sync) | “U, V and W can now carry far more current without turning into a fuse.” |

### 6 · A battery built by hand — 01:17.855 → 01:33.315

*Kicker:* Cell matching · spot welding · nickel strip

| Time | Visual | Audio / subtitle |
|---|---|---|
| 01:17.855 | Chapter block 06/12 slides in (0.55 s); progress segment 6 starts filling | — |
| 01:17.855 → 01:21.720 | Photo `09-cell-ncr18650.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 01:21.720 → 01:25.585 | Photo `10-cell-layout-spot-welder.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 01:25.585 → 01:29.450 | Photo `11-nickel-strip.jpg` — push-in, pan left; cross-fade in 0.6 s | |
| 01:29.450 → 01:33.315 | Photo `12-welded-pack.jpg` — push-in, pan up; cross-fade in 0.6 s | |
| 01:18.405 → 01:20.471 | Astra speaks (lip-sync) | “Then came the heart of it: the battery.” |
| 01:20.791 → 01:25.348 | Astra speaks (lip-sync) | “The cells were sorted and laid out in a holder, then spot welded together with nickel strip.” |
| 01:25.668 → 01:32.565 | Astra speaks (lip-sync) | “Welding instead of soldering keeps heat away from the cells and gives a strong, low resistance connection, cell after cell.” |

### 7 · Schematics & BMS — 01:33.315 → 01:46.899

*Kicker:* Reading the wiring diagrams

| Time | Visual | Audio / subtitle |
|---|---|---|
| 01:33.315 | Chapter block 07/12 slides in (0.55 s); progress segment 7 starts filling | — |
| 01:33.315 → 01:37.843 | Photo `13-bms-pack-wiring.jpg` — push-in, pan up-left; cross-fade in 0.6 s | |
| 01:37.843 → 01:42.371 | Photo `14-finished-pack.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 01:42.371 → 01:46.899 | Photo `15-deck-integration.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 01:33.865 → 01:35.722 | Astra speaks (lip-sync) | “A battery like this needs a brain.” |
| 01:36.042 → 01:43.844 | Astra speaks (lip-sync) | “By reading the schematics, the battery management system was wired into the pack and connected to the controller, so both sides speak the same language.” |
| 01:44.164 → 01:46.149 | Astra speaks (lip-sync) | “Then everything was packed into the deck.” |

### 8 · Custom VESC firmware — 01:46.899 → 02:03.644

*Kicker:* Launch control without wheelspin

| Time | Visual | Audio / subtitle |
|---|---|---|
| 01:46.899 | Chapter block 08/12 slides in (0.55 s); progress segment 8 starts filling | — |
| 01:46.899 → 01:55.272 | Photo `02-cockpit-display.jpg` — push-in, pan left; cross-fade in 0.6 s | |
| 01:55.272 → 02:03.644 | Photo `16-solder-station.jpg` — push-in, pan up; cross-fade in 0.6 s | |
| 01:47.449 → 01:48.518 | Astra speaks (lip-sync) | “Now the software.” |
| 01:48.838 → 01:51.752 | Astra speaks (lip-sync) | “I developed a custom firmware for the VESC motor controller.” |
| 01:52.072 → 01:57.807 | Astra speaks (lip-sync) | “Its launch logic shapes the current at the start: as much torque as the tyre can hold, and not a bit more.” |
| 01:58.127 → 02:00.344 | Astra speaks (lip-sync) | “No wheelspin, no wasted energy.” |
| 02:00.664 → 02:02.894 | Astra speaks (lip-sync) | “All the power goes into acceleration.” |

### 9 · Live battery telemetry — 02:03.644 → 02:19.365

*Kicker:* Custom BMS firmware · thermal power limit

| Time | Visual | Audio / subtitle |
|---|---|---|
| 02:03.644 | Chapter block 09/12 slides in (0.55 s); progress segment 9 starts filling | — |
| 02:03.644 → 02:11.505 | Photo `13-bms-pack-wiring.jpg` — push-in, pan up-left; cross-fade in 0.6 s | |
| 02:11.505 → 02:19.365 | Photo `14-finished-pack.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 02:04.194 → 02:07.282 | Astra speaks (lip-sync) | “The battery management system got its own custom firmware too.” |
| 02:07.602 → 02:12.687 | Astra speaks (lip-sync) | “It streams live data from the pilot's battery, so the team can see what is happening during the race.” |
| 02:13.007 → 02:18.615 | Astra speaks (lip-sync) | “And if the temperature climbs too high, the power can be limited, so the pilot still makes it to the finish line.” |

### 10 · The numbers — 02:19.365 → 02:30.027

*Kicker:* Measured acceleration

| Time | Visual | Audio / subtitle |
|---|---|---|
| 02:19.365 | Chapter block 10/12 slides in (0.55 s); progress segment 10 starts filling | — |
| 02:19.365 → 02:30.027 | Photo `02-cockpit-display.jpg` — push-in, pan right & down; cross-fade in 0.6 s | |
| 02:19.915 → 02:20.655 | Astra speaks (lip-sync) | “And the result?” |
| 02:20.975 → 02:24.679 | Astra speaks (lip-sync) | “Zero to sixty kilometres per hour in two point five two seconds.” |
| 02:24.999 → 02:28.226 | Astra speaks (lip-sync) | “Zero to one hundred in under five point three seven seconds.” |
| 02:28.546 → 02:29.277 | Astra speaks (lip-sync) | “On a scooter.” |
| 02:20.575 → 02:22.575 | Overlay row 1: “0 → 60 km/h” counter 0.00 → **2.52 s**, orange bar fills | |
| 02:24.599 → 02:26.599 | Overlay row 2: “0 → 100 km/h” counter → **< 5.37 s**, orange bar fills | |

### 11 · What happened next — 02:30.027 → 02:45.052

*Kicker:* Madrid · new team · new projects

| Time | Visual | Audio / subtitle |
|---|---|---|
| 02:30.027 | Chapter block 11/12 slides in (0.55 s); progress segment 11 starts filling | — |
| 02:30.027 → 02:37.539 | Photo `01-race-scooter-workshop.jpg` — push-in, pan left; cross-fade in 0.6 s | |
| 02:37.539 → 02:45.052 | Photo `15-deck-integration.jpg` — push-in, pan up; cross-fade in 0.6 s | |
| 02:30.577 → 02:32.017 | Astra speaks (lip-sync) | “The scooter raced in Madrid.” |
| 02:32.337 → 02:37.097 | Astra speaks (lip-sync) | “After that, companies started reaching out to me to develop software for their own projects.” |
| 02:37.417 → 02:44.302 | Astra speaks (lip-sync) | “And the best part: my friend was taken into a Madrid racing team, and today he competes on electric unicycles and scooters.” |

### 12 · Hardware. Firmware. Results. — 02:45.052 → 02:56.276

*Kicker:* Full documentation in this repository

| Time | Visual | Audio / subtitle |
|---|---|---|
| 02:45.052 | Chapter block 12/12 slides in (0.55 s); progress segment 12 starts filling | — |
| 02:45.052 → 02:56.276 | Photo `12-welded-pack.jpg` — push-in, pan up-left; cross-fade in 0.6 s | |
| 02:45.602 → 02:48.086 | Astra speaks (lip-sync) | “Hardware, firmware, real results.” |
| 02:48.406 → 02:51.007 | Astra speaks (lip-sync) | “Every step is documented in this repository.” |
| 02:51.327 → 02:52.276 | Astra speaks (lip-sync) | “Thanks for watching.” |
| 02:52.676 → 02:53.476 | End card fades in: Astra avatar, “HARDWARE. FIRMWARE. RESULTS.”, repository URL | Music fades out over the last 2.5 s |
| 02:56.276 | End | |

## Production pipeline

1. **Avatar:** Astra was taken from my own animated video; four mouth states were extracted and aligned (ECC affine registration) onto one base frame, so only the mouth changes while speaking.
2. **Script → voice:** the narration (this table) was synthesised sentence by sentence with a neural TTS voice; each sentence's exact duration drives the subtitle timing.
3. **Sound:** light robotic timbre on the voice (ring-mod 55 Hz + 6 ms comb, blended), procedural music bed with sidechain-style ducking under the voice.
4. **Photos:** cropped to remove distractions, white-balanced, auto-levelled and sharpened; portrait photos sit on a blurred fill so nothing is cut off.
5. **Render:** OpenCV + Cairo compositor, frame-exact, encoded with x264 (CRF 25) and AAC 160 kbit/s.
