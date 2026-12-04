"use strict";

// ---------------------------------------------------------------------------
// Sprache und Design
// ---------------------------------------------------------------------------
// Deutsch ist die Quelle; jeder sichtbare Text steht unter einem Schlüssel.
// Neue Texte also immer in beide Tabellen unten – und im HTML als data-i18n.
const TEXTE = {
  de: {
    "kopf.unter": "Das Fernrohr für Ollama: Modelle ansehen, Modelfile bauen, laden, erzeugen und löschen.",
    "kopf.endpunkt": "Endpunkt",
    "kopf.endpunktNeu": "＋ Endpunkt",
    "kopf.aktualisieren": "Aktualisieren",
    "schalter.schreibfenster": "Umschalten: Lesen oder Schreiben (Schreiben gilt 5 Minuten)",
    "schreibfenster.lesen": "Lesen",
    "schreibfenster.rest": "Schreiben {0}",
    "schreibfenster.an": "Schreiben ist 5 Minuten frei.",
    "schreibfenster.aus": "Wieder auf Lesen gestellt.",
    "schreibfenster.zu": "Schreibfenster ist zu – oben auf „Schreiben“ stellen.",
    "schreibfenster.fehler": "Schalter nicht erreichbar: {0}",
    "schalter.sprache": "Sprache umschalten: Deutsch / English",
    "schalter.hell": "Helles Design einschalten",
    "schalter.dunkel": "Dunkles Design einschalten",
    "karte.ausklappen": "▸ ausklappen",
    "karte.einklappen": "▾ einklappen",
    "modelle.titel": "Modelle",
    "modelle.aktionen": "Aktionen",
    "modelle.filter": "filtern …",
    "spalte.modell": "Modell",
    "spalte.modellTitel": "Alphabetisch sortieren",
    "spalte.groesse": "Größe",
    "spalte.groesseTitel": "Nach Größe sortieren",
    "spalte.familie": "Familie",
    "spalte.familieTitel": "Nach Familie sortieren",
    "spalte.parameter": "Parameter",
    "spalte.parameterTitel": "Nach Parameterzahl sortieren",
    "spalte.quant": "Quant",
    "spalte.quantTitel": "Nach Quantisierung sortieren",
    "spalte.geaendert": "geändert",
    "spalte.geaendertTitel": "Nach Änderungsdatum sortieren",
    "modelfile.titel": "Modelfile",
    "modelfile.ausrollen": "⇄ Ausrollen",
    "modelfile.loeschen": "🗑 Löschen",
    "modelfile.kopieren": "Kopieren",
    "modelfile.datei": "Als Datei",
    "modelfile.hinweisLeer": "Bei einem Modell auf „Modelfile“ klicken, um es hier zu bearbeiten.",
    "modelfile.platzhalter": 'FROM qwen3.5:9b\nPARAMETER num_ctx 32768\nSYSTEM """Du bist …"""',
    "modelfile.neuerName": "Neuer Modellname",
    "modelfile.namePlatzhalter": "mein-modell:latest",
    "modelfile.erzeugen": "Modell erzeugen",
    "modelfile.schreibHinweis": 'Dieser Endpunkt ist schreibgeschützt. Erzeugen und Löschen sind gesperrt – in <code>config.json</code> beim Endpunkt <code>"schreiben": true</code> setzen.',
    "ep.titel": "Endpunkte",
    "ep.hinweis": "Wird in config.json gespeichert und gilt sofort.",
    "ep.neu": "Neuen Endpunkt eintragen",
    "ep.name": "Name",
    "ep.namePlatzhalter": "z. B. werkstatt",
    "ep.url": "URL",
    "ep.urlPlatzhalter": "http://10.0.0.50:11434",
    "ep.schreiben": "Erzeugen und Löschen auf diesem Endpunkt erlauben",
    "ep.schliessen": "Schließen",
    "ep.eintragen": "Eintragen",
    "ep.abbrechen": "Abbrechen",
    "ep.wegTitel": "Endpunkt entfernen?",
    "ep.wegText": "wird aus der Liste und aus config.json entfernt. Modelle auf dem Endpunkt bleiben unberührt.",
    "ep.wegJa": "Ja, entfernen",
    "ep.ausConf": "aus ollamaskope.conf",
    "ep.entfernen": "Entfernen",
    "ep.nurLesen": " · nur lesen",
    "ep.hinweisConf": "Endpunkte aus ollamaskope.conf stehen fest – dort bearbeiten. Neue landen in config.json.",
    "ep.nameUrlFehlt": "Name und URL angeben.",
    "ep.eingetragen": "{0} eingetragen (Ollama {1}).",
    "ep.entfernt": "Endpunkt entfernt.",
    "abh.titel": "Abhängigkeiten",
    "abh.status": "prüfe die Modelfiles …",
    "abh.loeschen": "Dieses Modell löschen",
    "abh.schliessen": "Schließen",
    "abh.pruefe": "prüfe die Modelfiles aller Modelle …",
    "abh.bautAuf": "baut auf",
    "abh.darauf": "darauf bauen auf",
    "abh.geschwister": "Geschwister (gleiche Basis)",
    "abh.keinElternteil": "Kein Elternteil eingetragen.",
    "abh.keinKind": "Kein anderes Modell baut darauf auf.",
    "abh.keine": "Keine.",
    "abh.ausDatei": 'Gebaut aus einer Datei: <code>{0}</code> – kein Modell auf diesem Endpunkt.',
    "abh.ausRegistry": "Aus der Registry geladen – kein Elternteil eingetragen.",
    "abh.geprueft": "{0} Modelle geprüft ({1})",
    "abh.zwischen": "zwischengespeichert",
    "abh.jetzt": "gerade eben",
    "abh.ohneAntwort": " · {0} ohne Antwort",
    "abh.nichtLadbar": "Nicht ladbar: {0}",
    "abh.nichtDa": "nicht auf diesem Endpunkt",
    "loeschen.titel": "Modell wirklich löschen?",
    "loeschen.text1": "Das Modell",
    "loeschen.text2": "wird mit seinen Dateien vom Endpunkt entfernt. Das lässt sich nicht rückgängig machen.",
    "loeschen.abbrechen": "Abbrechen",
    "loeschen.ja": "Löschen bestätigen",
    "loeschen.wahl": "Nichts passiert, bis du unten „Abbrechen“ oder „Löschen bestätigen“ wählst. Die Eingabetaste löst nichts aus.",
    "loeschen.ok": "{0} gelöscht.",
    "ausroll.titel": "Modell ausrollen",
    "ausroll.von": "von",
    "ausroll.hinweis": "Übertragen wird das Rezept – Basis, Parameter, Template und Systemtext. Die Gewichte bleiben, wo sie sind: die Basis muss auf dem Ziel liegen.",
    "ausroll.ziel": "Ziel-Endpunkt",
    "ausroll.name": "Name auf dem Ziel",
    "ausroll.basis": "Fehlende Basis dort ziehen (lädt sie aus der Registry, kann mehrere GB sein)",
    "ausroll.datei": "GGUF-Pfad auf dem Ziel",
    "ausroll.dateiOptional": "(nur GGUF-Modelle, optional)",
    "ausroll.dateiPlatzhalter": "leer lassen, wenn die Datei dort gleich heißt",
    "ausroll.abbrechen": "Abbrechen",
    "ausroll.ja": "Ausrollen",
    "ausroll.keinZiel": "Kein anderer Endpunkt mit Schreibrecht eingetragen.",
    "ausroll.nameFehlt": "Bitte einen Namen für das Ziel angeben.",
    "ausroll.laeuft": "Ausrollen: {0} von {1} nach {2} als {3} …",
    "ausroll.ok": "{0} liegt jetzt auf {1}.",
    "status.laedt": "lädt …",
    "status.erreichbar": "erreichbar · Ollama {0} · {1} Modelle",
    "status.fehler": "nicht erreichbar",
    "liste.keinTreffer": "Kein Modell passt zum Filter.",
    "liste.leer": "Dieser Endpunkt meldet keine Modelle.",
    "aktion.laden": "Laden",
    "aktion.entladen": "Entladen",
    "aktion.ladenTitel": "In den Speicher laden (30 Minuten)",
    "aktion.entladenTitel": "Aus dem Speicher nehmen",
    "aktion.entladenLeer": "Liegt nicht im Speicher – nichts zu entladen",
    "aktion.geladen": "geladen",
    "aktion.abhTitel": "Abhängigkeiten anzeigen",
    "schreib.hinweis": 'Nur lesen: dieser Endpunkt steht in config.json auf "schreiben": false – Erzeugen und Löschen sind gesperrt.',
    "titel.loeschen": "Modell löschen",
    "titel.gesperrt": "Endpunkt ist schreibgeschützt (config.json: schreiben=false)",
    "titel.ausrollen": "Dieses Modell auf einem anderen Endpunkt nachbauen",
    "titel.ausrollenKeinZiel": "Kein anderer Endpunkt mit Schreibrecht eingetragen",
    "toast.laedt": "{0} wird geladen …",
    "toast.entlaedt": "{0} wird entladen …",
    "toast.geladen": "{0} ist geladen (30 Minuten).",
    "toast.entladen": "{0} entladen.",
    "mf.laedt": "lade Modelfile …",
    "mf.hinweis": "Bearbeiten und mit neuem Namen erzeugen. FROM zeigt auf ein Modell, das auf dem Endpunkt liegt.",
    "mf.fehler": "Modelfile nicht ladbar: {0}",
    "erz.gesperrt": "Dieser Endpunkt ist schreibgeschützt.",
    "erz.nameFehlt": "Bitte einen Modellnamen angeben.",
    "erz.leer": "Das Modelfile ist leer.",
    "erz.laeuft": "Erzeuge {0} auf {1} …",
    "erz.fertig": "fertig",
    "erz.ok": "Modell {0} erzeugt.",
    "erz.ohneErfolg": "Ohne Erfolgsmeldung beendet – Log prüfen.",
    "erz.fehler": "Fehler: {0}",
    "erz.hinweis": "Hinweis: {0}",
    "kopie.ok": "Modelfile kopiert.",
    "kopie.fehler": "Kopieren nicht möglich – Text markieren und selbst kopieren.",
    "reiter.modelle": "Modelle",
    "reiter.import": "Importieren",
    "import.titel": "Modell importieren",
    "import.hinweis": 'Namen aus der <a href="https://ollama.com/library" target="_blank" rel="noopener">Modellliste von ollama.com</a> übernehmen, z. B. <code>flint-1.1:latest</code>. Der Import läuft auf dem Endpunkt weiter – auch wenn der Reiter geschlossen oder ein anderes Modell angesehen wird.',
    "import.name": "Modellname",
    "import.namePlatzhalter": "flint-1.1:latest",
    "import.endpunkt": "Ziel-Endpunkt",
    "import.start": "Importieren",
    "import.nameFehlt": "Bitte einen Modellnamen angeben.",
    "import.zielFehlt": "Kein Endpunkt mit Schreibrecht eingetragen.",
    "import.gesperrt": "Dieser Endpunkt ist schreibgeschützt – Import gesperrt.",
    "import.gestartet": "{0} wird auf {1} importiert …",
    "import.laeuft": "läuft",
    "import.fertig": "fertig",
    "import.fehler": "Fehler",
    "import.leer": "Noch kein Import in dieser Sitzung.",
    "import.abgebrochen": "abgebrochen",
    "import.abbruchLaeuft": "wird abgebrochen",
    "import.abbrechen": "Abbrechen",
    "import.abbruchAngefordert": "Import von {0} wird abgebrochen …",
    "import.abbruchFertig": "{0} ist bereits fertig – nichts abzubrechen.",
    "reiter.chat": "Chat",
    "chat.titel": "Chat",
    "chat.hinweis": "Fragt das gewählte Modell auf dem oben eingestellten Endpunkt – nach einem Wechsel des Endpunkts wird die Modellliste neu gefüllt und der dortige Chat wieder aufgenommen. Der Verlauf liegt im Browser bei diesem Endpunkt und übersteht ein Neuladen; „Neuer Chat“ beginnt beim aktuellen Endpunkt von vorn.",
    "chat.modell": "Modell",
    "chat.modellFehlt": "Kein Modell auf diesem Endpunkt.",
    "chat.platzhalter": "Frage eingeben – Enter sendet, Shift+Enter macht eine neue Zeile",
    "chat.senden": "Senden",
    "chat.stoppen": "Stoppen",
    "chat.neu": "Neuer Chat",
    "chat.leer": "Noch keine Nachricht – einfach unten tippen.",
    "chat.denkt": "{0} antwortet …",
    "chat.gestoppt": "Antwort gestoppt.",
    "chat.du": "Du",
    "chat.keinEndpunkt": "Kein Endpunkt gewählt.",
    "start.fehler": "Endpunkte nicht ladbar: {0}",
  },
  en: {
    "kopf.unter": "The telescope for Ollama: browse models, build a Modelfile, load, create and delete.",
    "kopf.endpunkt": "Endpoint",
    "kopf.endpunktNeu": "＋ Endpoint",
    "kopf.aktualisieren": "Refresh",
    "schalter.schreibfenster": "Toggle: read or write (writing lasts 5 minutes)",
    "schreibfenster.lesen": "Read",
    "schreibfenster.rest": "Write {0}",
    "schreibfenster.an": "Writing is allowed for 5 minutes.",
    "schreibfenster.aus": "Back to read-only.",
    "schreibfenster.zu": "Write window is closed – switch to “Write” at the top.",
    "schreibfenster.fehler": "Switch unreachable: {0}",
    "schalter.sprache": "Switch language: German / English",
    "schalter.hell": "Switch to light theme",
    "schalter.dunkel": "Switch to dark theme",
    "karte.ausklappen": "▸ expand",
    "karte.einklappen": "▾ collapse",
    "modelle.titel": "Models",
    "modelle.aktionen": "Actions",
    "modelle.filter": "filter …",
    "spalte.modell": "Model",
    "spalte.modellTitel": "Sort alphabetically",
    "spalte.groesse": "Size",
    "spalte.groesseTitel": "Sort by size",
    "spalte.familie": "Family",
    "spalte.familieTitel": "Sort by family",
    "spalte.parameter": "Parameters",
    "spalte.parameterTitel": "Sort by parameter count",
    "spalte.quant": "Quant",
    "spalte.quantTitel": "Sort by quantisation",
    "spalte.geaendert": "changed",
    "spalte.geaendertTitel": "Sort by modification date",
    "modelfile.titel": "Modelfile",
    "modelfile.ausrollen": "⇄ Roll out",
    "modelfile.loeschen": "🗑 Delete",
    "modelfile.kopieren": "Copy",
    "modelfile.datei": "Save as file",
    "modelfile.hinweisLeer": "Click “Modelfile” on a model to edit it here.",
    "modelfile.platzhalter": 'FROM qwen3.5:9b\nPARAMETER num_ctx 32768\nSYSTEM """You are …"""',
    "modelfile.neuerName": "New model name",
    "modelfile.namePlatzhalter": "my-model:latest",
    "modelfile.erzeugen": "Create model",
    "modelfile.schreibHinweis": 'This endpoint is read-only. Creating and deleting are locked – set <code>"schreiben": true</code> for the endpoint in <code>config.json</code>.',
    "ep.titel": "Endpoints",
    "ep.hinweis": "Stored in config.json and effective immediately.",
    "ep.neu": "Add a new endpoint",
    "ep.name": "Name",
    "ep.namePlatzhalter": "e.g. workshop",
    "ep.url": "URL",
    "ep.urlPlatzhalter": "http://10.0.0.50:11434",
    "ep.schreiben": "Allow creating and deleting on this endpoint",
    "ep.schliessen": "Close",
    "ep.eintragen": "Add",
    "ep.abbrechen": "Cancel",
    "ep.wegTitel": "Remove endpoint?",
    "ep.wegText": "is removed from the list and from config.json. Models on the endpoint stay untouched.",
    "ep.wegJa": "Yes, remove",
    "ep.ausConf": "from ollamaskope.conf",
    "ep.entfernen": "Remove",
    "ep.nurLesen": " · read only",
    "ep.hinweisConf": "Endpoints from ollamaskope.conf are fixed – edit them there. New ones go to config.json.",
    "ep.nameUrlFehlt": "Please give a name and a URL.",
    "ep.eingetragen": "{0} added (Ollama {1}).",
    "ep.entfernt": "Endpoint removed.",
    "abh.titel": "Dependencies",
    "abh.status": "checking the Modelfiles …",
    "abh.loeschen": "Delete this model",
    "abh.schliessen": "Close",
    "abh.pruefe": "checking the Modelfiles of all models …",
    "abh.bautAuf": "built on",
    "abh.darauf": "built upon by",
    "abh.geschwister": "Siblings (same base)",
    "abh.keinElternteil": "No parent recorded.",
    "abh.keinKind": "No other model is built on it.",
    "abh.keine": "None.",
    "abh.ausDatei": 'Built from a file: <code>{0}</code> – no model on this endpoint.',
    "abh.ausRegistry": "Pulled from the registry – no parent recorded.",
    "abh.geprueft": "{0} models checked ({1})",
    "abh.zwischen": "cached",
    "abh.jetzt": "just now",
    "abh.ohneAntwort": " · {0} without answer",
    "abh.nichtLadbar": "Cannot load: {0}",
    "abh.nichtDa": "not on this endpoint",
    "loeschen.titel": "Really delete this model?",
    "loeschen.text1": "The model",
    "loeschen.text2": "is removed from the endpoint together with its files. This cannot be undone.",
    "loeschen.abbrechen": "Cancel",
    "loeschen.ja": "Confirm delete",
    "loeschen.wahl": "Nothing happens until you choose “Cancel” or “Confirm delete” below. The Enter key does nothing.",
    "loeschen.ok": "{0} deleted.",
    "ausroll.titel": "Roll out model",
    "ausroll.von": "from",
    "ausroll.hinweis": "Only the recipe is transferred – base, parameters, template and system text. The weights stay where they are: the base must exist on the target.",
    "ausroll.ziel": "Target endpoint",
    "ausroll.name": "Name on the target",
    "ausroll.basis": "Pull the missing base there (downloads it from the registry, may be several GB)",
    "ausroll.datei": "GGUF path on the target",
    "ausroll.dateiOptional": "(GGUF models only, optional)",
    "ausroll.dateiPlatzhalter": "leave empty if the file has the same name there",
    "ausroll.abbrechen": "Cancel",
    "ausroll.ja": "Roll out",
    "ausroll.keinZiel": "No other endpoint with write access configured.",
    "ausroll.nameFehlt": "Please give a name for the target.",
    "ausroll.laeuft": "Rolling out: {0} from {1} to {2} as {3} …",
    "ausroll.ok": "{0} is now on {1}.",
    "status.laedt": "loading …",
    "status.erreichbar": "reachable · Ollama {0} · {1} models",
    "status.fehler": "not reachable",
    "liste.keinTreffer": "No model matches the filter.",
    "liste.leer": "This endpoint reports no models.",
    "aktion.laden": "Load",
    "aktion.entladen": "Unload",
    "aktion.ladenTitel": "Load into memory (30 minutes)",
    "aktion.entladenTitel": "Remove from memory",
    "aktion.entladenLeer": "Not in memory – nothing to unload",
    "aktion.geladen": "loaded",
    "aktion.abhTitel": "Show dependencies",
    "schreib.hinweis": 'Read only: this endpoint is set to "schreiben": false in config.json – creating and deleting are locked.',
    "titel.loeschen": "Delete model",
    "titel.gesperrt": "Endpoint is read-only (config.json: schreiben=false)",
    "titel.ausrollen": "Rebuild this model on another endpoint",
    "titel.ausrollenKeinZiel": "No other endpoint with write access configured",
    "toast.laedt": "{0} is loading …",
    "toast.entlaedt": "{0} is unloading …",
    "toast.geladen": "{0} is loaded (30 minutes).",
    "toast.entladen": "{0} unloaded.",
    "mf.laedt": "loading Modelfile …",
    "mf.hinweis": "Edit it and create a new model from it. FROM points to a model that exists on the endpoint.",
    "mf.fehler": "Cannot load Modelfile: {0}",
    "erz.gesperrt": "This endpoint is read-only.",
    "erz.nameFehlt": "Please give a model name.",
    "erz.leer": "The Modelfile is empty.",
    "erz.laeuft": "Creating {0} on {1} …",
    "erz.fertig": "done",
    "erz.ok": "Model {0} created.",
    "erz.ohneErfolg": "Finished without a success message – check the log.",
    "erz.fehler": "Error: {0}",
    "erz.hinweis": "Note: {0}",
    "kopie.ok": "Modelfile copied.",
    "kopie.fehler": "Copying failed – select the text and copy it yourself.",
    "reiter.modelle": "Models",
    "reiter.import": "Import",
    "import.titel": "Import a model",
    "import.hinweis": 'Take the name from the <a href="https://ollama.com/library" target="_blank" rel="noopener">ollama.com model library</a>, e.g. <code>flint-1.1:latest</code>. The import keeps running on the endpoint even if you close this tab or look at other models.',
    "import.name": "Model name",
    "import.namePlatzhalter": "flint-1.1:latest",
    "import.endpunkt": "Target endpoint",
    "import.start": "Import",
    "import.nameFehlt": "Please enter a model name.",
    "import.zielFehlt": "No endpoint with write access configured.",
    "import.gesperrt": "This endpoint is read-only – import locked.",
    "import.gestartet": "Importing {0} on {1} …",
    "import.laeuft": "running",
    "import.fertig": "done",
    "import.fehler": "failed",
    "import.leer": "No import yet in this session.",
    "import.abgebrochen": "cancelled",
    "import.abbruchLaeuft": "cancelling",
    "import.abbrechen": "Cancel",
    "import.abbruchAngefordert": "Cancelling import of {0} …",
    "import.abbruchFertig": "{0} has already finished – nothing to cancel.",
    "reiter.chat": "Chat",
    "chat.titel": "Chat",
    "chat.hinweis": "Asks the selected model on the endpoint chosen above – after switching the endpoint the model list is refilled and that endpoint's chat is resumed. The history is stored in your browser per endpoint and survives a reload; “New chat” starts over on the current endpoint.",
    "chat.modell": "Model",
    "chat.modellFehlt": "No model on this endpoint.",
    "chat.platzhalter": "Type a question – Enter sends, Shift+Enter starts a new line",
    "chat.senden": "Send",
    "chat.stoppen": "Stop",
    "chat.neu": "New chat",
    "chat.leer": "No message yet – just type below.",
    "chat.denkt": "{0} is answering …",
    "chat.gestoppt": "Answer stopped.",
    "chat.du": "You",
    "chat.keinEndpunkt": "No endpoint selected.",
    "start.fehler": "Cannot load endpoints: {0}",
  },
};

