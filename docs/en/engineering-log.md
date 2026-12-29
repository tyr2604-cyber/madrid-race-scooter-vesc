**🇬🇧 English** · [🇩🇪 Deutsch](../de/engineering-log.md) · [← README](../../README.md)

# Engineering log: Champion of Madrid

Author: tyr26

## Goal

A friend wanted to race. The scooter needed a start without wheelspin, steady power, a battery that lasts the whole race, live battery data and protection against overheating that still lets the rider finish.

<img src="../assets/photos/rider-q5.jpg" width="32%" alt="Rider with the yellow-armed race scooter" /> <img src="../assets/photos/circuit.jpg" width="32%" alt="Kart circuit" />

## Repairs

Race scooters live a hard life. Typical failures came first: burned power transistors, melted connectors, loose phase wires, tired cells. Firmware cannot compensate for a damaged current path.

<img src="../assets/photos/shop-1.jpg" width="32%" alt="In front of an e-vehicle workshop" /> <img src="../assets/photos/shop-2.jpg" width="32%" alt="At the workshop, helmet on the bar" />

## Controller

The race scooter, an ICe Q5, is driven by VESC. The MKS ESC 75200 is rated by its data sheet for 84 V (20S), 200 A continuous and 300 A peak, has an STM32F405 and runs open firmware with LispBM scripting.

<img src="../assets/photos/q5-vesc.jpg" width="32%" alt="“VESC” on the deck, two controllers on the stem" /> <img src="../assets/photos/cockpit-display.jpg" width="32%" alt="Cockpit with colour display and steering damper" />

## Wiring

Thin leads were replaced with better ones. Resistive loss is P = I²·R, so at race currents resistance turns directly into heat and voltage sag.

<img src="../assets/photos/red-bar.jpg" width="32%" alt="Bare-metal scooter with heavy phase cables" /> <img src="../assets/photos/nami-rear-wheel.jpg" width="32%" alt="Rear wheel and phase cable" />

## Battery

Cells were laid out and spot welded with nickel strip. A weld takes milliseconds, so heat does not soak into the cell, and the joint stands vibration well.

<img src="../assets/photos/cell.jpg" width="19%" alt="A lithium-ion cell" /> <img src="../assets/photos/cells-welder.jpg" width="19%" alt="Cells next to the spot welder" /> <img src="../assets/photos/nickel-strip.jpg" width="19%" alt="Nickel strip for welding" /> <img src="../assets/photos/welded-groups.jpg" width="19%" alt="Spot-welded cell groups" /> <img src="../assets/photos/pack-assembly.jpg" width="19%" alt="The pack in assembly" />

## BMS integration

Working from the schematics, the BMS board was connected to the controller, so both share one picture of the pack.

<img src="../assets/img/bms-schematic.svg" width="60%" alt="Schematic: smart BMS on the race pack" />

## Launch control

At standstill the motor can make more torque than the tyre can transfer. `launch_control.lisp` ramps the current limit, compares filtered wheel acceleration with what the motor current explains, cuts briefly on slip and ramps again. Above about 60 km/h normal limits return. Writes to the motor configuration happen only when the value really changes.

<img src="../assets/photos/wheelspin-marks.jpg" width="32%" alt="Wheelspin marks on gravel" />

### Checking the idea on the desk

`tools/launch_model.py` runs the same control step against a simple model of scooter, wheel and tyre. The values of the vehicle are assumptions, so only the comparison counts:

| Surface | Launch control: 0-60 km/h, wheelspin | Full current at once: 0-60 km/h, wheelspin |
|---|---|---|
| Asphalt | 2.40 s, 0.00 s | 2.64 s, 2.61 s |
| Gravel | 3.97 s, 0.21 s | 4.36 s, 4.35 s |

The model also shows a weak spot: at the exit speed the limit jumps back to 100 %. On gravel this makes the wheel spin again for a moment. A ramp instead of the jump would be the next improvement to test.

## Live data and protection

`bms_guard.lisp` sends a telemetry frame at 10 Hz and derates linearly between `T_warn` and `T_max` down to 40 %. A sudden cut at speed would be dangerous and would end the race. If BMS data goes stale, a fixed conservative limit applies: missing data reads as zeros and must not be trusted.

<img src="../assets/photos/night-voltmeter-1.jpg" width="32%" alt="Night ride: voltmeter at the bar" /> <img src="../assets/photos/night-voltmeter-2.jpg" width="32%" alt="Night ride: cockpit in the dark" />

## Testing

Change one value, ride, repeat: on sand, gravel, fields, under pines and at night.

<img src="../assets/photos/sand-track.jpg" width="32%" alt="On a sand track" /> <img src="../assets/photos/pine-park.jpg" width="32%" alt="Pine park" /> <img src="../assets/photos/riders-track.jpg" width="32%" alt="Two riders on a dirt track" /> <img src="../assets/photos/ride-pov-1.jpg" width="32%" alt="Riding with an open battery deck" />

## Results

0 to 60 km/h in 2.52 s and 0 to 100 km/h in under 5.37 s. Start number 043 took prize places. Afterwards: many firmware orders, a lot of new knowledge, and a racing contract for my friend with a Madrid team.

<img src="../assets/photos/rider-043.jpg" width="32%" alt="Race number 043" /> <img src="../assets/photos/night-043.jpg" width="32%" alt="Scooters at night, number 043" /> <img src="../assets/photos/start-grid.jpg" width="32%" alt="Start line, electric unicycles" />

