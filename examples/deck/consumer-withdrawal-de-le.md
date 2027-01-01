# Widerruf eines Onlinekaufs

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## Die Frage

Nach der EU-Verbraucherrechterichtlinie kann widerrufen, wer im Fernabsatz kauft, binnen 14 Tagen ohne Angabe von Gründen. Ein Onlineshop erhält sieben Widerrufe. Wann endet jede Frist, welche Widerrufe zählen, welche Bestellungen haben kein Widerrufsrecht, und was muss der Shop bis wann erstatten?

## Intuitive Antwort

Drei Widerrufe zählen, die Jacke kommt zwei Tage zu spät, und bei drei Bestellungen gibt es kein Widerrufsrecht.
Denken Sie an eine Eieruhr von 14 Tagen. Bei Waren läuft sie ab der Ankunft. Bei der Kaffeemaschine lief sie länger,
weil der Shop erst im April über das Recht informierte. Einen gravierten Ring, eine geöffnete Gesichtscreme und eine
fertige Reparatur kann man nicht noch einmal verkaufen. Dort beginnt die Uhr also nie.

## Historischer Hintergrund

Die Richtlinie von 2011 fasste die Regeln für Fernabsatz und außerhalb von Geschäftsräumen geschlossene Verträge in einem Rechtsakt zusammen und hob die Richtlinien 97/7/EG und 85/577/EWG auf. Ihre Widerrufsregelung liefert die Fristen, Ausnahmen und Erstattungspflichten des Beispiels. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Was wir eyemind mitteilen

Jede Regel ist eine Bestimmung: der Fristbeginn (Artikel 9 Absatz 2), das Ende 14 Kalendertage später (Artikel 9 Absatz 1), eine verspätete Belehrung (Artikel 10 Absatz 2), die Ausschlüsse (Artikel 16), die Wirksamkeit (Artikel 11 Absatz 2) und die Erstattung als Summe aller Beträge (Artikel 13).

## Was eyemind folgert

```text
die Widerrufsfrist von Kopfhörerbestellung endet am 2026-03-18.
die Widerrufsfrist von Jackenbestellung endet am 2026-03-18.
die Widerrufsfrist von Sprachkursbuchung endet am 2026-03-16.
die Widerrufsfrist von Kaffeemaschinenbestellung endet am 2026-04-24.
das Widerrufsrecht zu Heizkesselreparatur ist nach Artikel 16(a) ausgeschlossen.
das Widerrufsrecht zu Gravurringbestellung ist nach Artikel 16(c) ausgeschlossen.
das Widerrufsrecht zu Gesichtscremebestellung ist nach Artikel 16(e) ausgeschlossen.
der Widerruf von Kopfhörerbestellung ist wirksam.
der Widerruf von Kaffeemaschinenbestellung ist wirksam.
der Widerruf von Sprachkursbuchung ist wirksam.
der Widerruf von Jackenbestellung ist verspätet.
der Unternehmer muss 125 für Kopfhörerbestellung bis 2026-03-29 erstatten.
der Unternehmer muss 210 für Kaffeemaschinenbestellung bis 2026-05-04 erstatten.
der Unternehmer muss 300 für Sprachkursbuchung bis 2026-03-24 erstatten.
der Unternehmer darf die Erstattung für Kaffeemaschinenbestellung zurückhalten.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt jede Frist, jeden Ausschluss und jede Erstattung aus den angegebenen Fakten, und dass für die Kaffeemaschine keine Rücksendung vorliegt.

## Ausprobieren

```sh
node bin/eyemind.js examples/consumer-withdrawal-de.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-de-le.jsonld examples/consumer-withdrawal-de.le
```

Fügen Sie hinzu, dass `Kaffeemaschinenbestellung` am `2026-04-25` zurückgeschickt wurde: der Shop darf die Erstattung dann nicht mehr zurückhalten.
