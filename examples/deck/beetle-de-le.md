# Der Käfer

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Die Frage

Ist der Käfer schön, wenn beide möglichen Farben Schönheit bedeuten?

## Intuitive Antwort

Ja, welche Farbe er auch hat. Ist er grün, ist er schön. Ist er blau, ist er auch schön. Man muss also nicht
hinausgehen und nachsehen. Ob er grün ist, ist eine andere Frage, denn er kann ebenso gut blau sein.

## Historischer Hintergrund

Gentzen beschrieb, wie aus einer Disjunktion eine Aussage folgt, wenn sie sich in jedem Fall herleiten lässt. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Was wir eyemind mitteilen

Der Käfer ist ein grünes oder blaues Auto. Beide Farben implizieren Schönheit. `oder` in einem Schluss sagt, dass mindestens eines von beiden gilt, und `es steht fest, dass` fragt, was in jedem Fall gilt.

## Was eyemind folgert

```text
% Abfrage schön
es steht fest, dass der Käfer schön ist.

% Abfrage offener Fall
es ist offen, ob der Käfer grün ist, wie in [der Käfer ist blau, der Käfer ist schön, es ist nie der Fall, dass der Käfer grün ist].
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt die Folgerung für beide Farben.

## Ausprobieren

```sh
node bin/eyemind.js examples/beetle-de.le
node bin/eyemind.js --check-proof examples/proof/beetle-de-le.jsonld examples/beetle-de.le
```
