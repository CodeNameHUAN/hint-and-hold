# Hint & Hold

Schätzpoker für Spieleabende: Poker ohne Karten. Statt Karten gibt es eine Schätzfrage mit einer Zahl als Antwort. Alle schätzen verdeckt, dann werden nacheinander drei Tipps aufgedeckt, mit Setzrunden dazwischen. Am Ende gewinnt, wer von den Verbliebenen am nächsten dran ist.

Live (GitHub Pages, deployt automatisch aus `main`):
- Online-Version (Spielgeld, Bots, Räume): https://codenamehuan.github.io/hint-and-hold/ bzw. https://hint-and-hold.vercel.app/
- Spieleabend-Version: https://codenamehuan.github.io/hint-and-hold/abend/ bzw. https://hint-and-hold.vercel.app/abend/
- `/chips/` (alte Adresse der Online-Version) leitet auf `/` weiter.

## Regeln in Kürze (Online-Version)
1. Die Frage steht für alle sichtbar auf dem Bildschirm, alle schätzen verdeckt in der App. Es gibt keinen Dealer.
2. Zwei Spieler zahlen automatisch Small und Big Blind, die Plätze wandern mit jeder Frage weiter.
3. Setzrunde → Tipp 1 → Setzrunde → Tipp 2 → Setzrunde → Tipp 3 → letzte Setzrunde → Antwort. Sobald alle gehandelt haben, deckt die App nach 1,5 s den nächsten Tipp bzw. die Antwort automatisch auf.
4. Aussteigen, mitgehen/schieben oder erhöhen wie beim Poker. Nächste Schätzung gewinnt den Pot, bei Gleichstand wird geteilt.
5. Rundenzahl vor dem Start wählbar (5/10/15/20/∞, Standard 10, gemerkt in `hhc-rounds`); eine Runde = eine Frage. Nach der letzten Runde: Endstand mit Sieger (bei gleichem Stand „Gleichstand“), die Chips gehen zurück in die Bank. Im Raum stellt der Gastgeber ein, die Gäste sehen die Einstellung.
6. Im Raum hat jeder Zug ein Zeitlimit (eingestellter Timer, ohne Einstellung 30 s). Läuft es ab, schiebt die App, oder steigt aus, wenn etwas zu zahlen ist.
7. Einladen: Raum-Code per Tipp kopierbar, „Teilen“-Knopf (Web Share, sonst Link kopieren) mit Link `?room=CODE`, der direkt in den Raum führt (Code streng geprüft, `?room=` wird danach aus der Adresse genommen). Avatare und Farben: 10 eigene SVG-Figuren, 3 feste Bot-Avatare (je Stufe), 8 Farben; Wahl je Mensch im Setup (gemerkt als Felder `a`/`f` in `hhc-players`), am eigenen Handy in `hhc-myav`, im Raum in `rooms/CODE/players/UID` (`a` 0–9, `f` 0–7) und über `pub` an alle.
   Schnell-Reaktionen (Raum-Modus, nicht Solo): 6 eigene animierte Poker-Reaktionen (Pokerface, All-in!, Sonnenbrillen-Bluff, Karten weg, Augenrollen, Nice Hand), Knopf über der Aktionsleiste öffnet die Auswahl, die Reaktion erscheint ca. 2 s über dem Spieler auf allen Handys (Bei Bewegungsreduzierung nur Einblenden). Cooldown 3 s (App 3,2 s; Regel `rooms/CODE/react/UID` = `{k: 0–5, t: Serverzeit}`), Schalter „Reaktionen aus“ in `hhc-rxoff` blendet fremde Reaktionen und die Leiste aus.
