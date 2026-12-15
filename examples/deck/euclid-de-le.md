# Euklidischer Algorithmus

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Die Frage

Was ist der größte gemeinsame Teiler von 1071 und 462? Wie lässt sich 84/126 kürzen?

## Historischer Hintergrund

In Buch VII der Elemente bestimmt Euklid das größte gemeinsame Maß durch wiederholte Subtraktion. Der Divisionsrest fasst hier mehrere Subtraktionen zusammen. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Was wir eyemind mitteilen

Bei positivem B ersetzt die Regel A und B durch B und den Rest der Division von A durch B. Bei B gleich null ist A das Ergebnis.

## Was eyemind folgert

```text
das Paar 1071 und 462 hat den größten gemeinsamen Teiler 21 und das kleinste gemeinsame Vielfache 23562.
das Paar 35 und 64 hat den größten gemeinsamen Teiler 1 und das kleinste gemeinsame Vielfache 2240.
das Paar 48 und 180 hat den größten gemeinsamen Teiler 12 und das kleinste gemeinsame Vielfache 720.
35 und 64 sind teilerfremd.
84 durch 126 kürzt sich zu 2 durch 3.
1071 durch 462 kürzt sich zu 51 durch 22.
17 durch 51 kürzt sich zu 1 durch 3.
10 durch 7 kürzt sich zu 10 durch 7.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt Teiler, Vielfache und gekürzte Brüche. Der größte gemeinsame Teiler von 1071 und 462 ist 21, und 84/126 kürzt sich zu 2/3.

## Ausprobieren

```sh
node bin/eyemind.js examples/euclid-de.le
node bin/eyemind.js --check-proof examples/proof/euclid-de-le.jsonld examples/euclid-de.le
```
