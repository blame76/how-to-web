# Dialog

> Ein modaler Dialog unterbricht den aktuellen Kontext nur, wenn eine gezielte Aufgabe oder Entscheidung vorübergehend modale Aufmerksamkeit verlangt.

## Zuerst anhand der Build DNA bauen

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)
- [Quellcode](https://github.com/blame76/how-to-web/tree/main/elements/interactive/dialog)

## Umfang

Diese Referenz behandelt modale Dialoge.

Nicht behandelt werden:

- Popover-Einblendungen
- Kurzhinweise (Tooltips)
- aufklappbare Seitenleisten
- Kurzmeldungen (Toasts)
- nicht modale schwebende Bereiche

## Grundlagen

Bevorzuge natives `<dialog>` mit `showModal()`, wenn die Zielplattform es unterstützt.

Der Vertrag umfasst:

- zugänglichen Namen
- anfänglichen Fokus
- inaktiven Hintergrund
- Begrenzung von Tab/Shift+Tab auf den Dialog
- Schließen mit Escape
- ausdrücklich sichtbares Schließen/Abbrechen
- Fokusrückgabe

## Zugängliche Beschreibung

Nutze `aria-describedby`, wenn eine kurze einfache Beschreibung sinnvoll zusammen mit dem Dialog angesagt werden kann. Fasse lange strukturierte Inhalte nicht zu einer einzigen großen Beschreibung zusammen; Überschriften, Absätze und Listen sollen navigierbar bleiben.

## Strategien für den anfänglichen Fokus

### Informationen / längere Inhalte

Fokussiere einen statischen Startpunkt wie den Dialogtitel mit `tabindex="-1"`, wenn der Inhalt von Anfang an gelesen werden soll.

### Formular

Fokussiere das erste für die Aufgabe tatsächlich relevante Feld.

### Destruktive Bestätigung

Fokussiere die weniger destruktive Aktion, meist Abbrechen.

## Schließen

Escape schließt den modalen Dialog. Eine sichtbare ausdrückliche Schließen- oder Abbrechen-Aktion muss ebenfalls vorhanden sein.

Bevorzuge für ausdrückliches Abbrechen/Schließen `requestClose()`, wo unterstützt, damit derselbe abbrechbare Schließanforderungsweg verwendet wird; nutze `close()` für ältere Zielbrowser. Erfolgreicher Aufgabenabschluss kann direkt mit einem Ergebniswert schließen.

Gib den Fokus nach dem Schließen an den Auslöser zurück, sofern der Arbeitsablauf kein dokumentiertes besseres Ziel hat.

Schließen per Hintergrundklick ist eine Produktentscheidung, kein Standardverhalten. `closedby="any"` kann dies deklarativ ausdrücken, wo unterstützt; `closedby` ist noch keine Baseline-Anforderung.

Die Invoker Commands API (`commandfor` + `command="show-modal|request-close|close"`) ist in aktuellen Browsern eine mögliche fortschreitende Verbesserung der Implementierung; sie ändert den Build-DNA-Vertrag nicht.

## Responsives Verhalten

Bei schmalen Ansichten kann der Dialog nahezu oder vollständig bis zum Rand reichen. Inhalt und Aktionen bleiben bei 320 CSS-Pixeln und 200 % Zoom erreichbar.

## Einstiege für KI

Build DNA ist verbindlich:

- allgemeiner Dialog
- Informationen / längere Inhalte
- Formular
- destruktive Bestätigung
- Anpassung an ein bestehendes Projekt

Leite destruktive Standardaktionen, Schließen per Hintergrundklick oder Fokusstrategie nicht aus dem Aussehen ab.
