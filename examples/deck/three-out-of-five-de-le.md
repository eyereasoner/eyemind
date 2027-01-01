# Drei von fünf

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Die Frage

Welche Anträge erfüllen mindestens drei der fünf Kriterien?

## Intuitive Antwort

Das Beispiel mit 3 und der vollständige Antrag mit 5. Der knappe hat 2, und der leere hat 0. Nehmen Sie die Checkliste
und zählen Sie die Häkchen. Nur was auf der Liste steht, zählt. Etwas Zusätzliches ist schön, bringt aber keinen
Punkt.

## Historischer Hintergrund

McCulloch und Pitts beschrieben 1943 ein Neuron, das bei Erreichen eines Schwellenwerts aktiv wird. Hier zählt eine Regel die gültigen Kriterien und setzt die Schwelle auf drei. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Was wir eyemind mitteilen

Es zählen nur die Kriterien 1 bis 5. Die vier Anträge erfüllen der Reihe nach drei, zwei, fünf und null gültige Kriterien.

## Was eyemind folgert

```text
die Punktzahl von Beispiel ist 3.
die Punktzahl von Knapp ist 2.
die Punktzahl von Vollständig ist 5.
die Punktzahl von Leer ist 0.
Beispiel ist geeignet.
Vollständig ist geeignet.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die vier Punktzahlen und die beiden Anträge, die die Schwelle erreichen.

## Ausprobieren

```sh
node bin/eyemind.js examples/three-out-of-five-de.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-de-le.jsonld examples/three-out-of-five-de.le
```
