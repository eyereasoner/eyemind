# Boblen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Spørgsmålet

Er Boblen smuk, hvis begge mulige farver er smukke?

## Intuitivt svar

Ja, hvilken farve den end har. Er den grøn, er den smuk. Er den blå, er den også smuk. Man behøver altså ikke gå ud og
se efter. At den er grøn, er en anden sag, for den kan lige så godt være blå.

## Historisk baggrund

Gentzen beskrev, hvordan man kan slutte fra en disjunktion ved at bevise konklusionen for hvert tilfælde. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hvad vi fortæller eyemind

Boblen er en grøn eller blå bil. Begge farver indebærer skønhed. `eller` i en konklusion siger, at mindst en af de to gælder, og `det er sikkert at` spørger, hvad der gælder i alle tilfælde.

## Hvad eyemind konkluderer

```text
% forespørgsel smuk
det er sikkert at Boblen er smuk.

% forespørgsel åbent tilfælde
det er åbent om Boblen er grøn, som i [Boblen er blå, Boblen er smuk, det er aldrig tilfældet at Boblen er grøn].
```

## Hvad beviset viser

Resultatet **checked** bekræfter konklusionen for begge farver.

## Prøv selv

```sh
node bin/eyemind.js examples/beetle-da.le
node bin/eyemind.js --check-proof examples/proof/beetle-da-le.jsonld examples/beetle-da.le
```
