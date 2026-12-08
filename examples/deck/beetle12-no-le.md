# Bobla med alternativer i flere ledd

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Spørsmålet

Er Bobla vakker når den grønne greina deler seg flere ganger?

## Historisk bakgrunn

Gentzen beskrev hvordan man kan finne en konklusjon fra en disjunksjon ved å bevise den for hvert tilfelle. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hva vi forteller eyemind

Grønn deler seg i trivelig og pen, med fire endegrener hver. Blå og de åtte endegrenene innebærer skjønnhet.

## Hva eyemind konkluderer

```text
Bobla er vakker.
```

## Hva beviset viser

Resultatet **checked** bekrefter at alle grenene, også blå, fører til konklusjonen.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle12-no.le
node bin/eyemind.js --check-proof examples/proof/beetle12-no-le.js examples/beetle12-no.le
```
