[🇬🇧 English](../en/engineering-log.md) · **🇩🇪 Deutsch** · [← README](../../README.de.md)

# Engineering-Log: Champion of Madrid

Autor: tyr26

## Ziel

Ein Freund wollte Rennen fahren. Der Scooter brauchte einen Start ohne durchdrehendes Rad, stabile Leistung, einen Akku für das ganze Rennen, Live-Daten vom Akku und einen Überhitzungsschutz, mit dem der Fahrer trotzdem ins Ziel kommt.

<img src="../assets/photos/rider-q5.jpg" width="32%" alt="Fahrer mit dem Renn-Scooter mit gelben Schwingen" /> <img src="../assets/photos/circuit.jpg" width="32%" alt="Kartstrecke" />

## Reparaturen

Renn-Scooter leben hart. Zuerst kamen die typischen Defekte: durchgebrannte Leistungstransistoren, geschmolzene Stecker, lose Phasenkabel, müde Zellen. Firmware kann einen beschädigten Strompfad nicht ausgleichen.

<img src="../assets/photos/shop-1.jpg" width="32%" alt="Vor einer Werkstatt für E-Fahrzeuge" /> <img src="../assets/photos/shop-2.jpg" width="32%" alt="An der Werkstatt, Helm am Lenker" />

## Controller

Der Renn-Scooter, ein ICe Q5, fährt mit VESC. Der MKS ESC 75200 ist laut Datenblatt für 84 V (20S), 200 A dauerhaft und 300 A Spitze ausgelegt, hat einen STM32F405 und läuft mit offener Firmware samt LispBM.

<img src="../assets/photos/q5-vesc.jpg" width="32%" alt="„VESC“ auf dem Trittbrett, zwei Controller am Lenkschaft" /> <img src="../assets/photos/cockpit-display.jpg" width="32%" alt="Cockpit mit Farbdisplay und Lenkungsdämpfer" />

## Verkabelung

Dünne Leitungen wurden durch bessere ersetzt. Der Verlust ist P = I²·R: Bei Rennströmen wird Widerstand direkt zu Wärme und Spannungseinbruch.

<img src="../assets/photos/red-bar.jpg" width="32%" alt="Scooter in blankem Metall mit dicken Phasenkabeln" /> <img src="../assets/photos/nami-rear-wheel.jpg" width="32%" alt="Hinterrad und Phasenkabel" />

## Akku

Die Zellen wurden ausgelegt und mit Nickelband punktgeschweißt. Eine Schweißung dauert Millisekunden, die Wärme zieht nicht in die Zelle, und die Verbindung hält Vibrationen gut aus.

<img src="../assets/photos/cell.jpg" width="19%" alt="Eine Lithium-Ionen-Zelle" /> <img src="../assets/photos/cells-welder.jpg" width="19%" alt="Zellen neben dem Punktschweißgerät" /> <img src="../assets/photos/nickel-strip.jpg" width="19%" alt="Nickelband zum Schweißen" /> <img src="../assets/photos/welded-groups.jpg" width="19%" alt="Punktgeschweißte Zellgruppen" /> <img src="../assets/photos/pack-assembly.jpg" width="19%" alt="Der Akku in der Montage" />

## BMS-Anbindung

Anhand der Schaltpläne wurde die BMS-Platine mit dem Controller verbunden, sodass beide dasselbe Bild des Akkus haben.

<img src="../assets/img/bms-schematic.svg" width="60%" alt="Schema: Smart-BMS auf dem Rennakku" />

## Launch Control

Im Stand kann der Motor mehr Drehmoment liefern, als der Reifen überträgt. `launch_control.lisp` fährt das Stromlimit als Rampe hoch, vergleicht die gefilterte Radbeschleunigung mit dem, was der Motorstrom erklärt, senkt bei Schlupf kurz und fährt wieder hoch. Oberhalb von etwa 60 km/h gelten die normalen Limits. Die Motorkonfiguration wird nur bei echten Änderungen geschrieben.

<img src="../assets/photos/wheelspin-marks.jpg" width="32%" alt="Spuren eines durchdrehenden Rads im Schotter" />

### Prüfung der Idee am Schreibtisch

`tools/launch_model.py` lässt denselben Regelschritt gegen ein einfaches Modell von Scooter, Rad und Reifen laufen. Die Fahrzeugwerte sind Annahmen, deshalb zählt nur der Vergleich:

| Untergrund | Launch Control: 0-60 km/h, Durchdrehen | Sofort voller Strom: 0-60 km/h, Durchdrehen |
|---|---|---|
| Asphalt | 2,40 s, 0,00 s | 2,64 s, 2,61 s |
| Schotter | 3,97 s, 0,21 s | 4,36 s, 4,35 s |

Das Modell zeigt auch eine Schwachstelle: Bei der Endgeschwindigkeit des Starts springt das Limit zurück auf 100 %. Auf Schotter dreht das Rad dadurch kurz wieder durch. Eine Rampe statt des Sprungs wäre die nächste Verbesserung, die zu testen ist.

## Live-Daten und Schutz

`bms_guard.lisp` sendet Telemetrie mit 10 Hz und reduziert zwischen `T_warn` und `T_max` linear bis auf 40 %. Ein plötzliches Abschalten bei Tempo wäre gefährlich und das Ende des Rennens. Veralten die BMS-Daten, gilt ein festes vorsichtiges Limit: Fehlende Daten erscheinen als Nullen und dürfen nicht als echt gelten.

<img src="../assets/photos/night-voltmeter-1.jpg" width="32%" alt="Nachtfahrt: Voltmeter am Lenker" /> <img src="../assets/photos/night-voltmeter-2.jpg" width="32%" alt="Nachtfahrt: Cockpit im Dunkeln" />

## Tests

Einen Wert ändern, fahren, wiederholen: auf Sand, Schotter, Feldern, unter Pinien und bei Nacht.

<img src="../assets/photos/sand-track.jpg" width="32%" alt="Auf einer Sandpiste" /> <img src="../assets/photos/pine-park.jpg" width="32%" alt="Pinienpark" /> <img src="../assets/photos/riders-track.jpg" width="32%" alt="Zwei Fahrer auf einem Feldweg" /> <img src="../assets/photos/ride-pov-1.jpg" width="32%" alt="Fahrt mit offenem Akkudeck" />

## Ergebnisse

0 auf 60 km/h in 2,52 s und 0 auf 100 km/h in unter 5,37 s. Startnummer 043 kam auf Podestplätze. Danach: viele Firmware-Aufträge, viel neues Wissen und ein Rennvertrag für meinen Freund bei einem Madrider Team.

<img src="../assets/photos/rider-043.jpg" width="32%" alt="Startnummer 043" /> <img src="../assets/photos/night-043.jpg" width="32%" alt="Scooter bei Nacht, Nummer 043" /> <img src="../assets/photos/start-grid.jpg" width="32%" alt="Startlinie, Elektro-Einräder" />

