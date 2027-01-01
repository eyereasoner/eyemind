# Der Käfer mit unmöglichen Alternativen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Die Frage

Welche Eigenschaften hat der Käfer, wenn kein Auto schön sein kann?

## Intuitive Antwort

Er ist grün und nett, und nicht hübsch. Streichen Sie durch, wie ein Detektiv es tut. Autos sind hier nicht schön.
Blau würde ihn schön machen, also ist er nicht blau, und dann ist er grün. Ein grüner ist nett oder hübsch. Auch
hübsch würde ihn schön machen, also ist er nett.

## Historischer Hintergrund

Gentzen beschrieb, wie aus einer Disjunktion eine Aussage folgt, wenn sie sich in jedem Fall herleiten lässt. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Was wir eyemind mitteilen

Grün impliziert nett oder hübsch. Blau und hübsch implizieren schön, doch ein Auto kann diese Eigenschaft nicht haben. `oder` in einem Schluss sagt, dass mindestens eines von beiden gilt, und `es steht fest, dass` fragt, was in jedem Fall gilt.

## Was eyemind folgert

```text
% Abfrage nett
es steht fest, dass der Käfer nett ist.

% Abfrage grün
es steht fest, dass der Käfer grün ist.

% Abfrage nie hübsch
es steht fest, dass es nie der Fall ist, dass der Käfer hübsch ist.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass zuerst blau und danach hübsch entfällt. Grün und nett bleiben übrig.

## Ausprobieren

```sh
node bin/eyemind.js examples/beetle6-de.le
node bin/eyemind.js --check-proof examples/proof/beetle6-de-le.jsonld examples/beetle6-de.le
```
