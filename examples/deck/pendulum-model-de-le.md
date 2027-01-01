# Ein Pendelmodell mit Größen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-de-le.jsonld) · [Spielwiese](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## Die Frage

Welche Toleranz um zwei Sekunden hält ein 100 cm langes Pendel bei kleinen Schwingungen ein?

## Intuitive Antwort

Die von einer Hundertstelsekunde ja, die von einer Tausendstel nein. Das Pendel liegt etwa sechs Tausendstel daneben.
Machen Sie aus 100 Zentimetern zuerst 1 Meter, denn die Formel will Meter. Setzen Sie dann die Länge und die
Schwerkraft ein. Ob es „gut genug“ ist, hängt davon ab, wie streng man ist, und nicht vom Pendel.

## Historischer Hintergrund

In Horologium Oscillatorium (1673) beschrieb Christiaan Huygens seine Pendeluhr für astronomische Beobachtungen. Er untersuchte eine Zykloidenbahn, um gleiche Perioden bei unterschiedlichen Auslenkungen zu erhalten.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Was wir eyemind mitteilen

Die positive Länge L und die positive Beschleunigung g bestimmen die Periode T. Der Quotient L / g hat die Dimension Zeit zum Quadrat.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Was eyemind folgert

Die Periode beträgt ungefähr 2,00607 s. Sie liegt innerhalb der Toleranz von 0,01 s und außerhalb der von 0,001 s.

```text
Größe T ist 2,0060666807106475 s.
Prüfung 1 hat Status bestanden.
Prüfung 2 hat Status fehlgeschlagen.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die Umrechnung, die Berechnung und die beiden Prüfungen unter den Annahmen des Modells.

## Ausprobieren

```sh
node bin/eyemind.js examples/pendulum-model-de.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-de-le.jsonld examples/pendulum-model-de.le
```
