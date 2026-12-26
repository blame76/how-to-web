# Praktische Rekonstruktionsprobe

Quelle: main 76c3f787bdde6b6f9d998eb1853864d1da40c551, acht dort vorhandene Build-DNA-Verträge. KI-erstellte separate HTML/CSS/JavaScript-Umsetzung ohne Import der Referenzimplementierungen. Ein gemeinsames fiktives Mini-Projekt, kein Produktivdienst. Die umsetzende KI hatte Zugriff auf das Repository, daher **keine isolierte, unabhängige Blindstudie** und kein Vergleich mit einer Kontrollgruppe.

## Ausführbare Prüfung
`npx playwright test tests/contracts/practice.spec.js`

Gezielt geprüfte Kriterien: Produktkarten-Geometrie und Ansicht, Navigation und Aufklappbereich, Kombinationsfeld (Abfrage/aktive Option/Übernahme), nativer Dialog und Abbruch, kontrollierte Folienbewegung, Formularzustände und Datenerhalt im lokalen Simulator, grundlegende Metadaten und schmale Ansicht sowie Axe. Der Testlauf ist der Nachweis; der Bericht behauptet nicht, dass er vor CI bereits bestanden wurde.

## Nicht geprüft / Einschränkungen
- Kein echter Server: serverseitige Autorität, echte Übertragung, Geschäftsfolgen und Wiederherstellung im ungewissen Zustand bleiben für produktive Nutzung offen.
- Kein unabhängiger A/B-Vergleich; keine Aussage über bessere KI-Ergebnisse als ohne Build DNA.
- Kein Nachweis vollständiger Vertragskonformität: 200 % Browserzoom, Screenreader, reale Backend-Integration, weitere Varianten und umfassende manuelle Prüfung stehen aus.
- Die Navigationsprobe ist bewusst einfach und nutzt ein einziges aufklappbares Feld; nicht alle Mega-Menüvarianten wurden rekonstruiert.
- Metadaten: keine echte Suchindexierung, soziale Vorschau oder Suchmaschinenfreigabe geprüft; noindex schützt nicht vor Zugriff.

Die unabhängige Rekonstruktionsmethodik bleibt in der vorhandenen Benchmark-Dokumentation maßgeblich. Ergebnisse aus dieser Probe dürfen nicht als solche ausgegeben werden.
