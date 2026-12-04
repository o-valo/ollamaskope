<p align="center">
  <img src="ollamaskope.jpg" alt="Ollamaskope V.1.3.0 " width="100%">
</p>

English: [README.md](README.md)

# Ollamaskope – Modelliste eines Ollama-Endpunkts als Web-Werkzeug

Zeigt die Modelle eines entfernten (oder lokalen) Ollama-Endpunkts, baut aus
jedem Modell ein portables Modelfile, erzeugt daraus ein neues Modell und
löscht Modelle. Reines Python 3 (Standardbibliothek), kein Flask, keine
Node-Abhängigkeiten.

Das Werkzeug rechnet nicht und läuft deshalb nicht auf einem Inferenz-Host. Es spricht nur die Ollama-API über HTTP.

## Installation

```bash
cd ~/ollamaskope
./install.sh                # prüfen und einrichten
./install.sh --start        # einrichten und gleich starten
./install.sh --check        # nur prüfen, nichts ändern
```

Der Installer prüft `python3` (mindestens 3.8) und `curl`, setzt die
Ausführungsrechte, legt `config.json` aus `config.example.json` an – eine
vorhandene `config.json` bleibt unangetastet – und schreibt den Kurzbefehl
`~/.local/bin/ollamaskope`, der `start|stop|restart|status` weiterreicht
(`--ohne-befehl` lässt ihn weg).

**Kein venv.** Das Werkzeug benutzt nur die Python-Standardbibliothek
(`http.server`, `urllib`, `json`, `threading`); ein venv wäre eine leere Hülle
mit einer zusätzlichen Fehlerquelle. Wenn später eine `requirements.txt`
auftaucht, legt `install.sh` `.venv` an und installiert sie; `ollamaskope.sh`
nimmt dann automatisch `.venv/bin/python` (`OLLAMASKOPE_OHNE_VENV=1` schaltet
das ab).

## Installation per curl

Eine Zeile auf einem beliebigen Rechner, das Skript holt sich das Archiv des
Zweigs `main` von GitHub – also immer die neueste veröffentlichte Fassung:

```bash
curl -fsSL https://raw.githubusercontent.com/o-valo/ollamaskope/main/get.sh | sh
```

Das Skript fragt, ob der Dienst nur lokal (`127.0.0.1`) oder im LAN
(`0.0.0.0`) lauschen soll, entpackt nach `~/ollamaskope`, ruft `install.sh`
auf und fragt am Ende, ob gestartet werden soll. Ohne Terminal (etwa aus
einem Skript) bleibt `config.json` unverändert und es wird nicht gestartet:

```bash
curl -fsSL https://raw.githubusercontent.com/o-valo/ollamaskope/main/get.sh \
  | sh -s -- --bind 0.0.0.0 --start
```

Optionen: `--bind 127.0.0.1|0.0.0.0`, `--quelle URL` (anderes Paket),
`--ziel PFAD`, `--start`, `--ohne-start`, `--hilfe`. Ein zweiter Lauf ist ein
Update: Programm und Oberfläche werden ersetzt, `config.json` und
`ollamaskope.conf` bleiben stehen.

Zum Testen einer noch nicht veröffentlichten Fassung dient `--quelle` mit
dem Paket eines laufenden Dienstes:

```bash
curl -fsSL http://127.0.0.1:8090/get.sh \
  | sh -s -- --quelle http://127.0.0.1:8090/ollamaskope.tar.gz
```

Das Paket entsteht mit `./paket-bauen.sh` und liegt dann als
`static/ollamaskope.tar.gz` bereit (ohne `config.json`, PID-/Logdateien,
`.venv`). Nach Änderungen am Programm einmal neu bauen:

```bash
./paket-bauen.sh            # danach: curl …/get.sh | sh
```

## Start

```bash
cd ~/ollamaskope
./ollamaskope.sh start      # startet im Hintergrund, prüft /api/gesundheit
./ollamaskope.sh status
./ollamaskope.sh stop
```

Danach im Browser: **http://127.0.0.1:8090/**

