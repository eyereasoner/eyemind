# Zitierte Berichte

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-de.n3) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Die Frage

Welcher Bericht gibt für Milan den Gehwert 4 an? Welcher Messwert wurde aufgezeichnet?

## Historischer Hintergrund

Dörthe Arndt und Pierre-Antoine Champin beschreiben, wie Notation3 zitierte Graphen als Werte verwendet. Hier zitiert jeder Bericht einen Graphen mit seiner Aussage. [Arndt & Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Was wir eyemind mitteilen

Die Regel sucht den Gehwert im zitierten Graphen. Der aufgezeichnete Messwert steht außerhalb des Zitats.

## Was eyemind folgert

```text
ex:original nennt den Gehwert 4 für ex:milan.
ex:milan hat den aufgezeichneten Gehwert 6.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt den Wert 4 im ursprünglichen Bericht und den Wert 6 außerhalb des Zitats.

## Ausprobieren

```sh
node bin/eyemind.js examples/quoted-report-de.le examples/data/quoted-report-de.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-de-le.jsonld examples/quoted-report-de.le examples/data/quoted-report-de.n3
```
