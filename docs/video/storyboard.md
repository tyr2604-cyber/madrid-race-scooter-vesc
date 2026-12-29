# Storyboard

1920×1080, 30 fps, 3:17.0. English narration (Astra, synthetic voice) with English subtitles.

Generated from the film timeline. "Picture" lists the layout and the photo ids or graphics on screen.

## 0:00.0–0:17.5 · The job

| time | narration | picture |
|---|---|---|
| 0:01.0 | Hi, I'm Astra. | title |
| 0:02.7 | This scooter had one job: to win e-scooter races in Madrid. | 3D scooter, orbit |
| 0:06.3 | That takes a hard launch without wheelspin, steady power, and a battery that lasts the whole race. | 3D scooter comes apart: launch, power, battery |
| 0:11.6 | And here is the real machine. | full: q5-city |
| 0:13.7 | It was rebuilt and programmed by tyr26. | sign: q5-vesc |

## 0:17.5–0:37.0 · Scooters in Spain

| time | narration | picture |
|---|---|---|
| 0:18.0 | In Spain, electric scooters are everywhere: on the bridge at sunset, on the street, in the park, even in a hotel room. | words: sunset-scooter, street-scooter, pine-park, dualtron-lights |
| 0:24.9 | Some are built purely for speed. | montage: nami-daylight, ewatts-side, dualtron-kerb, ewatts-cliff, red-bar, ewatts-front, nami-fence, nami-taillight-wide, nami-taillight |
| 0:30.8 | And some of them race. | full: circuit |
| 0:32.8 | A friend of tyr26 wanted in, on his own scooter. | cols: rider-q5, riders-track |

## 0:37.0–0:48.5 · Repairs first

| time | narration | picture |
|---|---|---|
| 0:37.5 | But first came repairs. Race scooters live a hard life. | cols: shop-1, shop-2, two-scooters |
| 0:41.1 | Burned power transistors, melted connectors, loose phase wires, tired cells. Each was fixed, one by one. | graphic: repairs |

## 0:48.5–1:00.0 · A new brain

| time | narration | picture |
|---|---|---|
| 0:49.0 | Then the scooter got a new brain: a VESC controller, the MKS 75200. | graphic: product |
| 0:54.3 | Eighty-four volts, two hundred amps continuous, three hundred at peak. And open firmware. | graphic: specs |

## 1:00.0–1:12.0 · Thicker copper

| time | narration | picture |
|---|---|---|
| 1:00.5 | Big current needs thick copper. | cols: nami-rear-wheel, nami-front-1, nami-front-2 |
| 1:03.0 | So the thin wires came out, and heavy silicone cable went in. | detail: q5-vesc, rider-q5, red-bar |
| 1:07.2 | Less resistance means less heat, less voltage sag, and more power at the wheel. | graphic: formula |

## 1:12.0–1:24.0 · Built by hand

| time | narration | picture |
|---|---|---|
| 1:12.5 | The battery was built by hand. | full: pack-assembly |
| 1:15.0 | Cells sorted, laid out, and spot welded with nickel strip, group by group. | words: cell, cells-welder, nickel-strip |
| 1:19.2 | A weld takes milliseconds, so the cells stay cool and every joint stays strong. | full: welded-groups |

## 1:24.0–1:36.0 · The smart BMS

| time | narration | picture |
|---|---|---|
| 1:24.5 | Then a smart BMS, wired to the controller straight from the schematics. | graphic: bms1 |
| 1:28.5 | It watches every cell group and keeps them balanced. | graphic: bms2 |
| 1:31.8 | Now battery and controller share one live picture of the pack. | graphic: diagram |

## 1:36.0–1:58.0 · Launch control

| time | narration | picture |
|---|---|---|
| 1:36.5 | Raw power alone just digs a hole. | full: wheelspin-marks |
| 1:39.4 | So tyr26 wrote custom launch control that runs on the controller itself. | graphic: code_head |
| 1:44.5 | It ramps the motor current up instead of dumping it all at once. | graphic: chart1 |
| 1:47.8 | If the wheel spins faster than the current can explain, that is slip. It backs off for a moment, then pushes again. | graphic: code_slip |
| 1:54.2 | No wheelspin. All the power goes into acceleration. | graphic: chart2 |

## 1:58.0–2:15.0 · Live data

| time | narration | picture |
|---|---|---|
| 1:58.5 | The rider sees speed and voltage on the bar. | cols: cockpit-display, night-voltmeter-1 |
| 2:01.7 | And the team sees the battery live: voltage, current, temperature and charge. | graphic: telemetry1 |
| 2:06.1 | If the cells get too hot, power steps down, never to zero, so the pilot still reaches the finish. | graphic: derate |
| 2:11.8 | The team can even lower the limit from the pit. | graphic: telemetry2 |

## 2:15.0–2:26.0 · Test, repeat

| time | narration | picture |
|---|---|---|
| 2:15.5 | Then test, and test again. | pov: ride-pov-1, ride-pov-2, ride-pov-3, ride-pov-4, ride-pov-5, ride-pov-6 |
| 2:18.8 | On sand and gravel, in the fields, under the pines, and at night in the city. | words: sand-track, pine-park, field-sun, pine-bench, dualtron-night |
| 2:23.2 | Ride, change one number, ride again. | cols: riders-track, two-scooters, night-voltmeter-2 |

## 2:26.0–2:37.0 · The numbers

| time | narration | picture |
|---|---|---|
| 2:26.5 | The result? Zero to sixty kilometres per hour in two point five two seconds. | stats |
| 2:31.7 | Zero to one hundred in under five point three seven. On a scooter. | stats |

## 2:37.0–2:48.5 · Race day

| time | narration | picture |
|---|---|---|
| 2:37.5 | Race day. His friend lines up as number 043. | hero043 |
| 2:41.8 | Clean launches, and full power all the way to the finish. | cols: night-043, q5-city |
| 2:45.3 | He takes prize places. | graphic: podium |

## 2:48.5–3:07.5 · What it led to

| time | narration | picture |
|---|---|---|
| 2:49.0 | And that opened doors. | graphic: led0 |
| 2:50.7 | First, orders: more riders and companies asked tyr26 for controller firmware. | graphic: led1 |
| 2:56.1 | Second, knowledge: from power electronics to embedded code. | graphic: led2 |
| 3:00.1 | Third, his friend signed with a Madrid racing team. | graphic: led3 |
| 3:03.1 | Today he races electric unicycles and scooters. | full: start-grid |

## 3:07.5–3:17.0 · tyr26

| time | narration | picture |
|---|---|---|
| 3:08.0 | Hardware, firmware, results. | cols: field-sunset, sunset-street |
| 3:10.3 | Built by tyr26. | end |
