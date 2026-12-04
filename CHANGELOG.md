# Änderungen

## 1.3.0 – 03.12.2026

- **Schalter Lesen / Schreiben** oben neben der Endpunktauswahl: grün „Lesen“,
  rot „Schreiben“. Schreiben gilt **5 Minuten** und springt von selbst zurück;
  die Restzeit steht im Schalter.
- Solange das Fenster zu ist, antworten Importieren, Löschen, Modell erzeugen
  und Ausrollen mit **403** und dem Hinweis auf den Schalter; die Knöpfe in der
  Oberfläche sind ausgegraut. Lesen, Laden, Entladen und Chat bleiben frei.
- Neu: `GET /api/schreibfenster` (`an`, `rest`, `sekunden`) und
  `POST /api/schreibfenster` mit `{"an": true|false}`. Der Zustand liegt im
  Dienst – ein Neustart schließt das Fenster.
- Grund: Ein Klick im Löschdialog und ein 9-GB-Import sollen eine bewusste
  Entscheidung sein, kein Reflex. Der Schalter ist eine Bremse, keine Anmeldung:
  wer die Seite öffnen darf, kann ihn umlegen – aber sichtbar und befristet.
- **Schreiben setzt Lesen voraus.** `GET /api/handbuch` liefert diese
  Bedienungsanleitung im Wortlaut samt Fingerabdruck (`hash`); schreibende
  Aufrufe brauchen den Kopf `X-Gelesen: <hash>`, sonst `403` mit dem Weg
  dorthin. Die Oberfläche holt den Hash beim Laden und schickt ihn mit.
  Grund: Eine Regel in einer Datei wird gelesen oder auch nicht – die Kette
  zwischen „steht in der Doku“ und „war im Kontext“ muss der Dienst ziehen,
  nicht die Disziplin. Ändert sich die Datei, passt der alte Kopf nicht mehr.
- Prüfung: `GET /api/handbuch` → 17.934 Zeichen, Hash `606d1182ef6c`;
  ohne Kopf `403` („Bedienung ist nicht gelesen“), mit Kopf kommt derselbe
  Aufruf bis zur Bestätigungsprüfung durch (`400`). 50 Tests grün.

## 1.2.0 – 03.12.2026

- **Reiter „Chat“.** Modell wählen, Frage tippen, Antwort erscheint im Tippen.
  `POST /api/chat` reicht Ollamas NDJSON-Zeilen sofort weiter, statt die ganze
  Antwort zu sammeln. Die Modellliste kommt vom oben gewählten Endpunkt; der
  Verlauf liegt im Browser **je Endpunkt getrennt** und übersteht ein Neuladen.
  Ein Endpunktwechsel füllt die Liste neu, nimmt den dortigen Chat wieder auf
  (Modell inklusive) und beendet eine noch laufende Antwort des alten
  Endpunkts sauber. „Neuer Chat“ beginnt beim aktuellen Endpunkt von vorn,
  „Stoppen“ bricht den Strom ab. Enter sendet, Shift+Enter macht eine neue
  Zeile.
- Der Chat blockiert nichts: der Dienst ist threaded, ein langer Strom belegt
  nur seinen eigenen Thread, und die Oberfläche wartet asynchron. Andere
  Reiter, Modelle und Importe bleiben während einer Antwort bedienbar.
- Der Verlauf wird geprüft (Rollen, Länge, höchstens 100 Nachrichten); Fehler
  des Endpunkts reisen nach den Kopfzeilen als `{"error": …}` im Strom mit.
- **Löschen fragt wirklich nach.** Der Bestätigungsdialog setzt keinen Fokus
  mehr auf den Löschknopf: „Löschen bestätigen“ ist kurz gesperrt, die
  Eingabetaste löst nichts aus, und erst „Abbrechen“ oder „Löschen bestätigen“
  schickt `/api/delete`. Ein versehentlicher Klick mit Enter kann damit kein
  Modell mehr entfernen.
- Tests auf 48 erweitert (`/api/chat` im Ollama-Ersatz).

## 1.1.1 – 03.12.2026

- **Import abbrechen.** Jeder laufende Auftrag im Reiter „Importieren“ hat einen
  Knopf „Abbrechen“. `POST /api/importieren/abbrechen` mit der Auftragsnummer
  trennt die Verbindung zu Ollama; der Auftrag endet als „abgebrochen“ statt
  weiterzulaufen und wird dann aus der Liste entfernt, statt als Zeile stehen
  zu bleiben. Beendete Aufträge bleiben unberührt, ein zweiter Aufruf ist
  gefahrlos. Dafür liest der Import-Thread den Pull über eine eigene Verbindung
  (`http.client`), die sich von außen schließen lässt.
