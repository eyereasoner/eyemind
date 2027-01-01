# Der Käfer mit verschachtelten Alternativen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Die Frage

Ist der Käfer schön, wenn sich der grüne Zweig weiter aufteilt?

## Intuitive Antwort

Ja. Stellen Sie sich einen Weg vor, der sich immer wieder gabelt. Blau führt sofort zu schön. Die grüne Seite gabelt
sich dreimal und endet an acht Stellen, und jede davon heißt schön. Wo man auch abbiegt, man kommt dort an. Man muss
also den Weg nicht kennen, um das Ziel zu kennen.

## Historischer Hintergrund

Gentzen beschrieb, wie aus einer Disjunktion eine Aussage folgt, wenn sie sich in jedem Fall herleiten lässt. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Was wir eyemind mitteilen

Grün verzweigt sich in nett und hübsch mit je vier Endzweigen. Blau und alle acht Endzweige implizieren Schönheit. `oder` in einem Schluss sagt, dass mindestens eines von beiden gilt, und `es steht fest, dass` fragt, was in jedem Fall gilt.

## Was eyemind folgert

```text
% Abfrage schön
es steht fest, dass der Käfer schön ist.

% Abfrage offener Fall
es ist offen, ob der Käfer nett ist, wie in [der Käfer ist grün, der Käfer ist hübsch, der Käfer ist hübsch1, der Käfer ist hübsch11, der Käfer ist hübsch21, der Käfer ist schön, es ist nie der Fall, dass der Käfer nett ist].
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass jeder Zweig einschließlich blau zur Folgerung führt.

## Ausprobieren

```sh
node bin/eyemind.js examples/beetle12-de.le
node bin/eyemind.js --check-proof examples/proof/beetle12-de-le.jsonld examples/beetle12-de.le
```
