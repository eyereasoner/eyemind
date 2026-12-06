# Sokrates ist sterblich

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-ist-sterblich-le.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-ist-sterblich-le.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-ist-sterblich-le.js) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-ist-sterblich-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-ist-sterblich-le)

## Die Frage

Was folgt über Sokrates?

## Historischer Hintergrund

Aristoteles entwickelte eine systematische Lehre der Syllogismen. Das Beispiel mit Sokrates wendet eine allgemeine Regel auf eine Person an. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Was wir eyemind mitteilen

Alle Menschen sind sterblich und Sokrates ist ein Mensch.

## Was eyemind folgert

Aus der allgemeinen Regel für Menschen folgt, dass Sokrates sterblich ist.

```text
Sokrates ist sterblich.
```

## Was der Beweis zeigt

Der Beweis wendet die Sterblichkeitsregel auf die Tatsache an, dass Sokrates ein Mensch ist. Der Prüfer bestätigt die Antworten zum Programm mit dem Ergebnis **checked**.

## Ausprobieren

Führe das Programm aus und prüfe den gespeicherten Beweis.

```sh
node bin/eyemind.js examples/sokrates-ist-sterblich-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-ist-sterblich-le.js examples/sokrates-ist-sterblich-le.le
```
