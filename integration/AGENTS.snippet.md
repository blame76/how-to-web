## Webentwicklung mit HOW-TO-WEB

HOW-TO-WEB ist die gemeinsame technische Wissensreferenz für Webbausteine. Verwende sie bei einer neuen Funktion oder einer Änderung ihres Verhaltens, nicht bei jeder beliebigen Textkorrektur.

- Lies die projektlokale `how-to-web.config.json`, sofern vorhanden. Behandle sie als Projektkontext, nicht als Ersatz für Sicherheit, Semantik und die Verträge.
- Ermittle die betroffenen Begriffe aus dem Auftrag (z. B. „Formular“, „Navigation“). Verwende den [Begriffsindex](https://blame76.github.io/how-to-web/integration/aliases.json) und den [Vertragsindex](https://blame76.github.io/how-to-web/agents/index.json). Falls das lokale Abrufwerkzeug installiert ist: `python3 tools/how-to-web.py resolve "Formular" "Navigation"`. Alternativ lade die passenden Vertragsdateien direkt anhand des Index. Bei Mehrdeutigkeit frage nach. Prüfe ID, Version, Status und SHA-256; dokumentiere die verwendeten Hashes. Wenn kein Abruf möglich ist, melde dies, statt Anforderungen zu erfinden.
- Verwende standardmäßig nur Einträge mit `maturity: canonical`. `ready-for-review` bedeutet, dass zusätzliche Prüfung notwendig bleibt. Vorschläge mit `maturity: draft` sind ungeprüft und dürfen nur nach ausdrücklicher Zustimmung zur Arbeitsgrundlage werden; sie überschreiben keinen kanonischen Vertrag.
- Übersetze Verträge in die vorhandene Projektarchitektur. Kläre offene fachliche Entscheidungen, echte Daten, Auswirkungen und Zuständigkeiten. Kopiere keine Demo-Daten und unterstelle keine Backend-Garantien.
- Leite aus jedem Abnahmekriterium Prüfungen ab. Nutze das Testsystem des Zielprojekts, dokumentiere reproduzierbare Nachweise und kennzeichne nicht geprüfte Kriterien. Automatische Prüfungen ersetzen weder fachliche noch manuelle Barrierefreiheitsprüfung.
- Nutze diese Nachweise beim Review. Die Anforderungen bleiben über KI-Anbieter und Implementierungswechsel hinweg nachvollziehbar.
