# Prüfen im eigenen Projekt

Der Abruf liefert für jede ausgewählte Build DNA sämtliche Abnahmekriterien mit stabilen IDs innerhalb dieses Dokumenthashes. Alle starten mit `NOT_TESTED` und leeren Nachweisen. Bei einer geänderten Vertragsdatei müssen die Kriterien erneut zugeordnet werden.

Die mitgelieferte Playwright-Vorlage ist bewusst technikneutral auf DOM-Ebene: Sie prüft bei 320 CSS-Pixeln auf unbeabsichtigten Seitenüberlauf, führt Axe aus und führt die konkret definierten Zielprojektszenarien aus. Ohne Zielkonfiguration oder ohne mindestens eine Erwartung pro Szenario schlägt sie fehl. Sie lädt keine Modelle und installiert keine Abhängigkeiten.

1. Kopiere `acceptance-template.spec.cjs` in das Testverzeichnis deines Projekts.
2. Nutze das vorhandene Playwright/Axe-Testsystem. Bei Bedarf installiere die passenden Abhängigkeiten nach Projektregeln.
3. Kopiere `test-config.example.json` und passe URL, Wurzelselektor und Szenarien an die eigene sichere Testumgebung an. Keine echten Transaktionen oder Formulare an Produktivdienste senden.
4. Übergebe den Dateipfad über die Umgebungsvariable `HTW_TEST_CONFIG`. Beispiel für eine POSIX-Shell:
   ```sh
   HTW_TEST_CONFIG=./test-config.json npx playwright test tests/acceptance-template.spec.cjs
   ```
   In PowerShell: `$env:HTW_TEST_CONFIG = "./test-config.json"` vor dem Aufruf setzen.
5. Erfasse jede ausgeführte Prüfung mit Vertrags-ID, Datei und SHA-256, Kriterium, Testergebnis und Nachweis. Nicht ausgeführte und nicht automatisierbare Kriterien bleiben ungeprüft.

Die Konfiguration ist kein automatisch korrektes Mapping beliebiger DOM-Strukturen. Der Agent muss passende Selektoren und fachliche Prüfungen für das Zielprojekt entwickeln. Die Vorlage ersetzt keine realen Backend-, Sicherheits-, Screenreader-, 200-%-Zoom- oder fachlichen Prüfungen; Axe allein beweist keine WCAG-Konformität.

## Reifeprozess
Die bisherigen acht kanonischen Verträge haben bereits spezifische Referenztests. Die Website Foundation ergänzt die projektweite Baseline mit einer künstlichen technischen Teilprobe; sie bleibt zur fachlichen Prüfung. Alle 134 weiteren Verträge bleiben Entwürfe; kein generischer Test, keine CLI-Ausgabe und kein grünes Schema kann diese automatisch freigeben. Die nächste Reifephase besteht aus individueller Quellenprüfung, Rekonstruktion und dokumentierten Abnahmetests. Keine inhaltliche Massenfreigabe.
