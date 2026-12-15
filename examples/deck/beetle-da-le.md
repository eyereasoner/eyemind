# Boblen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Spørgsmålet

Er Boblen smuk, hvis begge mulige farver er smukke?

## Historisk baggrund

Gentzen beskrev, hvordan man kan slutte fra en disjunktion ved at bevise konklusionen for hvert tilfælde. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hvad vi fortæller eyemind

Boblen er en grøn eller blå bil. Begge farver indebærer skønhed.

## Hvad eyemind konkluderer

```text
Boblen er smuk.
```

## Hvad beviset viser

Resultatet **checked** bekræfter konklusionen for begge farver.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle-da.le
node bin/eyemind.js --check-proof examples/proof/beetle-da-le.jsonld examples/beetle-da.le
```
