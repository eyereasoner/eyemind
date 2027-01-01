# Ein Bahnnetz mit Zyklen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Die Frage

Welche Städte sind von Amsterdam aus mit der Bahn erreichbar? Ist auch die Rückkehr nach Amsterdam möglich?

## Intuitive Antwort

Brüssel, Paris und Lyon, und ja, man kommt auch wieder nach Amsterdam zurück. Folgen Sie den Zügen und haken Sie jede
Stadt ab, in die Sie kommen. Führt kein Zug mehr in eine neue Stadt, sind Sie fertig. London hat keinen Haken, also
kommt man dort nicht hin.

## Historischer Hintergrund

Die erste Eisenbahn der Niederlande fuhr 1839 auf der kurzen Strecke
zwischen Amsterdam und Haarlem. Bis 1847 reichte sie nach Den Haag und
Rotterdam. Seitdem kann ein Reisender fragen, welche Städte eine Kette von
Zügen erreicht. In der Mathematik heißt das die transitive Hülle der
direkten Verbindungen, und die Regeln hier berechnen sie.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## Was wir eyemind mitteilen

Zwischen Amsterdam und Brüssel und zwischen Brüssel und Paris verkehren Züge in beide Richtungen. Außerdem fährt ein Zug von Paris nach Lyon und einer von London nach Paris.

## Was eyemind folgert

```text
Amsterdam erreicht Brüssel.
Amsterdam erreicht Amsterdam.
Amsterdam erreicht Paris.
Amsterdam erreicht Lyon.
London ist von Amsterdam aus unerreichbar.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die Hülle der Verbindungen einschließlich der Rückkehr nach Amsterdam. Nur London bleibt unerreichbar.

## Ausprobieren

```sh
node bin/eyemind.js examples/train-network-de.le
node bin/eyemind.js --check-proof examples/proof/train-network-de-le.jsonld examples/train-network-de.le
```