Ohne Startskript (blockiert das Terminal):

```bash
python3 ollamaskope.py --port 8090
```

## Bedienung

| Schritt | Was passiert |
|---|---|
| Endpunkt wählen | Liste kommt von `/api/tags`, geladene Modelle werden markiert |
| **Lesen / Schreiben** (Schalter oben) | grün = nur lesen, rot = schreiben. Schreiben gilt **5 Minuten** und springt dann von selbst auf grün zurück; solange er grün ist, antwortet der Server auf Erzeugen, Löschen, Ausrollen und Importieren mit **403** |
| **Modelfile** | `/api/show` wird zu einem bearbeitbaren Modelfile; „Als Datei“ speichert es als `Modelfile` |
| Namen eintragen, **Modell erzeugen** | `/api/create` läuft streamend, Fortschritt steht im Log |
| **Löschen** | erst wenn ein Modell geöffnet ist: Knopf am Modelfile-Editor und in der Abhängigkeitsübersicht; die Nachfrage nennt das Modell, aber nichts ist vorausgewählt – erst „Abbrechen“ oder „Löschen bestätigen“ löst `/api/delete` aus, die Eingabetaste nicht |
| **Ausrollen** | Modell öffnen, „⇄ Ausrollen“: Ziel-Endpunkt und Name wählen. Übertragen wird das Rezept (FROM, Parameter, Template, System), nicht die Gewichte – die Basis muss auf dem Ziel liegen oder auf Wunsch vorher gezogen werden |
| **Laden / Entladen** | je Zeile: lädt ein Modell in den Speicher (`keep_alive` 30 min) oder nimmt es heraus (`keep_alive` 0) – das Gegenstück zu `ollama run` |
| **Importieren** (Reiter) | Modellnamen von ollama.com eintragen, Ziel-Endpunkt wählen: `/api/pull` läuft im Hintergrund, der Fortschritt steht im Reiter – die Seite bleibt bedienbar |
| **Chat** (Reiter) | Modell des gewählten Endpunkts aussuchen, Frage tippen: die Antwort von `/api/chat` erscheint im Tippen, „Stoppen“ bricht ab, „Neuer Chat“ beginnt von vorn – der Verlauf bleibt je Endpunkt im Browser und alles andere bleibt daneben bedienbar |
| **Modell anklicken** | Übersicht: worauf es aufbaut, welche Modelle darauf aufbauen, Geschwister – mit „Dieses Modell löschen“ |
| **Spaltenkopf anklicken** | sortiert nach Modell, Größe, Familie, Parameterzahl, Quantisierung oder Änderungsdatum; zweiter Klick dreht um, dritter stellt die Server-Reihenfolge wieder her |
| **＋ Endpunkt** | neuen Endpunkt mit Name und URL eintragen (URL wird vorher geprüft) oder einen entfernen; beides landet in `config.json` |

## Lesen und Schreiben

Oben neben der Endpunktauswahl steht ein Schalter: **grün „Lesen“**, **rot
„Schreiben“**. Er gilt für den ganzen Dienst, nicht je Rechner – Schreiben ist
eine bewusste Entscheidung für fünf Minuten.

- Umschalten auf **Schreiben** öffnet das Fenster für **300 Sekunden**; die
  Restzeit steht im Schalter. Danach ist es zu, ohne dass jemand klicken muss.
- Betroffen sind die vier schreibenden Wege: **Importieren**, **Löschen**,
  **Modell erzeugen**, **Ausrollen**. Bei geschlossenem Fenster antwortet der
  Server mit `403` und dem Hinweis auf den Schalter; die Knöpfe in der
  Oberfläche sind ausgegraut. Lesen, Laden, Entladen und Chat bleiben frei.
- Der Zustand liegt im Dienst, nicht im Browser: ein Neustart schließt das
  Fenster, ein zweiter Browser sieht denselben Stand.
  `GET /api/schreibfenster` → `{"an": true|false, "rest": Sekunden, "sekunden": 300}`,
  `POST /api/schreibfenster` mit `{"an": true}` öffnet, `{"an": false}` schließt.