let sprache = "de";

function t(schluessel, ...werte) {
  const tabelle = TEXTE[sprache] || TEXTE.de;
  const text = tabelle[schluessel] ?? TEXTE.de[schluessel] ?? schluessel;
  if (!werte.length) return text;
  return text.replace(/\{(\d+)\}/g, (treffer, nummer) => werte[nummer] ?? treffer);
}

function spracheLaden() {
  const gespeichert = localStorage.getItem("ollamaskope-sprache");
  if (gespeichert === "de" || gespeichert === "en") {
    sprache = gespeichert;
    return;
  }
  sprache = (navigator.language || "de").toLowerCase().startsWith("de") ? "de" : "en";
}

function spracheAnwenden() {
  document.documentElement.lang = sprache;
  for (const knoten of document.querySelectorAll("[data-i18n]")) {
    knoten.textContent = t(knoten.dataset.i18n);
  }
  for (const knoten of document.querySelectorAll("[data-i18n-html]")) {
    knoten.innerHTML = t(knoten.dataset.i18nHtml);
  }
  for (const knoten of document.querySelectorAll("[data-i18n-placeholder]")) {
    knoten.setAttribute("placeholder", t(knoten.dataset.i18nPlaceholder));
  }
  for (const knoten of document.querySelectorAll("[data-i18n-title]")) {
    if (knoten.id !== "thema") knoten.setAttribute("title", t(knoten.dataset.i18nTitle));
  }
  for (const knoten of document.querySelectorAll("details.karte > summary")) {
    knoten.dataset.hinweis = t("karte.ausklappen");
    knoten.dataset.hinweisOffen = t("karte.einklappen");
  }
  const sprachKnopf = $("sprache");
  if (sprachKnopf) {
    sprachKnopf.textContent = sprache === "de" ? "EN" : "DE";
    sprachKnopf.title = t("schalter.sprache");
    sprachKnopf.setAttribute("aria-label", sprachKnopf.title);
  }
  themaAnwenden();
  $("modelfile-hinweis").textContent = zustand.modelfileModell
    ? t("mf.hinweis")
    : t("modelfile.hinweisLeer");
  if (zustand.endpunkte.length) {
    zeichnen();
    schreibrechteAnwenden();
    schreibfensterZeichnen();
  }
  importEndpunkteFuellen();
  importZeichnen();
  chatModelleFuellen();
  chatSendenKnoepfe();
  chatZeichnen();
  const dialog = $("endpunkt-dialog");
  if (dialog && dialog.open) epListeZeichnen();
}

