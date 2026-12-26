# Produktkarte

> Eine Produktkarte hilft Menschen, ein Produkt in einer Sammlung zu erkennen, zu vergleichen und zu entscheiden, ob sie dessen Detailseite öffnen möchten.

## Zuerst anhand der Build DNA bauen

Verbindlicher Rekonstruktionsvertrag:

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Quellcode](https://github.com/blame76/how-to-web/tree/main/blocks/product-card)

Bewahre Zweck, Informationshierarchie, semantische Rollen, Interaktionsvertrag, stabile Mediengeometrie, responsives Verhalten, Barrierefreiheitsvorgaben und Datenehrlichkeit. Framework, CSS-Architektur und Gestaltungsvariablen dürfen angepasst werden.

## Aufbau

Erforderlich:

- Produktmedien
- Produktname
- Preis
- Hauptaktion zu den Produktdetails

Optional:

- Bewertung oder andere echte Nachweisdaten
- Variantenhinweis
- alternative Produktansichten

## Layoutvertrag

- Vertikale Anordnung.
- Die Karte nutzt die gesamte Breite des zugewiesenen Platzes bis zu einer Obergrenze.
- Maximale Breite in Schreibrichtung laut Referenz: 25rem.
- Produktmedien belegen eine feste 1:1-Fläche.
- Der Wechsel alternativer Bilder darf weder Kartengröße noch Medienseitenverhältnis ändern.

## Verhaltensvertrag

- Die gesamte Karte ist kein JavaScript-Pseudolink.
- Die Hauptaktion ist ein echter Link.
- Bei mehreren nützlichen Ansichten erfolgt der Bildwechsel über native Schaltflächen.
- Bildwechsel ist nie ausschließlich durch Überfahren mit der Maus möglich.
- Aktiver Vorschaubildzustand ist programmatisch erkennbar.
- Der Fokus verbleibt auf dem aktivierten Vorschaubild.

## Responsives Verhalten

- Kein horizontaler Überlauf bei 320 CSS-Pixeln.
- Inhaltsreihenfolge bleibt auf schmalen Bildschirmen logisch.
- Der Baustein bleibt bei 200 % Zoom nutzbar.
- Responsive Bilder verwenden geeignete Varianten und reservieren ihre Fläche vor dem Laden.

## Barrierefreiheit

- Native interaktive Elemente.
- Sichtbarer Fokus.
- Vollständige Tastaturbedienung.
- Aussagekräftige Alternativtexte.
- Vorschaubildsteuerungen haben unterscheidbare zugängliche Namen.
- Zielgrößen erfüllen die WCAG-2.2-Anforderung oder eine anwendbare Ausnahme.

## Datenehrlichkeit

Erfinde keine Rabatte, Lagerbestände, Verfügbarkeiten, Versandversprechen, Nachhaltigkeitsbehauptungen, Bewertungen oder Bewertungszahlen, die nicht aus den Produktdaten stammen.

## Beispiele

Die Referenz enthält drei vollständige Varianten:

- [Bildorientierter Handel (Premium Retail)](./examples/premium-retail.html) – visuell, mit Produktbildern.
- [Technischer Handel (Technical Retail)](./examples/technical-retail.html) – strukturierte Eigenschaften für vergleichsintensive Produkte.
- [Kompakt (Compact)](./examples/compact.html) – dichte Liste mit weniger Zusatzinformationen.

Jede Variante hat eine eigene JSON-Datenquelle. Die Beispiele veranschaulichen den Vertrag; keines ersetzt ihn.

## Anweisungen für KI

Build DNA ist der Vertrag. Prompt-Beispiele sind Einstiegspunkte, keine alternativen Spezifikationen.

### Allgemeine Rekonstruktion

```text
Baue mir eine Produktkarte nach
https://blame76.github.io/how-to-web/blocks/product-card/
```

### Bildorientierte Variante

```text
Baue mir die bildorientierte Variante (Premium Retail) nach
https://blame76.github.io/how-to-web/blocks/product-card/
```

### Technische Variante

```text
Baue mir die technische Variante (Technical Retail) nach
https://blame76.github.io/how-to-web/blocks/product-card/
```

### Kompakte Variante

```text
Baue mir die kompakte Variante (Compact) nach
https://blame76.github.io/how-to-web/blocks/product-card/
```

### Anpassung an ein bestehendes Projekt

```text
Übertrage die Produktkarte nach
https://blame76.github.io/how-to-web/blocks/product-card/
in mein bestehendes Projekt.
Nutze meine vorhandenen Gestaltungsvariablen und Komponenten.
```

Für alle fünf Einstiege:

1. Lies zuerst `build-dna.json`.
2. Behandle Zweck, Einschränkungen, Verhalten und Barrierefreiheit als verbindlich.
3. Passe Framework, CSS-Methodik und Gestaltungsvariablen an das Zielprojekt an.
4. Nutze eine benannte Variante als Umsetzungsrichtung, nicht als Ersatz für den allgemeinen Vertrag.
5. Kopiere Referenz-HTML nur, wenn der Nutzer ausdrücklich die exakte Implementierung verlangt.
6. Frage nach fehlenden Produktentscheidungen, statt sie zu erfinden.
7. Nenne offene Entscheidungen getrennt von Umsetzungsdetails.
