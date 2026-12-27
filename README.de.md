<div align="center">

[🇬🇧 English](README.md) · **🇩🇪 Deutsch**

# Champion of Madrid

### Firmware, Verkabelung und Akku eines Renn-E-Scooters in Madrid

**Gebaut und programmiert von tyr26**

[**Projektseite**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/de/) · [**Film (3:17)**](docs/assets/video/champion-of-madrid.mp4) · [**Engineering-Log**](docs/de/engineering-log.md)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)

<a href="docs/assets/video/champion-of-madrid.mp4"><img src="docs/assets/img/poster.jpg" width="860" alt="Champion of Madrid, Film (3:17)" /></a>

</div>

Ein Freund von mir wollte in Madrid E-Scooter-Rennen fahren. Ich habe die komplette Firmware für seinen VESC-Controller geschrieben, die Kabel durch bessere ersetzt, den Akku punktgeschweißt und das BMS nach Schaltplan mit dem Controller verbunden.

## Ergebnisse

| Messgröße | Ergebnis |
|---|---|
| 0 → 60 km/h | **2,52 s** |
| 0 → 100 km/h | **unter 5,37 s** |
| Startnummer 043 | Podestplätze |

## Was ich gebaut habe

| Teil | Was gemacht wurde |
|---|---|
| **Zuerst Reparaturen** | Typische Defekte einzeln behoben: durchgebrannte Leistungstransistoren, geschmolzene Stecker, lose Phasenkabel, müde Zellen |
| **Controller** | VESC-basierter MKS ESC 75200 (laut Datenblatt 84 V / 20S, 200 A dauerhaft, 300 A Spitze) |
| **Verkabelung** | Dünne Leitungen durch dickes Silikonkabel ersetzt |
| **Akku** | Von Hand gebaut: Zellen ausgelegt und mit Nickelband punktgeschweißt |
| **BMS-Anbindung** | Smart-BMS nach Schaltplan mit dem Controller verbunden |
| **Launch Control** | LispBM auf dem Controller: Stromrampe, Schlupferkennung, Erholung. Harter Start ohne durchdrehendes Rad |
| **Akkuschutz** | Live-Daten für das Team; wird der Akku zu heiß, wird die Leistung begrenzt, damit der Fahrer ins Ziel kommt |

## Der Renn-Scooter

Ein ICe Q5 mit gelben Schwingen und dem Schriftzug „VESC“ auf dem Trittbrett.

<img src="docs/assets/photos/q5-vesc.jpg" width="32%" alt="„VESC“ auf dem Trittbrett, zwei Controller am Lenkschaft" /> <img src="docs/assets/photos/rider-q5.jpg" width="32%" alt="Fahrer mit dem Renn-Scooter mit gelben Schwingen" /> <img src="docs/assets/photos/q5-city.jpg" width="32%" alt="Der Renn-Scooter mit Helm in der Stadt" />

## Ein von Hand gebauter Akku

<img src="docs/assets/photos/cell.jpg" width="19%" alt="Eine Lithium-Ionen-Zelle" /> <img src="docs/assets/photos/cells-welder.jpg" width="19%" alt="Zellen neben dem Punktschweißgerät" /> <img src="docs/assets/photos/nickel-strip.jpg" width="19%" alt="Nickelband zum Schweißen" /> <img src="docs/assets/photos/welded-groups.jpg" width="19%" alt="Punktgeschweißte Zellgruppen" /> <img src="docs/assets/photos/pack-assembly.jpg" width="19%" alt="Der Akku in der Montage" />

## Firmware

Zwei LispBM-Module laufen auf dem VESC. [`race.lisp`](firmware/vesc/race.lisp) fasst sie zu dem einen Programm zusammen, das VESC Tool hochlädt.

- [`launch_control.lisp`](firmware/vesc/launch_control.lisp): fährt das Motorstromlimit als Rampe hoch, wertet zu schnelle Radbeschleunigung als Schlupf, nimmt zurück und fährt wieder hoch.
- [`bms_guard.lisp`](firmware/vesc/bms_guard.lisp): Telemetrie mit 10 Hz, lineares Derating von `T_warn` bis zur 40-%-Untergrenze bei `T_max`, Limit aus der Box, festes sicheres Limit ohne BMS-Daten.

> Die Firmware-Dateien sind eine dokumentierte Referenzimplementierung des Ansatzes. Jeder Schwellenwert muss am echten Fahrzeug abgestimmt werden. Nur auf abgesperrter Strecke.

## Renntag

Mein Freund fuhr mit der Startnummer 043 und kam auf Podestplätze.

<img src="docs/assets/photos/rider-043.jpg" width="32%" alt="Startnummer 043" /> <img src="docs/assets/photos/night-043.jpg" width="32%" alt="Scooter bei Nacht, Nummer 043" /> <img src="docs/assets/photos/start-grid.jpg" width="32%" alt="Startlinie, Elektro-Einräder" />

## Was daraus wurde

1. Viele Aufträge für Controller-Firmware von Fahrern und Firmen.
2. Ich habe viel gelernt, von der Leistungselektronik bis zum Embedded-Code.
3. Mein Freund hat bei einem Madrider Rennteam unterschrieben und fährt heute Rennen auf Elektro-Einrädern und E-Scootern.

## Weitere Maschinen dieser Klasse

Starke Scooter aus derselben Szene.

<img src="docs/assets/photos/nami-front-1.jpg" width="24%" alt="Nami im trockenen Gras" /> <img src="docs/assets/photos/ewatts-side.jpg" width="24%" alt="Dualtron mit goldenem Deck, Seitenansicht" /> <img src="docs/assets/photos/red-bar.jpg" width="24%" alt="Scooter in blankem Metall mit dicken Phasenkabeln" /> <img src="docs/assets/photos/dualtron-kerb.jpg" width="24%" alt="Dualtron am Bordstein" />

## Der Film

Drei Minuten mit Astra, einer animierten Roboter-Erzählerin: synthetische englische Stimme, englische Untertitel, erzeugte Musik. [MP4](docs/assets/video/champion-of-madrid.mp4) · [Untertitel](docs/assets/video/champion-of-madrid.en.srt) · [Storyboard](docs/video/storyboard.md)

## Lokal ausführen

```bash
pip install -r requirements-dev.txt
pytest -q
python scripts/build_firmware.py
python scripts/build_site.py
python -m http.server -d docs 8000
```

## Repository

```text
docs/          project page (EN at /, DE at /de/), photos, film, engineering logs
firmware/      VESC LispBM modules and tuning notes
scripts/       page and firmware builders, CI checks
tools/, tests/ acceleration timer and its tests
```

[ARCHITECTURE.md](ARCHITECTURE.md) · [CHANGELOG.md](CHANGELOG.md) · [THIRD_PARTY.md](THIRD_PARTY.md)

## Autor

Projekt, Hardware und Firmware: **tyr26**. Code unter MIT-Lizenz; Fotos, Film und Texte © tyr26.
