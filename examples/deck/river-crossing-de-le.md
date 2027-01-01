# Wolf, Ziege und Kohl

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Die Frage

Wie bringt der Bauer Wolf, Ziege und Kohl in sieben Überfahrten ans linke Ufer?

## Intuitive Antwort

Es gibt zwei Wege. Die Ziege ist das Problem, denn sie kann weder beim Wolf noch beim Kohl bleiben. Also fährt sie
zuerst. Der Trick ist, sie einmal *zurückzubringen*, wenn der Nächste ankommt. Ob das der Wolf oder der Kohl ist,
macht keinen Unterschied, und deshalb gibt es zwei Pläne.

## Historischer Hintergrund

Aufgabe 18 der mittelalterlichen Sammlung Propositiones ad acuendos iuvenes enthält das Rätsel von Wolf, Ziege und Kohl. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Was wir eyemind mitteilen

Der Zustand nennt das Ufer jedes Reisenden. Das Boot nimmt neben dem Bauern höchstens eine Fracht auf. Die Ziege bleibt ohne den Bauern getrennt von Wolf und Kohl.

## Was eyemind folgert

```text
[Ziege, nichts, Wolf, Ziege, Kohl, nichts, Ziege] bringt alle aus [rechts, rechts, rechts, rechts] in höchstens 7 Überfahrten ans linke Ufer.
[Ziege, nichts, Kohl, Ziege, Wolf, nichts, Ziege] bringt alle aus [rechts, rechts, rechts, rechts] in höchstens 7 Überfahrten ans linke Ufer.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt zwei Pläne mit je sieben Überfahrten. Die Ziege fährt jeweils zuerst und zuletzt mit.

## Ausprobieren

```sh
node bin/eyemind.js examples/river-crossing-de.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-de-le.jsonld examples/river-crossing-de.le
```
