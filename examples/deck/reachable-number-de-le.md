# Erreichbare Zahlen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Die Frage

Null ist erreichbar, ebenso der Nachfolger jeder erreichbaren Zahl. Ist 3 erreichbar?

## Intuitive Antwort

Ja: 3 kommt von 2, 2 von 1 und 1 von 0. Es ist wie eine Leiter. Man steht auf der untersten Sprosse, und von jeder
Sprosse kommt man auf die nächste. Die Schwierigkeit liegt darin, wie die Regel fragt. Sie fragt nach *irgendeiner*
erreichbaren Zahl, und davon gibt es kein Ende. eyemind merkt sich, was es gefunden hat, und hört auf, sobald es die 3
hat.

## Historischer Hintergrund

Tamaki und Sato beschrieben 1986, wie man Antworten während der Suche in Tabellen speichert. Das Beispiel nutzt dieses Verfahren für eine rekursive Abfrage über natürliche Zahlen. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Was wir eyemind mitteilen

Die Regel sucht zuerst eine erreichbare Zahl und addiert danach eins. Mit `--tabling` endet die Suche, sobald die Abfrage nach 3 beantwortet ist.

## Was eyemind folgert

```text
3 ist erreichbar.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die Herleitung der Zahl 3 aus der Zahl 0.

## Ausprobieren

```sh
node bin/eyemind.js --tabling examples/reachable-number-de.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-de-le.jsonld --tabling examples/reachable-number-de.le
```