function spracheUmschalten() {
  sprache = sprache === "de" ? "en" : "de";
  localStorage.setItem("ollamaskope-sprache", sprache);
  spracheAnwenden();
}

function themaLaden() {
  const gespeichert = localStorage.getItem("ollamaskope-thema");
  let thema = gespeichert;
  if (thema !== "hell" && thema !== "dunkel") {
    const hell =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    thema = hell ? "hell" : "dunkel";
  }
  document.documentElement.dataset.theme = thema;
  themaAnwenden();
}

function themaAnwenden() {
  const dunkel = document.documentElement.dataset.theme !== "hell";
  const knopf = $("thema");
  if (!knopf) return;
  knopf.textContent = dunkel ? "☀" : "☾";
  knopf.title = t(dunkel ? "schalter.hell" : "schalter.dunkel");
  knopf.setAttribute("aria-label", knopf.title);
}

function themaUmschalten() {
  const warHell = document.documentElement.dataset.theme === "hell";
  const thema = warHell ? "dunkel" : "hell";
  document.documentElement.dataset.theme = thema;
  localStorage.setItem("ollamaskope-thema", thema);
  themaAnwenden();
}

const $ = (id) => document.getElementById(id);

const zustand = {
  endpunkte: [],
  endpunkt: null,
  modelle: [],
  geladen: new Set(),
  modelfileModell: null,
  ausrollModell: null,
  loeschModell: null,
  abhModell: null,
  epWeg: null,
  sortierung: { feld: null, richtung: "auf" },
  schreibfenster: { an: false, rest: 0 },
  dokuHash: "",
};

// Laufende Nummer der Modellabfragen. Jede neue Ladung zählt hoch; Antworten
// einer älteren Anfrage werden verworfen. Nötig, weil ein Endpunktwechsel die
// vorige Anfrage nicht abbricht: kommt deren Antwort später, würde sie sonst
// die Liste des neuen Endpunkts überschreiben (oder per Fehler leeren).
let modellAnfrageNr = 0;

