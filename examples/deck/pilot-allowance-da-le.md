# Forsøg med indkomsttillæg

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Spørgsmålet

Hvor stort er tillægget under indkomstgrænsen? Hvad sker der ved selve grænsen?

## Intuitivt svar

Man får det, der mangler op til grænsen, her 12345,68 eurocent, og præcis ved grænsen ingenting. Det er som at fylde
et glas op til en streg: man hælder det i, der mangler. Er glasset allerede fyldt til stregen, er der ikke noget at
hælde, og ansøgningen afvises. eyemind regner i hundrededele af en cent, så intet går tabt ved afrunding.

## Historisk baggrund

Den nederlandske deltagelseslov fra 2015 giver mulighed for at supplere indkomsten op til et socialt minimum. Det fiktive eksempel viser beregningen med en fast grænse. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Hvad vi fortæller eyemind

Grænsen er 200000 eurocent. Indkomst og tillæg måles i hundrededele af en cent, så subtraktionen er eksakt.

## Hvad eyemind konkluderer

```text
testansøgning får afgørelsen bevilget.
grænsetilfælde får afgørelsen afvist.
testansøgning får et tillæg på 1234568 hundrededele af en eurocent.
grænsetilfælde får et tillæg på 0 hundrededele af en eurocent.
```

## Hvad beviset viser

Resultatet **checked** bekræfter 12345,68 eurocent til testansøgningen og nul i tillæg ved grænsen.

## Prøv selv

```sh
node bin/eyemind.js examples/pilot-allowance-da.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-da-le.jsonld examples/pilot-allowance-da.le
```
