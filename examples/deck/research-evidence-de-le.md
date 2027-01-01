# Sich wandelnde Forschungsbelege

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Die Frage

Ein fiktives Forschungsteam fragt, ob reflektierende Dächer die höchsten Innentemperaturen senken. Ein Pilot meldet Abkühlung, eine Replikation einen unklaren Effekt, und eine Korrektur der Replikation schließlich Abkühlung. Wie ändert sich die Bewertung, und welche Berichte stützen jede Prüfung?

## Intuitive Antwort

Von „vorläufig gestützt“ über „gemischt“ zu „wiederholt gestützt“. Ein Urteil gehört zu einem Datum. Im März konnte
man von der Korrektur im April nichts wissen. Jede Bewertung schaut also nur auf das, was damals da war. Die Korrektur
tritt an die Stelle des alten Berichts, löscht ihn aber nicht. Man sieht noch immer, warum man im März zweifelte.

## Historischer Hintergrund

Der Begriff Replikationskrise entstand Anfang der 2010er Jahre, als Forschende bemerkten, dass viele veröffentlichte Ergebnisse einer Wiederholung nicht standhielten. 2015 wiederholte das Reproducibility Project: Psychology unter der Koordination von Brian Nosek 100 Studien; von 97 Originalstudien mit signifikanten Effekten wurden 36 % erfolgreich repliziert. Das Beispiel schließt ebenso über eine fiktive Studie. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Was wir eyemind mitteilen

Jeder Bericht ist ein datiertes Faktum. Eine Prüfung verwendet je Studie den letzten bis zu ihrem Datum veröffentlichten Bericht, ausgewählt mit Negation. Die Prüfpraxis zählt die Studien mit Abkühlung und mit unklarem Effekt.

## Was eyemind folgert

```text
mit Stand 2026-01-31 hat die Hypothese die Bewertung keine-Befunde.
mit Stand 2026-02-10 hat die Hypothese die Bewertung vorläufige-Stützung.
mit Stand 2026-03-10 hat die Hypothese die Bewertung gemischte-Befunde.
mit Stand 2026-04-10 hat die Hypothese die Bewertung replizierte-Stützung.
Pilotbericht liefert Abkühlung für Dachpilot mit Stand 2026-02-10.
Pilotbericht liefert Abkühlung für Dachpilot mit Stand 2026-03-10.
Replikationsbericht liefert unklarer-Effekt für Dachreplikation mit Stand 2026-03-10.
Pilotbericht liefert Abkühlung für Dachpilot mit Stand 2026-04-10.
Korrekturbericht liefert Abkühlung für Dachreplikation mit Stand 2026-04-10.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass jede Prüfung die richtigen Berichte aus dem Publikationsverlauf gewählt und die Prüfpraxis auf sie angewendet hat.

## Ausprobieren

```sh
node bin/eyemind.js examples/research-evidence-de.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-de-le.jsonld examples/research-evidence-de.le
```

Verschieben Sie die Korrektur auf den `2026-04-11`: die Prüfung vom 10. April bleibt dann bei gemischte-Befunde, und die Ausgabe meldet die Abweichungen.