- **Installer holt von GitHub.** `get.sh` lädt ohne weitere Angaben das Archiv
  des Zweigs `main` von `github.com/o-valo/ollamaskope` und installiert damit
  immer die neueste Fassung; `--quelle` bleibt für lokale Testpakete.
- Tests auf 45 erweitert (Abbruch mitten im Pull gegen `tests/fake-ollama.py`,
  dort jetzt ein absichtlich langsamer Pull).

## 1.1.0 – 03.12.2026

- **Reiter „Importieren“.** Modellnamen aus der Liste auf ollama.com eintragen
  (z. B. `flint-1.1:latest`), Ziel-Endpunkt wählen, fertig. Der Pull läuft als
  `/api/pull` in einem eigenen Thread: `POST /api/importieren` antwortet sofort
  mit `202` und einer Auftragsnummer, `GET /api/importieren` liefert den Stand.
  Prozent und Größe stehen im Reiter, die übrige Seite bleibt bedienbar.
- Import nur auf Endpunkten mit `"schreiben": true`; der Modellname wird wie
  überall geprüft. Läuft derselbe Import bereits, kommt der vorhandene Auftrag
  zurück statt eines zweiten Pulls.
- Beendete Aufträge werden nach 12 Stunden bzw. ab 20 Einträgen aufgeräumt;
  ein hängender Pull endet nach einer Stunde mit Fehler.
- Die Seite hat jetzt zwei Reiter: **Modelle** (bisheriger Inhalt) und
  **Importieren**. Tests auf 43 erweitert (Import gegen `tests/fake-ollama.py`).

## 1.0.1 – 24.11.2026

Nur die Modelliste im Browser betroffen, am Server und an den API-Pfaden ändert
sich nichts.

- **Überholte Modellantworten werden verworfen.** Bisher schrieb jede Antwort
  von `/api/modelle` in dieselbe Liste: Wer während einer langsamen Abfrage den
  Endpunkt wechselte, konnte die Modelle des alten Endpunkts unter dem neuen
  sehen, und ein spät eintreffender Fehler leerte die aktuelle Liste. Jede
  Ladung zählt jetzt eine laufende Nummer hoch; Antwort und Fehler älterer
  Anfragen werden still verworfen. Zusätzlich wird die vom Server mitgelieferte
  Endpunkt-Kennung geprüft.

## 1.00 – 17.11.2026

Erste veröffentlichte Fassung.

- Modelliste eines oder mehrerer Ollama-Endpunkte im Browser: anzeigen,
  Modelfile bauen, Modell erzeugen, ausrollen, löschen.
- **Laden / Entladen** je Modellzeile (`keep_alive` 30 min bzw. 0) – das
  Gegenstück zu `ollama run` und `ollama stop`.
- Jeder Lade- und Entladeversuch landet in `laden.log`: Zeit, Aktion, Endpunkt,
  URL, Modell, Dauer und `done_reason`; Fehlschläge als `fehler: …`.
- Endpunkte im Web eintragen und entfernen, mit Prüfung der URL vor dem
  Speichern.
- Zwei Konfigurationswege: `config.json` und die zeilenweise
  `ollamaskope.conf` (Vorrang, unbekannte Schlüssel sind ein Fehler mit
  Zeilennummer).
- Rechte je Endpunkt: `schreiben: false` sperrt Erzeugen, Ausrollen und Löschen.
- **Sprachumschalter** (EN / DE) oben rechts; alle Texte liegen als Schlüssel
  in `static/app.js` (`TEXTE`), das HTML trägt `data-i18n`-Attribute.
- **Helles und dunkles Design** mit Sonne/Mond-Schalter; ohne eigene Wahl gilt
  die Systemeinstellung (`prefers-color-scheme`), beide Wahlen bleiben im
  Browser.
- Reines Python 3 (Standardbibliothek), keine Abhängigkeiten, kein venv.
- Lizenz **AGPL-3.0-or-later** – `LICENSE` enthält den vollständigen Text.
- Paketbau (`paket-bauen.sh`) und Ein-Zeilen-Installation aus dem eigenen Netz
  (`get.sh`).

### Umbenennung

Bis 17.11.2026 hieß das Werkzeug `ollama-sort`. Verzeichnis, Programm und
Kurzbefehl heißen jetzt `ollamaskope`; die alten Konfigurationsdateien
`ollama-sort.conf` / `ollama-sort.env` und die Umgebungsvariablen
`OLLAMA_SORT_*` werden weiter gelesen.
