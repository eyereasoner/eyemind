# Biegung von Balken

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Die Frage

Welcher der vier Balken überschreitet die zulässige Biegespannung?

## Intuitive Antwort

Der überlastete, mit 22500 kPa. Legen Sie ein Lineal über einen Spalt und drücken Sie darauf. Flach biegt es sich
leicht, hochkant kaum. Die Höhe zählt doppelt. Doppelte Last gibt doppelte Spannung, und darum geht der überlastete
Balken über die Grenze. Der höhere bleibt mit 5000 weit darunter.

## Historischer Hintergrund

Die Theorie von Euler und Bernoulli verknüpft die Biegung mit der Last und der Geometrie des Balkens. Hier wirkt eine Einzellast in der Mitte eines Balkens auf zwei Auflagern. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Was wir eyemind mitteilen

Das maximale Moment beträgt P×L/4 und das Widerstandsmoment des rechteckigen Querschnitts W×H²/6. Die Regel berechnet die Spannung in kPa und vergleicht den Bruch mit dem Grenzwert.

## Was eyemind folgert

```text
leichtes Regal hat die Biegespannung 8333,333333333334 kPa.
Deckenbalken hat die Biegespannung 11250 kPa.
überlasteter Balken hat die Biegespannung 22500 kPa.
höherer Balken hat die Biegespannung 5000 kPa.
leichtes Regal erhält das Urteil zulässig.
Deckenbalken erhält das Urteil zulässig.
höherer Balken erhält das Urteil zulässig.
überlasteter Balken erhält das Urteil überlastet.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass nur bei 10 000 N Last die Spannung über 12 000 kPa liegt. Der Vergleich erfolgt durch exakte Kreuzmultiplikation.

## Ausprobieren

```sh
node bin/eyemind.js examples/beam-bending-de.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-de-le.jsonld examples/beam-bending-de.le
```
