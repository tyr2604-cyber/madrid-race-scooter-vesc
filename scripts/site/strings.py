"""All visible text of the project page, in English and German.

`python scripts/build_site.py` turns this into docs/assets/js/i18n.js and fills
docs/index.html with the English text, so the page reads fine even without JS.
"""

EN = {
    "meta.title": "Champion of Madrid — race e-scooter with custom VESC firmware & BMS telemetry",
    "meta.desc": "How a stock 60 V e-scooter became a race machine in Madrid: VESC-based MKS 75200 controller, custom LispBM launch control, BMS telemetry with thermal power limiting, high-current rewiring and a spot-welded battery. 0–60 km/h in 2.52 s.",
    "skip": "Skip to content",
    "lang.label": "Language",
    "nav.story": "Story", "nav.build": "Build", "nav.firmware": "Firmware", "nav.race": "Race", "nav.film": "Film", "nav.results": "Results", "nav.code": "GitHub",

    "hero.kicker": "Champion of Madrid · e-scooter race build",
    "hero.title": "A street scooter, rebuilt into a race machine.",
    "hero.lead": "New VESC heart, new copper, a hand-welded battery — and my own firmware that turns raw power into acceleration.",
    "hero.cta1": "Watch the film", "hero.cta2": "See the build",
    "hero.scroll": "Scroll",
    "hero.m1": "0 → 60 km/h", "hero.m2": "0 → 100 km/h", "hero.m3": "prize places",

    "mask.kicker": "Spain · e-scooter speed racing",
    "mask.word": "MADRID",
    "mask.sub": "Real races. A friend who wanted in. A stock scooter that wasn't ready.",

    "story.kicker": "01 · The challenge",
    "story.text": "His scooter was a stock sixty-volt machine built for the city: a 16-cell pack and a factory controller. Under race current the wiring heats up, the voltage sags and the controller burns. The goal was clear — maximum launch, stable power, and a battery that lasts the whole race. So I rebuilt it from the copper up, and wrote the software that controls it.",

    "num.kicker": "02 · By the numbers",
    "num.1.v": "2.52", "num.1.u": "s", "num.1.t": "0 to 60 km/h", "num.1.d": "Measured from logged speed data. Launch control puts every amp into grip, not wheelspin.",
    "num.2.v": "5.37", "num.2.u": "s", "num.2.p": "<", "num.2.t": "0 to 100 km/h", "num.2.d": "Under 5.37 seconds — on a scooter. Stable power all the way, thanks to new copper and a race battery.",
    "num.3.v": "200", "num.3.u": "A", "num.3.t": "continuous rating", "num.3.d": "The VESC-based MKS ESC 75200: 84 V max (20S), 200 A continuous, 300 A peak — and open firmware I could program.",

    "build.kicker": "03 · The build",
    "build.title": "Five steps from stock to race-ready",
    "build.hint": "Hover or tap a step",
    "b1.t": "Stock limits", "b1.d": "Stock controllers have thin power traces. I reinforced them by hand with solid bus bars — it helped, but under race current even a reinforced board burned, and a factory controller can't be reprogrammed.",
    "b2.t": "A VESC heart", "b2.d": "The race build got a VESC-based MKS ESC 75200: 84 V, 200 A continuous, 300 A peak, with an STM32F4 running open firmware — the foundation for my own control logic.",
    "b3.t": "New copper", "b3.d": "Thick high-strand silicone cable and XT90 high-current connectors. Loss grows with the square of the current (P = I²·R): less resistance means less heat, less sag, more power at the wheel.",
    "b4.t": "Hand-welded battery", "b4.d": "Cells sorted, laid out and spot-welded with nickel strip, cell by cell. A weld takes milliseconds, so the cells never overheat and every joint stays strong and low-resistance.",
    "b5.t": "Schematics & BMS", "b5.d": "A smart BMS with 10 AWG silicone leads went onto the race pack. Reading the schematics, I connected it to the controller — so both sides share one live picture of the pack.",

    "gal.kicker": "04 · Inside the build", "gal.title": "From the workbench",
    "gal.hint": "Click a photo to enlarge · ← → to navigate · Esc to close",

    "fw.kicker": "05 · Firmware", "fw.title": "Where the software made the difference",
    "fw.lead": "Two LispBM modules run directly on the VESC controller. Scroll — the code and the curves follow.",
    "fw.r1.t": "Launch control", "fw.r1.d": "Ramps the motor-current limit instead of stepping it, detects slip when the wheel accelerates faster than the current explains, backs off, recovers — 200 times a second.",
    "fw.r2.t": "Live telemetry", "fw.r2.d": "Pack voltage, min/max cell voltage, current, temperature and charge stream to the team at 10 Hz.",
    "fw.r3.t": "Thermal guard", "fw.r3.d": "Above T_warn the battery-current limit is reduced step by step — never cut. A 40 % floor means the pilot always reaches the finish.",
    "fw.r4.t": "Fail-safe by design", "fw.r4.d": "If BMS data stops, a conservative fixed limit applies; a remote power cap from the pit expires if the link goes quiet.",
    "fw.c1": "Current limit at launch", "fw.c2": "Power limit vs. cell temperature", "fw.slip": "slip → back off", "fw.floor": "floor 40 % — never zero",
    "fw.code": "Open on GitHub",

    "race.kicker": "06 · Race day", "race.title": "Number 043 on the podium",
    "race.lead": "On race day the scooter did exactly what it was built for: clean launches, stable power and a battery that lasted to the finish. My friend lined up as number 043 and took prize places in the races.",
    "race.s1": "prize places", "race.s2": "firmware orders", "race.s3": "racing contract",

    "film.play": "Play the film", "b5.alt": "Schematic: smart BMS on the race pack with balance leads to every cell group and 10 AWG main leads",
    "film.kicker": "07 · The film", "film.title": "Meet Astra",
    "film.lead": "A film in English with subtitles. Astra, my animated AI narrator, walks through every step — from the first blueprint and the repairs to the podium.",
    "film.transcript": "Read the transcript", "film.download": "Download MP4", "film.subs": "Subtitles (.srt)", "film.storyboard": "Storyboard",

    "imp.kicker": "08 · Impact", "imp.title": "What it led to",
    "imp.1.t": "Lots of firmware orders", "imp.1.d": "After the races, riders and companies started ordering controller firmware from me for their own projects.",
    "imp.2.t": "Learned a lot", "imp.2.d": "Power electronics, battery management and embedded LispBM — every repair and every test run taught me something new.",
    "imp.3.t": "Racing contract", "imp.3.d": "My friend, number 043, took prize places and signed a contract with a Madrid racing team. Today he races electric unicycles and e-scooters.",

    "sk.kicker": "09 · Skills", "sk.title": "What this project demonstrates",
    "sk.1": "Embedded & firmware", "sk.2": "Power electronics", "sk.3": "Engineering practice", "sk.4": "Tooling",

    "ft.safety": "Safety: high-current Li-ion packs and modified controllers can cause fire and injury. This is a race build for closed tracks — not a guide for road use.",
    "ft.log": "Engineering log", "ft.repo": "Repository", "ft.license": "MIT License", "ft.top": "Back to top",
    "lb.close": "Close", "lb.prev": "Previous", "lb.next": "Next",
}

