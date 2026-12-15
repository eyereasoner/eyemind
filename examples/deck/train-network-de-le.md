# Ein Bahnnetz mit Zyklen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Die Frage

Welche Städte sind von Amsterdam aus mit der Bahn erreichbar? Ist auch die Rückkehr nach Amsterdam möglich?

## Historischer Hintergrund

Roy und Warshall untersuchten die transitive Hülle. Sie enthält alle Verbindungen, die sich aus aufeinanderfolgenden direkten Strecken ergeben. Hier beschreiben Regeln diese Beziehung. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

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
