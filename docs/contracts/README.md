# Vertragsbibliothek

Die bisherigen Verträge bleiben unverändert maßgeblich. Die Website Foundation ist ein zusätzlicher projektweiter Vertrag im Reifegrad ready-for-review; sie ersetzt keine spezifischen Verträge und stuft keine bestehenden Entwürfe hoch. Alle 134 Anschauungsstudien haben einen eigenen **Vertragsentwurf** mit Zusammensetzung, konkreter Grenze, projektspezifischer Entscheidung und einem zusätzlichen Prüfszenario. Die Entwürfe sind generiert aus den vorhandenen Studien, den individuell redigierten Ergänzungen in `details.tsv` und dem gemeinsamen Vertragsrahmen. Eine schemagültige Datei ist keine fachliche Freigabe. Kein Entwurf wird durch die CI zum verbindlichen Vertrag.

## Freigabepfad
1. Zweck und Anforderungen individuell gegen einschlägige Quellen überprüfen.
2. Eigenständige Rekonstruktion aus dem Vertrag, inklusive Fehler- und Grenzfällen.
3. Kriterien mit konkreten Nachweisen prüfen, einschließlich Tastatur, Zoom und manueller Barrierefreiheit.
4. Menschliche fachliche Freigabe dokumentieren.
5. Als eigenständigen PR nach den Regeln in AGENTS.md in den kanonischen Katalog überführen; Entwurfsquelle und Katalog synchron anpassen.

## Wartung
`python3 bin/render-contract-library` erzeugt die Entwürfe und den Agentenindex. `--check` prüft Drift ohne Schreiben. IDs sind stabil. Der Dateihash dient der Reproduzierbarkeit, nicht als Signatur. Der Agentenindex ist statisch, ohne Anmeldedienst verfügbar.
