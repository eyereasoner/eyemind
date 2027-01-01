# Bibliotheksausleihen in RDF

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-de.ttl) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Die Frage

Welche Ausleihe ist am 28. November 2026 überfällig und wer erhält eine Erinnerung?

## Intuitive Antwort

Ausleihe 1 ist überfällig, und Ann erhält die Erinnerung. Eine Ausleihe ist überfällig, wenn die Frist vorbei und das
Buch nicht zurück ist. Das zweite Buch ist zurück. Das dritte hat noch Zeit. Nur bei Ann trifft beides zu.

## Historischer Hintergrund

Robert Kowalski entwickelte Logical English für gut lesbare Regeln. Hier verwenden die Regeln Ausleihdaten im RDF-Format. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Was wir eyemind mitteilen

In den RDF-Daten stehen Mitglied, Fälligkeitsdatum und gegebenenfalls das Rückgabedatum. Eine Ausleihe ist nach dem Fälligkeitstag überfällig, solange keine Rückgabe erfasst ist.

## Was eyemind folgert

```text
lib:loan1 ist am Tag 2026-11-28 überfällig.
Ann erhält am Tag 2026-11-28 eine Erinnerung.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass nur lib:loan1 überfällig ist und Ann eine Erinnerung erhält.

## Ausprobieren

```sh
node bin/eyemind.js examples/library-loans-de.le examples/data/library-loans-de.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-de-le.jsonld examples/library-loans-de.le examples/data/library-loans-de.ttl
```
