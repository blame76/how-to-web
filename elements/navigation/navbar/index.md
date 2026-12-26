# Hauptnavigation (Navbar)

> Eine Hauptnavigation bietet konsistente globale Navigation zu den wichtigsten Zielen einer Webseite, während Orientierung und Bedienbarkeit über responsive Zustände hinweg erhalten bleiben.

## Zuerst anhand der Build DNA bauen

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)
- [Quellcode](https://github.com/blame76/how-to-web/tree/main/elements/navigation/navbar)

Bewahre Informationsarchitektur, Link-/Schaltflächensemantik, Orientierung zur aktuellen Seite, Aufklappverhalten, responsive Kontinuität und Barrierefreiheit. Framework, Umbruchpunkt und Gestaltungsvariablen dürfen angepasst werden.

## Umfang

Enthalten:

- Startseiten-/Markenlink
- globale Hauptlinks
- Zustand der aktuellen Seite
- optionale Aufklappgruppen
- optionaler Auslöser für schmale/mobile Ansichten
- optionale Servicelinks

Nicht enthalten:

- Werbe-/Hinweisleiste
- vollständiges Suchsystem
- Warenkorb oder Bestellvorgang
- komplexer Kontovorgang
- Mega-Menü
- vollständiger Seitenkopf

## Aufbau

Erforderlich:

- Navigationsbereich
- Startseitenlink
- Hauptlinkliste

Optional:

- aktuelle Seite
- Aufklappschaltflächen und untergeordnete Linkgruppen
- Auslöser für schmale/mobile Ansichten
- Servicelinkgruppe

## Verhaltensvertrag

- Links navigieren.
- Schaltflächen klappen Inhalte auf.
- Ein Bedienelement soll nicht gleichzeitig navigieren und aufklappen.
- Gewöhnliche Seitennavigation nutzt nicht standardmäßig ARIA-menu/menubar-Semantik.
- Aufklappschaltflächen machen den Öffnungszustand erkennbar.
- Überfahren mit der Maus ist nie erforderlich.
- Tab und Shift+Tab bleiben die Tastaturgrundlage.
- Escape schließt einen offenen Aufklappbereich und erzeugt logisches Fokusverhalten.
- Pfeiltastennavigation ist optional, nicht erforderlich.

## Responsives Verhalten

Mobil ist **keine** eigene Variante.

Über responsive Zustände hinweg:

- Beschriftungen bleiben gleich,
- Ziele bleiben gleich,
- Reihenfolge bleibt gleich,
- wesentliche Ziele bleiben erreichbar,
- die Darstellung kann hinter einem ausdrücklichen Aufklappauslöser zusammengefasst werden.

## Barrierefreiheit

- natives `nav`, Links und Schaltflächen nutzen
- Listensemantik für Navigationsgruppen erhalten
- mehrere Navigationsbereiche unterscheidbar machen
- aktuelle Seite mit `aria-current="page"` kennzeichnen
- Aufklappzustand mit `aria-expanded` kennzeichnen
- sichtbaren Tastaturfokus erhalten
- WCAG-2.2-Zielgrößenminimum oder anwendbare Ausnahme erfüllen
- fokussierte Komponenten nicht vollständig durch haftende/überlagernde Inhalte verdecken
- Sprungmöglichkeit auf Seitenebene für wiederholte globale Navigation integrieren

## Varianten

- [Einfach (Simple)](./examples/simple.html) – direkte globale Links.
- [Aufklappgruppen (With Disclosures)](./examples/with-disclosures.html) – gruppierte Ziele, über Schaltflächen geöffnet.
- [Haupt- und Servicenavigation (Utility + Primary)](./examples/utility-plus-primary.html) – klare Hierarchie beider Linkgruppen.

Jede Variante besitzt ihren eigenen responsiven Zustand. Die Beispiele veranschaulichen den Vertrag; keines ersetzt ihn.

## Anweisungen für KI

Build DNA ist der Vertrag. Prompt-Beispiele sind Einstiegspunkte, keine alternativen Spezifikationen.

### Allgemeine Rekonstruktion

```text
Baue mir eine Hauptnavigation nach
https://blame76.github.io/how-to-web/elements/navigation/navbar/
```

### Variantenrekonstruktion

```text
Baue mir die Variante mit Aufklappgruppen (With Disclosures) nach
https://blame76.github.io/how-to-web/elements/navigation/navbar/
```

### Anpassung an ein bestehendes Projekt

```text
Übertrage die Hauptnavigation nach
https://blame76.github.io/how-to-web/elements/navigation/navbar/
in mein bestehendes Projekt.
Nutze meine vorhandenen Gestaltungsvariablen und Komponenten.
```

Für alle drei Einstiege:

1. Lies zuerst `build-dna.json`.
2. Behandle Zweck, Einschränkungen, Verhalten und Barrierefreiheit als verbindlich.
3. Bewahre bereitgestellte Beschriftungen, Ziele, Reihenfolge und Hierarchie.
4. Passe Framework, CSS-Methodik, Gestaltungsvariablen und genauen Umbruchpunkt an das Zielprojekt an.
5. Leite fehlende Navigationsgruppen nicht aus Screenshots oder Beispielen ab.
6. Melde fehlende Entscheidungen zur Informationsarchitektur, statt sie zu erfinden.
