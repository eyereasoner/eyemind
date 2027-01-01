# Schritte einer Markow-Kette

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Die Frage

Wie ändert sich die Verteilung in drei Schritten? Was geschieht, wenn eine Zeile nur 99 Prozent ergibt?

## Intuitive Antwort

Alpha geht von 60 auf etwa 47 Prozent, Beta von 30 auf 35 und Gamma von 10 auf 17. Denken Sie an drei Wassertanks mit
Rohren dazwischen. Bei jedem Schritt fließt ein fester Teil jedes Tanks in die anderen. Zusammen bleiben es 100
Prozent. Ergibt eine Zeile nur 99, ist irgendwo ein Leck. Dann stimmt der Plan nicht, und eyemind rechnet nicht
weiter.

## Historischer Hintergrund

Markow untersuchte 1913 die Abhängigkeit aufeinanderfolgender Buchstaben in Eugen Onegin. In dieser Kette bestimmt der aktuelle Zustand die Übergangswahrscheinlichkeiten. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Was wir eyemind mitteilen

Die Anfangsgewichte sind 60, 30 und 10 von 100. In jedem Schritt werden die Gewichte mit der Matrix multipliziert. Eine gültige Zeile enthält nichtnegative Werte mit Summe 100.

## Was eyemind folgert

```text
alpha hat die gültige Zeile [80, 15, 5].
beta hat die gültige Zeile [10, 70, 20].
gamma hat die gültige Zeile [25, 25, 50].
in Schritt 0 sind die Gewichte [60, 30, 10] von 100.
in Schritt 1 sind die Gewichte [5350, 3250, 1400] von 10000.
in Schritt 2 sind die Gewichte [495500, 342750, 161750] von 1000000.
in Schritt 3 sind die Gewichte [47111250, 35468750, 17420000] von 100000000.
alpha hat die gültige Zeile [80, 15, 5].
gamma hat die gültige Zeile [25, 25, 50].
in Schritt 0 sind die Gewichte [60, 30, 10] von 100.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die drei Aktualisierungen für die gültige Matrix. Bei einer unvollständigen Zeile bleibt nur die Anfangsverteilung.

## Ausprobieren

```sh
node bin/eyemind.js examples/markov-chain-de.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-de-le.jsonld examples/markov-chain-de.le
```
