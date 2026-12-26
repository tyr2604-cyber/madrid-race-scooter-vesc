[🇬🇧 English](../en/engineering-log.md) · **🇩🇪 Deutsch** · [← Zurück zur README](../../README.de.md)

# Engineering-Log — Champion of Madrid

Dieses Log dokumentiert jede Phase des Aufbaus: das Ziel, was gemacht wurde, warum es so gemacht wurde und was dabei gelernt wurde. Es ist so geschrieben, dass andere Ingenieurinnen und Ingenieure die Begründung nachvollziehen können — nicht nur das Ergebnis.

| Phase | Thema | Ergebnis |
|---|---|---|
| [0](#phase-0--anforderungen) | Anforderungen | Klare, prüfbare Ziele mit dem Piloten |
| [1](#phase-1--zerlegung--fehleranalyse) | Zerlegung & Fehleranalyse | Schwachstellen im Strompfad identifiziert |
| [2](#phase-2--hochstrom-neuverkabelung) | Hochstrom-Neuverkabelung | Weniger Widerstand, weniger Wärme, weniger Spannungseinbruch |
| [3](#phase-3--verstärkung-der-leistungsstufe) | Verstärkung der Leistungsstufe | Phasen U/V/W tragen Rennstrom |
| [4](#phase-4--akkupack) | Akkupack | Punktgeschweißter, niederohmiger Eigenbau |
| [5](#phase-5--bms-integration-nach-schaltplan) | BMS-Integration | Verbindung BMS ↔ Controller nach Schaltplan |
| [6](#phase-6--vesc-firmware-launch-control) | VESC-Firmware | Start ohne Durchdrehen |
| [7](#phase-7--bms-firmware-telemetrie--thermoschutz) | BMS-Firmware | Live-Telemetrie, thermisches Leistungslimit |
| [8](#phase-8--tests--ergebnisse) | Tests & Ergebnisse | 0–60 km/h 2,52 s · 0–100 km/h < 5,37 s |
| [9](#phase-9--wirkung) | Wirkung | Rennen in Madrid, Teamvertrag, Anfragen aus der Industrie |

---

## Phase 0 — Anforderungen

Der Pilot wollte an der E-Scooter-Speed-Rennserie in Madrid teilnehmen. Gemeinsam haben wir „mach ihn schnell“ in Anforderungen übersetzt, die sich auf der Strecke prüfen lassen:

| ID | Anforderung | Nachweis |
|---|---|---|
| R1 | Maximale Beschleunigung aus dem Stand | 0–60- und 0–100-km/h-Zeiten aus Logs |
| R2 | Kein durchdrehendes Rad beim Start | Raddrehzahl vs. Fahrgeschwindigkeit auf den ersten Metern |
| R3 | Leistung über das ganze Rennen | Keine Abschaltungen durch Spannungseinbruch, stabile Rundenzeiten |
| R4 | Akkuzustand für das Team in Echtzeit sichtbar | Live-Telemetrie während der Läufe |
| R5 | Überhitzung darf das Rennen nicht beenden | Progressive Leistungsbegrenzung statt Abschaltung |

**Warum das wichtig ist:** Jede spätere Entscheidung lässt sich auf eine dieser Zeilen zurückführen. Bei Zielkonflikten (z. B. Spitzenleistung vs. Akkutemperatur) entschieden die Anforderungen — R5 bevorzugt ausdrücklich das *Ankommen* gegenüber der Spitzenleistung.

## Phase 1 — Zerlegung & Fehleranalyse

**Was:** Der Scooter wurde vollständig zerlegt: Trittbrett, Controller, Cockpit, Kabelbaum und Akku.

**Befunde:**
- Die Leistungsstufe des Serien-Controllers zeigte überhitzte und verbrannte Stellen — das typische Zeichen für einen Strompfad, der für die Last zu dünn ist.
- Serienkabel und -stecker sind für den Stadtverkehr ausgelegt; bei Rennströmen werden sie zu einem Widerstand in Reihe mit dem Motor.
- Der Serienakku und seine Schutzschaltung waren nicht für dauerhaften Rennstrom ausgelegt.

**Entscheidung:** **zuerst den Strompfad** reparieren (Kabel → Leistungsstufe → Akku), **dann die Software**. Firmware kann kein Kupfer ersetzen, das Strom in Wärme verwandelt.

<img src="../assets/photos/04-stock-controller-burnt.jpg" width="45%" alt="Durchgebrannte Serien-Leistungsstufe" /> <img src="../assets/photos/03-controller-kit.jpg" width="45%" alt="Serien-Controller-Kit" />

## Phase 2 — Hochstrom-Neuverkabelung

**Was:** Hauptleitungen des Akkus und Motorphasen wurden durch dickere, hochflexible **Silikonleitung** ersetzt; die Verbindungen wurden auf massive Hochstromstecker (XT90-Klasse) umgestellt und sauber verlötet.

**Warum:**
- Ohmsche Verluste: **P = I² · R**. Doppelter Strom bedeutet vierfache Wärme in derselben Leitung — bei Rennströmen ist der Querschnitt entscheidend.
- Geringerer Widerstand bedeutet auch **weniger Spannungsabfall**: Der Controller sieht eine höhere, stabilere Spannung, der Motor bekommt mehr Leistung.
- Silikonisolierung bleibt flexibel und hält hohe Temperaturen aus — ideal für ein vibrierendes, heißes Trittbrett.

**Erkenntnis:** Der günstigste Leistungsgewinn in einem E-Fahrzeug ist oft Kupfer, nicht Code.

<img src="../assets/photos/07-silicone-wire.jpg" width="45%" alt="Silikonleitung" /> <img src="../assets/photos/08-xt90-phase-wiring.jpg" width="45%" alt="XT90 und Phasenverkabelung" />

## Phase 3 — Verstärkung der Leistungsstufe

**Was:** Auf der Controllerplatine wurden die Kupferbahnen der drei Motorphasen (**U, V, W**) und der Versorgungsschiene mit massiven, über die ganze Länge verlöteten Stromschienen verstärkt.

**Warum:** Leiterbahnen haben einen festen Kupferquerschnitt. Unter Rennstrom erwärmen sie sich, der Widerstand steigt, und sie können durchbrennen. Eine aufgelötete Stromschiene ergänzt Querschnitt genau dort, wo der Strom fließt.

**Wie:**
1. Bahnbereiche reinigen und freilegen.
2. Bahnen vorverzinnen, massive Leiter auflegen und über die volle Länge verlöten.
3. Auf Brücken zu Nachbarpads prüfen; Durchgang und Isolation messen.

<img src="../assets/photos/06-controller-reinforced-traces.jpg" width="60%" alt="Verstärkte Phasen U, V, W" />

## Phase 4 — Akkupack

**Was:** Aus Li-Ionen-Zellen wurde ein eigener Akku gebaut: Zellen sortiert, in Halter gesetzt und mit **Nickelband punktgeschweißt**.

**Warum Punktschweißen statt Löten:**
- Eine Schweißung gibt ihre Energie in Millisekunden ab — die Wärme dringt nicht in die Zelle ein. Direktes Löten an der Zelle kann sie innerlich schädigen.
- Geschweißte Verbindungen sind unter Vibration mechanisch fest und haben einen niedrigen, reproduzierbaren Widerstand.

**Ablauf:**
1. **Sortieren**, damit die Parallelgruppen zueinander passen.
2. **Auslegen** der Zellen in Haltern nach dem Seriell-/Parallelplan.
3. **Schweißen** des Nickelbands an jedem Zellpol, mehrere Punkte pro Kontakt.
4. **Prüfen** jeder Verbindung, dann Balancer-Leitungen für das BMS anbringen.
5. **Isolieren** und den Akku für den Einbau ins Trittbrett schützen.

<img src="../assets/photos/10-cell-layout-spot-welder.jpg" width="32%" alt="Zellanordnung und Punktschweißgerät" /> <img src="../assets/photos/11-nickel-strip.jpg" width="32%" alt="Nickelband" /> <img src="../assets/photos/12-welded-pack.jpg" width="32%" alt="Geschweißter Akku" />

## Phase 5 — BMS-Integration nach Schaltplan

**Was:** Das Batteriemanagementsystem wurde im Akku verdrahtet und an den Controller angeschlossen.

**Wie:** Durch **Lesen der Schaltpläne** der BMS-Platine und der Controller-Anschlüsse wurden die richtigen Pins für Versorgung, Masse und Daten identifiziert. Balancer-Leitungen gehen an jede Seriengruppe, Temperatursensoren sitzen an den Zellen, die am heißesten werden, die Datenleitung verbindet BMS und Controller.

**Warum:** Das BMS kennt Zellspannungen und -temperaturen, der Controller kennt Strom und Geschwindigkeit. Erst zusammen ergibt sich das vollständige Bild — und nur wenn beide verbunden sind, kann Software darauf reagieren (Phasen 6 und 7).

<img src="../assets/photos/13-bms-pack-wiring.jpg" width="32%" alt="BMS-Verdrahtung" /> <img src="../assets/photos/14-finished-pack.jpg" width="32%" alt="Fertiger Akku" /> <img src="../assets/photos/15-deck-integration.jpg" width="32%" alt="Integration im Trittbrett" />

## Phase 6 — VESC-Firmware: Launch Control

**Problem:** Ein Nabenmotor erzeugt bei vollem Strom im Stand mehr Drehmoment, als der Reifen übertragen kann. Der Überschuss lässt das Rad durchdrehen: Zeit, Energie und Reifen gehen verloren.

**Ansatz (siehe [`firmware/vesc/launch_control.lisp`](../../firmware/vesc/launch_control.lisp)):**
1. **Stromrampe:** Beim Start folgt das Motorstromlimit einer abgestimmten Rampe statt eines Sprungs.
2. **Schlupferkennung:** Die Firmware vergleicht die gemessene Radbeschleunigung mit der Beschleunigung, die der Strom erzeugen sollte. Ein plötzlicher Sprung der Raddrehzahl ohne passende Fahrzeugbeschleunigung bedeutet Schlupf.
3. **Erholung:** Bei Schlupf wird das Stromlimit kurz gesenkt und dann wieder hochgefahren — der Controller „sucht“ die Haftgrenze viele Male pro Sekunde.
4. **Übergabe:** Oberhalb einer Geschwindigkeitsschwelle übergibt der Launch-Modus an die normalen Stromlimits.

**Abstimmung:** iterativ auf der Strecke — eine Änderung pro Lauf, Logs Lauf für Lauf verglichen.

## Phase 7 — BMS-Firmware: Telemetrie & Thermoschutz

**Telemetrie:** Die eigene BMS-Firmware stellt Packspannung, minimale/maximale Zellspannung, Strom, Zelltemperatur und Ladezustand bereit; diese werden live übertragen, sodass das Team den Akku des Piloten während des Rennens verfolgen kann.

**Thermoschutz (siehe [`firmware/vesc/bms_guard.lisp`](../../firmware/vesc/bms_guard.lisp)):**
- Unter `T_warn`: volle Leistung.
- Zwischen `T_warn` und `T_max`: Das Stromlimit des Controllers wird linear reduziert.
- Über `T_max`: Eine Mindestleistung bleibt erhalten — der Pilot kann **das Ziel erreichen**.
- Zusätzlich kann das Team das Limit aus der Ferne senken.

**Warum Derating statt Abschaltung:** Ein plötzlicher Leistungsabfall bei hoher Geschwindigkeit ist gefährlich und beendet das Rennen. Ein progressives Limit schützt die Zellen *und* hält den Piloten im Rennen (Anforderung R5).

## Phase 8 — Tests & Ergebnisse

Die Beschleunigung wurde aus geloggten Geschwindigkeitsdaten gemessen (`tools/accel_timer.py` berechnet die Zeiten, indem es den exakten Durchgang jeder Geschwindigkeitsschwelle interpoliert).

| Kennzahl | Ergebnis |
|---|---|
| 0 → 60 km/h | **2,52 s** |
| 0 → 100 km/h | **< 5,37 s** |

## Phase 9 — Wirkung

- Der Scooter **fuhr Rennen in Madrid**.
- Nach dem Projekt **kamen Firmen auf mich zu**, damit ich Software für ihre eigenen Projekte entwickle.
- Der Pilot **wurde in ein Madrider Rennteam aufgenommen** und fährt heute Rennen auf Elektro-Einrädern und E-Scootern.

---

### Erkenntnisse

1. **Erst die Physik, dann die Software.** Kupfer, Verbindungen und Kühlung setzen die Obergrenze; die Firmware bringt einen nah heran.
2. **Teilsysteme verbinden.** Ein BMS, das nur schützt, ist gut; ein BMS, das mit dem Controller spricht, ermöglicht es, Leistung zu *managen*, statt sie zu verlieren.
3. **Auf das Ankommen auslegen.** Graceful Degradation (Derating) schlägt harte Grenzen — im Rennsport genauso wie in Produktivsystemen.
4. **Alles messen.** Jeder Abstimmungsschritt wurde anhand von Logdaten bewertet, nicht nach Gefühl.
