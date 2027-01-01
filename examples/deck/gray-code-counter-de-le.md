# Graycode-Zähler

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Die Frage

Welche Zustände durchläuft ein Graycode-Zähler mit drei Bits? Was geschieht beim Taktsignal null?

## Intuitive Antwort

Er durchläuft 001, 011, 010, 110, 111, 101, 100 und 000, und bei null bleibt er stehen, wo er ist. Denken Sie an drei
Lichtschalter, von denen man immer nur einen umlegen darf. So sind nie zwei zugleich auf halbem Weg, und niemand liest
eine falsche Zahl. Ist der Takt null, rührt niemand die Schalter an.

## Historischer Hintergrund

Frank Gray beschrieb einen reflektierten Binärcode, bei dem sich beim Übergang zum nächsten Zustand genau ein Bit ändert. Die Schaltung folgt William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Was wir eyemind mitteilen

Das Signal 1 aktualisiert drei Bits gemäß den Gattergleichungen. Das Signal 0 hält den Zustand fest. Die Regel verarbeitet die Signale in Listenreihenfolge.

## Was eyemind folgert

```text
voller Zyklus ergibt die Folge [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
wechselnder Takt ergibt die Folge [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
voller Zyklus ändert pro Schritt ein Bit.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt acht Zustände im Zyklus und den Wechsel eines Bits je Schritt. Beim wechselnden Takt hält jedes Nullsignal den aktuellen Zustand.

## Ausprobieren

```sh
node bin/eyemind.js examples/gray-code-counter-de.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-de-le.jsonld examples/gray-code-counter-de.le
```
