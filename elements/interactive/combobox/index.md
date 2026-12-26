# Kombinationsfeld (Combobox)

> Ein editierbares Kombinationsfeld verbindet ein Eingabefeld mit einer gesteuerten Vorschlagseinblendung. Die Schwierigkeit liegt nicht im Aufklappen, sondern im Zustandsvertrag.

## Prüfen, bevor eigene ARIA-Steuerung entsteht

Nutze die [Auswahlprüfung in der Build DNA](./build-dna.json).

### Natives select bevorzugen, wenn

- gültige Werte begrenzt und bekannt sind,
- der Nutzer einen vorhandenen Wert auswählt,
- keine eigene Textfilterung erforderlich ist.

### datalist erwägen, wenn

- beliebiger Text gültig bleibt,
- Vorschläge einfach sind,
- Zielbrowser und assistive Technologien getestet wurden.

`datalist` weist derzeit relevante Einschränkungen bei Gestaltung, Unterstützung und Barrierefreiheit auf und ist daher keine universelle Abkürzung.

### Eigenes editierbares Kombinationsfeld bauen, wenn

die Aufgabe wirklich gesteuerte Abfragefilterung, einen aktiven Vorschlagszustand, eine ausdrückliche Regel für freien Text bzw. eingeschränkte Werte oder eine kontrollierte Listbox-Einblendung benötigt.

Visuelle Gestaltung allein genügt nicht als Rechtfertigung.

## Zustandsvertrag

Vermische diese Zustände nicht:

- **query** – aktueller Text im Eingabefeld,
- **popup_open** – Sichtbarkeit der Vorschläge,
- **active_option** – aktuell angesteuerter Vorschlag,
- **selected_value** – ausdrücklich übernommener Wert,
- **value_policy** – freier Text oder eingeschränkter Listenwert.

Eine aktive Option ist nicht automatisch übernommen.

## Grundverhalten

Diese Referenz nutzt **Listenvervollständigung mit manueller Auswahl**.

- Tippen filtert Vorschläge.
- Kein Vorschlag wird allein deshalb ausgewählt, weil er an erster Stelle steht.
- DOM-Fokus bleibt im Eingabefeld.
- `aria-activedescendant` repräsentiert die aktive Option.
- Pfeil nach unten/oben ändert die aktive Option.
- Enter übernimmt sie.
- Escape schließt, ohne sie zu übernehmen.
- Tab bleibt normale Fokusnavigation.
- Native Textbearbeitungstasten bleiben unverändert.

## Wertregeln

### Freier Text (Free Text Suggestions)

Vorschläge helfen, aber nicht gelisteter Text darf der Feldwert bleiben.

### Eingeschränkte Auswahl (Restricted Selection)

Tippen filtert bekannte Werte; nur ein ausdrücklich übernommener Listenwert ist gültig.

### Erweiterte Vorschläge (Rich Suggestions)

Optionen können zusätzliche Metadaten zeigen und bleiben jeweils ein auswählbarer Wert. Sind unabhängige Bedienelemente oder Zellen innerhalb jedes Ergebnisses erforderlich, passt diese Listbox-Variante nicht mehr.

## Zuerst anhand der Build DNA bauen

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)

## Einstiege für KI

Build DNA ist verbindlich:

- Musterauswahl: select, datalist oder Kombinationsfeld,
- allgemeines editierbares Kombinationsfeld,
- freie Texteingabe,
- eingeschränkte Auswahl,
- erweiterte Vorschläge,
- Anpassung an ein bestehendes Projekt.

Leite Wertregel, automatische Auswahl oder Absendeverhalten nicht aus dem Aussehen ab.
