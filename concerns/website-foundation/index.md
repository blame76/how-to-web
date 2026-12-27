# Website Foundation
Reifegrad: ready-for-review; kein Nachweis vollständiger Konformität.
[Normative Build DNA](./build-dna.json) · [Quellen](./RESEARCH.md) · [Agentenauftrag](../../integration/START.md)

## Semantische Seitenstruktur
- Verwende native HTML-Elemente entsprechend ihrer Bedeutung und genau einen sichtbaren Hauptinhaltsbereich je konventioneller Seite. Setze Dokumenttitel und Sprachangabe passend zum Inhalt.
- Gliedere Inhalt mit semantischen Abschnitten, Listen, Artikeln und tatsächlich benötigten Landmarks. Keine ARIA-Rollen, die native Semantik unnötig ersetzen.

**Abnahme A01:** Prüfe Dokumenttitel, Sprache, sichtbares main-Element und sinnvolle Landmarks über DOM und Accessibility Tree; prüfe Inhalt und Struktur von Hand.
Prüfmodus: Automatisiert und manuell

## Header, Navigation und Footer
- Siteweiter Header und Footer haben konsistente Rollen und erreichbare tatsächliche Ziele. Hauptnavigation und weitere Navigationen bei Bedarf eindeutig benennen; aktuelle Seite programmatisch kennzeichnen.
- Nutze die spezifische Navbar-Build-DNA bei entsprechender Navigation. Kein Pflicht-Megamenü, kein rein dekoratives Menü. Nur wahre, bestätigte Anbieter- und Kontaktangaben veröffentlichen.

**Abnahme A02:** Öffne alle internen Navigationsziele im sicheren Testsystem; überprüfe aktuellen Seitenkontext, eindeutige Namen und konsistente Header/Footer über Seiten und Bildschirmgrößen.
Prüfmodus: Automatisiert und manuell

## Überschriften und Inhaltsstruktur
- Eine verständliche Hauptüberschrift und logisch geschachtelte Abschnittsüberschriften; Stufen drücken Hierarchie aus, nicht Schriftgrößen. Eine H1 pro konventioneller Dokumentseite ist die Projektkonvention, keine allgemeine HTML- oder WCAG-Pflicht.
- Texte müssen bei vergrößerter Darstellung, langen Titeln und fehlenden optionalen Inhalten lesbar bleiben.

**Abnahme A03:** Prüfe die tatsächliche Überschriftenhierarchie, einschließlich langer Titel, anhand der Aufgaben und nicht nur der Anzahl von h1-Elementen.
Prüfmodus: Automatisiert und manuell

## Tastatur, Sprunglink und Fokus
- Wiederkehrende Blöcke mit einer funktionierenden Möglichkeit zum Überspringen anbieten; für normale Webseiten einen sichtbaren Sprunglink bei Fokus bevorzugen.
- Alle Aktionen mit Tastatur auslösen können; nachvollziehbare Fokusreihenfolge, sichtbarer und nicht vollständig verdeckter Fokus, keine Tastaturfallen. Interaktionsmuster wie Modal oder Combobox erfordern ihren eigenen Vertrag.

**Abnahme A04:** Bediene die Seite von Anfang bis Ende nur per Tastatur, aktiviere den Sprunglink und prüfe Hauptinhaltsziel, sichtbaren Fokus, Escape bei passenden Komponenten sowie die Fokusfolge bei schmaler und vergrößerter Ansicht.
Prüfmodus: Manuell plus Funktionstest

## Responsives Layout und Reflow
- Inhalte nach verfügbarer Breite anordnen, nicht nur nach Geräte- oder festen Pixelannahmen. Mobile Nutzung, lange Wörter, lange Inhalte sowie fehlende Medien unterstützen.
- Bei 320 CSS-Pixeln keine unbeabsichtigte horizontale Seitenüberbreite. Begründete zweidimensionale Inhalte wie breite Datentabellen dürfen lokal scrollen. 200 Prozent Textvergrößerung und Reflow bei entsprechend 400 Prozent Zoom an einem geeigneten Desktop-Ausgangsviewport separat prüfen.