- Der Schalter ist eine **Bremse gegen den schnellen Klick**, keine Anmeldung:
  wer die Seite öffnen darf, kann ihn umlegen – aber dann steht er rot und
  sichtbar auf fünf Minuten begrenzt.

### Erst lesen, dann schreiben

Schreiben verlangt außerdem, dass diese Bedienung **gelesen** wurde. Der
Dienst nimmt einen schreibenden Aufruf nur mit dem Kopf `X-Gelesen` an, und
dessen Wert ist der Fingerabdruck dieser Datei:

```bash
curl -s http://127.0.0.1:8090/api/handbuch
# {"hash": "<12 Zeichen>", "text": "… diese Datei im Wortlaut …"}
```

Ohne passenden Kopf antwortet der Dienst mit `403`:

```json
{"fehler": "Die Bedienung ist nicht gelesen: erst GET /api/handbuch abrufen, …",
 "doku": "/api/handbuch"}
```

Die Oberfläche holt den Fingerabdruck beim Laden der Seite und schickt ihn
bei jedem Aufruf mit. Ändert sich diese Datei, passt der alte Kopf nicht
mehr – das ist Absicht: die Bedienung, die man gelesen hat, ist die, die gilt.
Wer den Hash aus der Datei selbst berechnet, hat sie damit auch gelesen; es
ist eine Bremse gegen „irgendwie geschrieben“, keine Festung.

Jeder Lade- und Entladeversuch landet zusätzlich in `laden.log` neben dem
Programm – eine Zeile je Versuch, mit Tabulatoren getrennt:

```text
2026-11-17T02:13:54	laden	fake	http://127.0.0.1:11434	klein:latest	1.84s	ok done_reason=load
```

Der Reihe nach: Zeit, Aktion (`laden`/`entladen`), Endpunktname, Endpunkt-URL,
Modell, Dauer, Ergebnis. Fehlschläge stehen als `fehler: …` darin – genau sie
beantworten später die Frage, warum ein 200 ankam und trotzdem nichts im
Speicher lag. Die Zugriffszeilen in `ollamaskope.log` sagen das nicht.

Die Aktionsknöpfe jeder Zeile stehen in der **ersten Spalte links**, vor dem
Modellnamen – bei schmalem Fenster bleiben sie sichtbar, ohne seitlich zu
scrollen. Die Modelfile-Karte klappt über ihre Überschrift auf und zu
(„▾ einklappen“ / „▸ ausklappen“); ein Klick auf „Modelfile“ in der Liste klappt
sie auf.

Beim Modelfile ersetzt das Werkzeug Blob-Pfade:

```text
FROM /usr/share/ollama/.ollama/models/blobs/sha256-…   ← so antwortet /api/show
FROM qwen-test:7b                                      ← so steht es im Editor
```

Für die Abhängigkeiten zählt dagegen **nicht** der Kommentar, sondern
`details.parent_model`: der `# FROM`-Hinweis nennt immer das Modell selbst
(„so baust du eine Kopie“). `GET /api/abhaengigkeiten?endpunkt=…&modell=…`
fragt `/api/show` für alle Modelle des Endpunkts parallel ab und antwortet mit
`baut_auf`, `darauf_bauen`, `geschwister` und `basis` (`modell`, `extern`,
`datei` oder `registry`). Das Ergebnis wird 120 s gehalten und nach Erzeugen
oder Löschen verworfen.

Ollama selbst schreibt den Hinweis `# FROM <name>` mit; er wird bevorzugt,
danach `details.parent_model`, zuletzt der Modellname. Ein zweites `FROM`
(Projektor) wird entfernt und als Hinweis angezeigt – `/api/create` nimmt nur
ein `FROM`.

## Modelle ausrollen

Ein Modell auf einem weiteren Endpunkt bereitstellen: Modell öffnen, „⇄ Ausrollen“,
Ziel und Namen wählen. Was dabei passiert, hängt davon ab, worauf das Modell
beruht – `details.parent_model` entscheidet (der `# FROM`-Kommentar nennt
immer das Modell selbst und taugt nicht):

