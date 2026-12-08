# Bobla

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=beetle-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Spørsmålet

Er Bobla vakker hvis begge mulige farger er vakre?

## Historisk bakgrunn

Gentzen beskrev hvordan man kan finne en konklusjon fra en disjunksjon ved å bevise den for hvert tilfelle. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hva vi forteller eyemind

Bobla er en grønn eller blå bil. Begge fargene innebærer skjønnhet.

## Hva eyemind konkluderer

```text
Bobla er vakker.
```

## Hva beviset viser

Resultatet **checked** bekrefter konklusjonen for begge fargene.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle-no.le
node bin/eyemind.js --check-proof examples/proof/beetle-no-le.js examples/beetle-no.le
```