**Abnahme A05:** Prüfe mindestens 320, 768 und 1280 CSS-Pixel sowie 200 Prozent Textvergrößerung und den geeigneten 400-Prozent-Reflow-Fall. Bei erforderlichem lokalem Scrollen bleibt dessen Inhalt erreichbar.
Prüfmodus: Automatisiert und manuell

## Gestaltungssystem und Kontrast
- Nutze bestehende Gestaltungsentscheidungen, Farben, Typografie, Abstände und Fokus-/Fehlerzustände als gemeinsame projektlokale Referenz. Bei neuem Projekt gemeinsame Tokens oder gleichwertige zentralisierte Regeln festlegen; kein vorgeschriebenes Designsystem.
- Kontrast entsprechend anwendbaren WCAG-2.2-AA-Kriterien, einschließlich 4,5:1 für normalen Text, 3:1 für großen Text, 3:1 für erforderliche nichttextuelle Kennzeichnungen mit den jeweiligen normativen Ausnahmen. Bedeutung nicht nur durch Farbe; sichtbarer Fokus, keine unnötigen Bewegungseffekte, reduzierte Bewegung berücksichtigen.

**Abnahme A06:** Prüfe gemeinsame Werte und Unterschiede im Code, Kontrast relevanter Zustände, Erkennbarkeit ohne Farbe und bei reduzierter Bewegung; dokumentiere Ausnahmen.
Prüfmodus: Automatisiert und manuell

## Bilder und Medien
- Informative Bilder erhalten eine zweckbezogene Textalternative; rein dekorative img-Elemente alt leer; funktionale Bilder beschreiben die Aktion oder das Ziel, nicht nur das Motiv.
- Reserviere Bildfläche, wähle passende Größen und Formate, responsive Bildquellen bei relevantem Bedarf. Primäre sichtbare Medien nicht unnötig verzögert laden; fehlende Bilder dürfen Kerninhalt oder Navigation nicht unbenutzbar machen. Keine fremden Bilder ohne Nutzungsrecht oder erfundene Referenzfotos.

**Abnahme A07:** Prüfe Bildzweck/alt, reservierte Geometrie, Ressourcenauswahl schmal/breit, Verhalten bei fehlender Bilddatei und Textalternative manuell; kontrolliere Rechte/Fakten.
Prüfmodus: Automatisiert und manuell

## Links, Buttons und Bedienflächen
- Navigation durch echte Links mit gültigen Zielen, Aktionen durch native Buttons oder begründete gleichwertige native Bedienelemente. Verständliche Namen, keine ineinander verschachtelten interaktiven Bedienelemente.
- Alle vorgesehenen Aktionen funktionieren auch ohne Hover; Zustände sind erkennbar. Zeigerziele erfüllen anwendbare Anforderungen nach WCAG 2.2 (2.5.8: mindestens 24 mal 24 CSS-Pixel oder zulässige Ausnahme); für zentrale Touchaktionen großzügigere Flächen bevorzugen.

**Abnahme A08:** Überprüfe Linkziele, semantische Rollen und Namen, Aktivierung mit Enter/Leertaste entsprechend dem Element, Zielgröße und Zustand per Touch und Tastatur.
Prüfmodus: Automatisiert und manuell

## Formulareingaben und Validierung
- Nur erforderliche Angaben abfragen; sichtbare, programmatisch zugeordnete Beschriftungen, passende Feldtypen, verständliche Anweisungen und ggf. autocomplete verwenden. Pflichtangaben kennzeichnen, Placeholder nicht als einzige Beschriftung.
- Bei tatsächlicher Übertragung serverseitige Validierung und begründete Grenzen ergänzen; Clientprüfung ist nur Nutzungshilfe. Projektbedarf und echte Schnittstelle klären. Der spezifische Vertrag form-submission behandelt vollständigen Versand und Wiederholung.

