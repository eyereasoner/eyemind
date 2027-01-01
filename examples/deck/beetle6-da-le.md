# Boblen med umulige alternativer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Spørgsmålet

Hvilke egenskaber har Boblen, hvis en bil ikke kan være smuk?

## Intuitivt svar

Den er grøn og rar, og den er ikke nydelig. Stryg muligheder, som en detektiv gør. Her er biler ikke smukke. Blå ville
gøre den smuk, så den er ikke blå, og så er den grøn. En grøn er rar eller nydelig. Nydelig ville også gøre den smuk,
så den er rar.

## Historisk baggrund

Gentzen beskrev, hvordan man kan slutte fra en disjunktion ved at bevise konklusionen for hvert tilfælde. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hvad vi fortæller eyemind

Grøn indebærer rar eller nydelig. Blå og nydelig indebærer smuk, en egenskab som en bil ikke kan have. `eller` i en konklusion siger, at mindst en af de to gælder, og `det er sikkert at` spørger, hvad der gælder i alle tilfælde.

## Hvad eyemind konkluderer

```text
% forespørgsel rar
det er sikkert at Boblen er rar.

% forespørgsel grøn
det er sikkert at Boblen er grøn.

% forespørgsel aldrig nydelig
det er sikkert at det aldrig er tilfældet at Boblen er nydelig.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at først blå og dernæst nydelig udelukkes. Grøn og rar er tilbage.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle6-da.le
node bin/eyemind.js --check-proof examples/proof/beetle6-da-le.jsonld examples/beetle6-da.le
```
