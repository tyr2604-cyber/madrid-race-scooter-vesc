<div align="center">

[🇬🇧 English](README.md) · **🇩🇪 Deutsch**

<img src="docs/assets/img/astra-avatar.png" width="120" alt="Astra, die KI-Erzählerin dieses Projekts" />

# Champion of Madrid

### Ein Serien-E-Scooter, umgebaut zur Rennmaschine — vom Kupfer bis zur Firmware

**VESC-basierter Controller · Eigene LispBM-Launch-Control · BMS-Telemetrie mit thermischer Leistungsbegrenzung · Punktgeschweißter Akku · Hochstrom-Neuverkabelung**

[![0–60 km/h](https://img.shields.io/badge/0%E2%80%9360_km%2Fh-2%2C52_s-ff8a00?style=for-the-badge)](#-ergebnisse)
[![0–100 km/h](https://img.shields.io/badge/0%E2%80%93100_km%2Fh-%3C5%2C37_s-ff8a00?style=for-the-badge)](#-ergebnisse)
[![Startnummer](https://img.shields.io/badge/%23043-Podestpl%C3%A4tze-111?style=for-the-badge)](#-renntag)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)
![VESC](https://img.shields.io/badge/VESC-LispBM-1f6feb)
![Python](https://img.shields.io/badge/Tools-Python_3.10%2B-3776ab)
![Lizenz](https://img.shields.io/badge/Lizenz-MIT-green)

[**🌐 Interaktive Projektseite**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/?lang=de) · [**▶ Film (3:37)**](docs/assets/video/champion-of-madrid.mp4) · [**📓 Engineering-Log**](docs/de/engineering-log.md)

<img src="docs/assets/img/poster.jpg" width="860" alt="Standbild aus dem Projektfilm: animierte Skizze des Scooters, rechts erzählt Astra" />

</div>

---

## Kurzfassung

Ein Freund wollte unbedingt in der Madrider E-Scooter-Speed-Szene fahren. Sein Scooter war ein Serienmodell mit **60 V**, gebaut für die Stadt: ein **16S6P**-Akku und ein Werkscontroller. Unter Rennstrom werden die Kabel heiß, die Spannung bricht ein und der Controller brennt durch. Ich habe die gesamte Elektrik neu aufgebaut und die Software geschrieben, die sie steuert:

| Ebene | Was ich gemacht habe | Warum es wichtig war |
|---|---|---|
| **Erst reparieren** | Typische Schäden an Renn-Scootern behoben: durchgebrannte MOSFETs, geschmolzene Stecker, lose Phasenkabel, einbrechende Zellen | Eine zuverlässige Basis vor jedem Tuning |
| **Serien-Grenzen** | Leiterbahnen des Werkscontrollers mit handgelöteten Stromschienen verstärkt — sie brannten trotzdem | Beweis, dass der Werkscontroller raus musste: keine Reserve, nicht programmierbar |
| **Controller** | Umstieg auf einen **VESC-basierten MKS ESC 75200** (84 V / 20S, 200 A Dauerstrom, 300 A Spitze) | Offene, programmierbare Firmware und echte Stromreserve |
| **Kupfer** | Dicke, hochflexible Silikonleitung, XT90-Hochstromstecker | Weniger Widerstand → weniger Wärme und Einbruch, mehr Leistung am Rad |
| **Akku** | Zellen sortiert und mit Nickelband zu einem eigenen Pack **punktgeschweißt** | Feste, niederohmige Verbindungen ohne Hitzeschäden an den Zellen |
| **Integration** | Smart-BMS (10-AWG-Leitungen) auf dem Rennakku, nach Schaltplan mit dem Controller verbunden | Beide Seiten teilen ein Live-Bild des Akkus |
| **Firmware (VESC)** | **Launch Control** in LispBM: Stromrampe, Schlupferkennung, Erholung | Kein Durchdrehen — die gesamte Leistung geht in die Beschleunigung |
| **Firmware (Akkuseite)** | **Live-Telemetrie** + **thermisches Derating** + **Fernlimit**, ausfallsicher | Das Team sieht den Akku in Echtzeit; der Pilot kommt ins Ziel |

**Ergebnis:** 0–60 km/h in **2,52 s**, 0–100 km/h in **unter 5,37 s**. Mit der **Startnummer 043** fuhr der Pilot auf **Podestplätze** — und die Ergebnisse haben sich für uns beide ausgezahlt: **Er unterschrieb einen Vertrag bei einem Madrider Rennteam** (heute fährt er Rennen auf Elektro-Einrädern und E-Scootern), und **ich bekam neue Aufträge für Firmware-Entwicklung** von anderen Fahrern und Firmen.

---

## Inhalt

1. [Systemarchitektur](#-systemarchitektur)
2. [Der Aufbau Schritt für Schritt](#-der-aufbau-schritt-für-schritt)
3. [Firmware](#-firmware)
4. [Ergebnisse](#-ergebnisse)
5. [Renntag](#-renntag)
6. [Wirkung](#-wirkung)
7. [Der Film](#-der-film)
8. [Repository-Struktur](#-repository-struktur)
9. [Nachgewiesene Kompetenzen](#-nachgewiesene-kompetenzen)

---

## 🧩 Systemarchitektur

```mermaid
flowchart LR
    subgraph Pack["Rennakku (punktgeschweißt)"]
        CELLS["Li-Ionen-Zellen<br/>Nickelband-Gruppen"]
        BMS["BMS"]
        CELLS -- "Zellspannungen<br/>Temperaturen" --> BMS
    end
    subgraph Drive["Antrieb"]
        VESC["MKS ESC 75200 (VESC)<br/>launch_control.lisp<br/>bms_guard.lisp"]
        MOTOR["Nabenmotor"]
        VESC -- "U / V / W" --> MOTOR
    end
    THROTTLE["Gas / Bremse"] --> VESC
    Pack -- "Hauptstrom<br/>Silikonleitung + XT90" --> VESC
    BMS -- "Datenverbindung: Spannungen, Temperaturen, SoC" --> VESC
    VESC -- "Telemetrie 10 Hz" --> TEAM["Team / Box<br/>Smartphone-App"]
    TEAM -. "Leistungslimit aus der Ferne" .-> VESC
```

Die zentrale Designentscheidung: **BMS und Motorcontroller sprechen miteinander.** Das BMS kennt Zelltemperaturen und -spannungen, der Controller kennt Strom und Geschwindigkeit. Aus beidem kann die Firmware reagieren, *bevor* der Akku Schaden nimmt — indem sie das Stromlimit skaliert, statt die Leistung abzuschalten.

## 🔧 Der Aufbau Schritt für Schritt

> Alle Entscheidungen und Erkenntnisse im Detail: **[Engineering-Log →](docs/de/engineering-log.md)**

### 1 · Serien-Grenzen — warum der Werkscontroller raus musste

<img src="docs/assets/photos/05-reinforced-power-stage.jpg" width="32%" alt="Leistungsstufe des Werkscontrollers mit handgelöteten Stromschienen" /> <img src="docs/assets/photos/06-reinforced-phases.jpg" width="32%" alt="Phasen U, V, W verstärkt" /> <img src="docs/assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Verstärkter Werkscontroller, unter Rennstrom durchgebrannt" />

Werkscontroller haben dünne Leiterbahnen. Ich habe sie von Hand mit massiven Stromschienen entlang jeder Phase verstärkt — das half, aber unter Rennstrom brannte selbst eine verstärkte Platine durch, und ein Werkscontroller lässt sich nicht umprogrammieren. Damit war es entschieden: **neuer Controller, dann neue Software.**

### 2 · Ein VESC-Herz

<img src="docs/assets/photos/08-vesc-mks-75200.jpg" width="49%" alt="MKS ESC 75200, ein VESC-basierter Motorcontroller" /> <img src="docs/assets/photos/03-stock-pack-16s.jpg" width="24%" alt="Serienakku 16S6P 60 V 24 Ah" />

Der Rennaufbau bekam einen **Makerbase MKS ESC 75200** — einen VESC-basierten Controller für 84 V (20S), 200 A Dauerstrom und 300 A Spitze, mit einem STM32F405 und offener VESC-Firmware. Das brachte Stromreserve gegenüber dem 16S-Seriensystem *und* eine Plattform für meine eigene Regelungslogik (LispBM-Skripte laufen direkt auf dem Controller).

### 3 · Neues Kupfer

<img src="docs/assets/photos/09-silicone-wire.jpg" width="32%" alt="Hochflexible Silikonleitung" /> <img src="docs/assets/photos/10-xt90-wiring.jpg" width="32%" alt="XT90-Hauptstecker und neue Verkabelung" />

Dicke, hochflexible Silikonleitung und XT90-Hochstromstecker ersetzten die Originalverkabelung. Ohmsche Verluste wachsen mit dem **Quadrat** des Stroms (P = I²·R) — bei Rennströmen wird jedes Milliohm zu Wärme und Spannungseinbruch.

### 4 · Ein handgebauter Akku

<img src="docs/assets/photos/21-race-pack-cells.jpg" width="24%" alt="Zellen des Rennakkus in der Montage" /> <img src="docs/assets/photos/12-cells-spot-welder.jpg" width="24%" alt="Zellen neben dem Punktschweißgerät" /> <img src="docs/assets/photos/13-nickel-strip.jpg" width="24%" alt="Nickelband" /> <img src="docs/assets/photos/14-welded-pack.jpg" width="24%" alt="Punktgeschweißte Parallelgruppen" />

Die Zellen wurden sortiert, ausgelegt und mit Nickelband **punktgeschweißt**. Eine Schweißung gibt ihre Energie in Millisekunden ab — die Zellen erwärmen sich nicht wie unter dem Lötkolben, und die Verbindungen bleiben fest und niederohmig.

### 5 · Schaltpläne & BMS

<img src="docs/assets/img/bms-schematic.svg" width="56%" alt="Schema: Smart-BMS auf dem Rennakku, Balancer-Leitungen zu jeder Zellgruppe, 10-AWG-Hauptleitungen" /> <img src="docs/assets/photos/07-controller-signal-pads.jpg" width="40%" alt="Signalleitungen an die Controller-Pads gelötet" />

Auf den Rennakku kam ein Smart-BMS mit 10-AWG-Silikonleitungen. Anhand der Schaltpläne habe ich es mit dem Controller verbunden — so teilen Akku und Controller ein gemeinsames Bild des Systems, die Basis für die Firmware.

## 💻 Firmware

> Code, Abstimmungsleitfaden und Telemetrieformat: **[`firmware/`](firmware/)**

Zwei LispBM-Module laufen auf dem VESC. Jedes startet einen eigenen Thread, und [`race.lisp`](firmware/vesc/race.lisp) fasst beide zu dem einen Programm zusammen, das VESC Tool hochlädt (erzeugt von `scripts/build_firmware.py`, in der CI geprüft).

**[`launch_control.lisp`](firmware/vesc/launch_control.lisp) — kein Durchdrehen beim Start**

1. **Rampe:** Das Motorstromlimit folgt einem abgestimmten Profil statt eines Sprungs.
2. **Schlupferkennung:** Die (tiefpassgefilterte) Radbeschleunigung wird mit dem verglichen, was der Motorstrom erklären kann.
3. **Zurücknehmen und erholen:** Bei Schlupf wird das Limit kurz gesenkt und wieder bis zur Haftgrenze hochgefahren — 200-mal pro Sekunde.
4. Oberhalb von ca. 60 km/h Übergabe an die normalen Limits. Konfigurationszugriffe sind ratenbegrenzt, der Controller wird nicht mit `conf-set` überflutet.

**[`bms_guard.lisp`](firmware/vesc/bms_guard.lisp) — Telemetrie, Thermoschutz, Fail-Safe**

- **Telemetrie:** Packspannung, min./max. Zellspannung, Strom, max. Zelltemperatur, SoC und angewandte Leistungsskala als 28-Byte-Rahmen mit 10 Hz.
- **Thermoschutz:** lineares Derating zwischen `T_warn` und `T_max`, nie unter 40 % — der Pilot erreicht immer das Ziel.
- **Fernlimit:** Das Team kann das Limit aus der Box senken; es verfällt, wenn die Verbindung abreißt.
- **Fail-Safe:** Bleiben BMS-Nachrichten aus (`bms-msg-age`), gilt ein konservatives festes Limit — Nullwerte eines fehlenden BMS werden nie als echte Daten behandelt.

```text
Leistungslimit
100 % ┤━━━━━━━━━━━━━━━┓
      │               ┗━━━━┓           Derating ab T_warn
 70 % ┤                    ┗━━━━┓
 40 % ┤                         ┗━━━━━ Untergrenze (nie 0 → Ziel erreichen)
      └──────────────┬─────────┬──────▶ Zelltemperatur
                   T_warn    T_max
```

`tools/accel_timer.py` misst 0–60- und 0–100-Zeiten aus einem Geschwindigkeitslog (Durchgänge zwischen den Messpunkten interpoliert), mit pytest-Suite in `tests/`.

## 📈 Ergebnisse

| Kennzahl | Ergebnis |
|---|---|
| 0 → 60 km/h | **2,52 s** |
| 0 → 100 km/h | **< 5,37 s** |
| Start | Gesamte Leistung in die Beschleunigung — kein Durchdrehen |
| Rennen | Mit Live-Akkuüberwachung und Thermoschutz ins Ziel |

<img src="docs/assets/photos/02-cockpit.jpg" width="32%" alt="Cockpit mit Display, Daumengas und Voltmeter" /> <img src="docs/assets/photos/16-track-service.jpg" width="32%" alt="Service an der Strecke am Renn-Trittbrett mit VESC-Aufschrift" /> <img src="docs/assets/photos/01-scooter-workshop.jpg" width="32%" alt="Der Renn-Scooter in der Werkstatt" />

## 🏁 Renntag

<img src="docs/assets/photos/18-race-number-043.jpg" width="32%" alt="Der Pilot auf dem umgebauten Scooter mit Startnummer 043" /> <img src="docs/assets/photos/19-race-scooter-043.jpg" width="32%" alt="Der Renn-Scooter mit Startnummer 043" /> <img src="docs/assets/photos/17-race-scooter-madrid.jpg" width="32%" alt="Der Renn-Scooter in Madrid" />

Am Renntag tat der Scooter genau das, wofür er gebaut wurde: saubere Starts ohne Durchdrehen, stabile Leistung und ein Akku, der bis ins Ziel hielt. Der Pilot ging mit der **Startnummer 043** an den Start und **fuhr in den Rennen auf Podestplätze**.

## 🏆 Wirkung

| | Was passiert ist | |
|---|---|---|
| 01 ⚡ | **Viele Firmware-Aufträge** | Nach den Rennen bestellten Fahrer und Firmen bei mir Controller-Firmware für ihre eigenen Projekte |
| 02 💡 | **Viel dazugelernt** | Leistungselektronik, Batteriemanagement und Embedded-LispBM — jede Reparatur und Testfahrt hat mir etwas Neues beigebracht |
| 03 🤝 | **Rennvertrag** | Mein Freund (Startnummer 043, Podestplätze) unterschrieb bei einem Madrider Rennteam und fährt heute Rennen auf Elektro-Einrädern und E-Scootern |

<img src="docs/assets/photos/20-race-start-grid.jpg" width="66%" alt="Rennstart der Elektro-Einrad-Klasse auf einer Rennstrecke" />

## 🎬 Der Film

Ein englischer Film (3:37) mit Untertiteln, erzählt von **Astra** — einem animierten Roboter: Lippensynchronität, Blinzeln, Kopf- und Körperbewegung, und die Hand löst sich vom Kinn, um beim Erklären zu gestikulieren. Er beginnt mit einer animierten Skizze des Scooters vor dem ersten echten Foto, zeigt die typischen Reparaturen, zeichnet das Smart-BMS auf den Zellen als Schema und endet mit dem, was aus dem Projekt wurde. Jeder Satz passt zum Bild; die Musik ist ein eigens erzeugter, schwungvoller 120-BPM-Track.

- 🎞️ [`champion-of-madrid.mp4`](docs/assets/video/champion-of-madrid.mp4) (1080p, englische Untertitel eingebrannt)
- 💬 Untertitel: [`.srt`](docs/assets/video/champion-of-madrid.en.srt) · [`.vtt`](docs/assets/video/champion-of-madrid.en.vtt) · deutsches Transkript auf der [Projektseite](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/?lang=de#film)
- 🗒️ [Storyboard mit Millisekunden-Timecodes](docs/video/storyboard.md)

## 🗂 Repository-Struktur

```text
.
├── README.md / README.de.md          ← Sie sind hier (EN / DE)
├── docs/                             ← GitHub-Pages-Seite (zweisprachig, Standard Englisch)
│   ├── index.html                    ← erzeugt von scripts/build_site.py
│   ├── en/ · de/engineering-log.md   ← vollständige Prozessdokumentation
│   ├── video/storyboard.md           ← Storyboard mit Timecodes · narration.json (EN/DE)
│   └── assets/
│       ├── js/main.js · core/ · features/   ← ES-Module, ein Feature pro Datei
│       ├── photos/ (Originale) · ph/ (WebP 800/1600)
│       └── img · video · css · fonts · vendor
├── firmware/
│   ├── README.md                     ← Parameter, Abstimmung, Telemetrierahmen
│   └── vesc/
│       ├── launch_control.lisp       ← Launch-/Traktionslogik
│       ├── bms_guard.lisp            ← Telemetrie, Thermoschutz, Fail-Safe
│       └── race.lisp                 ← beide Module als ein Programm (erzeugt)
├── tools/accel_timer.py              ← 0–60 / 0–100 aus Geschwindigkeitslogs
├── tests/                            ← pytest-Suite
├── scripts/                          ← Site- und Firmware-Builder, CI-Prüfungen (Links, i18n, Lisp)
├── ARCHITECTURE.md                   ← wie die Teile zusammenspielen
└── .github/workflows/                ← CI + Pages-Deployment
```

## 🧠 Nachgewiesene Kompetenzen

**Embedded & Firmware:** VESC / LispBM, Motorstromregelung, Schlupferkennung mit Filterung, BMS-Integration, Telemetrierahmen, Fail-Safe-Design (Derating, Timeouts, Umgang mit nicht vertrauenswürdigen Daten)
**Leistungselektronik:** Hochstromverkabelung, Überarbeitung von Leistungsstufen, Li-Ionen-Akkudesign, Punktschweißen, Lesen von Schaltplänen
**Ingenieurpraxis:** Anforderungen eines echten Nutzers, iterative Tests auf der Strecke, messbare Ergebnisse, Dokumentation in zwei Sprachen
**Tooling:** Python mit Tests, erzeugte und geprüfte Artefakte, CI mit GitHub Actions, GitHub Pages

---

<div align="center">

**Sicherheitshinweis:** Hochstrom-Li-Ionen-Akkus und modifizierte Controller können Brände und Verletzungen verursachen. Dieses Repository dokumentiert einen Rennaufbau für abgesperrte Strecken und ist keine Anleitung für den Straßenverkehr. Die Firmware-Dateien sind eine dokumentierte Referenzimplementierung des Ansatzes — jeder Schwellwert muss am echten Fahrzeug abgestimmt werden.

Gebaut mit Lötzinn, Code und viel Streckenzeit · [MIT-Lizenz](LICENSE)

</div>
