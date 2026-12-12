# Hinweise für Claude

Projektüberblick: siehe README.md. Kernregeln:

- Die Root-Version (`/index.html`, `/app.js`, `/questions/`) ist die Spieleabend-Version und bleibt unverändert, außer der Auftrag verlangt es ausdrücklich. Neue Funktionen gehören nach `/chips/`.
- Kein Build-Schritt, kein Framework, keine Abhängigkeiten von fremden CDNs.
- Holds/Coins sind niemals kaufbar. Keine Pop-up-Werbung; Werbung nur als freiwilliger Clip mit Belohnung. Bezahlte Inhalte nur als Fragenpakete. Nichts soll nach Geldmacherei aussehen.
- Jeder Text DE und EN. Ton freundlich und knapp.
- Nach Änderungen Cache-Namen in `chips/sw.js` hochzählen und Versionsnummer in `chips/index.html` anpassen.
- Änderungen an `database.rules.json` vorher im Emulator testen (siehe README) und im PR sagen, dass die Regeln in der Firebase-Konsole eingefügt werden müssen.
- Neue Datenflüsse in `datenschutz.html` beschreiben. Keine persönlichen Daten (Namen, Adressen, E-Mails) in Code, Commits oder PRs schreiben.
- Arbeiten per Branch + Pull Request, nie direkt auf `main`.
