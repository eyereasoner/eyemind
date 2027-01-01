# Schnellste Wege

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Die Frage

Welche Wege vom Atrium zum Hafen sind am schnellsten?

## Intuitive Antwort

Zwei sind gleich schnell: durch die Bibliothek und durch den Garten, je zehn Minuten. Der direkte Weg sieht kürzer
aus, dauert aber fünfzehn. Vergleichen Sie alle Wege und behalten Sie die, die kein anderer schlägt. Der Rückweg
spielt keine Rolle, denn im Kreis zu gehen spart nie Zeit.

## Historischer Hintergrund

Dijkstra untersuchte 1959 kürzeste Wege in gewichteten Graphen. Die kurze Schranke hier erlaubt es, alle möglichen Wege aufzulisten. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Was wir eyemind mitteilen

Jeder Weg hat höchstens vier Straßen und kehrt nicht zum Start zurück. Die direkte Straße dauert fünfzehn Minuten.

## Was eyemind folgert

```text
[Atrium, Bibliothek, Hafen] ist ein schnellster Weg von Atrium nach Hafen in 10 Minuten.
[Atrium, Garten, Hafen] ist ein schnellster Weg von Atrium nach Hafen in 10 Minuten.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt zwei schnellste Wege von zehn Minuten, über die Bibliothek und über den Garten.

## Ausprobieren

```sh
node bin/eyemind.js examples/shortest-path-de.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-de-le.jsonld examples/shortest-path-de.le
```
