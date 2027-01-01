# Eulerkreis

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Die Frage

Welche Graphen erlauben einen geschlossenen Kantenzug, der jede Kante einmal benutzt?

## Intuitive Antwort

Nur der erste. Jedes Mal, wenn man durch einen Punkt geht, braucht man eine Kante zum Hineingehen und eine zum
Hinausgehen. Jeder Punkt braucht also eine gerade Zahl von Kanten. Die Kette hat lose Enden, und dort bleibt man
stecken. Die beiden Dreiecke sind jedes für sich in Ordnung, aber es führt kein Weg vom einen zum anderen.

## Historischer Hintergrund

Euler untersuchte Spaziergänge über die Königsberger Brücken. Der Grad eines Knotens zählt die dort anliegenden Kanten. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Was wir eyemind mitteilen

Wir suchen die vom Start aus erreichbaren Knoten und zählen ihre Nachbarn. Ein Eulerkreis erfordert Zusammenhang und gerade Grade.

## Was eyemind folgert

```text
v1 hat den Grad 4.
v2 hat den Grad 4.
v3 hat den Grad 4.
v4 hat den Grad 4.
v5 hat den Grad 2.
v6 hat den Grad 4.
der Graph erhält das Urteil Kreis vorhanden.
v1 hat den Grad 1.
v2 hat den Grad 2.
v3 hat den Grad 1.
der Graph erhält das Urteil ungerader Grad.
v1 hat den Grad 2.
v2 hat den Grad 2.
v3 hat den Grad 2.
v4 hat den Grad 2.
v5 hat den Grad 2.
v6 hat den Grad 2.
der Graph erhält das Urteil nicht zusammenhängend.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt den Kreis im Graphen mit sechs Knoten. Die offene Kette hat ungerade Grade, die beiden Dreiecke sind getrennt.

## Ausprobieren

```sh
node bin/eyemind.js examples/eulerian-circuit-de.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-de-le.jsonld examples/eulerian-circuit-de.le
```
