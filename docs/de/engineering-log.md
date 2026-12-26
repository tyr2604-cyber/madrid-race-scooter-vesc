[🇬🇧 English](../en/engineering-log.md) · **🇩🇪 Deutsch** · [← Zurück zur README](../../README.de.md)

# Engineering-Log — Champion of Madrid

Jede Phase des Aufbaus: das Ziel, was gemacht wurde, warum es so gemacht wurde und was dabei gelernt wurde — so geschrieben, dass andere Ingenieurinnen und Ingenieure die Begründung nachvollziehen können, nicht nur das Ergebnis.

| Phase | Thema | Ergebnis |
|---|---|---|
| [0](#phase-0--anforderungen) | Anforderungen | Prüfbare Ziele mit dem Piloten |
| [1](#phase-1--serien-grenzen) | Serien-Grenzen | Verstärkte Werksplatinen brannten trotzdem → Controllerwechsel |
| [2](#phase-2--ein-vesc-herz) | Controller | VESC-basierter MKS ESC 75200 |
| [3](#phase-3--hochstrom-neuverkabelung) | Neuverkabelung | Weniger Widerstand, Wärme und Einbruch |
| [4](#phase-4--akkupack) | Akku | Punktgeschweißter, niederohmiger Pack |
| [5](#phase-5--schaltpläne--bms-integration) | Integration | Verbindung BMS ↔ Controller nach Schaltplan |
| [6](#phase-6--vesc-firmware-launch-control) | Launch Control | Kein Durchdrehen |
| [7](#phase-7--firmware-der-akkuseite-telemetrie-thermoschutz-fail-safe) | Telemetrie & Schutz | Live-Daten, Derating, Fail-Safe |
| [8](#phase-8--tests--ergebnisse) | Ergebnisse | 0–60 km/h 2,52 s · 0–100 km/h < 5,37 s |
| [9](#phase-9--renntag--wirkung) | Renntag & Wirkung | #043 auf Podestplätzen, Rennvertrag, neue Firmware-Aufträge |

---

## Phase 0 — Anforderungen

| ID | Anforderung | Nachweis |
|---|---|---|
| R1 | Maximale Beschleunigung aus dem Stand | 0–60- und 0–100-km/h-Zeiten aus Logs |
| R2 | Kein durchdrehendes Rad beim Start | Radbeschleunigung vs. Motorstrom auf den ersten Metern |
| R3 | Leistung über das ganze Rennen | Keine Abschaltungen durch Spannungseinbruch |
| R4 | Akkuzustand für das Team in Echtzeit sichtbar | Live-Telemetrie während der Läufe |
| R5 | Überhitzung darf das Rennen nicht beenden | Progressive Leistungsbegrenzung statt Abschaltung |

Jeder spätere Zielkonflikt lässt sich auf diese Tabelle zurückführen. R5 bevorzugt ausdrücklich das *Ankommen* gegenüber der Spitzenleistung.

## Phase 1 — Serien-Grenzen

**Ausgangspunkt:** ein Serien-Scooter mit 60 V — Minimotors-Akku **16S6P, 60 V, 24 Ah** und ein Werkscontroller.

**Was:** Die Leistungsstufe des Werkscontrollers hat dünne Kupferbahnen. Die Phasenausgänge **U, V, W** und die Versorgungsschiene wurden mit massiven, über die ganze Länge verlöteten Stromschienen verstärkt; Signalleitungen wurden bei Bedarf direkt an die Pads der Platine gelötet.

**Befund:** Die Verstärkung erhöhte den tragbaren Strom — aber unter Rennstrom brannte selbst eine verstärkte Platine durch. Und ein Werkscontroller ist eine geschlossene Box: Sein Regelverhalten lässt sich nicht ändern.

**Entscheidung:** Controller ersetzen. Erst den Strompfad, dann die Software — Firmware kann kein Kupfer ersetzen, das Strom in Wärme verwandelt.

<img src="../assets/photos/05-reinforced-power-stage.jpg" width="32%" alt="Verstärkte Leistungsstufe" /> <img src="../assets/photos/06-reinforced-phases.jpg" width="32%" alt="Phasen U, V, W verstärkt" /> <img src="../assets/photos/04-stock-controller-burnt.jpg" width="32%" alt="Verstärkte Platine, unter Rennstrom durchgebrannt" />

## Phase 2 — Ein VESC-Herz

**Was:** Der Rennaufbau wechselte auf einen **Makerbase MKS ESC 75200**, einen VESC-basierten Controller.

| Kennwert | Wert |
|---|---|
| Spannung | bis 84 V (20S) |
| Strom | 200 A Dauerstrom (kühlungsabhängig), 300 A Spitze |
| MCU | STM32F405 (Cortex-M4F) |
| Firmware | offene VESC-Firmware, LispBM-Skripte auf dem Controller |

**Warum:** Stromreserve gegenüber dem 16S-Seriensystem, feldorientierte Regelung und — entscheidend für dieses Projekt — eine offene Firmware-Plattform, auf der meine eigene Regelungslogik direkt auf dem Controller läuft.

<img src="../assets/photos/08-vesc-mks-75200.jpg" width="55%" alt="MKS ESC 75200" />

## Phase 3 — Hochstrom-Neuverkabelung

**Was:** Hauptleitungen und Phasenverkabelung durch dicke, hochflexible **Silikonleitung** ersetzt; Verbindungen auf **XT90**-Hochstromstecker umgestellt und sauber verlötet.

**Warum:** Ohmsche Verluste: **P = I²·R** — doppelter Strom, vierfache Wärme in derselben Leitung. Geringerer Widerstand bedeutet auch weniger Spannungsabfall. Silikonisolierung bleibt flexibel und hitzefest auf einem vibrierenden Trittbrett.

**Erkenntnis:** Der günstigste Leistungsgewinn in einem E-Fahrzeug ist oft Kupfer, nicht Code.

<img src="../assets/photos/09-silicone-wire.jpg" width="40%" alt="Silikonleitung" /> <img src="../assets/photos/10-xt90-wiring.jpg" width="40%" alt="XT90-Verkabelung" />

## Phase 4 — Akkupack

**Ablauf:**
1. **Sortieren**, damit die Parallelgruppen zueinander passen.
2. **Auslegen** der Zellen in Haltern nach dem Seriell-/Parallelplan.
3. **Punktschweißen** des Nickelbands an jedem Pol, mehrere Punkte pro Kontakt.
4. **Prüfen** jeder Verbindung, Balancer-Leitungen für das BMS anbringen.
5. **Isolieren** und den Akku für das Trittbrett schützen.

**Warum Schweißen statt Löten:** Eine Punktschweißung gibt ihre Energie in Millisekunden ab, die Wärme dringt nicht in die Zelle ein; die Verbindungen sind unter Vibration fest und niederohmig.

<img src="../assets/photos/12-cells-spot-welder.jpg" width="32%" alt="Zellen und Punktschweißgerät" /> <img src="../assets/photos/13-nickel-strip.jpg" width="32%" alt="Nickelband" /> <img src="../assets/photos/14-welded-pack.jpg" width="32%" alt="Geschweißter Akku" />

## Phase 5 — Schaltpläne & BMS-Integration

**Was:** Auf den Rennakku kam ein Smart-BMS mit 10-AWG-Silikonleitungen; anhand der Schaltpläne wurden die richtigen Pins für Versorgung, Masse und Daten identifiziert und das BMS mit dem Controller verbunden.

**Warum:** Das BMS kennt Zellspannungen und Temperaturen, der Controller kennt Strom und Geschwindigkeit. Erst zusammen ergibt sich das vollständige Bild — und nur verbunden kann Software darauf reagieren (Phasen 6–7).

<img src="../assets/img/bms-schematic.svg" width="55%" alt="Schema: Smart-BMS auf dem Rennakku" /> <img src="../assets/photos/07-controller-signal-pads.jpg" width="45%" alt="Signalleitungen an Controller-Pads" />

## Phase 6 — VESC-Firmware: Launch Control

**Problem:** Im Stand erzeugt ein Nabenmotor bei vollem Strom mehr Drehmoment, als der Reifen übertragen kann — der Überschuss lässt das Rad durchdrehen.

**Ansatz ([`launch_control.lisp`](../../firmware/vesc/launch_control.lisp)):**
1. **Stromrampe** statt Sprung beim Start.
2. **Schlupferkennung:** Die tiefpassgefilterte Radbeschleunigung wird mit der Beschleunigung verglichen, die der Motorstrom erklärt. Sprung der Radbeschleunigung ohne passenden Strom = Schlupf.
3. **Erholung:** Limit kurz senken, wieder hochfahren — der Controller sucht die Haftgrenze 200-mal pro Sekunde.
4. **Übergabe** an die normalen Limits oberhalb von ca. 60 km/h.

**Details:** Die rohe Ableitung bei 200 Hz ist zu verrauscht, daher der Filter; `conf-set` ändert die Motorkonfiguration, daher nur bei echten Änderungen schreiben; das Modul läuft in einem eigenen Thread und lässt sich mit dem BMS-Modul zu einem Programm (`race.lisp`) kombinieren.

## Phase 7 — Firmware der Akkuseite: Telemetrie, Thermoschutz, Fail-Safe

**Telemetrie:** ein 28-Byte-Rahmen mit 10 Hz — max. Zelltemperatur, Packspannung, min./max. Zellspannung, Strom, SoC, angewandte Leistungsskala.

**Thermoschutz ([`bms_guard.lisp`](../../firmware/vesc/bms_guard.lisp)):** volle Leistung unter `T_warn`, lineares Derating bis zu einer **Untergrenze von 40 %** bei `T_max` — der Pilot erreicht immer das Ziel.

**Fernlimit:** Das Team kann das Limit senken; es verfällt nach 30 s ohne Aktualisierung.

**Fail-Safe:** Sendet das BMS nicht mehr (`bms-msg-age` > 2 s), gilt ein konservatives festes Limit. Fehlende Daten werden als Nullen gelesen — eine Zelle mit 0 V sähe sonst wie ein massiver Spannungseinbruch aus. Nicht vertrauenswürdige Daten werden nie als echte behandelt.

**Warum Derating statt Abschaltung:** Ein plötzlicher Leistungsabfall bei hoher Geschwindigkeit ist gefährlich und beendet das Rennen (R5).

## Phase 8 — Tests & Ergebnisse

Die Beschleunigung wurde aus geloggten Geschwindigkeitsdaten gemessen; `tools/accel_timer.py` interpoliert den exakten Durchgang jeder Schwelle.

| Kennzahl | Ergebnis |
|---|---|
| 0 → 60 km/h | **2,52 s** |
| 0 → 100 km/h | **< 5,37 s** |

## Phase 9 — Renntag & Wirkung

<img src="../assets/photos/18-race-number-043.jpg" width="32%" alt="Startnummer 043" /> <img src="../assets/photos/19-race-scooter-043.jpg" width="32%" alt="Renn-Scooter 043" /> <img src="../assets/photos/20-race-start-grid.jpg" width="32%" alt="Rennstart, Elektro-Einrad-Klasse" />

- Der Pilot fuhr mit der **Startnummer 043** und **erreichte Podestplätze** in den Rennen.
- Er **unterschrieb einen Vertrag bei einem Madrider Rennteam** und fährt heute Rennen auf Elektro-Einrädern und E-Scootern.
- Nach den Rennen **bestellten Fahrer und Firmen bei mir Firmware** für ihre eigenen Projekte.

---

### Erkenntnisse

1. **Erst die Physik, dann die Software.** Kupfer, Verbindungen und Kühlung setzen die Obergrenze.
2. **Wissen, wann Flicken aufhört.** Eine Werksplatine zu verstärken ist eine Reparatur; ein Rennen braucht Reserve und Kontrolle — also ein VESC.
3. **Teilsysteme verbinden.** Ein BMS, das mit dem Controller spricht, ermöglicht es, Leistung zu managen statt zu verlieren.
4. **Auf Ankommen und auf Ausfälle auslegen.** Derating, Timeouts und Misstrauen gegenüber fehlenden Daten schlagen harte Grenzen.
5. **Alles messen.** Jeder Abstimmungsschritt wurde anhand von Logdaten bewertet.