| Fall | `parent_model` | Was das Werkzeug tut |
|---|---|---|
| aus der Registry geladen | leer | zieht dasselbe Modell auf dem Ziel (`/api/pull`) – das ergibt dieselben Gewichte. Anderer Zielname: danach `/api/copy` |
| aus einem anderen Modell gebaut | Modellname | `/api/create` mit `FROM <Elternteil>` plus Parameter, Template, System – die Gewichte kommen von der Basis, die auf dem Ziel liegen muss (Häkchen „Basis bei Bedarf ziehen“ lädt sie vorher) |
| aus einer GGUF-Datei gebaut | Dateiname | gesperrt, solange das Feature `gguf` aus ist (Standard). Freigeschaltet: `/api/create` aus einer GGUF, die **auf dem Ziel** liegt – kopiert wird nichts |

Ein Ausrollen überschreibt nie: ist der Zielname dort belegt, bricht das Werkzeug
mit einem Hinweis ab. Am 16.11.2026 an echten Endpunkten geprüft: auf ollama-3 baut
`codehamr-agent:latest` auf `Julioa/Qwen3.8-27B-UD-Q3_K_XL` auf (ausrollbar,
wo diese Basis liegt), `bonsai-2:27b` trägt `bonsai-2:27b-q2_0` als Elternteil,
und `qwen3.5:9b` hat gar keinen – das wird gezogen, nicht neu gebaut.

Bei einem Modell ohne Elternteil braucht das Ausrollen **keinen Zugriff auf die
Dateien der Quelle**: das Ziel zieht dasselbe Modell selbst aus der Registry und
bekommt damit dieselben Gewichte – vollständig, ohne SSH, ohne Blob-Kopie.

### GGUF-Modelle ausrollen (Feature, nicht Normalbetrieb)

Ist ein Modell aus einer GGUF-Datei gebaut, liegen seine Gewichte nur als Datei
vor – die API liefert sie nicht. Dieser Fall ist selten und deshalb
**standardmäßig gesperrt**; freigeschaltet wird er bewusst in der Konfiguration:

```json
{"gguf": true}
```

oder in `ollamaskope.conf`:

```text
gguf = ja
```

Dann baut das Werkzeug das Modell auf dem Ziel per `/api/create` aus einem
GGUF-Pfad, der **dort schon liegt** – kopiert wird nichts. Liegt die Datei auf
dem Ziel woanders, im Dialog unter „GGUF-Pfad auf dem Ziel“ eintragen. Fehlt sie
dort, antwortet Ollama mit seinem Fehler und das Werkzeug reicht ihn durch.

Gewichte wandern nie zwischen zwei Hosts: Ollama hat keinen Weg, Blobs
auszuliefern. Ohne Dateizugriff (SSH/scp, geteiltes Verzeichnis) lässt sich ein
aus einer GGUF-Datei gebautes Modell gar nicht bewegen.

## Modelle importieren

