# Karussell

> Ein Karussell zeigt eine kontrollierbare Folge zusammengehöriger Inhalte, wenn eine gleichzeitige Anzeige aller Elemente unpraktisch wäre oder die beabsichtigte Hierarchie schwächen würde.

## Zuerst anhand der Build DNA bauen

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)
- [Quellcode](https://github.com/blame76/how-to-web/tree/main/elements/interactive/carousel)

## Umfang

Ein Karussell ist eine Folge mit ausdrücklichem Navigations- und Zustandsvertrag. Es ist nicht automatisch eine selbstlaufende Bildfolge.

Standard:

- manuelle Navigation
- native Vorwärts-/Rückwärts-Schaltflächen
- kein notwendiges Überfahren mit der Maus
- kein Ziehen als einziger Interaktionsweg
- kein unterstellter endloser Umlauf
- kein automatischer Fokuswechsel bei Folienwechsel
- Unterstützung reduzierter Bewegung

## Varianten

- [Redaktionelle Bildgeschichte (Editorial / Visual Story)](./examples/editorial-story.html) – jeweils eine flächenfüllende Folie.
- [Inhaltsleiste (Content Rail)](./examples/content-rail.html) – mehrere sichtbare Karten in einer horizontal scrollbaren Leiste.
- [Mediengalerie (Media Gallery)](./examples/media-gallery.html) – ein Hauptmedium mit direkter Vorschaubildauswahl.

## Verhalten

Vorwärts- und Rückwärtssteuerungen behalten nach Aktivierung den Fokus. Bei Einzelfolienvarianten werden inaktive Folien aus der Interaktion genommen. Positionsänderungen können als knappe höfliche Statusmeldung angesagt werden. Automatische Wiedergabe ist ausgeschaltet, sofern nicht ausdrücklich verlangt.

Ist sie eingeschaltet, sind Start/Stopp erforderlich; sie muss stoppen, wenn Tastaturfokus das Karussell erreicht.

## Responsives Verhalten

Reihenfolge und Bedeutung bleiben stabil. Anzahl sichtbarer Elemente, Zuschnitt, Abstände und sichere Flächen dürfen sich anpassen. Der Baustein muss bei 320 CSS-Pixeln und 200 % Zoom nutzbar bleiben.

## Bewegung

Respektiere `prefers-reduced-motion: reduce`. Nicht wesentliche Übergänge entfallen oder werden reduziert, während die Funktion erhalten bleibt.

## Einstiege für KI

Build DNA ist verbindlich; dies sind lediglich Einstiegspunkte:

- allgemeines Karussell
- redaktionelle Bildgeschichte
- Inhaltsleiste
- Mediengalerie
- Anpassung an ein bestehendes Projekt

Lies `build-dna.json` vor der Implementierung und melde fehlende Entscheidungen, statt automatische Wiedergabe, Umlauf oder Fokusverhalten zu erfinden.
