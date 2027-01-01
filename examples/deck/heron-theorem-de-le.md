# Heronsche Formel

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## Die Frage

Welche drei Längen bilden ein Dreieck und wie groß ist sein Flächeninhalt?

## Intuitive Antwort

Die meisten, und 3, 4, 5 hat einen Flächeninhalt von 6. Nehmen Sie drei Stäbchen. Sind die beiden kurzen zusammen
länger als das lange, bilden sie ein Dreieck. Sind sie genau gleich lang, liegen sie flach darauf, und es gibt keine
Fläche. Sind sie kürzer, treffen sie sich nie. Ist es ein Dreieck, sagen allein die Längen, wie groß es ist.

## Historischer Hintergrund

In Metrica I.8 berechnet Heron den Flächeninhalt aus den drei Seiten. Sein Dreieck mit den Seiten 7, 8 und 9 kommt auch hier vor. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Was wir eyemind mitteilen

Die Seitenlängen sind in Zehnteln angegeben. Das Vorzeichen eines Produkts aus vier ganzzahligen Faktoren unterscheidet gültige, entartete und ungültige Dreiecke.

## Was eyemind folgert

```text
rechtwinklig hat den Status gültig.
gleichseitig hat den Status gültig.
gleichschenklig hat den Status gültig.
ungleichseitig hat den Status gültig.
gebrochene Seiten hat den Status gültig.
kollinear hat den Status entartet.
zu lang hat den Status ungültig.
Nullseite hat den Status ungültig.
rechtwinklig hat den Flächeninhalt 6,0 Quadrateinheiten.
gleichseitig hat den Flächeninhalt 0,4330127018922193 Quadrateinheiten.
gleichschenklig hat den Flächeninhalt 12,0 Quadrateinheiten.
ungleichseitig hat den Flächeninhalt 26,832815729997478 Quadrateinheiten.
kollinear hat den Flächeninhalt 0,0 Quadrateinheiten.
gebrochene Seiten hat den Flächeninhalt 5,84605155211618 Quadrateinheiten.
rechtwinklig erfüllt die Identität für das Flächenquadrat.
gleichseitig erfüllt die Identität für das Flächenquadrat.
gleichschenklig erfüllt die Identität für das Flächenquadrat.
ungleichseitig erfüllt die Identität für das Flächenquadrat.
kollinear erfüllt die Identität für das Flächenquadrat.
gebrochene Seiten erfüllt die Identität für das Flächenquadrat.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt sechs Flächeninhalte, darunter null im entarteten Fall, und bestätigt das Produkt mit einer zweiten Formel.

## Ausprobieren

```sh
node bin/eyemind.js examples/heron-theorem-de.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-de-le.jsonld examples/heron-theorem-de.le
```
