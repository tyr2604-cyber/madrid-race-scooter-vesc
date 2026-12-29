[English](README.md) · **Deutsch**

# Champion of Madrid

Ein Renn-E-Scooter in Madrid: Ich habe die Controller-Firmware geschrieben, die Kabel erneuert, den Akku geschweißt und die Live-Überwachung des Akkus angeschlossen.

Gebaut und programmiert von **tyr26** · [**Projektseite**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/) · [**Film, 3 min**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/#film) · [**Simulator**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/#simulator) · [**Engineering-Log**](docs/de/engineering-log.md)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)

<a href="https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/"><img src="docs/assets/img/scooter-render.jpg" width="100%" alt="3D-Rendering, modelliert nach Fotos des echten Scooters" /></a>

<sub>3D-Rendering, modelliert nach Fotos des echten Scooters</sub>

## Überblick

| | |
|---|---|
| **Ziel** | Beim Start Zeit gewinnen, volle Leistung bis ins Ziel, den Fahrer nie stehen lassen |
| **Meine Rolle** | Alles Elektrische: Firmware, Reparaturen, Kabel, Akku, Akkuüberwachung. Mein Freund fährt |
| **Ergebnis** | 0 auf 60 km/h in **2,52 s**, 0 auf 100 km/h in **unter 5,37 s**; Startnummer 043 kam auf **Podestplätze** |
| **Was folgte** | Viele Aufträge für Controller-Firmware; für meinen Freund ein Vertrag bei einem Madrider Rennteam |
| **Werkzeuge** | VESC, LispBM auf STM32F405, Python, Punktschweißen, Löten, Schaltpläne |

## Probleme und Lösungen

| Problem | Was ich getan habe | Wo |
|---|---|---|
| Das Rad dreht beim Start durch | Launch Control: Stromrampe, Schlupferkennung aus gefilterter Radbeschleunigung, kurze Rücknahme, Erholung | [`launch_control.lisp`](firmware/vesc/launch_control.lisp) |
| Der Akku überhitzt vor dem Ziel | Schrittweise weniger Leistung über 50 °C, nie unter 40 %; festes sicheres Limit ohne Akkudaten | [`bms_guard.lisp`](firmware/vesc/bms_guard.lisp) |
| Dünne Kabel kosten Leistung | Reparaturen, dickeres Silikonkabel, punktgeschweißter Akku mit Nickelband | [Engineering-Log](docs/de/engineering-log.md) |
| Das Team fährt blind | BMS nach Schaltplan verbunden; Telemetrie mit 10 Hz; Leistungslimit aus der Box | [Telemetrierahmen](firmware/README.md#telemetry-frame-bms_guardlisp-10-hz) |

## Selbst nutzen

1. Im [Konfigurator](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/#use) die Limits einstellen und `race.lisp` herunterladen oder [`firmware/vesc/race.lisp`](firmware/vesc/race.lisp) nehmen.
2. In VESC Tool (Firmware 7.01 oder neuer) den Reiter LispBM öffnen und die Datei hochladen.
3. Rad anheben, prüfen, ob die Limits reagieren, dann auf abgesperrter Strecke immer nur einen Wert abstimmen. [Alle Parameter](firmware/README.md)

> Die Firmware-Dateien sind eine dokumentierte Referenzimplementierung des Ansatzes. Jeder Schwellenwert muss am echten Fahrzeug abgestimmt werden. Falsche Limits können zu Stürzen oder Akkubränden führen.

## Werkzeuge im Repository

```bash
pip install -r requirements-dev.txt
python tools/launch_model.py --surface gravel   # Start mit und ohne Launch Control simulieren
python tools/telemetry.py capture.bin           # Telemetrierahmen in CSV umwandeln
python tools/accel_timer.py --help              # 0-60 und 0-100 km/h aus einem Speed-Log
pytest -q
```

Die Simulation liest ihre Konstanten direkt aus der Firmware-Datei. Sie vergleicht Strategien und ist keine Messung am Renn-Scooter.

## Echte Fotos

<img src="docs/assets/photos/rider-043.jpg" width="24%" alt="Startnummer 043" /> <img src="docs/assets/photos/q5-vesc.jpg" width="24%" alt="„VESC“ auf dem Trittbrett, zwei Controller am Lenkschaft" /> <img src="docs/assets/photos/rider-q5.jpg" width="24%" alt="Fahrer mit dem Renn-Scooter mit gelben Schwingen" /> <img src="docs/assets/photos/start-grid.jpg" width="24%" alt="Startlinie, Elektro-Einräder" />

<img src="docs/assets/photos/cells-welder.jpg" width="24%" alt="Zellen neben dem Punktschweißgerät" /> <img src="docs/assets/photos/nickel-strip.jpg" width="24%" alt="Nickelband zum Schweißen" /> <img src="docs/assets/photos/welded-groups.jpg" width="24%" alt="Punktgeschweißte Zellgruppen" /> <img src="docs/assets/photos/pack-assembly.jpg" width="24%" alt="Der Akku in der Montage" />

## Aufbau des Repositorys

```text
firmware/      LispBM modules for the VESC, parameters explained
tools/         launch simulation, telemetry decoder, acceleration timer
tests/         tests for the tools
scripts/       builders for the page and race.lisp, CI checks
docs/          project page (EN /, DE /de/), film, photos, engineering logs
```

[ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md) · [THIRD_PARTY.md](THIRD_PARTY.md)

## Kontakt

Firmware für deinen Controller? [Issue öffnen](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/issues/new) und Controller, Motor und Akku nennen.

Code unter [MIT-Lizenz](LICENSE); Fotos, Renderings, Film und Texte © tyr26.