DE = {
    "meta.title": "Champion of Madrid — Renn-E-Scooter mit eigener VESC-Firmware & BMS-Telemetrie",
    "meta.desc": "Wie ein Serien-E-Scooter mit 60 V in Madrid zur Rennmaschine wurde: VESC-basierter MKS-75200-Controller, eigene LispBM-Launch-Control, BMS-Telemetrie mit thermischer Leistungsbegrenzung, Hochstrom-Neuverkabelung und ein punktgeschweißter Akku. 0–60 km/h in 2,52 s.",
    "skip": "Zum Inhalt springen",
    "lang.label": "Sprache",
    "nav.story": "Story", "nav.build": "Aufbau", "nav.firmware": "Firmware", "nav.race": "Rennen", "nav.film": "Film", "nav.results": "Ergebnisse", "nav.code": "GitHub",

    "hero.kicker": "Champion of Madrid · E-Scooter-Rennaufbau",
    "hero.title": "Ein Straßen-Scooter, umgebaut zur Rennmaschine.",
    "hero.lead": "Ein neues VESC-Herz, neues Kupfer, ein handgeschweißter Akku — und meine eigene Firmware, die rohe Leistung in Beschleunigung verwandelt.",
    "hero.cta1": "Film ansehen", "hero.cta2": "Zum Aufbau",
    "hero.scroll": "Scrollen",
    "hero.m1": "0 → 60 km/h", "hero.m2": "0 → 100 km/h", "hero.m3": "Podestplätze",

    "mask.kicker": "Spanien · E-Scooter-Speedrennen",
    "mask.word": "MADRID",
    "mask.sub": "Echte Rennen. Ein Freund, der dabei sein wollte. Ein Serien-Scooter, der nicht bereit war.",

    "story.kicker": "01 · Die Herausforderung",
    "story.text": "Sein Scooter war ein Serienmodell mit 60 Volt, gebaut für die Stadt: ein 16-Zellen-Akku und ein Werkscontroller. Unter Rennstrom werden die Kabel heiß, die Spannung bricht ein und der Controller brennt durch. Das Ziel war klar — maximaler Start, stabile Leistung und ein Akku, der das ganze Rennen durchhält. Also habe ich ihn vom Kupfer an neu aufgebaut und die Software geschrieben, die ihn steuert.",

    "num.kicker": "02 · In Zahlen",
    "num.1.v": "2,52", "num.1.u": "s", "num.1.t": "0 auf 60 km/h", "num.1.d": "Aus geloggten Geschwindigkeitsdaten gemessen. Die Launch Control bringt jedes Ampere in Haftung statt in Schlupf.",
    "num.2.v": "5,37", "num.2.u": "s", "num.2.p": "<", "num.2.t": "0 auf 100 km/h", "num.2.d": "Unter 5,37 Sekunden — auf einem Scooter. Stabile Leistung bis zum Schluss dank neuem Kupfer und Rennakku.",
    "num.3.v": "200", "num.3.u": "A", "num.3.t": "Dauerstrom (Nennwert)", "num.3.d": "Der VESC-basierte MKS ESC 75200: max. 84 V (20S), 200 A Dauerstrom, 300 A Spitze — und offene Firmware, die ich programmieren konnte.",

    "build.kicker": "03 · Der Aufbau",
    "build.title": "Fünf Schritte vom Serienzustand zur Rennreife",
    "build.hint": "Schritt mit der Maus oder per Tipp öffnen",
    "b1.t": "Serien-Grenzen", "b1.d": "Serien-Controller haben dünne Leiterbahnen. Ich habe sie von Hand mit massiven Stromschienen verstärkt — das half, aber unter Rennstrom brannte selbst eine verstärkte Platine durch, und ein Werkscontroller lässt sich nicht umprogrammieren.",
    "b2.t": "Ein VESC-Herz", "b2.d": "Der Rennaufbau bekam einen VESC-basierten MKS ESC 75200: 84 V, 200 A Dauerstrom, 300 A Spitze, mit einem STM32F4 und offener Firmware — die Basis für meine eigene Regelungslogik.",
    "b3.t": "Neues Kupfer", "b3.d": "Dicke, hochflexible Silikonleitung und XT90-Hochstromstecker. Verluste wachsen mit dem Quadrat des Stroms (P = I²·R): weniger Widerstand bedeutet weniger Wärme, weniger Spannungseinbruch, mehr Leistung am Rad.",
    "b4.t": "Handgeschweißter Akku", "b4.d": "Zellen sortiert, ausgelegt und mit Nickelband punktgeschweißt, Zelle für Zelle. Eine Schweißung dauert Millisekunden — die Zellen überhitzen nie, jede Verbindung bleibt fest und niederohmig.",
    "b5.t": "Schaltpläne & BMS", "b5.d": "Auf den Rennakku kam ein Smart-BMS mit 10-AWG-Silikonleitungen. Anhand der Schaltpläne habe ich es mit dem Controller verbunden — so teilen beide Seiten ein gemeinsames Live-Bild des Akkus.",

    "gal.kicker": "04 · Einblicke", "gal.title": "Von der Werkbank",
    "gal.hint": "Foto anklicken zum Vergrößern · ← → zum Blättern · Esc zum Schließen",

    "fw.kicker": "05 · Firmware", "fw.title": "Wo die Software den Unterschied machte",
    "fw.lead": "Zwei LispBM-Module laufen direkt auf dem VESC-Controller. Scrollen — Code und Kurven folgen.",
    "fw.r1.t": "Launch Control", "fw.r1.d": "Fährt das Motorstromlimit als Rampe statt als Sprung hoch, erkennt Schlupf, wenn das Rad schneller beschleunigt, als der Strom erklärt, nimmt zurück und erholt sich — 200-mal pro Sekunde.",
    "fw.r2.t": "Live-Telemetrie", "fw.r2.d": "Packspannung, min./max. Zellspannung, Strom, Temperatur und Ladezustand gehen mit 10 Hz an das Team.",
    "fw.r3.t": "Thermoschutz", "fw.r3.d": "Oberhalb von T_warn wird das Akkustromlimit schrittweise reduziert — nie abgeschaltet. Eine Untergrenze von 40 % bringt den Piloten immer ins Ziel.",
    "fw.r4.t": "Fail-Safe by Design", "fw.r4.d": "Fallen die BMS-Daten aus, gilt ein konservatives festes Limit; ein Leistungslimit aus der Box verfällt, wenn die Verbindung abreißt.",
    "fw.c1": "Stromlimit beim Start", "fw.c2": "Leistungslimit vs. Zelltemperatur", "fw.slip": "Schlupf → zurücknehmen", "fw.floor": "Untergrenze 40 % — nie null",
    "fw.code": "Auf GitHub öffnen",

    "race.kicker": "06 · Renntag", "race.title": "Startnummer 043 auf dem Podest",
    "race.lead": "Am Renntag tat der Scooter genau das, wofür er gebaut wurde: saubere Starts, stabile Leistung und ein Akku, der bis ins Ziel hielt. Mein Freund ging mit der Startnummer 043 an den Start und fuhr in den Rennen auf Podestplätze.",
    "race.s1": "Podestplätze", "race.s2": "Firmware-Aufträge", "race.s3": "Rennvertrag",

    "film.play": "Film abspielen", "b5.alt": "Schema: Smart-BMS auf dem Rennakku mit Balancer-Leitungen zu jeder Zellgruppe und 10-AWG-Hauptleitungen",
    "film.kicker": "07 · Der Film", "film.title": "Das ist Astra",
    "film.lead": "Ein englischer Film mit Untertiteln. Astra, meine animierte KI-Erzählerin, führt durch jeden Schritt — von der ersten Skizze und den Reparaturen bis aufs Podest.",
    "film.transcript": "Transkript lesen (Deutsch)", "film.download": "MP4 herunterladen", "film.subs": "Untertitel (.srt)", "film.storyboard": "Storyboard",

    "imp.kicker": "08 · Wirkung", "imp.title": "Was daraus wurde",
    "imp.1.t": "Viele Firmware-Aufträge", "imp.1.d": "Nach den Rennen bestellten Fahrer und Firmen bei mir Controller-Firmware für ihre eigenen Projekte.",
    "imp.2.t": "Viel dazugelernt", "imp.2.d": "Leistungselektronik, Batteriemanagement und Embedded-LispBM — jede Reparatur und jede Testfahrt hat mir etwas Neues beigebracht.",
    "imp.3.t": "Rennvertrag", "imp.3.d": "Mein Freund, Startnummer 043, fuhr auf Podestplätze und unterschrieb einen Vertrag bei einem Madrider Rennteam. Heute fährt er Rennen auf Elektro-Einrädern und E-Scootern.",

    "sk.kicker": "09 · Kompetenzen", "sk.title": "Was dieses Projekt zeigt",
    "sk.1": "Embedded & Firmware", "sk.2": "Leistungselektronik", "sk.3": "Ingenieurpraxis", "sk.4": "Tooling",

    "ft.safety": "Sicherheit: Hochstrom-Li-Ionen-Akkus und modifizierte Controller können Brände und Verletzungen verursachen. Dies ist ein Rennaufbau für abgesperrte Strecken — keine Anleitung für den Straßenverkehr.",
    "ft.log": "Engineering-Log", "ft.repo": "Repository", "ft.license": "MIT-Lizenz", "ft.top": "Nach oben",
    "lb.close": "Schließen", "lb.prev": "Zurück", "lb.next": "Weiter",
}