function esc(text) {
  return String(text ?? "").replace(/[&<>"']/g, (zeichen) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[zeichen]));
}

function groesse(bytes) {
  if (!bytes) return "–";
  const einheiten = ["B", "KB", "MB", "GB", "TB"];
  let wert = Number(bytes);
  let stufe = 0;
  while (wert >= 1024 && stufe < einheiten.length - 1) {
    wert /= 1024;
    stufe += 1;
  }
  return `${wert.toFixed(stufe > 1 && wert < 10 ? 1 : 0)} ${einheiten[stufe]}`;
}

function datum(iso) {
  if (!iso) return "–";
  const zeit = new Date(iso);
  if (Number.isNaN(zeit.getTime())) return "–";
  const ort = sprache === "de" ? "de-DE" : "en-US";
  return zeit.toLocaleString(ort, { dateStyle: "short", timeStyle: "short" });
}

let toastZeit = null;
function toast(text, art = "ok") {
  const feld = $("toast");
  feld.textContent = text;
  feld.className = `toast ${art}`;
  feld.hidden = false;
  clearTimeout(toastZeit);
  toastZeit = setTimeout(() => { feld.hidden = true; }, 5000);
}

async function anfrage(pfad, optionen = {}) {
  const antwort = await fetch(pfad, {
    ...optionen,
    headers: {
      "X-Anfrage": "ollamaskope",
      ...(zustand.dokuHash ? { "X-Gelesen": zustand.dokuHash } : {}),
      "Content-Type": "application/json",
      ...(optionen.headers || {}),
    },
  });
  const text = await antwort.text();
  let daten = {};
  if (text.trim()) {
    try {
      daten = JSON.parse(text);
    } catch {
      daten = { fehler: text.trim() };
    }
  }
  if (!antwort.ok) throw new Error(daten.fehler || `HTTP ${antwort.status}`);
  return daten;
}

function aktuellerEndpunkt() {
  return zustand.endpunkte.find((ep) => ep.id === zustand.endpunkt) || null;
}

function schreibbar() {
  const ep = aktuellerEndpunkt();
  return Boolean(ep && ep.schreiben && zustand.schreibfenster.an);
}

// Schreibfenster (oben der Schalter): grün = nur lesen, rot = schreiben.
// Der Server schließt es nach fünf Minuten von selbst; der Browser zählt nur
// mit und fragt danach nach dem echten Stand.
function schreibfensterZeichnen() {
  const knopf = $("schreibschalter");
  if (!knopf) return;
  const an = zustand.schreibfenster.an;
  knopf.classList.toggle("lesen", !an);
  knopf.classList.toggle("schreiben", an);
  knopf.setAttribute("aria-pressed", an ? "true" : "false");
  knopf.title = t("schalter.schreibfenster");
  const text = $("schreibschalter-text");
  if (!text) return;
  if (!an) {
    text.textContent = t("schreibfenster.lesen");
    return;
  }
  const minuten = Math.floor(zustand.schreibfenster.rest / 60);
  const sekunden = String(zustand.schreibfenster.rest % 60).padStart(2, "0");
  text.textContent = t("schreibfenster.rest", `${minuten}:${sekunden}`);
}

// Die Bedienung muss im Kontext gewesen sein, bevor geschrieben wird: der
// Server nimmt Schreibzugriffe nur mit dem Fingerabdruck der README an.
// Beim Laden der Seite wird sie abgerufen; ohne Hash bleibt Schreiben zu.
async function handbuchHolen() {
  try {
    const daten = await anfrage("/api/handbuch");
    zustand.dokuHash = String(daten.hash || "");
  } catch {
    /* Ohne Hash bleibt Schreiben gesperrt – der Server sagt es dann. */
  }
}

function schreibrechteErneuern() {
  schreibfensterZeichnen();
  schreibrechteAnwenden();
  importRechteAnwenden();
}

async function schreibfensterHolen() {
  try {
    const daten = await anfrage("/api/schreibfenster");
    zustand.schreibfenster = {
      an: Boolean(daten.an),
      rest: Number(daten.rest) || 0,
    };
  } catch {
    /* Der Schalter ist Beiwerk – ein Fehler hier blockiert die Seite nicht. */
  }
  schreibrechteErneuern();
}

async function schreibfensterUmschalten() {
  const an = !zustand.schreibfenster.an;
  try {
    const daten = await anfrage("/api/schreibfenster", {
      method: "POST",
      body: JSON.stringify({ an }),
    });
    zustand.schreibfenster = {
      an: Boolean(daten.an),
      rest: Number(daten.rest) || 0,
    };
    toast(t(an ? "schreibfenster.an" : "schreibfenster.aus"));
  } catch (fehler) {
    toast(t("schreibfenster.fehler", fehler.message || fehler), "fehler");
  }
  schreibrechteErneuern();
}

function schreibfensterTicken() {
  if (!zustand.schreibfenster.an) return;
  zustand.schreibfenster.rest = Math.max(0, zustand.schreibfenster.rest - 1);
  if (zustand.schreibfenster.rest === 0) {
    // Zeit abgelaufen: der Server hat längst zugemacht, hier nur nachziehen.
    schreibfensterHolen();
    return;
  }
  schreibfensterZeichnen();
}

async function endpunkteLaden(bevorzugt = null) {
  const daten = await anfrage("/api/endpunkte");
  zustand.endpunkte = daten.endpunkte || [];
  const auswahl = $("endpunkt");
  auswahl.innerHTML = "";
  for (const ep of zustand.endpunkte) {
    const option = document.createElement("option");
    option.value = ep.id;
    option.textContent = ep.name + (ep.schreiben ? "" : t("ep.nurLesen"));
    auswahl.append(option);
  }
  const gemerkt = bevorzugt || localStorage.getItem("ollamaskope-endpunkt");
  zustand.endpunkt = zustand.endpunkte.some((ep) => ep.id === gemerkt)
    ? gemerkt
    : (zustand.endpunkte[0]?.id ?? null);
  auswahl.value = zustand.endpunkt || "";
  if (zustand.endpunkt) localStorage.setItem("ollamaskope-endpunkt", zustand.endpunkt);
}

function epListeZeichnen() {
  const liste = $("endpunkt-liste");
  liste.innerHTML = "";
  let ausDatei = 0;
  for (const ep of zustand.endpunkte) {
    const ausConf = ep.quelle === "conf";
    if (ausConf) ausDatei += 1;
    const punkt = document.createElement("li");
    punkt.className = "ep-eintrag";
    punkt.innerHTML = `
      <span><code>${esc(ep.name)}</code><span class="abh-meta">${esc(ep.url)}</span>${
        ausConf ? `<span class="abh-meta">${esc(t("ep.ausConf"))}</span>` : ""
      }</span>
      ${
        ausConf
          ? ""
          : `<button class="knopf klein gefahr-leise" type="button"
        data-ep-weg="${esc(ep.id)}" data-ep-name="${esc(ep.name)}">${esc(t("ep.entfernen"))}</button>`
      }`;
    liste.append(punkt);
  }
  const hinweis = $("ep-hinweis");
  if (hinweis) {
    hinweis.textContent = ausDatei ? t("ep.hinweisConf") : t("ep.hinweis");
  }
}

function endpunktDialogOeffnen() {
  epListeZeichnen();
  $("ep-fehler").hidden = true;
  $("ep-name").value = "";
  $("ep-url").value = "";
  $("ep-schreiben").checked = false;
  $("endpunkt-dialog").showModal();
  $("ep-name").focus();
}

async function endpunktHinzufuegen() {
  const name = $("ep-name").value.trim();
  const url = $("ep-url").value.trim();
  const schreiben = $("ep-schreiben").checked;
  const fehler = $("ep-fehler");
  fehler.hidden = true;
  if (!name || !url) {
    fehler.textContent = t("ep.nameUrlFehlt");
    fehler.hidden = false;
    return;
  }
  $("ep-hinzufuegen").disabled = true;
  try {
    const daten = await anfrage("/api/endpunkte", {
      method: "POST",
      body: JSON.stringify({ name, url, schreiben }),
    });
    $("endpunkt-dialog").close();
    toast(t("ep.eingetragen", daten.endpunkt.name, daten.version || "?"));
    await endpunkteLaden(daten.endpunkt.id);
    await modelleLaden();
  } catch (ausnahme) {
    fehler.textContent = String(ausnahme.message || ausnahme);
    fehler.hidden = false;
  } finally {
    $("ep-hinzufuegen").disabled = false;
  }
}

function endpunktEntfernenFragen(id, name) {
  zustand.epWeg = id;
  $("ep-weg-name").textContent = name;
  $("ep-weg-fehler").hidden = true;
  $("ep-weg-dialog").showModal();
}

async function endpunktEntfernen() {
  const id = zustand.epWeg;
  if (!id) return;
  $("ep-weg-ja").disabled = true;
  try {
    await anfrage("/api/endpunkte/entfernen", {
      method: "POST",
      body: JSON.stringify({ id }),
    });
    $("ep-weg-dialog").close();
    $("endpunkt-dialog").close();
    toast(t("ep.entfernt"));
    await endpunkteLaden();
    await modelleLaden();
  } catch (ausnahme) {
    const fehler = $("ep-weg-fehler");
    fehler.textContent = String(ausnahme.message || ausnahme);
    fehler.hidden = false;
  } finally {
    $("ep-weg-ja").disabled = false;
  }
}

// ---------------------------------------------------------------------------
// Reiter
// ---------------------------------------------------------------------------
const REITER = ["modelle", "import", "chat"];
let aktiverReiter = "modelle";

function reiterWechseln(name) {
  if (!REITER.includes(name)) name = "modelle";
  aktiverReiter = name;
  for (const knopf of document.querySelectorAll(".reiter-knopf")) {
    const aktiv = knopf.dataset.reiter === name;
    knopf.classList.toggle("aktiv", aktiv);
    knopf.setAttribute("aria-selected", aktiv ? "true" : "false");
    knopf.tabIndex = aktiv ? 0 : -1;
  }
  for (const inhalt of document.querySelectorAll(".reiter-inhalt")) {
    inhalt.hidden = inhalt.id !== `reiter-${name}`;
  }
  if (name === "import") importeLaden();
  if (name === "chat") {
    chatModelleFuellen();
    chatZeichnen();
  }
}

// ---------------------------------------------------------------------------
// Import (Pull) — läuft auf dem Server, hier nur anstoßen und ablesen
// ---------------------------------------------------------------------------
const importZustand = { liste: [] };

function importEndpunkteFuellen() {
  const auswahl = $("import-endpunkt");
  if (!auswahl) return;
  auswahl.innerHTML = "";
  for (const ep of zustand.endpunkte) {
    const option = document.createElement("option");
    option.value = ep.id;
    option.textContent = ep.name + (ep.schreiben ? "" : t("ep.nurLesen"));
    auswahl.append(option);
  }
  const vorher = auswahl.dataset.gewaehlt || "";
  const gemerkt = zustand.endpunkte.some((ep) => ep.id === vorher)
    ? vorher
    : zustand.endpunkt && zustand.endpunkte.some((ep) => ep.id === zustand.endpunkt)
      ? zustand.endpunkt
      : (zustand.endpunkte[0]?.id ?? "");
  auswahl.value = gemerkt;
  auswahl.dataset.gewaehlt = gemerkt;
  importRechteAnwenden();
}

function importRechteAnwenden() {
  const knopf = $("import-start");
  if (!knopf) return;
  const ep = zustand.endpunkte.find((eintrag) => eintrag.id === $("import-endpunkt").value);
  const nurLesen = !ep || !ep.schreiben;
  const gesperrt = nurLesen || !zustand.schreibfenster.an;
  knopf.disabled = gesperrt;
  knopf.title = nurLesen
    ? t("import.gesperrt")
    : (gesperrt ? t("schreibfenster.zu") : "");
  $("import-gesperrt").hidden = !nurLesen;
}

function importZeichnen() {
  const liste = $("import-liste");
  if (!liste) return;
  liste.innerHTML = "";
  if (!importZustand.liste.length) {
    const leer = document.createElement("li");
    leer.className = "import-leer";
    leer.textContent = t("import.leer");
    liste.append(leer);
    return;
  }
  for (const auftrag of importZustand.liste) {
    const prozent = Number.isFinite(auftrag.prozent) ? auftrag.prozent : null;
    const zustandText = auftrag.zustand === "laeuft"
      ? t("import.laeuft")
      : auftrag.zustand === "abbruch"
        ? t("import.abbruchLaeuft")
        : auftrag.zustand === "fertig"
          ? t("import.fertig")
          : auftrag.zustand === "abgebrochen"
            ? t("import.abgebrochen")
            : t("import.fehler");
    const details = auftrag.gesamt
      ? `${groesse(auftrag.fertig)} / ${groesse(auftrag.gesamt)}`
      : "";
    const zeile = document.createElement("li");
    zeile.className = "import-eintrag";
    zeile.dataset.zustand = auftrag.zustand;
    zeile.innerHTML = `
      <div class="import-kopf">
        <code>${esc(auftrag.modell)}</code>
        <span class="unter">${esc(auftrag.endpunkt_name)}</span>
        <span class="import-zustand ${esc(auftrag.zustand)}">${esc(zustandText)}</span>
        ${auftrag.zustand === "laeuft" || auftrag.zustand === "abbruch"
          ? `<button class="knopf klein gefahr-leise import-abbruch" type="button"
               data-abbruch="${esc(auftrag.id)}" ${auftrag.zustand === "abbruch" ? "disabled" : ""}
             >${esc(t("import.abbrechen"))}</button>`
          : ""}
      </div>
      ${prozent === null ? "" : `<div class="import-balken"><span style="width:${prozent}%"></span></div>`}
      <p class="unter">${esc([auftrag.status, prozent === null ? "" : `${prozent} %`, details]
        .filter(Boolean).join(" · "))}</p>
      ${auftrag.fehler ? `<p class="fehler">${esc(auftrag.fehler)}</p>` : ""}
    `;
    liste.append(zeile);
  }
}

async function importeLaden() {
  try {
    const daten = await anfrage("/api/importieren");
    const vorher = new Map(importZustand.liste.map((auftrag) => [auftrag.id, auftrag.zustand]));
    importZustand.liste = daten.importe || [];
    importZeichnen();
    if (importZustand.liste.some((auftrag) =>
      auftrag.zustand === "fertig" &&
      vorher.get(auftrag.id) === "laeuft" &&
      auftrag.endpunkt === zustand.endpunkt)) {
      await modelleLaden();
    }
  } catch {
    // Der nächste Takt versucht es erneut; kein Popup für einen Nebenschauplatz.
  }
}

async function importStarten() {
  const modell = $("import-name").value.trim();
  const endpunkt = $("import-endpunkt").value;
  const fehler = $("import-fehler");
  fehler.hidden = true;
  if (!modell) {
    fehler.textContent = t("import.nameFehlt");
    fehler.hidden = false;
    return;
  }
  if (!endpunkt) {
    fehler.textContent = t("import.zielFehlt");
    fehler.hidden = false;
    return;
  }
  $("import-start").disabled = true;
  try {
    const daten = await anfrage("/api/importieren", {
      method: "POST",
      body: JSON.stringify({ endpunkt, modell }),
    });
    const zielName = zustand.endpunkte.find((ep) => ep.id === endpunkt)?.name || endpunkt;
    toast(t("import.gestartet", modell, zielName));
    $("import-name").value = "";
    importZustand.liste = [daten.auftrag, ...importZustand.liste];
    importZeichnen();
  } catch (ausnahme) {
    fehler.textContent = String(ausnahme.message || ausnahme);
    fehler.hidden = false;
  } finally {
    importRechteAnwenden();
  }
}

async function importAbbrechen(kennung) {
  try {
    const daten = await anfrage("/api/importieren/abbrechen", {
      method: "POST",
      body: JSON.stringify({ id: kennung }),
    });
    const auftrag = daten.auftrag;
    const stelle = importZustand.liste.findIndex((eintrag) => eintrag.id === kennung);
    if (stelle >= 0) importZustand.liste[stelle] = auftrag;
    else importZustand.liste.unshift(auftrag);
    importZeichnen();
    const laeuft = auftrag.zustand === "abbruch" || auftrag.zustand === "laeuft";
    toast(laeuft ? t("import.abbruchAngefordert", auftrag.modell) : t("import.abbruchFertig", auftrag.modell));
  } catch (ausnahme) {
    toast(String(ausnahme.message || ausnahme), "fehler");
  }
}

// ---------------------------------------------------------------------------
// Chat — Frage hinein, Antwort zeilenweise vom Dienst zurück
// ---------------------------------------------------------------------------
const chatZustand = { nachrichten: [], modell: "", laeuft: false, abbrecher: null };
const CHAT_VERLAUF_SCHLUESSEL = "ollamaskope-chat-verlauf";
// Mehr schickt der Dienst ohnehin nicht an Ollama weiter (CHAT_MAX_NACHRICHTEN).
const CHAT_VERLAUF_MAX = 100;
// Je Endpunkt ein eigener Chat: hin und zurück wechseln verliert nichts.
let chatSpeicher = {};
let chatBereit = false;

function chatModellName(eintrag) {
  return String(eintrag.name || eintrag.model || "");
}

function chatEndpunktZeigen() {
  const feld = $("chat-endpunkt");
  if (!feld) return;
  const ep = aktuellerEndpunkt();
  feld.textContent = ep ? ep.name : "";
  feld.title = ep ? ep.url : "";
}

function chatModelleFuellen() {
  const auswahl = $("chat-modell");
  if (!auswahl) return;
  chatEndpunktZeigen();
  const gemerkt = chatZustand.modell || auswahl.value || "";
  const namen = zustand.modelle.map(chatModellName).filter(Boolean);
  auswahl.innerHTML = "";
  if (!namen.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = t("chat.modellFehlt");
    auswahl.append(option);
    auswahl.disabled = true;
    chatZustand.modell = "";
    chatSendenKnoepfe();
    return;
  }
  for (const name of namen) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    auswahl.append(option);
  }
  auswahl.disabled = false;
  auswahl.value = namen.includes(gemerkt) ? gemerkt : namen[0];
  chatZustand.modell = auswahl.value;
  chatSendenKnoepfe();
}

// Eine Nachricht aus dem Browser – nur, was die Oberfläche selbst geschrieben
// hat; fremde oder kaputte Einträge fallen still weg.
function chatNachrichtPruefen(eintrag) {
  if (!eintrag || typeof eintrag.content !== "string") return null;
  if (eintrag.role !== "user" && eintrag.role !== "assistant") return null;
  const nachricht = { role: eintrag.role, content: eintrag.content };
  if (eintrag.role === "assistant" && eintrag.modell) {
    nachricht.modell = String(eintrag.modell);
  }
  return nachricht;
}

function chatEintragPruefen(roh) {
  if (!roh || !Array.isArray(roh.nachrichten)) return null;
  return {
    nachrichten: roh.nachrichten
      .map(chatNachrichtPruefen)
      .filter(Boolean)
      .slice(-CHAT_VERLAUF_MAX),
    modell: typeof roh.modell === "string" ? roh.modell : "",
  };
}

// Den Stand aus dem Browser zurückholen: je Endpunkt ein Chat.
function chatVerlaufLaden() {
  let roh = null;
  try {
    roh = JSON.parse(localStorage.getItem(CHAT_VERLAUF_SCHLUESSEL) || "null");
  } catch {
    roh = null;
  }
  chatSpeicher = {};
  if (roh && roh.endpunkte && typeof roh.endpunkte === "object") {
    for (const [id, eintrag] of Object.entries(roh.endpunkte)) {
      const geprueft = chatEintragPruefen(eintrag);
      if (geprueft) chatSpeicher[id] = geprueft;
    }
  } else if (roh && Array.isArray(roh.nachrichten) && zustand.endpunkt) {
    // Frühere Fassung ohne Endpunkte: gehört zum zuletzt gewählten Endpunkt.
    const geprueft = chatEintragPruefen(roh);
    if (geprueft) chatSpeicher[zustand.endpunkt] = geprueft;
  }
  chatBereit = true;
  chatVerlaufAnwenden();
}

// Den Chat des aktuell gewählten Endpunkts in die Anzeige holen.
function chatVerlaufAnwenden() {
  const eintrag = chatSpeicher[zustand.endpunkt];
  chatZustand.nachrichten = eintrag ? eintrag.nachrichten.slice() : [];
  chatZustand.modell = eintrag && eintrag.modell ? eintrag.modell : "";
  chatFehler(null);
}

function chatVerlaufSpeichern() {
  if (!chatBereit || !zustand.endpunkt) return;
  chatSpeicher[zustand.endpunkt] = {
    nachrichten: chatZustand.nachrichten.slice(-CHAT_VERLAUF_MAX),
    modell: chatZustand.modell,
  };
  try {
    localStorage.setItem(
      CHAT_VERLAUF_SCHLUESSEL,
      JSON.stringify({ version: 2, endpunkte: chatSpeicher })
    );
  } catch {
    // Speicher voll oder gesperrt: der Verlauf lebt dann nur in dieser Seite.
  }
}

// Ein neuer Chat beginnt beim aktuellen Endpunkt wieder bei null.
function chatNeu() {
  chatZustand.nachrichten = [];
  chatVerlaufSpeichern();
  chatZeichnen();
  $("chat-text").focus();
}

function chatZeichnen() {
  const verlauf = $("chat-verlauf");
  if (!verlauf) return;
  verlauf.innerHTML = "";
  if (!chatZustand.nachrichten.length) {
    const leer = document.createElement("p");
    leer.className = "leer chat-leer";
    leer.textContent = t("chat.leer");
    verlauf.append(leer);
    return;
  }
  for (const nachricht of chatZustand.nachrichten) {
    const block = document.createElement("div");
    block.className = `chat-nachricht ${nachricht.role}`;
    const rolle = document.createElement("span");
    rolle.className = "chat-rolle";
    rolle.textContent = nachricht.role === "user"
      ? t("chat.du")
      : (nachricht.modell || chatZustand.modell || t("chat.modell"));
    const text = document.createElement("p");
    text.textContent = nachricht.content;
    block.append(rolle, text);
    verlauf.append(block);
  }
  verlauf.scrollTop = verlauf.scrollHeight;
}

function chatFehler(text) {
  const feld = $("chat-fehler");
  if (!feld) return;
  feld.textContent = text || "";
  feld.hidden = !text;
}

function chatSendenKnoepfe() {
  const knopf = $("chat-senden");
  if (!knopf) return;
  const laeuft = chatZustand.laeuft;
  knopf.textContent = t(laeuft ? "chat.stoppen" : "chat.senden");
  knopf.classList.toggle("gefahr-leise", laeuft);
  knopf.classList.toggle("primaer", !laeuft);
  knopf.disabled = !laeuft && !$("chat-modell").value;
}

// Eine NDJSON-Zeile von Ollama in die laufende Antwort übernehmen.
function chatZeile(zeile, antwort) {
  if (!zeile.trim()) return;
  let stand;
  try {
    stand = JSON.parse(zeile);
  } catch {
    return;
  }
  if (stand.error) {
    chatFehler(String(stand.error));
    return;
  }
  const stueck = stand.message && stand.message.content;
  if (stueck) {
    antwort.content += String(stueck);
    chatZeichnen();
  }
}

async function chatSenden() {
  if (chatZustand.laeuft) {
    if (chatZustand.abbrecher) chatZustand.abbrecher.abort();
    return;
  }
  const feld = $("chat-text");
  const text = feld.value.trim();
  if (!text) return;
  const modell = $("chat-modell").value;
  if (!zustand.endpunkt) {
    toast(t("chat.keinEndpunkt"), "fehler");
    return;
  }
  if (!modell) {
    toast(t("chat.modellFehlt"), "fehler");
    return;
  }

  chatZustand.modell = modell;
  chatZustand.nachrichten.push({ role: "user", content: text });
  const antwort = { role: "assistant", content: "", modell };
  chatZustand.nachrichten.push(antwort);
  feld.value = "";
  chatFehler(null);
  chatZeichnen();

  chatZustand.laeuft = true;
  const steuerung = new AbortController();
  chatZustand.abbrecher = steuerung;
  chatSendenKnoepfe();
  const status = $("chat-status");
  status.textContent = t("chat.denkt", modell);
  status.hidden = false;

  try {
    const roh = await fetch("/api/chat", {
      method: "POST",
      headers: { "X-Anfrage": "ollamaskope", "Content-Type": "application/json" },
      body: JSON.stringify({
        endpunkt: zustand.endpunkt,
        modell,
        nachrichten: chatZustand.nachrichten.slice(0, -1),
      }),
      signal: steuerung.signal,
    });
    if (!roh.ok) {
      // Vor dem Datenstrom antwortet der Dienst mit JSON – Fehler von hier.
      const rumpf = await roh.text();
      let meldung = rumpf.trim();
      try {
        meldung = JSON.parse(rumpf).fehler || meldung;
      } catch {
        // Klartext bleibt Klartext.
      }
      throw new Error(meldung || `HTTP ${roh.status}`);
    }
    const leser = roh.body.getReader();
    const dekoder = new TextDecoder();
    let rest = "";
    for (;;) {
      const { value, done } = await leser.read();
      if (done) break;
      rest += dekoder.decode(value, { stream: true });
      const zeilen = rest.split("\n");
      rest = zeilen.pop();
      for (const zeile of zeilen) chatZeile(zeile, antwort);
    }
    if (rest.trim()) chatZeile(rest, antwort);
  } catch (ausnahme) {
    if (ausnahme.name === "AbortError") {
      // Ein bewusstes Stoppen ist kein Fehler: kurze Meldung, kein roter Text.
      toast(t("chat.gestoppt"));
      if (!antwort.content) chatZustand.nachrichten.pop();
    } else {
      chatFehler(String(ausnahme.message || ausnahme));
      if (!antwort.content) chatZustand.nachrichten.pop();
    }
  } finally {
    chatZustand.laeuft = false;
    chatZustand.abbrecher = null;
    $("chat-status").hidden = true;
    chatSendenKnoepfe();
    chatZeichnen();
    chatVerlaufSpeichern();
  }
}

async function modelleLaden() {
  const ep = aktuellerEndpunkt();
  if (!ep) return;
  const nummer = ++modellAnfrageNr;
  const status = $("endpunkt-status");
  status.textContent = t("status.laedt");
  status.className = "status";

  // Gilt die Antwort noch? Überholte Anfragen (späterer Aufruf oder anderer
  // Endpunkt) dürfen weder Liste noch Status anfassen – auch nicht im Fehlerfall.
  const nochAktuell = () => nummer === modellAnfrageNr && zustand.endpunkt === ep.id;

  try {
    const daten = await anfrage(`/api/modelle?endpunkt=${encodeURIComponent(ep.id)}`);
    if (!nochAktuell() || (daten.endpunkt && daten.endpunkt !== zustand.endpunkt)) return;
    zustand.modelle = daten.modelle || [];
    zustand.geladen = new Set((daten.geladen || []).map((eintrag) => eintrag.name));
    status.textContent = t("status.erreichbar", daten.version || "?", zustand.modelle.length);
    status.className = "status ok";
    $("liste-fehler").hidden = true;
  } catch (fehler) {
    if (!nochAktuell()) return;
    zustand.modelle = [];
    zustand.geladen = new Set();
    status.textContent = t("status.fehler");
    status.className = "status fehler";
    $("liste-fehler").textContent = String(fehler.message || fehler);
    $("liste-fehler").hidden = false;
  }
  zeichnen();
  schreibrechteAnwenden();
  chatModelleFuellen();
}

function sortWert(modell, feld) {
  const details = modell.details || {};
  if (feld === "name") return String(modell.name);
  if (feld === "familie") return String(details.family || "");
  if (feld === "groesse") return Number(modell.size) || 0;
  if (feld === "parameter") {
    const treffer = String(details.parameter_size || "").match(/([\d.]+)\s*([BMK])/i);
    if (!treffer) return Infinity;
    const faktor = { b: 1, m: 1e-3, k: 1e-6 }[treffer[2].toLowerCase()] ?? 1;
    return parseFloat(treffer[1]) * faktor;
  }
  if (feld === "quantisierung") {
    const treffer = String(details.quantization_level || "").match(/(\d+)/);
    return treffer ? Number(treffer[1]) : Infinity;
  }
  if (feld === "geaendert") {
    const zeit = Date.parse(modell.modified_at || "");
    return Number.isNaN(zeit) ? 0 : zeit;
  }
  return 0;
}

function sortieren(liste) {
  const { feld, richtung } = zustand.sortierung;
  if (!feld) return liste;
  const faktor = richtung === "ab" ? -1 : 1;
  const istText = feld === "name" || feld === "familie";
  return [...liste].sort((a, b) => {
    const links = sortWert(a, feld);
    const rechts = sortWert(b, feld);
    if (istText) {
      return faktor * String(links).localeCompare(String(rechts), sprache, {
        numeric: true,
        sensitivity: "base",
      });
    }
    if (links === rechts) return 0;
    return faktor * (links < rechts ? -1 : 1);
  });
}

function pfeileZeichnen() {
  const { feld, richtung } = zustand.sortierung;
  for (const kopf of document.querySelectorAll("th[data-sort]")) {
    if (kopf.dataset.sort === feld) kopf.dataset.richtung = richtung;
    else delete kopf.dataset.richtung;
  }
}

function sortierungUmschalten(feld) {
  const jetzt = zustand.sortierung;
  if (jetzt.feld !== feld) zustand.sortierung = { feld, richtung: "auf" };
  else if (jetzt.richtung === "auf") zustand.sortierung = { feld, richtung: "ab" };
  else zustand.sortierung = { feld: null, richtung: "auf" };
  zeichnen();
}

function zeichnen() {
  const filter = $("filter").value.trim().toLowerCase();
  const sichtbar = sortieren(
    zustand.modelle.filter(
      (modell) => !filter || String(modell.name).toLowerCase().includes(filter),
    ),
  );
  pfeileZeichnen();

  const tbody = $("modelle");
  tbody.innerHTML = "";
  for (const modell of sichtbar) {
    const details = modell.details || {};
    const istGeladen = zustand.geladen.has(modell.name);
    const zeile = document.createElement("tr");
    zeile.innerHTML = `
      <td class="aktionen">
        <button class="knopf klein" type="button" data-aktion="laden"
          data-modell="${esc(modell.name)}"
          title="${esc(t("aktion.ladenTitel"))}">${esc(t("aktion.laden"))}</button>
        <button class="knopf klein" type="button" data-aktion="entladen"
          data-modell="${esc(modell.name)}"${istGeladen ? "" : " disabled"}
          title="${esc(t(istGeladen ? "aktion.entladenTitel" : "aktion.entladenLeer"))}">${esc(t("aktion.entladen"))}</button>
        <button class="knopf klein" type="button" data-aktion="modelfile"
          data-modell="${esc(modell.name)}">Modelfile</button>
      </td>
      <td class="modell"><button class="modell-knopf" type="button"
        data-aktion="abhaengigkeiten" data-modell="${esc(modell.name)}"
        title="${esc(t("aktion.abhTitel"))}">${esc(modell.name)}</button>${
        zustand.geladen.has(modell.name)
          ? `<span class="chip">${esc(t("aktion.geladen"))}</span>`
          : ""
      }</td>
      <td>${groesse(modell.size)}</td>
      <td>${esc(details.family || "–")}</td>
      <td>${esc(details.parameter_size || "–")}</td>
      <td>${esc(details.quantization_level || "–")}</td>
      <td>${datum(modell.modified_at)}</td>`;
    tbody.append(zeile);
  }

  $("anzahl").textContent = zustand.modelle.length
    ? `${sichtbar.length}/${zustand.modelle.length}`
    : "";
  $("leer").hidden = sichtbar.length > 0;
  $("leer").textContent = zustand.modelle.length
    ? t("liste.keinTreffer")
    : t("liste.leer");
  $("modelfile-name").textContent = zustand.modelfileModell || "";
}

function schreibrechteAnwenden() {
  const darf = schreibbar();
  // Der config-Hinweis gilt nur für Endpunkte mit "schreiben": false; ist bloß
  // das Schreibfenster zu, erklärt das der rote Schalter oben.
  $("erzeugen").disabled = !darf;
  const endpunktSchreibbar = Boolean(aktuellerEndpunkt()?.schreiben);
  $("schreib-hinweis").hidden = endpunktSchreibbar;
  const hinweis = $("liste-hinweis");
  hinweis.hidden = endpunktSchreibbar;
  hinweis.textContent = endpunktSchreibbar ? "" : t("schreib.hinweis");
  const editorKnopf = $("modell-loeschen");
  editorKnopf.hidden = !zustand.modelfileModell;
  editorKnopf.disabled = !darf;
  editorKnopf.title = darf ? t("titel.loeschen") : t("titel.gesperrt");
  const ausrollKnopf = $("modell-ausrollen");
  const anderesZiel = zustand.endpunkte.some(
    (ep) => ep.id !== zustand.endpunkt && ep.schreiben,
  );
  ausrollKnopf.hidden = !zustand.modelfileModell;
  ausrollKnopf.disabled = !anderesZiel;
  ausrollKnopf.title = anderesZiel ? t("titel.ausrollen") : t("titel.ausrollenKeinZiel");
  const abhKnopf = $("abh-loeschen");
  abhKnopf.disabled = !darf;
  abhKnopf.title = darf ? "" : t("titel.gesperrt");
}

function vorschlagName(modell) {
  const doppelpunkt = modell.lastIndexOf(":");
  if (doppelpunkt > 0) return `${modell.slice(0, doppelpunkt)}-neu${modell.slice(doppelpunkt)}`;
  return `${modell}-neu`;
}

async function modellLadenOderEntladen(modell, laden) {
  const ep = aktuellerEndpunkt();
  if (!ep) return;
  toast(t(laden ? "toast.laedt" : "toast.entlaedt", modell));
  try {
    await anfrage(laden ? "/api/laden" : "/api/entladen", {
      method: "POST",
      body: JSON.stringify({ endpunkt: ep.id, modell }),
    });
    toast(t(laden ? "toast.geladen" : "toast.entladen", modell));
    await modelleLaden();
  } catch (fehler) {
    toast(String(fehler.message || fehler), "fehler");
  }
}

async function modelfileLaden(modell) {
  const ep = aktuellerEndpunkt();
  if (!ep) return;
  $("modelfile-hinweis").textContent = t("mf.laedt");
  try {
    const daten = await anfrage("/api/modelfile", {
      method: "POST",
      body: JSON.stringify({ endpunkt: ep.id, modell }),
    });
    zustand.modelfileModell = modell;
    schreibrechteAnwenden();
    $("modelfile").value = daten.modelfile || "";
    $("modelfile-name").textContent = modell;
    $("modelfile-hinweis").textContent = t("mf.hinweis");
    $("neuer-name").value = vorschlagName(modell);

    const warnungen = $("warnungen");
    warnungen.innerHTML = "";
    for (const warnung of daten.warnungen || []) {
      const punkt = document.createElement("li");
      punkt.textContent = warnung;
      warnungen.append(punkt);
    }
    warnungen.hidden = (daten.warnungen || []).length === 0;
  } catch (fehler) {
    $("modelfile-hinweis").textContent = t("mf.fehler", fehler.message || fehler);
  }
}

function logZeile(text, istFehler = false) {
  const log = $("log");
  const zeile = document.createElement("div");
  zeile.className = istFehler ? "log-zeile fehler" : "log-zeile";
  zeile.textContent = text;
  log.append(zeile);
  log.scrollTop = log.scrollHeight;
}

async function stromZeilen(antwort, verarbeiten) {
  const leser = antwort.body.getReader();
  const dekoder = new TextDecoder();
  let rest = "";
  for (;;) {
    const { value, done } = await leser.read();
    if (done) break;
    rest += dekoder.decode(value, { stream: true });
    const zeilen = rest.split("\n");
    rest = zeilen.pop();
    for (const zeile of zeilen) verarbeiten(zeile);
  }
  verarbeiten(rest);
}

async function erzeugen() {
  const ep = aktuellerEndpunkt();
  if (!ep) return;
  if (!schreibbar()) {
    toast(t("erz.gesperrt"), "fehler");
    return;
  }
  const name = $("neuer-name").value.trim();
  const modelfile = $("modelfile").value;
  if (!name) {
    toast(t("erz.nameFehlt"), "fehler");
    $("neuer-name").focus();
    return;
  }
  if (!modelfile.trim()) {
    toast(t("erz.leer"), "fehler");
    return;
  }

  const log = $("log");
  log.hidden = false;
  log.textContent = "";
  logZeile(t("erz.laeuft", name, ep.name));
  $("erzeugen").disabled = true;

  try {
    const antwort = await fetch("/api/erzeugen", {
      method: "POST",
      headers: { "X-Anfrage": "ollamaskope", "Content-Type": "application/json" },
      body: JSON.stringify({ endpunkt: ep.id, name, modelfile }),
    });
    if (!antwort.ok) {
      const text = await antwort.text();
      let meldung = text;
      try { meldung = JSON.parse(text).fehler || text; } catch { /* Text bleibt */ }
      throw new Error(meldung);
    }

    let erfolg = false;
    let fehlerText = null;

    const verarbeiten = (zeile) => {
      if (!zeile.trim()) return;
      let meldung;
      try {
        meldung = JSON.parse(zeile);
      } catch {
        logZeile(zeile);
        return;
      }
      if (meldung.error) {
        fehlerText = meldung.error;
        logZeile(t("erz.fehler", meldung.error), true);
      } else if (meldung.hinweis) {
        logZeile(t("erz.hinweis", meldung.hinweis));
      } else if (meldung.status === "success") {
        erfolg = true;
        logZeile(t("erz.fertig"));
      } else if (meldung.status) {
        logZeile(meldung.status);
      }
    };

    await stromZeilen(antwort, verarbeiten);

    if (erfolg && !fehlerText) {
      toast(t("erz.ok", name));
      await modelleLaden();
    } else {
      toast(fehlerText || t("erz.ohneErfolg"), "fehler");
    }
  } catch (fehler) {
    logZeile(t("erz.fehler", fehler.message || fehler), true);
    toast(String(fehler.message || fehler), "fehler");
  } finally {
    $("erzeugen").disabled = !schreibbar();
  }
}

function abhZeile(eintrag) {
  const teile = [eintrag.parameter, eintrag.quantisierung, groesse(eintrag.groesse)]
    .filter((teil) => teil && teil !== "–");
  const zusatz = teile.length
    ? `<span class="abh-meta">${esc(teile.join(" · "))}</span>`
    : "";
  if (!eintrag.vorhanden) {
    return `<li><code>${esc(eintrag.modell)}</code><span class="abh-meta">${esc(t("abh.nichtDa"))}</span></li>`;
  }
  return `<li><button class="abh-link" type="button" data-waehlen="${esc(eintrag.modell)}">
    <code>${esc(eintrag.modell)}</code></button>${zusatz}</li>`;
}

function abhGruppe(titel, eintraege, leer) {
  const inhalt = eintraege.length
    ? `<ul class="abh-liste">${eintraege.map(abhZeile).join("")}</ul>`
    : `<p class="abh-leer">${esc(leer)}</p>`;
  return `<section class="abh-gruppe"><h3>${esc(titel)}</h3>${inhalt}</section>`;
}

async function abhaengigkeitenZeigen(modell) {
  const ep = aktuellerEndpunkt();
  if (!ep || !modell) return;
  zustand.abhModell = modell;
  $("abh-modell").textContent = modell;
  $("abh-status").hidden = false;
  $("abh-status").textContent = t("abh.pruefe");
  $("abh-inhalt").innerHTML = "";
  const dialog = $("abh-dialog");
  if (!dialog.open) dialog.showModal();

  try {
    const daten = await anfrage(
      `/api/abhaengigkeiten?endpunkt=${encodeURIComponent(ep.id)}&modell=${encodeURIComponent(modell)}`,
    );
    let basis;
    if (daten.basis === "datei") {
      basis = `<section class="abh-gruppe"><h3>${esc(t("abh.bautAuf"))}</h3><p class="abh-leer">${t("abh.ausDatei", esc(daten.basis_roh))}</p></section>`;
    } else if (daten.basis === "registry") {
      basis = `<section class="abh-gruppe"><h3>${esc(t("abh.bautAuf"))}</h3><p class="abh-leer">${esc(t("abh.ausRegistry"))}</p></section>`;
    } else {
      basis = abhGruppe(t("abh.bautAuf"), daten.baut_auf, t("abh.keinElternteil"));
    }
    $("abh-inhalt").innerHTML =
      basis +
      abhGruppe(t("abh.darauf"), daten.darauf_bauen, t("abh.keinKind")) +
      abhGruppe(t("abh.geschwister"), daten.geschwister, t("abh.keine"));
    zustand.abhModell = daten.modell || modell;
    schreibrechteAnwenden();
    const fehler = (daten.fehler || []).length;
    $("abh-status").textContent =
      t("abh.geprueft", daten.geprueft, daten.aus_speicher ? t("abh.zwischen") : t("abh.jetzt")) +
      (fehler ? t("abh.ohneAntwort", fehler) : "");
  } catch (fehler) {
    $("abh-status").textContent = t("abh.nichtLadbar", fehler.message || fehler);
  }
}

let loeschFreigabe = null;

function loeschenOeffnen(modell) {
  if (!modell) return;
  if (!schreibbar()) {
    toast(t("erz.gesperrt"), "fehler");
    return;
  }
  zustand.loeschModell = modell;
  $("loeschen-modell").textContent = modell;
  $("loeschen-ja").disabled = true;
  $("loeschen-fehler").hidden = true;
  const dialog = $("loeschen-dialog");
  dialog.showModal();
  // Kein Knopf bekommt den Fokus: erst eine bewusste Auswahl löst etwas aus.
  dialog.focus();
  clearTimeout(loeschFreigabe);
  loeschFreigabe = setTimeout(() => {
    $("loeschen-ja").disabled = false;
  }, 700);
}

async function loeschen() {
  const ep = aktuellerEndpunkt();
  const modell = zustand.loeschModell;
  if (!ep || !modell) return;
  if ($("loeschen-ja").disabled) return;
  $("loeschen-ja").disabled = true;
  try {
    await anfrage("/api/loeschen", {
      method: "POST",
      body: JSON.stringify({
        endpunkt: ep.id,
        modell,
        bestaetigung: modell,
      }),
    });
    $("loeschen-dialog").close();
    toast(t("loeschen.ok", modell));
    if (zustand.modelfileModell === modell) {
      zustand.modelfileModell = null;
      $("modelfile").value = "";
      $("modelfile-name").textContent = "";
    }
    await modelleLaden();
  } catch (fehler) {
    const feld = $("loeschen-fehler");
    feld.textContent = String(fehler.message || fehler);
    feld.hidden = false;
    $("loeschen-ja").disabled = false;
  }
}

function ausrollOeffnen() {
  const ep = aktuellerEndpunkt();
  const modell = zustand.modelfileModell;
  if (!ep || !modell) return;
  const ziele = zustand.endpunkte.filter((eintrag) => eintrag.id !== ep.id);
  if (!ziele.some((eintrag) => eintrag.schreiben)) {
    toast(t("ausroll.keinZiel"), "fehler");
    return;
  }
  zustand.ausrollModell = modell;
  $("ausroll-modell").textContent = modell;
  $("ausroll-quelle").textContent = ep.name;
  $("ausroll-name").value = modell;
  $("ausroll-fehler").hidden = true;
  $("ausroll-basis").checked = false;
  $("ausroll-datei").value = "";

  const auswahl = $("ausroll-ziel");
  auswahl.innerHTML = "";
  for (const eintrag of ziele) {
    const option = document.createElement("option");
    option.value = eintrag.id;
    option.dataset.name = eintrag.name;
    option.textContent = eintrag.schreiben
      ? eintrag.name
      : `${eintrag.name}${t("ep.nurLesen")}`;
    option.disabled = !eintrag.schreiben;
    auswahl.append(option);
  }
  auswahl.value = ziele.find((eintrag) => eintrag.schreiben).id;
  $("ausroll-dialog").showModal();
  $("ausroll-name").select();
}

async function ausrollen() {
  const ep = aktuellerEndpunkt();
  const modell = zustand.ausrollModell;
  const ziel = $("ausroll-ziel").value;
  const zielName = $("ausroll-ziel").selectedOptions[0]?.dataset.name || ziel;
  const name = $("ausroll-name").value.trim();
  if (!ep || !modell || !ziel) return;
  if (!name) {
    toast(t("ausroll.nameFehlt"), "fehler");
    $("ausroll-name").focus();
    return;
  }

  $("ausroll-dialog").close();
  const log = $("log");
  log.hidden = false;
  log.textContent = "";
  logZeile(t("ausroll.laeuft", modell, ep.name, zielName, name));
  $("modell-ausrollen").disabled = true;

  try {
    const antwort = await fetch("/api/ausrollen", {
      method: "POST",
      headers: { "X-Anfrage": "ollamaskope", "Content-Type": "application/json" },
      body: JSON.stringify({
        quelle: ep.id,
        ziel,
        modell,
        name,
        basis_ziehen: $("ausroll-basis").checked,
        basis_datei: $("ausroll-datei").value.trim(),
      }),
    });
    if (!antwort.ok) {
      const text = await antwort.text();
      let meldung = text;
      try { meldung = JSON.parse(text).fehler || text; } catch { /* Text bleibt */ }
      throw new Error(meldung);
    }

    let erfolg = false;
    let fehlerText = null;
    await stromZeilen(antwort, (zeile) => {
      if (!zeile.trim()) return;
      let meldung;
      try {
        meldung = JSON.parse(zeile);
      } catch {
        logZeile(zeile);
        return;
      }
      if (meldung.error) {
        fehlerText = meldung.error;
        logZeile(t("erz.fehler", meldung.error), true);
      } else if (meldung.hinweis) {
        logZeile(t("erz.hinweis", meldung.hinweis));
      } else if (meldung.status === "success") {
        erfolg = true;
        logZeile(t("erz.fertig"));
      } else if (meldung.status) {
        logZeile(meldung.status);
      }
    });

    if (erfolg && !fehlerText) {
      toast(t("ausroll.ok", name, zielName));
    } else {
      toast(fehlerText || t("erz.ohneErfolg"), "fehler");
    }
  } catch (fehler) {
    logZeile(t("erz.fehler", fehler.message || fehler), true);
    toast(String(fehler.message || fehler), "fehler");
  } finally {
    schreibrechteAnwenden();
  }
}

async function start() {
  themaLaden();
  spracheLaden();
  spracheAnwenden();
  $("sprache").addEventListener("click", spracheUmschalten);
  $("thema").addEventListener("click", themaUmschalten);
  await handbuchHolen();
  $("schreibschalter").addEventListener("click", schreibfensterUmschalten);
  setInterval(schreibfensterTicken, 1000);
  setInterval(schreibfensterHolen, 60000);

  try {
    await endpunkteLaden();
  } catch (fehler) {
    toast(t("start.fehler", fehler.message || fehler), "fehler");
    return;
  }
  chatVerlaufLaden();
  chatEndpunktZeigen();

  $("endpunkt").addEventListener("change", async (ereignis) => {
    const neuerEndpunkt = ereignis.target.value;
    if (zustand.endpunkt !== neuerEndpunkt) {
      // Ein laufender Chat gehört zum alten Endpunkt; er wird sauber beendet,
      // dann kommt der Chat des neuen Endpunkts in die Anzeige.
      if (chatZustand.laeuft && chatZustand.abbrecher) chatZustand.abbrecher.abort();
      chatVerlaufSpeichern();
      zustand.endpunkt = neuerEndpunkt;
      chatVerlaufAnwenden();
      chatZeichnen();
    }
    zustand.endpunkt = neuerEndpunkt;
    $("import-endpunkt").dataset.gewaehlt = zustand.endpunkt;
    importEndpunkteFuellen();
    zustand.modelfileModell = null;
    $("modelfile").value = "";
    $("modelfile-name").textContent = "";
    $("warnungen").hidden = true;
    $("log").hidden = true;
    localStorage.setItem("ollamaskope-endpunkt", zustand.endpunkt);
    await modelleLaden();
    chatModelleFuellen();
  });
  $("aktualisieren").addEventListener("click", () => modelleLaden());
  $("endpunkte-verwalten").addEventListener("click", endpunktDialogOeffnen);
  $("ep-schliessen").addEventListener("click", () => $("endpunkt-dialog").close());
  $("ep-hinzufuegen").addEventListener("click", endpunktHinzufuegen);
  $("endpunkt-liste").addEventListener("click", (ereignis) => {
    const knopf = ereignis.target.closest("button[data-ep-weg]");
    if (knopf) endpunktEntfernenFragen(knopf.dataset.epWeg, knopf.dataset.epName);
  });
  $("ep-weg-abbrechen").addEventListener("click", () => $("ep-weg-dialog").close());
  $("ep-weg-ja").addEventListener("click", endpunktEntfernen);
  for (const knopf of document.querySelectorAll(".reiter-knopf")) {
    knopf.addEventListener("click", () => reiterWechseln(knopf.dataset.reiter));
  }
  $("import-endpunkt").addEventListener("change", (ereignis) => {
    $("import-endpunkt").dataset.gewaehlt = ereignis.target.value;
    importRechteAnwenden();
  });
  $("import-start").addEventListener("click", importStarten);
  $("import-liste").addEventListener("click", (ereignis) => {
    const knopf = ereignis.target.closest("button[data-abbruch]");
    if (knopf) importAbbrechen(knopf.dataset.abbruch);
  });
  $("import-name").addEventListener("keydown", (ereignis) => {
    if (ereignis.key === "Enter") importStarten();
  });
  $("chat-senden").addEventListener("click", chatSenden);
  $("chat-neu").addEventListener("click", chatNeu);
  $("chat-modell").addEventListener("change", () => {
    chatZustand.modell = $("chat-modell").value;
    chatVerlaufSpeichern();
    chatSendenKnoepfe();
  });
  $("chat-text").addEventListener("keydown", (ereignis) => {
    if (ereignis.key === "Enter" && !ereignis.shiftKey) {
      ereignis.preventDefault();
      chatSenden();
    }
  });
  setInterval(() => {
    const laeuft = importZustand.liste.some(
      (auftrag) => auftrag.zustand === "laeuft" || auftrag.zustand === "abbruch"
    );
    if (document.visibilityState === "visible" && (aktiverReiter === "import" || laeuft)) {
      importeLaden();
    }
  }, 2000);
  $("filter").addEventListener("input", zeichnen);
  for (const kopf of document.querySelectorAll("th[data-sort] button")) {
    kopf.addEventListener("click", () => sortierungUmschalten(kopf.dataset.sort));
  }
  $("erzeugen").addEventListener("click", erzeugen);
  $("modell-loeschen").addEventListener("click", () => {
    if (zustand.modelfileModell) loeschenOeffnen(zustand.modelfileModell);
  });
  $("modell-ausrollen").addEventListener("click", ausrollOeffnen);
  $("ausroll-abbrechen").addEventListener("click", () => $("ausroll-dialog").close());
  $("ausroll-ja").addEventListener("click", ausrollen);
  $("modelle").addEventListener("click", (ereignis) => {
    const knopf = ereignis.target.closest("button[data-aktion]");
    if (!knopf) return;
    if (knopf.dataset.aktion === "modelfile") modelfileLaden(knopf.dataset.modell);
    if (knopf.dataset.aktion === "loeschen") loeschenOeffnen(knopf.dataset.modell);
    if (knopf.dataset.aktion === "abhaengigkeiten") abhaengigkeitenZeigen(knopf.dataset.modell);
    if (knopf.dataset.aktion === "laden") modellLadenOderEntladen(knopf.dataset.modell, true);
    if (knopf.dataset.aktion === "entladen") modellLadenOderEntladen(knopf.dataset.modell, false);
  });

  $("abh-inhalt").addEventListener("click", (ereignis) => {
    const knopf = ereignis.target.closest("button[data-waehlen]");
    if (!knopf) return;
    modelfileLaden(knopf.dataset.waehlen);
    abhaengigkeitenZeigen(knopf.dataset.waehlen);
  });
  $("abh-schliessen").addEventListener("click", () => $("abh-dialog").close());
  $("abh-loeschen").addEventListener("click", () => {
    const modell = zustand.abhModell;
    if (!modell) return;
    $("abh-dialog").close();
    loeschenOeffnen(modell);
  });

  $("kopieren").addEventListener("click", async () => {
    const text = $("modelfile").value;
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      toast(t("kopie.ok"));
    } catch {
      toast(t("kopie.fehler"), "fehler");
    }
  });
  $("herunterladen").addEventListener("click", () => {
    const text = $("modelfile").value;
    if (!text.trim()) return;
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Modelfile";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
  });

  $("loeschen-ja").addEventListener("click", loeschen);
  $("loeschen-abbrechen").addEventListener("click", () => $("loeschen-dialog").close());
  $("loeschen-dialog").addEventListener("close", () => {
    clearTimeout(loeschFreigabe);
    $("loeschen-ja").disabled = true;
  });

  importEndpunkteFuellen();
  chatModelleFuellen();
  chatZeichnen();
  reiterWechseln(aktiverReiter);
  chatVerlaufSpeichern();
  await schreibfensterHolen();
  await modelleLaden();
  await importeLaden();
}

start();
