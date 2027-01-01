# Benannte Graphen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-de.trig) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Die Frage

Welcher Graph enthält welchen Gehwert von Milan?

## Intuitive Antwort

Der ursprüngliche Bericht enthält die 4, die Korrektur die 6. Jeder Graph ist eine Mappe mit einem Namen darauf.
eyemind liest den Wert *und* den Namen der Mappe, in der er lag. Die beiden Zahlen widersprechen sich also nicht: Es
ist das, was zwei Dokumente sagen.

## Historischer Hintergrund

Seit 2014 ist TriG eine W3C-Empfehlung. In diesem RDF-Datensatz trägt jeder benannte Graph den Namen seines Berichts. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Was wir eyemind mitteilen

Der ursprüngliche Bericht nennt den Wert 4, die Korrektur den Wert 6. Die Vorlage fragt nach Person, Wert und Graphname. Der Wert 9 steht im unbenannten Standardgraphen.

## Was eyemind folgert

```text
ex:milan hat den Gehwert 4 im Graphen ex:original.
ex:milan hat den Gehwert 6 im Graphen ex:corrected.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt beide Werte zusammen mit den zugehörigen Graphnamen.

## Ausprobieren

```sh
node bin/eyemind.js examples/named-graphs-de.le examples/data/named-graphs-de.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-de-le.jsonld examples/named-graphs-de.le examples/data/named-graphs-de.trig
```
