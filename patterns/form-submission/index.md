# Formulare absenden

> Ein Formularvorgang ist nicht abgeschlossen, wenn jemand auf Absenden klickt. Er ist abgeschlossen, wenn das Ergebnis klar und der nächste Schritt sicher ist.

## Umfang dieses Ablaufmusters

Das Muster beginnt mit dem **Absendevorhaben** und begleitet die Aufgabe bis zu einem klaren Ergebnis:

- Eingaben können korrigiert werden.
- Gültige Daten können übermittelt werden.
- Menschen erkennen, wenn Verarbeitung läuft.
- Erfolg ist ausdrücklich benannt.
- Validierungsfehler werden nicht mit Dienstfehlern verwechselt.
- Wiederholungsverhalten wird definiert, nicht erraten.

Das Kontaktformular der interaktiven Referenz ist nur eine Demonstration. Es ist nicht der allgemeine Vertrag.

## Kernablauf

```text
editing (Eingabe)
  ├─ invalid (ungültig) → Korrektur → editing
  └─ submitting (wird verarbeitet)
       ├─ success (Erfolg)
       ├─ validation_error → Korrektur
       ├─ submission_error → Wiederherstellung
       └─ outcome_unknown → fachliche Klärung
```

Nicht jede Implementierung muss jeden Zustand sichtbar darstellen. Bei einem normalen serverseitig gerenderten Formular kann der Browser die Navigation übernehmen, während eine asynchrone Erweiterung `submitting` sichtbar macht.

## Vier unterscheidbare Ergebnisse

### Erfolg

Die Aufgabe ist abgeschlossen. Informiere Menschen in der Sprache der Aufgabe darüber, was passiert ist.

### Validierungsfehler

Etwas in den übermittelten Daten kann der Nutzer korrigieren. Benenne das Problem und erhalte die Eingabewerte.

### Absende- oder Dienstfehler

Die Daten können korrekt sein, aber der Dienst konnte die Aufgabe nicht abschließen. Mache kein Formularfeld für ein Serverproblem verantwortlich.

### Ungewisser Ausgang

Der Client kann nicht mehr sicher feststellen, ob der Server die Aktion abgeschlossen hat. Behaupte nicht automatisch einen Fehlschlag und empfehle keine unsichere Wiederholung.

## Validierung

Clientseitige Validierung hilft Menschen.

Serverseitige Validierung bleibt maßgeblich.

Native HTML-Validierung, vollständig gesteuerte serverseitig gerenderte Validierung und erweiterte Validierung können gültige Optionen sein. Wähle Zeitpunkt und Darstellung bewusst, statt eine vermeintlich universelle Regel zu kopieren.

## Absenden

Nutze die Semantik der Aufgabe:

- GET für Abruf-/Suchaufgaben ohne beabsichtigte Nebenwirkungen.
- POST für typische zustandsändernde Vorgänge.

Natives Absenden ist eine nützliche Grundlage. Asynchrones Absenden ist eine Erweiterung mit zusätzlichen sichtbaren Zuständen und Fehlerbehandlung; sie darf den zugrunde liegenden Aufgabenvertrag nicht stillschweigend ändern.

## Wiederholung und Duplikate

Eine deaktivierte Schaltfläche ist keine vollständige Strategie gegen mehrfaches Absenden.

Entscheide für zustandsändernde Anfragen, ob wiederholte Verarbeitung unschädlich ist, ob der Server Duplikate erkennen kann und was Menschen bei ungewissem Ergebnis tun sollen.

## Barrierefreiheit

Der Ablauf muss Fehler, Fortschritt und Abschluss verständlich machen, ohne sich ausschließlich auf visuelle Gestaltung zu stützen.

Bei dynamischen Abläufen:

- Statusänderungen sollen programmatisch erkennbar sein.
- Fokusverhalten nach Fehlern bewusst gestalten.
- Fehlermeldungen sollen das Problem in Text beschreiben.
- Bei behebbaren Fehlern sollen die Eingaben erhalten bleiben.

## Build DNA

- [Build DNA](./build-dna.json)
- [Agentenreferenz](./llms.txt)
- [Interaktive Referenz](./)
- [Recherche](./RESEARCH.md)

Build DNA ist verbindlich. Recherche, Beispiele und erläuternde Texte sind informativ, sofern der Vertrag sie nicht ausdrücklich einbezieht.
