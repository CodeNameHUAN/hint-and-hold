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

## Bank, Fragenpakete, Rauswerfen (chips/)
- Währung „Holds“, Zeichen Ħ (`CUR` in `chips/app.js`). Bank: täglich gratis auf 2.500 aufgefüllt, nie kaufbar. Startchips kommen aus der Bank des ersten Menschen auf dem Handy, der Endstand geht zurück; im Raum-Modus hat jedes Handy seine eigene Bank. Werte in `COIN`. Gespeichert lokal und unter `users/UID/coins` (Regeln: Gutschrift höchstens +20.000 und frühestens 10 s nach der letzten Änderung). Werbeclip-Platzhalter (`COIN.AD_ON=false`, +1.000 unter 500) für später mit AdMob in der Store-App.
- Rauswerfen (Raum-Modus): jedes Handy eine Stimme, Mehrheit der übrigen Handys im Spiel; Stimmen unter `rooms/CODE/kick`.
- Fragenpakete: `chips/questions/packs.json`. Neues Paket = JSON-Datei in `chips/questions/` plus Eintrag `{"id","file","name":{"de","en"},"free":false,"product":"<Store-Produkt-ID>"}`. Nicht-freie Pakete erscheinen erst, wenn freigeschaltet (`hhc-packs`, später per In-App-Kauf). Auswahl wird ab 2 Paketen angezeigt. Danach Cache in `chips/sw.js` hochzählen.
