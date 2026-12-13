# Lernentwicklungsgespräch BF · digital

Digitale Fassung des Materials „Lernentwicklungsgespräch BF“ (Kletti und Schlüter 2026) der BBS II Wolfsburg Berufsbildende Schulen, im Rahmen der Nachhaltigen Schülerfirma 13 der BBS II Wolfsburg (NaSch13).

| Seite | Für wen | Inhalt |
|---|---|---|
| `index.html` | Schülerinnen und Schüler | Bogen „Mein Lernstand“: 24 Aussagen in 8 Bereichen, 2 Stärken, 2 Ziele, Anliegen. Am Ende entsteht ein verschlüsselter Code mit QR-Code. |
| `lehrkraft.html` | Lehrkraft | Klassen, Einschätzungsbogen, Codes einlesen, Gesprächsansicht mit Ablauf, Karten, Vergleich und Lernzielen, Auswertung der Klasse, Sicherung. |
| `blatt.html` | Schülerinnen und Schüler | Blatt „Meine Lernziele“ zum Mitnehmen auf dem eigenen Handy. |
| `vergleich.html` | Lernende (im Gespräch) | Vergleich-Fenster der Moderationsansicht: zeigt live nur, was die lernende Person sehen darf. Wird über die Gesprächsansicht der Lehrkraft-Seite geöffnet. |

## Datenschutz

- In diesem Ordner liegen nur leere Formulare und Programmcode. Es gibt hier keine Daten von Schülerinnen und Schülern, und es dürfen auch keine hinein.
- Die Seiten haben keinen Server. Eine Sicherheitsregel in jeder Seite (Content-Security-Policy, `connect-src 'none'`) verbietet dem Browser jede Datenübertragung.
- Die Schülerseite verschließt den Bogen mit dem öffentlichen Schlüssel der Lehrkraft („offenes Schloss“). Öffnen kann ihn nur, wer das Lehrkraft-Passwort kennt.
- Die Daten der Lehrkraft liegen verschlüsselt im Browser ihres Geräts und in einer verschlüsselten Sicherungsdatei.
- Namenslisten, zum Beispiel aus dem Notentool oder dem Klassenbuch, werden nur im Browser der Lehrkraft gelesen. Übernommen werden nur die Namen, keine Fotos und keine anderen Angaben.
- Vorgelesen werden nur die festen Texte der Seite, mit der Stimme des Geräts.

## Technik in Kürze

- Reines HTML, CSS und JavaScript, kein Build-Schritt, keine fremden Server, keine Schriften von außen.
- Verschlüsselung: TweetNaCl (X25519, XSalsa20-Poly1305). Der Schlüssel entsteht aus dem Passwort (PBKDF2-HMAC-SHA-512, 300 000 Runden).
- Inhalte (Aussagen, Beispiele, Karten, Ablauf) stehen in `assets/daten.js` und lassen sich dort ändern.
- Einstellungen (öffentlicher Schlüssel, Klassen, IServ-Links, Link zur Anleitung für Lehrkräfte) stehen in `assets/config.js`.
- Der öffentliche Schlüssel der Lehrkraft (Kennung Y4YU-DTJP) ist dort fest eingetragen. Deshalb geht die Schülerseite für alle Klassen auch ohne `#k=…` im Link. Mit `#c=BF26HW-2` am Ende des Links ist die Klasse schon vorgewählt. Ein Schlüssel im Link (`#k=…`) hat Vorrang.
- Die Lehrkraft-Seite prüft beim Einrichten eines Geräts, ob das Passwort zu diesem Schlüssel gehört, und warnt sonst.
- Ändert sich das Lehrkraft-Passwort, muss der neue Schlüssel in `assets/config.js` eingetragen werden. Die Zahl hinter `?v=` in den vier HTML-Dateien wird bei jeder Änderung an `assets/` um eins erhöht.
- Die Codes geben die Schülerinnen und Schüler in IServ ab. Es gibt eine Aufgabe für beide Klassen („BFS-HW · Lernstand · Code abgeben“). Ihre Links stehen in `assets/config.js` (`iserv`, `iservTitel`, `iservLehrkraft`). Am Ende des Bogens führt der Knopf „Zu IServ“ dorthin, im Fenster „Codes einlesen“ der Lehrkraft-Seite der Knopf „Abgaben in IServ öffnen“.
- Beim Einlesen dürfen mehrere Codes ohne Leerzeichen aneinanderhängen. Text davor oder dahinter stört nicht.
- Die Erkennung von Namenslisten (eingefügter Text, CSV, JSON) steht in `assets/namen.js`.
- Im Gespräch zeigt ein Bärchen den aktuellen Schritt (eigene Zeichnung in `assets/figur.js`, Bewegung in `assets/style.css`). Auf der Schürze trägt es das Logo der Nachhaltigen Schülerfirma 13 (`assets/logo-nasch13.png`). Es hüpft zum nächsten Schritt und passt seine Haltung dem Thema des Schritts an. Es steht still, wenn am Gerät „Bewegung reduzieren“ eingestellt ist oder in der Vorbereitung „Bärchen ohne Bewegung“ eingeschaltet wird.
- Die ausführliche Anleitung für Lehrkräfte steht nicht in diesen Seiten, sondern in einer eigenen Edumap für Lehrkräfte. Ihr Link steht in `assets/config.js` (`anleitung`). Die Seite „Hilfe“ der Lehrkraft-Seite zeigt dazu den Knopf „Anleitung für Lehrkräfte öffnen“. Im Gespräch und in der Beamer-Ansicht erscheint er nie. Ohne Link gibt es keinen Knopf.
- Fremde Bausteine und ihre Lizenzen: `assets/vendor/LIZENZEN.txt`.
- Moderationsansicht: In der Gesprächsansicht öffnet „Vergleich-Fenster öffnen“ die Seite `vergleich.html` in einem eigenen Fenster. `assets/spiegel.js` schickt ihr über einen BroadcastChannel (nur im selben Browser, kein Netz) eine bereinigte Kopie von Weg und Tafel. Entfernt werden vorher Uhr, Hinweise, Bemerkungen, Klasse, Lehrkraft-Knöpfe und alles mit der Klasse `nur-lk`. Außerhalb der fünf Schritte zeigt das Fenster nur „Gleich geht es los“. `assets/vergleich.js` übernimmt nur harmlose Bausteine und kann nichts ändern. So kann die Lehrkraft in Teams nur dieses Fenster teilen oder es auf den Beamer ziehen.