8. Fragenkategorien vor dem Start wählbar (Mehrfachauswahl, Standard „Alle“, gemerkt in `hhc-cats`; leer = alle). Der Filter wirkt zusätzlich zur Paket-Auswahl. Unter der Auswahl steht, wie viele Fragen sie enthält; reicht das nicht für die Rundenzahl, steht das dort ehrlich. Im Raum wählt der Gastgeber, die Gäste sehen die Auswahl.
9. Klänge und Effekte (Paket C1): Jeder Knopf klickt sehr leise; Chips setzen, Mitgehen, Erhöhen, Schieben, Aussteigen, Aufdecken und Gewinn haben eigene, im Gerät erzeugte Klänge (Bot-Züge leiser; „Ton“ schaltet alles ab, „Jazz-Musik“ ist unabhängig). Chips fliegen in den Pot, aufgedeckte Karten leuchten kurz, Gewinner bekommen Ring und Funken, der Holds-Zähler zählt Gutschriften im Menü hoch (zeigt am Ende genau den Stand). Alles nur Transform/Opacity, bei „Bewegung reduzieren“ ohne Bewegung; Gäste im Raum sehen dieselben Effekte aus dem veröffentlichten Stand, ohne neue Firebase-Felder.
10. Tutorial (Paket C2): Beim allerersten Start (noch kein `hhc-`/`tp-`-Schlüssel gespeichert, gemerkt als `FRESH` ganz oben in `app.js`) startet eine Übungsrunde gegen zwei Bots mit neun Erklärblasen (Frage, Schätzen, Setzen/Mitgehen, Tipps, Erhöhen, Schieben, Aussteigen, Auflösung); sonst nur über den Knopf „Tutorial“ im Menü. Eigener Zustand (`tut`): der normale Stand wird gemerkt und am Ende zurückgesetzt, `G.own = -1`/`paid = false` (keine Bank-Buchung, nichts gespeichert, kein Firebase, kein Raum). Feste Übungsfrage (`T.*.tutQ`), Bot-Schätzungen fest, Bots gehen nur mit. Pro Runde ist nur der erklärte Zug freigeschaltet (Aussteigen erst in der letzten), kein All-in. `hhc-tut` = gesehen/übersprungen. Nicht beim Einladungslink und nicht im Raum.
11. Frage des Tages (Paket C3): Knopf auf dem Startbildschirm (heute erledigt = abgehakt). Tag = UTC-Tagesnummer, Frage aus dem Grundpaket (ids mit DE und EN) mit fester, teilerfremder Schrittweite, DE und EN zeigen dieselbe id. Eine Schätzung je Tag und Nutzer unter `daily/TAG/UID = {v, t}` (Regeln: nur eigene UID, nur einmal, nur heute, `t === now`, Tagesliste erst lesbar mit eigener Schätzung). Danach Antwort und „Du lagst näher als X %“ (ab 5 Schätzungen), +100 Ħ Tagesbonus über die Bank (Merker `hhc-dailyb`, bei „zu früh“ später erneut, nie doppelt), Serie in `hhc-daily {d, v, s}`. Ohne Firebase eine freundliche Meldung.
12. Frage melden (Paket D2): bei der Auflösung ein kleiner Knopf „Frage melden“ (Solo, Raum, Gäste, Frage des Tages). Grund falsch/veraltet/unklar (Pflicht) plus optional Text bis 300 Zeichen. Gespeichert unter `feedback/<id>_<sprache>/<UID>` = `{r: 0-2, x, t}`; die Regeln erlauben nur Schreiben, nur die eigene UID, nur einmal, niemand liest. Leo liest die Meldungen in der Firebase-Konsole (Realtime Database → Daten → `feedback`). Lokal: `hhc-fbk` (Liste gemeldeter Schlüssel, nur für die Anzeige „Gemeldet“).

In der Spieleabend-Version (`/abend/`) bleibt es bei der Papierregel: Ein Dealer liest die Frage vor und deckt die Tipps auf, Blinds links vom Dealer.

## Aufbau
Reines HTML/CSS/JS ohne Build-Schritt und ohne Bundler. Jede Version ist eine eigenständige PWA mit eigenem Service Worker.

| Pfad | Inhalt |
|---|---|
| `/` (Root) | **Online-/Spielgeld-Version.** App zählt Chips, Blinds und Pot, verdeckte Schätzungen, Bots (Anfänger/Mittel/Profi), automatisches Aufdecken der Tipps, Timer pro Zug, Sounds und Jazz-Musik (Web Audio, alles im Gerät erzeugt), Raum-Modus, Bank mit Holds, Fragenpakete. Fast alles in `app.js`. |
| `/abend/` | **Spieleabend-Version.** Nur Fragen und Tipps aufdecken, Chips liegen echt auf dem Tisch. Wird für Spieleabende genutzt: **nicht ändern**, außer ausdrücklich gewünscht. |
| `/chips/` | Nur Weiterleitung auf `/` und ein Service Worker, der den alten SW unter `/chips/` abmeldet. |
| `questions/`, `abend/questions/` | Fragenkataloge (je 300 Fragen DE+EN). |
| `datenschutz.html` | Datenschutzerklärung für beide Versionen. |
| `database.rules.json`, `firebase.json` | Firebase-Regeln und Emulator-Einstellungen. |