Der Reiter **Importieren** nimmt einen Modellnamen, wie er in der
[Modellliste von ollama.com](https://ollama.com/library) steht – etwa
`flint-1.1:latest` – und zieht ihn mit `/api/pull` auf den gewählten Endpunkt.
Der Aufruf blockiert nicht: `POST /api/importieren` startet einen
Hintergrund-Thread und antwortet sofort mit `202` und einem Auftrag;
`GET /api/importieren` liefert den Stand (Zustand, Statuszeile, Prozent,
geladene und gesamte Bytes). Die Oberfläche fragt ihn alle zwei Sekunden ab.

Der Import läuft weiter, wenn der Reiter gewechselt oder die Seite geschlossen
wird – der Thread gehört dem Dienst. Nur Endpunkte mit `"schreiben": true`
nehmen einen Import an. Derselbe Name auf demselben Endpunkt wird nicht doppelt
gestartet: solange ein Auftrag läuft, kommt er zurück.

Abgelegte Aufträge verschwinden nach 12 Stunden, spätestens ab 20 Einträgen.
Ein hängender Pull endet nach einer Stunde mit Fehler.

Jeder laufende Auftrag hat einen **Abbrechen**-Knopf. Er meldet
`POST /api/importieren/abbrechen` mit der Auftragsnummer; der Dienst trennt
die Verbindung zu Ollama, und der Auftrag verschwindet aus der Liste, sobald
der Pull wirklich steht – aufgeräumt statt als Zeile stehen gelassen. Bereits
beendete Aufträge bleiben unberührt – ein zweiter Aufruf ändert nichts.

## Chat

Der Reiter **Chat** schickt den Verlauf an `/api/chat` des oben gewählten
Endpunkts. Der Dienst reicht Ollamas NDJSON-Zeilen einzeln durch, sobald sie
kommen (`Content-Type: application/x-ndjson`); die Oberfläche hängt jedes
Textstück an die Antwort und scrollt mit. Bis die erste Zeile da ist, steht
„<Modell> antwortet …“ über dem Eingabefeld.

Der Chat blockiert nichts. Der Dienst ist threaded: eine lange Antwort belegt
nur ihren eigenen Thread, Modelle, Importe und Endpunkte bleiben erreichbar,
und der Browser wartet asynchron weiter.

Der Verlauf liegt im Browser (nicht auf dem Server), je Endpunkt getrennt unter
`ollamaskope-chat-verlauf` im `localStorage`, und übersteht ein Neuladen der
Seite. Wechselt man oben den Endpunkt, wird die Modellliste neu gefüllt, der
Chat dieses Endpunkts wieder aufgenommen (mit dem dort zuletzt gewählten
Modell) und eine noch laufende Antwort des alten Endpunkts beendet. „Neuer
Chat“ leert den Verlauf des aktuellen Endpunkts; die anderen bleiben liegen.
„Stoppen“ beendet den Strom vorzeitig.

Geprüft wird vor dem Strom: Modellname, Rollen (`user`, `assistant`, `system`),
höchstens 100 Nachrichten und 32.000 Zeichen je Nachricht. Fehler des
Endpunkts können nach den Kopfzeilen nicht mehr als HTTP-Fehler kommen – sie
reisen als `{"error": "…"}` in der letzten Zeile mit.

## Konfiguration (`config.json`)

```json
{
  "bind": "127.0.0.1",
  "port": 8090,
  "timeout": 25,
  "endpunkte": [
    {"id": "ollama-1", "name": "ollama-1 (10.0.0.24)",
     "url": "http://10.0.0.24:11434", "schreiben": true}
  ]
}
```

* `schreiben: false` sperrt Erzeugen und Löschen für diesen Endpunkt; die
  Oberfläche deaktiviert die Knöpfe, der Server antwortet mit 403.
* Voreingestellt schreibgeschützt: **ollama-2** (dort bleibt ein Modell dauerhaft
  geladen, Löschen würde dort laufende Arbeit brechen) und **ollama-3** (dort laufen
  laufende Experimente).
* `bind: 0.0.0.0` nur bewusst setzen: es gibt **keine Anmeldung**.
* `"gguf": true` schaltet das Ausrollen aus GGUF-Dateien frei – Vorgabe ist
  aus, weil das ein Sonderfall ist und keine Grundeinstellung (siehe unten).

## Einfache Konfiguration (`ollamaskope.conf`)

Wer keine JSON-Datei pflegen will, legt daneben eine zeilenweise Datei an –
`ollamaskope.conf` oder `ollamaskope.env`, gleicher Aufbau:

```text
# Kommentar, Leerzeilen zählen nicht
bind = 0.0.0.0
port = 8090
timeout = 25

# name | url | rechte      (rechte: schreiben oder lesen)
endpunkt = ollama-1 | http://10.0.0.24:11434 | schreiben
endpunkt = ollama-2    | http://10.0.0.81:11434 | lesen
endpunkt = http://10.0.0.79:11434        # Name kommt aus der Adresse
```

* `=` oder `:` trennen Schlüssel und Wert; `OLLAMASKOPE_BIND=…` wird ebenso
  verstanden. Unbekannte Schlüssel sind ein Fehler **mit Zeilennummer** – nichts
  wird stillschweigend ignoriert.
* Reihenfolge der Suche: `--einfach PFAD`, dann `$OLLAMASKOPE_EINFACH`, sonst
  `ollamaskope.conf` bzw. `ollamaskope.env` neben `config.json`.
* **Diese Datei hat Vorrang.** Ihre Werte überschreiben `bind`, `port` und
  `timeout`; ihre Endpunkte stehen vorn. Endpunkte aus `config.json` kommen
  hinzu, solange ihre URL nicht schon in der einfachen Datei steht.
* Endpunkte aus der Datei sind im Web-Dialog mit „aus ollamaskope.conf“
  markiert und dort **nicht** entfernbar – sie gehören in die Datei. Neue
  Endpunkte aus dem Web landen weiterhin in `config.json`; beim Speichern
  werden die Datei-Endpunkte nicht hineingeschrieben (keine Doppelung).
* Prüfen ohne Start: `python3 ollamaskope.py --pruefen` (zeigt Quelle, Bind,
  Port und jeden Endpunkt mit Rechten; Exit 3 bei Fehler).

## Warum das Modelfile zerlegt wird

Ollama 0.40.14 nimmt das früher übliche Feld `modelfile` nicht mehr an. Probe
vom 16.11.2026 gegen `10.0.0.24` – alle drei Varianten antworten:

```json
{"error":"neither 'from' or 'files' was specified"}
```

Deshalb zerlegt `ollamaskope.py` den Text selbst und sendet `model`, `from`,
`parameters`, `system`, `template`, `license`, `renderer`, `parser` und
`adapters`. Unbekannte Anweisungen (z. B. `MESSAGE`) werden **nicht**
stillschweigend verworfen, sondern als Fehler gemeldet.

## Grenzen

* `FROM` muss ein Modell (oder eine Datei) sein, das auf dem Zielserver liegt.
  Ein neues Modell mit denselben Gewichten entsteht über `FROM <vorhandenes
  Modell>`; heruntergeladen wird nichts. Beim Ausrollen wird deshalb nur das
  Rezept übertragen, nie ein Blob.
* Kein Anlegen per Upload einer lokalen GGUF-Datei.
* Keine Anmeldung, keine Benutzerverwaltung. Schreibende Wege verlangen den
  Kopf `X-Anfrage: ollamaskope` (Schutz gegen fremde Formularseiten), das ist
  kein Ersatz für eine Anmeldung.
* `renderer`/`parser` werden mitgesendet; ob eine Ollama-Version sie beim
  Erzeugen beachtet, ist nicht geprüft.

## Tests

Die Schreibwege werden gegen `tests/fake-ollama.py` geprüft – ein
Ollama-Ersatz, der wie 0.40.14 das rohe `modelfile`-Feld ablehnt:

```bash
cd ~/ollamaskope
python3 -m unittest discover -s tests -v
```

Zurzeit sind es 48 Tests.

## Lizenz

Copyright (C) 2026 Olav Surawski (o-valo).

AGPL-3.0-or-later — siehe LICENSE.
Powered by AI

Dieses Projekt wurde mit Unterstützung KI-gestützter Werkzeuge für die Codeänderungen und die Dokumentation entwickelt. Der Code, die Tests und die Architekturentscheidungen stammen von einer menschlich verantwortlichen Person; für verbleibende Fehler ist entsprechend das Projekt verantwortlich.

Die eingesetzten Modelle werden nicht namentlich genannt. Die verwendeten Werkzeuge haben keinen Einfluss auf die Lizenz: Das Projekt steht weiterhin unter AGPL-3.0-or-later (siehe Lizenz).

## Bildschirmfoto

<p align="center">
  <img src="screen.jpg" alt="Ollamaskope – Modelliste eines Ollama-Endpunkts im Browser" width="100%">
</p>
