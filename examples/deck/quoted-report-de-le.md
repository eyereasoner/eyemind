# Zitierte Berichte

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-de.n3) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Die Frage

Welcher Bericht gibt für Milan den Gehwert 4 an? Welcher Messwert wurde aufgezeichnet?

## Intuitive Antwort

Der ursprüngliche Bericht gibt 4 an, und aufgezeichnet wurde 6. Ein Bericht ist ein Satz in Anführungszeichen. Man
kann lesen, was dasteht, ohne es zu glauben. Schauen Sie also ins Zitat, um zu sehen, wer was behauptet, und
außerhalb, um zu sehen, was gemessen wurde.

## Historischer Hintergrund

Das doppelte Anführungszeichen begann am Rand. In Handschriften des 15.
Jahrhunderts stand außen neben jeder Zeile einer wichtigen Stelle ein
Zeichen, und nicht immer war sie ein Zitat. Später sagten die Zeichen: Das
sind die Worte eines anderen. Diesen Unterschied brauchen die Berichte hier.
Ein Bericht kann einen Wert von 4 behaupten, während die Messung etwas
anderes sagt.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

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