PHOTOS = [
    ("01-scooter-workshop", "The race scooter in the workshop", "Der Renn-Scooter in der Werkstatt"),
    ("02-cockpit", "Cockpit: display, thumb throttle, voltmeter", "Cockpit: Display, Daumengas, Voltmeter"),
    ("03-stock-pack-16s", "Stock pack: 16S6P · 60 V · 24 Ah", "Serienakku: 16S6P · 60 V · 24 Ah"),
    ("04-stock-controller-burnt", "Reinforced stock controller, burned under race current", "Verstärkter Serien-Controller, unter Rennstrom durchgebrannt"),
    ("05-reinforced-power-stage", "Hand-soldered bus bars on the power stage", "Handgelötete Stromschienen auf der Leistungsstufe"),
    ("06-reinforced-phases", "Phases U / V / W reinforced", "Phasen U / V / W verstärkt"),
    ("07-controller-signal-pads", "Signal wires soldered to the controller pads", "Signalleitungen an die Controller-Pads gelötet"),
    ("08-vesc-mks-75200", "MKS ESC 75200 · VESC-based · 84 V / 200 A", "MKS ESC 75200 · VESC-basiert · 84 V / 200 A"),
    ("09-silicone-wire", "High-strand silicone cable", "Hochflexible Silikonleitung"),
    ("10-xt90-wiring", "XT90 main lead and new wiring", "XT90-Hauptleitung und neue Verkabelung"),
    ("11-cell", "Li-ion cell for the pack", "Li-Ionen-Zelle für den Akku"),
    ("12-cells-spot-welder", "Cells laid out next to the spot welder", "Zellen neben dem Punktschweißgerät"),
    ("13-nickel-strip", "Nickel strip for spot welding", "Nickelband zum Punktschweißen"),
    ("14-welded-pack", "Spot-welded parallel groups", "Punktgeschweißte Parallelgruppen"),
    ("15-workbench", "Workbench and soldering station", "Werkbank und Lötstation"),
    ("16-track-service", "Track-side service on the VESC race deck", "Service an der Strecke am VESC-Renn-Trittbrett"),
    ("17-race-scooter-madrid", "The race scooter in Madrid", "Der Renn-Scooter in Madrid"),
    ("18-race-number-043", "Race day: number 043", "Renntag: Startnummer 043"),
    ("19-race-scooter-043", "Number 043 after the race", "Startnummer 043 nach dem Rennen"),
    ("20-race-start-grid", "Race start · electric unicycle class", "Rennstart · Elektro-Einrad-Klasse"),
    ("21-race-pack-cells", "Race pack: cells in assembly", "Rennakku: Zellen in der Montage"),
]