Der Capacitor-Rahmen für die Store-Apps (iOS/Android) liegt bisher nicht im Repo, sondern als separates Projekt außerhalb.

## Fragen
JSON-Array, DE und EN in einer Datei. Pro Eintrag: `id` (Kategorie-Kürzel + Nummer, z. B. `geo-001`, DE und EN teilen die id), `lang` (`de`/`en`), `category`, `difficulty` (1–3), `q` (Frage), `h` (genau 3 Tipps, grob → scharf, ohne aufzulösen), `a` (Antwort als Text mit Einheit, Zahlen in der Schreibweise der Sprache: DE `1.665`, EN `1,665`), `n` (Zusatzinfo, darf leer sein), optional `asOf` (`YYYY-MM`). Einträge ohne `q`/`a` oder mit ≠ 3 Tipps werden ignoriert.

**Zahlenbereiche für die Bots (`p`, `hb`):** Jede Frage bringt `p` und `hb` direkt nach `h` mit, DE und EN mit denselben Zahlen. `p` = `[lo, hi]`: was ein gebildeter Mitspieler ohne Tipps für möglich hält (großzügig, aber nie absurd; Jahre nie über 2026). `hb` = drei Bereiche `[lo, hi]`, einer je Tipp: das, was dieser Tipp für sich allein erlaubt (`null` = offen, Tipp ohne Zahlenaussage → `[null, null]`). Zahlen in der Einheit, die die App aus `a` liest; die Antwort muss in `p` und in jedem `hb` liegen. Bots schätzen nur innerhalb von `p` ∩ `hb`. Beispiel: Tipps „Nach dem Mauerfall.“ / „Vor 1995.“ / „Ein ungerades Jahr.“ → `"p": [1980, 2005], "hb": [[1990, null], [null, 1994], [null, null]]`. Prüfen mit `node tools/check-ranges.mjs` (ohne Argument: ganze `questions.json`, Exit 1 bei Fehlern; `--print von bis` zeigt Fragen als Vorlage, `--check datei` prüft eine Beschriftungsdatei).

**Fragenpakete (nur Online-Version):** `questions/packs.json` listet die Pakete. Das Grundpaket (`questions.json`) ist gratis. Neues Paket = JSON-Datei in `questions/` plus Eintrag `{"id","file","name":{"de","en"},"free":false,"product":"<Store-Produkt-ID>"}`. Nicht freie Pakete erscheinen erst, wenn freigeschaltet (localStorage `hhc-packs`, später per In-App-Kauf). Die Auswahl wird erst ab 2 Paketen angezeigt.

## Bank mit Holds (nur Online-Version)
- Spielwährung „Holds“, Zeichen Ħ (`CUR` in `app.js`). **Holds sind nie kaufbar und haben keinen Geldwert.** Ziel des Projekts ist nur Kostendeckung, nichts soll nach Geldmacherei aussehen.
- Bank wird täglich (UTC) gratis auf 2.500 aufgefüllt. Startchips kommen aus der Bank, der Endstand geht zurück. Lokal zahlt die Bank des ersten Menschen in der Liste, im Raum-Modus hat jedes Handy seine eigene Bank. Werte in `COIN`.
- Gespeichert lokal (`hhc-coins`) und unter `users/UID/coins`. Die Regeln erlauben nur Ausgeben, Auffüllen am neuen Tag und Gutschriften bis +20.000 frühestens 10 s nach der letzten Änderung.
- Freiwilliger Werbeclip bei knapper Bank (+1.000 Ħ, `COIN.AD_ON=true`): im Web/PWA ein Platzhalter-Fenster mit 15-s-Countdown (Gutschrift erst nach vollem Ablauf, höchstens 3 pro UTC-Tag, lokal `hhc-ads`), in der Store-App später AdMob Rewarded (Weg ist vorbereitet). Nie als Pop-up, Holds nie kaufbar.

