# Großes Navigationsmenü (Mega-Menü)

> Ein Mega-Menü rechtfertigt sich durch den Überblick, den es schafft, nicht durch die Menge der belegten Bildschirmfläche.

## Vor dem Bauen entscheiden

Die erste Frage lautet nicht „Wie baue ich ein Mega-Menü?“, sondern:

**Löst ein Mega-Menü diese Navigationsaufgabe besser als ein einfacheres Muster?**

Nutze die [Auswahlprüfung in der Build DNA](./build-dna.json).

Ein Mega-Menü ist einfacher zu begründen, wenn:

- viele relevante Ziele existieren,
- diese Ziele aussagekräftige stabile Gruppen bilden,
- Menschen davon profitieren, mehrere Gruppen gleichzeitig zu sehen,
- weniger Navigationsebenen oder bessere Erfassbarkeit die Aufgabe verbessern,
- dieselbe Informationsarchitektur auch in schmalen Ansichten sinnvoll bleibt.

Es ist schwieriger zu begründen, wenn:

- ein kleines Aufklappmenü bereits die relevanten Ziele klar zeigt,
- Gruppen erzwungen sind oder hauptsächlich das Organigramm spiegeln,
- das eigentliche Problem eine unklare oder tiefe Informationsarchitektur ist,
- nahezu jede Seite in einem Menüfeld untergebracht werden soll,
- visuelle Wirkung das Hauptargument ist.

Dieser Vertrag enthält **keinen universellen Grenzwert für die Linkzahl**.

Wenn die Wahl relevant ist, vergleiche ein Mega-Menü mit der einfachsten glaubwürdigen Alternative anhand derselben Informationsarchitektur und realistischer Auffindbarkeitsaufgaben. Bevorzuge das einfachere Muster, wenn es die Aufgaben gleich gut erfüllt.

## Muster gegenüber Informationsarchitektur

Ein Mega-Menü macht Gruppierung sichtbar. Das hilft nur, wenn die Gruppen selbst Menschen bei Entscheidungen unterstützen.

Ein großes Menüfeld kann schwache Beschriftungen oder ein für Menschen unverständliches internes Organisationsmodell nicht reparieren.

## Grundlegende Semantik

Typische Seitennavigation ist kein ARIA-`menu`/`menubar`.

Nutze:

- einen Navigationsbereich,
- echte Links für Ziele,
- native Schaltflächen zum Aufklappen,
- `aria-expanded` für den Zustand,
- semantische Listen und Gruppenüberschriften.

Ist eine oberste Kategorie selbst ein Ziel, halte Link und Aufklappschaltfläche als getrennte Bedienelemente.

## Interaktion

Klick/Touch und Enter/Leertaste sind die Grundlage. Überfahren mit der Maus ist nur eine optionale Ergänzung.

Escape schließt das offene Menüfeld und gibt den Fokus an den Aufklappauslöser zurück. Verlässt der Fokus die Navigation vollständig, schließt das Menüfeld. Normales Tab/Shift+Tab bleibt der primäre Tastaturweg.

In den Referenzvarianten ist höchstens ein großes Menüfeld gleichzeitig offen.

## Überfahren mit der Maus

Die Referenz verlangt kein Überfahren.

Ergänzt ein Projekt dieses Verhalten:

- Klick/Touch muss weiterhin funktionieren.
- Das Menüfeld muss mit dem Zeiger erreichbar bleiben.
- Escape muss es schließen können.
- Sofortiges Flackern vermeiden.
- WCAG 1.4.13 erfüllen.

## Varianten

- [Gruppierte Links (Grouped Links)](./examples/grouped-links.html) – Gruppen nach Kategorien.
- [Aufgabenorientiert (Task Based)](./examples/task-based.html) – Gruppen nach Nutzeraufgaben.
- [Hervorgehobene Inhalte (Featured Content)](./examples/featured-content.html) – Gruppen mit einem nachrangigen Teaser.

## Responsives Verhalten

Bewahre die Informationsarchitektur. Ordne Gruppen und Aufklappbereiche bei schmalen Ansichten untereinander an, statt das Desktop-Raster zusammenzupressen.

## Zuerst anhand der Build DNA bauen

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)

## Einstiege für KI

Build DNA ist verbindlich:

- Musterauswahl und Begründung eines Mega-Menüs
- allgemeines Mega-Menü
- gruppierte Links
- aufgabenorientierte Variante
- hervorgehobene Inhalte
- Anpassung an ein bestehendes Projekt

Erfinde Überfahrverhalten, Informationsarchitektur oder Schließregeln nicht aus dem Aussehen.
