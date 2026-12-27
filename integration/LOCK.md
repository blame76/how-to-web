# Lokale Qualitätsbaseline

Die Lockdatei ist eine versionierbare Momentaufnahme der für ein eigenes Webprojekt geltenden Verträge. Sie enthält vollständige, bytegenaue UTF-8-Verträge und ihre Prüfsummen, keine Implementierungen oder Testergebnisse. Lege sie zusammen mit Projektprofil, Agentenregeln, Prüfzuordnung und Entscheidungen in die Versionsverwaltung des Zielprojekts.

## Verwendung durch einen Coding-Agenten

```sh
python3 tools/how-to-web.py init
python3 tools/how-to-web.py pin Formular Navigation
python3 tools/how-to-web.py verify
python3 tools/how-to-web.py resolve Formular
```

Der erste Abruf benötigt die öffentliche Bibliothek (oder `--library PFAD`). Besteht ein Lock, sind `verify` und `resolve` offline und nutzen ausschließlich dessen Inhalt. Ein neuer Begriff erfordert ein explizites `pin`. Ein vorhandenes Profil wird nicht überschrieben; bestehende verwaltete Regeln werden nur mit `init --upgrade` ersetzt. `init --dry-run` zeigt die geplante Änderung.

Eine normale Pin-Operation ändert keinen bereits festgelegten Vertrag. Wenn die Quelle einen anderen Hash oder Status enthält, bricht sie ab. Prüfe die Differenz der alten und neuen vollständigen Verträge vor einer ausdrücklichen Aktualisierung. Verwende `pin --dry-run --update id:navbar` für eine Vorschau der Hashänderung und danach nur mit Zustimmung `pin --update id:navbar`. Ergänzungen und Updates erhalten alle nicht ausdrücklich benannten Verträge. Vorherige Prüfnachweise für einen geänderten Hash müssen neu bewertet werden.

## Format 0.1

`how-to-web.lock.json` ist ein JSON-Objekt mit `format: "how-to-web-project-lock"`, `version: "0.1"`, `source` (öffentliche Bibliothekswurzel), `entries` (Liste) und `aliases` (normalisierter Begriff → Liste von Vertrags-IDs).

Jeder Eintrag besteht aus:

- `entry`: der vollständige Eintrag aus `agents/index.json`, einschließlich ID, Quellpfad, Reifegrad, Status und SHA-256.
- `source_utf8`: der exakte UTF-8-Text der Vertragsdatei inklusive Zeilenumbrüchen. Der SHA-256 bezieht sich auf seine wieder als UTF-8 codierten Bytes, **nicht** auf das neu formatierte JSON im Lock.
- `index_sha256` und `aliases_sha256`: Prüfsummen der bei diesem Pin tatsächlich gelesenen Indizes. Dadurch sind auch zusätzliche Verträge aus späteren Releases nachvollziehbar.
- `aliases` auf der Wurzelebene speichert nur Zuordnungen zu vollständig gepinnten kanonischen Verträgen. Normalisierung: Unicode NFKC, casefold, Bindestriche zu Leerzeichen, Whitespace zusammenfassen. IDs können direkt angesprochen werden.

Ohne Python kann ein Agent dieses Format mit seiner bestehenden Toolchain erzeugen. Prüfe zuerst sämtliche Quellen und übernimm nur vollständige Verträge. Die Hashes sind Integritätsprüfungen, keine Signaturen; sie beweisen keine Vertrauenswürdigkeit einer manipulierten Quelle. Ein lokal gültiger Lock ist kein Nachweis dafür, dass die Website dessen Anforderungen erfüllt.

## Prüfmapping im Zielprojekt

Halte pro Vertrags-ID und Hash die Kriteriums-ID (`ID:A01` usw.), die zugehörigen Testdateien/Testbefehle oder manuellen Prüfungen und tatsächlichen Ergebnisse fest. Nutze vorhandene Projektkonventionen, andernfalls z. B. eine `how-to-web.review.md`. Lass nicht ausgeführte Kriterien ausdrücklich ungeprüft. Ein neuer Agent muss das Mapping lesen und im Zielprojekt die relevanten Tests erneut ausführen können.

Die Referenzbibliothek zertifiziert keine fremde Implementierung und verfügt nicht über produktive Daten, Backend-Konfigurationen oder Deployment-Zugriff. Fachliche und sicherheitsbezogene Anforderungen sind projektabhängig.
