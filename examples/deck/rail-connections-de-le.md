# Bahnverbindungen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-de-le.js) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-de-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## Die Frage

Welche Orte sind von Nord aus erreichbar?

## Historischer Hintergrund

Euler stellte die Verbindungen zwischen Gebieten im Königsberger Brückenproblem dar. Hier dient ein Netz direkter Verbindungen dazu, erreichbare Orte zu bestimmen. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Was wir eyemind mitteilen

Das fiktive Netz verbindet Nord mit Mitte, Mitte mit Süd und West mit Süd. Eine Direktverbindung genügt, und eine weitere Verbindung kann einen Weg verlängern.

## Was eyemind folgert

Direktverbindungen und eine rekursive Regel zeigen, dass man aus Nord nach Mitte und Süd gelangt.

```text
Nord erreicht Mitte.
Nord erreicht Süd.
```

## Was der Beweis zeigt

Der Beweis nimmt die Direktverbindung nach Mitte und verlängert den Weg über die Verbindung nach Süd. Der Prüfer bestätigt die Antworten zum Programm mit dem Ergebnis **checked**.

## Ausprobieren

Führe das Programm aus und prüfe den gespeicherten Beweis.

```sh
node bin/eyemind.js examples/rail-connections-de.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-de-le.js examples/rail-connections-de.le
```
