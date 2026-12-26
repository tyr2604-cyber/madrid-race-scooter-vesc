<div align="center">

[🇬🇧 English](README.md) · **🇩🇪 Deutsch**

<img src="docs/assets/img/astra-avatar.png" width="120" alt="Astra, die KI-Erzählerin dieses Projekts" />

# Champion of Madrid

### Ein Straßen-E-Scooter, umgebaut zur Rennmaschine — vom Kupfer bis zur Firmware

**Eigene VESC-Firmware · BMS-Telemetrie mit thermischer Leistungsbegrenzung · Punktgeschweißter Rennakku · Hochstrom-Neuverkabelung**

[![0–60 km/h](https://img.shields.io/badge/0%E2%80%9360_km%2Fh-2%2C52_s-ff8a00?style=for-the-badge)](#-ergebnisse)
[![0–100 km/h](https://img.shields.io/badge/0%E2%80%93100_km%2Fh-%3C5%2C37_s-ff8a00?style=for-the-badge)](#-ergebnisse)
[![Gefahren in](https://img.shields.io/badge/gefahren_in-Madrid-111?style=for-the-badge)](#-wirkung)

[![CI](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml/badge.svg)](https://github.com/tyr2604-cyber/madrid-race-scooter-vesc/actions/workflows/ci.yml)
![VESC](https://img.shields.io/badge/VESC-LispBM-1f6feb)
![Python](https://img.shields.io/badge/Tools-Python_3.10%2B-3776ab)
![Lizenz](https://img.shields.io/badge/Lizenz-MIT-green)

[**▶ Film ansehen (3 Min.)**](docs/assets/video/champion-of-madrid.mp4) · [**🌐 Interaktive Projektseite**](https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/?lang=de) · [**📓 Engineering-Log**](docs/de/engineering-log.md)

<img src="docs/assets/img/poster.jpg" width="860" alt="Standbild aus dem Projektfilm: links der Renn-Scooter, rechts erzählt Astra" />

</div>

---

## Kurzfassung

Ein Freund wollte unbedingt an der E-Scooter-Speed-Rennserie in Madrid teilnehmen. Ein Serien-Scooter ist für die Stadt gebaut: Unter Rennlast werden die Kabel heiß, die Spannung bricht ein und die Leistungsstufe des Controllers brennt durch. Ich habe die gesamte Elektrik neu aufgebaut und die Software geschrieben, die sie steuert:

| Ebene | Was ich gemacht habe | Warum es wichtig war |
|---|---|---|
| **Kupfer** | Verkabelung durch dickere, hochflexible Silikonleitung und Hochstromstecker ersetzt | Weniger Widerstand → weniger Wärme und Spannungsabfall, mehr Energie am Motor |
| **Leistungsstufe** | Phasenleiterbahnen des Controllers mit handgelöteten Stromschienen verstärkt | Die Phasen U/V/W tragen Rennstrom, ohne wie eine Sicherung zu wirken |
| **Akku** | Zellen sortiert und mit Nickelband zu einem eigenen Pack **punktgeschweißt** | Feste, niederohmige Verbindungen ohne Hitzeschäden an den Zellen |
| **Integration** | Schaltpläne gelesen und die Verbindung **BMS ↔ Controller** verdrahtet | Beide Seiten teilen ihren Zustand; der Akku ist geschützt und sichtbar |
| **Firmware (VESC)** | **Eigene Launch-Logik**: Strom bis an die Haftgrenze, kein Durchdrehen | Die gesamte Leistung geht in die Beschleunigung |
| **Firmware (BMS)** | **Live-Akkutelemetrie** + **thermische Leistungsbegrenzung aus der Ferne** | Das Team sieht den Akku in Echtzeit; der Pilot kommt ins Ziel |

**Ergebnis:** 0–60 km/h in **2,52 s**, 0–100 km/h in **unter 5,37 s**. Der Scooter fuhr Rennen in Madrid, Firmen fragten mich daraufhin für Softwareentwicklung in ihren Projekten an, und der Pilot wurde in ein Madrider Rennteam aufgenommen — heute fährt er Rennen auf Elektro-Einrädern und E-Scootern.

---

## Inhalt

1. [Die Herausforderung](#-die-herausforderung)
2. [Systemarchitektur](#-systemarchitektur)
3. [Der Aufbau Schritt für Schritt](#-der-aufbau-schritt-für-schritt)
4. [Firmware](#-firmware)
5. [Ergebnisse](#-ergebnisse)
6. [Wirkung](#-wirkung)
7. [Der Film](#-der-film)
8. [Repository-Struktur](#-repository-struktur)
9. [Nachgewiesene Kompetenzen](#-nachgewiesene-kompetenzen)

---

## 🎯 Die Herausforderung

In Spanien sind E-Scooter allgegenwärtig — und echte Geschwindigkeitsrennen auch. Die Anforderungen des Piloten waren leicht formuliert und schwer umzusetzen:

- **Maximaler Start** ohne Zeitverlust durch durchdrehendes Rad
- **Stabile Leistung** über das ganze Rennen, nicht nur auf der ersten Geraden
- **Ein Akku, der durchhält** — Rennstrom und Hitze — und den das Team live beobachten kann
- **Ein Sicherheitsnetz:** Wird der Akku zu heiß, wird die Leistung reduziert, statt den Scooter aufzugeben

## 🧩 Systemarchitektur

```mermaid
flowchart LR
    subgraph Pack["Rennakku (punktgeschweißt)"]
        CELLS["Li-Ionen-Zellen<br/>Nickelband-Gruppen"]
        BMS["BMS<br/>eigene Firmware"]
        CELLS -- "Zellspannungen<br/>Temperaturen" --> BMS
    end
    subgraph Drive["Antrieb"]
        VESC["VESC-Controller<br/>eigene Firmware"]
        MOTOR["Nabenmotor"]
        VESC -- "U / V / W<br/>verstärkte Phasen" --> MOTOR
    end
    THROTTLE["Gas / Bremse"] --> VESC
    Pack -- "Hauptstrom<br/>Silikonleitung + XT90" --> VESC
    BMS <-- "UART / CAN<br/>Telemetrie + Leistungslimit" --> VESC
    VESC -- "Live-Telemetrie" --> TEAM["Team / Box<br/>Smartphone-App"]
    TEAM -. "Leistungslimit" .-> VESC
```

Die zentrale Designentscheidung: **BMS und Motorcontroller sprechen miteinander.** Das BMS kennt Zelltemperaturen und -spannungen, der Controller kennt den Strom. Aus beidem kann die Firmware reagieren, *bevor* der Akku Schaden nimmt — indem sie das Stromlimit skaliert, statt die Leistung abzuschalten.

## 🔧 Der Aufbau Schritt für Schritt

> Alle Details, Entscheidungen und Erkenntnisse: **[Engineering-Log →](docs/de/engineering-log.md)**

### 1 · Zerlegen — wo die Serienelektronik versagt

<img src="docs/assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Serien-Controllerplatine mit durchgebrannter Leistungsstufe" /> <img src="docs/assets/photos/03-controller-kit.jpg" width="32%" alt="Serien-Controller und Cockpit-Kit ausgelegt" /> <img src="docs/assets/photos/01-race-scooter-workshop.jpg" width="32%" alt="Der Renn-Scooter in der Werkstatt" />

Zuerst wurde alles zerlegt. Die Serien-Leistungsstufe zeigte das typische Fehlerbild: dünne Leiterbahnen und Lötstellen überhitzen, bis sie durchbrennen. Daraus ergab sich der Plan — **erst den Strompfad reparieren, dann die Software.**

### 2 · Neuverkabelung für Strom

<img src="docs/assets/photos/07-silicone-wire.jpg" width="32%" alt="Bündel hochflexibler Silikonleitung" /> <img src="docs/assets/photos/08-xt90-phase-wiring.jpg" width="32%" alt="XT90-Hauptstecker und neue Phasenverkabelung" />

Dickere, hochflexible Silikonleitung und Hochstromstecker ersetzten die Originalverkabelung. Ohmsche Verluste wachsen mit dem **Quadrat** des Stroms (P = I²·R) — bei Rennströmen wird jedes Milliohm zu Wärme und Spannungsabfall.

### 3 · Verstärkung der Leistungsstufe

<img src="docs/assets/photos/06-controller-reinforced-traces.jpg" width="49%" alt="Controllerplatine mit durch Stromschienen verstärkten Phasen U, V, W" /> <img src="docs/assets/photos/05-controller-power-stage.jpg" width="49%" alt="Nahaufnahme der verstärkten Leistungsstufe" />

Das Kupfer der Phasenausgänge (U / V / W) und der Versorgungsschiene wurde mit massiven, entlang jeder Bahn verlöteten Stromschienen aufgebaut — so trägt die Platine den Rennstrom, statt sich wie eine Sicherung zu verhalten.

### 4 · Bau des Akkus

<img src="docs/assets/photos/09-cell-ncr18650.jpg" width="24%" alt="Li-Ionen-Zelle aus dem Pack" /> <img src="docs/assets/photos/10-cell-layout-spot-welder.jpg" width="24%" alt="Zellen neben dem Punktschweißgerät ausgelegt" /> <img src="docs/assets/photos/11-nickel-strip.jpg" width="24%" alt="Rolle Nickelband" /> <img src="docs/assets/photos/12-welded-pack.jpg" width="24%" alt="Punktgeschweißte Zellgruppen in Haltern" />

Die Zellen wurden sortiert, in Halter gesetzt und mit Nickelband **punktgeschweißt**. Beim Punktschweißen fließt die Energie nur Millisekunden in die Verbindung — die Zelle erwärmt sich nicht wie unter dem Lötkolben, und die Verbindungen sind mechanisch fest und niederohmig.

### 5 · Schaltpläne, BMS und Integration

<img src="docs/assets/photos/13-bms-pack-wiring.jpg" width="32%" alt="Balancer- und Messleitungen des BMS am Akku" /> <img src="docs/assets/photos/14-finished-pack.jpg" width="32%" alt="Fertiger, isolierter Rennakku" /> <img src="docs/assets/photos/15-deck-integration.jpg" width="32%" alt="Controller und Akku im Trittbrett integriert" />

Anhand der Schaltpläne wurde das BMS im Akku verdrahtet (Balancer-Leitungen, Messleitungen, Temperatursensoren) und an den Datenport des Controllers angeschlossen — so teilen Akku und Controller ein gemeinsames Bild des Systems. Danach wurde alles im Trittbrett verbaut.

## 💻 Firmware

> Code und Parameterleitfaden: **[`firmware/`](firmware/)**

### Eigene VESC-Firmware — Launch Control

Beim Start kann ein Nabenmotor mehr Drehmoment erzeugen, als der Reifen übertragen kann. Der Überschuss wird zu **Schlupf**: verlorene Zeit, Wärme und Reifenverschleiß. Die Launch-Logik formt den Motorstrom auf den ersten Metern:

1. **Rampe** — der Strom folgt einem abgestimmten Profil statt eines Sprungs.
2. **Schlupferkennung** — die gemessene Radbeschleunigung wird mit dem verglichen, was der Strom erzeugen *sollte*.
3. **Zurücknehmen und erholen** — bei Schlupf wird der Strom kurz reduziert und dann wieder bis zur Haftgrenze hochgefahren.

So entsteht das maximale Drehmoment, das der Reifen halten kann — und kein bisschen mehr.

### Eigene BMS-Firmware — Live-Telemetrie & Thermoschutz

- **Telemetrie:** Packspannung, minimale/maximale Zellspannung, Strom, Zelltemperatur und Ladezustand werden live übertragen — das Team sieht während des Rennens, was im Akku des Piloten passiert.
- **Thermoschutz:** Oberhalb einer Warntemperatur wird das Stromlimit des Controllers schrittweise reduziert (Derating-Kurve). Der Pilot fährt weiter und erreicht das Ziel, statt dass der Akku abschaltet.
- **Fernlimit:** Das Team kann das Leistungslimit aus der Box senken, wenn die Daten es verlangen.

```text
Stromlimit
100 % ┤━━━━━━━━━━━━━━━┓
      │               ┗━━━━┓          Derating ab T_warn
 60 % ┤                    ┗━━━━┓
      │                         ┗━━━━ Untergrenze (nie 0 → Ziel erreichen)
      └──────────────┬─────────┬──────▶ Zelltemperatur
                   T_warn    T_max
```

`tools/accel_timer.py` misst 0–60- und 0–100-Zeiten aus einem Geschwindigkeitslog, mit Unit-Tests in `tests/`.

## 📈 Ergebnisse

| Kennzahl | Ergebnis |
|---|---|
| 0 → 60 km/h | **2,52 s** |
| 0 → 100 km/h | **< 5,37 s** |
| Start | Sauberer Start, gesamte Leistung in die Beschleunigung (kein Durchdrehen) |
| Rennen | Mit Live-Akkuüberwachung und Thermoschutz ins Ziel |

<img src="docs/assets/photos/02-cockpit-display.jpg" width="32%" alt="Cockpit mit Display, Gasgriff und Voltmeter" /> <img src="docs/assets/photos/17-tyre-service.jpg" width="32%" alt="Reifenservice am Renn-Trittbrett mit VESC-Aufschrift" /> <img src="docs/assets/photos/16-solder-station.jpg" width="32%" alt="Werkbank mit Lötstation" />

## 🏁 Wirkung

- 🏎️ **Rennen in Madrid** mit dem umgebauten Scooter.
- 💼 **Interesse aus der Industrie:** Nach dem Projekt kamen Firmen auf mich zu, damit ich Software für ihre eigenen Projekte entwickle.
- 🤝 **Der Pilot wurde in ein Madrider Rennteam aufgenommen** und fährt heute Rennen auf Elektro-Einrädern und E-Scootern.

## 🎬 Der Film

Ein 3-minütiger englischer Film mit Untertiteln, erzählt von **Astra** — der Roboterfigur aus meiner eigenen Animation, als Avatar für dieses Projekt umgesetzt.

- 🎞️ [`champion-of-madrid.mp4`](docs/assets/video/champion-of-madrid.mp4) (1080p, englische Untertitel eingebrannt)
- 💬 Untertitel: [`.srt`](docs/assets/video/champion-of-madrid.en.srt) · [`.vtt`](docs/assets/video/champion-of-madrid.en.vtt)
- 🗒️ [Storyboard mit Millisekunden-Timecodes](docs/video/storyboard.md)

## 🗂 Repository-Struktur

```text
.
├── README.md / README.de.md        ← Sie sind hier (EN / DE)
├── docs/                           ← GitHub-Pages-Seite (zweisprachig, Standard EN)
│   ├── index.html
│   ├── en/engineering-log.md       ← vollständige Prozessdokumentation (EN)
│   ├── de/engineering-log.md       ← vollständige Prozessdokumentation (DE)
│   ├── video/storyboard.md         ← Storyboard des Films mit Timecodes
│   └── assets/{photos,video,img,css,js}
├── firmware/
│   ├── README.md                   ← Parameter- und Abstimmungsleitfaden
│   └── vesc/
│       ├── launch_control.lisp     ← Launch-/Traktionslogik (LispBM)
│       └── bms_guard.lisp          ← Telemetrie + thermisches Leistungslimit (LispBM)
├── tools/accel_timer.py            ← 0–60 / 0–100 aus Geschwindigkeitslogs
├── tests/                          ← pytest-Suite für die Tools
└── .github/workflows/              ← CI (Tests, Lint) + Pages-Deployment
```

## 🧠 Nachgewiesene Kompetenzen

**Embedded & Firmware:** VESC-/LispBM-Programmierung, Motorstromregelung, Traktions-/Schlupferkennung, BMS-Integration über UART/CAN, Telemetrieprotokolle, Fail-Safe-Design (Derating statt Abschaltung)
**Leistungselektronik:** Hochstromverkabelung, Überarbeitung von Leistungsstufen auf Platinen, Li-Ionen-Akkudesign, Punktschweißen, Lesen von Schaltplänen
**Ingenieurpraxis:** Anforderungen eines echten Nutzers, iterative Tests auf der Strecke, messbare Ergebnisse, Dokumentation in zwei Sprachen
**Tooling:** Python-Datentools mit Tests, CI mit GitHub Actions, GitHub Pages

---

<div align="center">

**Sicherheitshinweis:** Hochstrom-Li-Ionen-Akkus und modifizierte Controller können Brände und Verletzungen verursachen. Dieses Repository dokumentiert einen Rennaufbau für abgesperrte Strecken und ist keine Anleitung für den Straßenverkehr.

Gebaut mit Lötzinn, Code und viel Streckenzeit · [MIT-Lizenz](LICENSE)

</div>
