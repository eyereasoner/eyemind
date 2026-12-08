# Bobla med umulige alternativer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Spørsmålet

Hvilke egenskaper har Bobla hvis en bil ikke kan være vakker?

## Historisk bakgrunn

Gentzen beskrev hvordan man kan finne en konklusjon fra en disjunksjon ved å bevise den for hvert tilfelle. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hva vi forteller eyemind

Grønn innebærer trivelig eller pen. Blå og pen innebærer vakker, en egenskap en bil ikke kan ha.

## Hva eyemind konkluderer

```text
Bobla er trivelig.
Bobla har egenskapen grønn.
Bobla har egenskapen trivelig.
```

## Hva beviset viser

Resultatet **checked** bekrefter at først blå og så pen utelukkes. Grønn og trivelig gjenstår.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle6-no.le
node bin/eyemind.js --check-proof examples/proof/beetle6-no-le.js examples/beetle6-no.le
```
