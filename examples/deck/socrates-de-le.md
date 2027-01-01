# Sokrates ist sterblich

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## Die Frage

Sokrates ist ein Mensch, und die Klasse der Menschen ist eine Unterklasse der Sterblichen. Zu welchen Klassen gehört Sokrates? Die Fassungen in Logic Script, Notation3 und SPARQL RL stellen dieselbe Frage mit derselben Struktur: Eine allgemeine Regel folgt der Klassenhierarchie.

## Intuitive Antwort

Zu den Menschen, wie es dasteht, und auch zu den Sterblichen. Denken Sie an eine Schachtel in einer größeren: Was in
der kleinen liegt, liegt auch in der großen. Sokrates liegt in der Schachtel der Menschen, und die liegt in der
Schachtel der Sterblichen. Ein einziger Satz sagt das für alles und für je zwei Schachteln.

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
node bin/eyemind.js examples/socrates-de.le
node bin/eyemind.js --check-proof examples/proof/socrates-de-le.jsonld examples/socrates-de.le
```
