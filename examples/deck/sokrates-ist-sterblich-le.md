# Sokrates ist sterblich

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-ist-sterblich-le.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-ist-sterblich-le.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-ist-sterblich-le.js) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-ist-sterblich-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-ist-sterblich-le)

## Die Frage

Sokrates ist ein Mensch, und die Klasse der Menschen ist eine Unterklasse der Sterblichen. Zu welchen Klassen gehört Sokrates? Die Fassungen in Logic Script, Notation3 und SPARQL 1.2 RL stellen dieselbe Frage mit derselben Struktur: Eine allgemeine Regel folgt der Klassenhierarchie.

## Historischer Hintergrund

Aristoteles entwickelte eine systematische Lehre der Syllogismen. Das Beispiel mit Sokrates wendet eine allgemeine Regel auf eine Person an. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Was wir eyemind mitteilen

Die Vorlagen `*ein Ding* ist eine Instanz von *einer Klasse*` und `*eine Klasse* ist eine Unterklasse von *einer Klasse*` geben die beiden Satzformen. Die Regel sagt, dass ein Ding eine Instanz von einer Oberklasse ist, wenn das Ding eine Instanz von einer Klasse ist und die Klasse eine Unterklasse von der Oberklasse ist. Die Bedingungen sind Nebensätze mit dem Verb am Ende. Die Fakten sagen, dass Sokrates eine Instanz von Mensch ist und Mensch eine Unterklasse von Sterblich.

## Was eyemind folgert

Die Regel folgt der Hierarchie: Sokrates ist eine Instanz von Mensch und damit auch von Sterblich.

```text
% Abfrage Sterblich
Sokrates ist eine Instanz von Sterblich.
Sokrates ist eine Instanz von Mensch.
```

## Was der Beweis zeigt

Der Beweis wendet die Regel auf die beiden Fakten an, wie in der Fassung in Logic Script. Die Prüfung bestätigt die Antworten im Programm mit dem Urteil **checked**.

## Ausprobieren

Führe das Programm aus und prüfe den gespeicherten Beweis.

```sh
node bin/eyemind.js examples/sokrates-ist-sterblich-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-ist-sterblich-le.js examples/sokrates-ist-sterblich-le.le
```
