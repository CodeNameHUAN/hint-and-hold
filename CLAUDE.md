# Hinweise für Claude

Projektüberblick: siehe README.md. Kernregeln:

- Die Spieleabend-Version (`/abend/`) bleibt unverändert, außer der Auftrag verlangt es ausdrücklich. Neue Funktionen gehören in die Online-Version im Root (`/`).
- Kein Build-Schritt, kein Framework, keine Abhängigkeiten von fremden CDNs.
- Holds/Coins sind niemals kaufbar. Keine Pop-up-Werbung; Werbung nur als freiwilliger Clip mit Belohnung. Bezahlte Inhalte nur als Fragenpakete. Nichts soll nach Geldmacherei aussehen.
- Jeder Text DE und EN. Ton freundlich und knapp.
- Neue Fragen in `questions/*.json` bringen `p` (Zahlenbereich ohne Tipps) und `hb` (je Tipp ein Bereich, `null` = offen; Tipps wie „ungerade“, „durch 60 teilbar“ oder „Quersumme 17“ als drittes Element `{"m", "r"}` bzw. `{"q"}`) direkt nach `h` mit, DE und EN gleich (Beispiel und Regeln: README, Abschnitt „Fragen“). Danach `node tools/check-ranges.mjs` ausführen: muss ohne Verstöße enden.
- Nach Änderungen Cache-Namen in `sw.js` hochzählen und Versionsnummer in `index.html` anpassen.
- Änderungen an `database.rules.json` vorher im Emulator testen (siehe README) und im PR sagen, dass die Regeln in der Firebase-Konsole eingefügt werden müssen.
- Neue Datenflüsse in `datenschutz.html` beschreiben. Keine persönlichen Daten (Namen, Adressen, E-Mails) in Code, Commits oder PRs schreiben.
- Arbeiten per Branch + Pull Request, nie direkt auf `main`.