## Raum-Modus und Firebase (nur Online-Version)
- Mehrere Handys: Gastgeber eröffnet einen Raum mit 5-stelligem Code, die anderen treten bei. Das Gastgeber-Handy rechnet alles und veröffentlicht einen Spielstand ohne Geheimnisse unter `rooms/CODE/pub` (dazu `tl`: Zeitlimit des aktuellen Zugs in Sekunden, `rn`: eingestellte Rundenzahl, 0 = unbegrenzt, `cs`: gewählte Fragenkategorien, fehlt = alle). Das Gastgeber-Handy deckt die Tipps automatisch auf und setzt bei abgelaufener Zeit Schieben bzw. Aussteigen. Mitspieler schreiben nur ihre Schätzung (`guess`, erst ab Showdown lesbar), ihre Aktion (`act`) und Stimmen zum Rauswerfen (`kick`, Mehrheit der übrigen Handys).
- Wiederbeitreten und Abwesenheit: Nach Neuladen/Verbindungsabbruch kommt jedes Handy über `hhc-room` (`{c}` Gast, `{c,h:1}` Gastgeber) in seinen Raum zurück; die anonyme Kennung bleibt (IndexedDB von Firebase Auth). Gast-Spiel in `hhc-mygame` (`{c,g,s}`: Raum, Spiel-id, letzter Stand), damit Startchips genau einmal abgehen und der Endstand genau einmal gutgeschrieben wird (auch mit zwei Tabs, per Web Locks). Gastgeber-Spielstand in `hhc-game` (Spieler, Chips, laufende Hand, Fragen als `id|lang`), nach dem Neuladen rechnet er weiter. Anwesenheit unter `rooms/CODE/on/UID` (true solange verbunden, `onDisconnect` → false). Ist ein Spieler länger als 5 s weg, handelt das Gastgeber-Handy: Schieben bzw. Aussteigen, ohne Schätzung setzt er die Hand aus. Alle sehen „offline“ am Platz.
- Gastgeber-Wechsel: Ist der Gastgeber länger als 20 s weg (`on` = false), schreibt der anwesende Mensch mit dem kleinsten Platz seine UID nach `rooms/CODE/host` (Regel: alter Gastgeber laut `on` abwesend, eigene UID, Mitglied unter `players` und anwesend). Er baut den Stand aus `pub` (dazu `ho`: Platz des Gastgeber-Handys, `qd`: schon gespielte Fragen samt aktueller als `id|lang`, `H.need`; die übrigen Fragen mischt er neu) und rechnet weiter. Bots schätzen neu; Plätze ohne hinterlegte Schätzung setzen die laufende Hand aus. Der Gastgeber hinterlegt seine eigene Schätzung deshalb wie ein Gast unter `guess`/`in`. Kommt der alte Gastgeber zurück, spielt er als Gast auf seinem Platz weiter (sein gemerkter Stand wird zu `hhc-mygame`, Startchips nicht doppelt). Weitere Menschen an seinem Handy werden verwaist (`x`) und setzen aus. Räume löscht weiter nur „Raum schließen“ (jetzt durch den jeweiligen Gastgeber).
- Backend: Firebase Realtime Database (europe-west1) + anonyme Anmeldung, kein Analytics. `firebase-config.js` enthält die Web-Config; sie ist öffentlich und nicht geheim, geschützt wird alles durch `database.rules.json`.
- Regeln werden **nicht automatisch** deployt: nach einer Änderung an `database.rules.json` muss der Inhalt in der Firebase-Konsole unter Realtime Database → Regeln eingefügt werden. Im PR darauf hinweisen.
- `fb.js` ist ein esbuild-Bundle von `firebase` 12 (app, auth, database), damit nichts von fremden CDNs geladen wird.
- Lokal testen: `npx firebase-tools emulators:start --project demo-hh --only auth,database`, dazu `python3 -m http.server 8080` im Repo und `http://localhost:8080/?emu` öffnen.

## Arbeitsweise
- Änderungen immer per Branch und Pull Request auf `main`, nie direkt pushen. Nach dem Merge ist die Seite in ein bis zwei Minuten live.
- Nach Änderungen an Dateien einer Version den Cache-Namen in deren `sw.js` hochzählen (`sw.js`: `hhc-vN`, `abend/sw.js`: `hha-vN`), sonst sehen Handys die alte Fassung. In `index.html` die angezeigte Versionsnummer mitziehen.
- Alle Texte gibt es auf Deutsch und Englisch (`T` in `app.js`). Ton: freundlich, unaufdringlich.
- Neue Datenflüsse (Firebase, Werbung, Käufe) brauchen eine Anpassung von `datenschutz.html`.
