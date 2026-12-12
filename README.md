# Hint & Hold

Schätzpoker für Spieleabende: Poker ohne Karten, mit Schätzfragen und drei Tipps pro Frage.

Web-Version: https://codenamehuan.github.io/hint-and-hold/

Spielgeld-Version (App zählt Chips, Blinds und Pot, Schätzungen werden verdeckt eingetippt): Unterordner `chips/`, erreichbar unter https://codenamehuan.github.io/hint-and-hold/chips/

## Raum-Modus (mehrere Handys, nur `chips/`)

Gastgeber eröffnet einen Raum mit 5-stelligem Code, die anderen treten auf ihrem eigenen Handy bei. Das Gastgeber-Handy rechnet alles (Chips, Bots, Reihenfolge) und veröffentlicht einen Spielstand ohne Geheimnisse unter `rooms/CODE/pub`. Mitspieler schreiben nur ihre Schätzung (`guess`, für andere erst ab Showdown lesbar, nach Beginn der Setzrunden gesperrt) und ihre Aktion (`act`, nur für den Gastgeber lesbar).

- Backend: Firebase Realtime Database + anonyme Anmeldung, Regeln in `database.rules.json`.
- Zugangsdaten: `chips/firebase-config.js` (`null` = Raum-Modus ausgeblendet). Nach Änderungen den Cache-Namen in `chips/sw.js` hochzählen.
- SDK: `chips/fb.js` ist ein esbuild-Bundle von `firebase` 12 (app, auth, database), damit nichts von fremden CDNs geladen wird.
- Lokal testen: `npx firebase emulators:start --project demo-hh --only auth,database`, Seite mit `?emu` öffnen (`/chips/?emu`).

## Coins und Fragenpakete (chips/)
- Coins: Tageskontingent 2.500 (gratis, nie kaufbar), ein Spiel starten kostet 250. Werte in `COIN` in `chips/app.js`. Gespeichert lokal und unter `users/UID/coins` in Firebase (Regeln in `database.rules.json` verhindern Hochsetzen). Werbeclip-Platzhalter (`COIN.AD_ON=false`, +500) für später mit AdMob in der Store-App.
- Fragenpakete: `chips/questions/packs.json`. Neues Paket = JSON-Datei in `chips/questions/` plus Eintrag `{"id","file","name":{"de","en"},"free":false,"product":"<Store-Produkt-ID>"}`. Nicht-freie Pakete erscheinen erst, wenn freigeschaltet (`hhc-packs`, später per In-App-Kauf). Auswahl wird ab 2 Paketen angezeigt. Danach Cache in `chips/sw.js` hochzählen.