**Abnahme A09:** Wenn ein Formular existiert: prüfe Namen/Zuordnung, Pflichtfelder, ungültige und gültige Eingaben, Fehlermeldungen, Eingabeerhalt und zugängliche Wiederherstellung. Bei keiner realen Schnittstelle keine echte Übertragung oder Erfolg vortäuschen.
Prüfmodus: Automatisiert und manuell; Backend separat

## Fehler, leere und laufende Zustände
- Nur für tatsächliche asynchrone oder potenziell leere Funktionen passende Lade-, Leer-, Erfolgs-, Fehler- und ungewisse Zustände definieren.
- Statusänderungen dort sichtbar und bei Bedarf programmatisch ankündigen, ohne unkontrollierten Fokuswechsel. Wiederherstellung und sensible Eingaben schützen; keinen pauschalen automatischen Retry für Seiteneffekte einführen. Erfolg erst bei bestätigtem Ergebnis.

**Abnahme A10:** Übe je vorhandener Funktion relevante Zustandswechsel mit kontrollierten Testdaten aus, inklusive Fehler/Timeout und Wiederherstellung; prüfe verständliche Rückmeldung, Fokus und das Verhalten bei erneutem Versuch.
Prüfmodus: Automatisiert und manuell

## Performance und stabile Darstellung
- Vermeide unnötige Ressourcen, Abhängigkeiten und blockierende Arbeit; primäre Inhalte auf die einfachste tragfähige Weise erreichbar halten, ohne auf ein bestimmtes Framework festzulegen.
- Dokumentiere einen reproduzierbaren Labortest samt Gerät/Viewport, Netzwerk und Messwerkzeug. Wenn echte Felddaten vorliegen, bewerte LCP, INP und CLS anhand der empfohlenen Core-Web-Vitals-Schwellen (LCP bis 2,5 s, INP bis 200 ms, CLS bis 0,1 am 75. Perzentil getrennt nach Mobil/Desktop). Keine Labormessung als Felddaten ausgeben.

**Abnahme A11:** Erfasse Ressourcengröße und reproduzierbare Lade-/Interaktionsmessungen sowie Layoutstabilität; vergleiche bei Änderungen unter denselben Bedingungen. Fehlende Felddaten und nicht gemessene Metriken kennzeichnen.
Prüfmodus: Labor und ggf. Feldmessung

## Sicherheit und Datenschutz
- Nur notwendige Daten und externe Dienste verwenden; Datenfluss, Empfänger, Speicherung, Aufbewahrung und Zugriff klären. Keine Zugangsdaten, personenbezogenen Testdaten oder Schlüssel in öffentlichen Dateien oder Clientbundles. Rechtliche Pflichten vom tatsächlichen Betrieb und zuständigen fachlichen Review abhängig machen; keinen automatischen Cookie-Banner oder Rechtskonformität behaupten.
- Für öffentliche Produktion HTTPS, kontrollierte Datenverarbeitung und sichere Abhängigkeiten. Bei untrusted Daten kontextgerechte Ausgabe oder sichere DOM-Sinks, validierte Eingaben, parametrisierte Abfragen sofern Datenbank, passende Auth-/Autorisierungs- und CSRF-Maßnahmen sofern relevant. Kein echtes Versenden, Buchen oder Zahlen in Testläufen.

**Abnahme A12:** Erstelle ein überprüfbares Datenfluss- und Risikoinventar, prüfe Quellcode, Buildartefakte und Netzwerkanfragen auf ungeplante Daten/Secrets; prüfe echte Servergrenzen nur in autorisierter Testumgebung. Dokumentiere ungeprüfte Deployment-, Rechts- und Sicherheitsfragen.
Prüfmodus: Code-, Netzwerk- und fachlicher Review

## Projektworkflow
Die geltenden Versionen und Prüfzuordnungen bei jeder Änderung beibehalten. Nicht anwendbare und nicht geprüfte Kriterien begründen. Spezifische Verträge nach tatsächlichem Bedarf hinzufügen.
[Prüfseite](./examples/foundation-fixture.html) · [Praxisversuch](../../benchmarks/field-test/)
