# Graykodsräknare

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Frågan

Vilka tillstånd besöker en trebitars Graykodsräknare? Vad händer vid klocksignalen noll?

## Historisk bakgrund

Frank Gray beskrev en reflekterad binärkod där varje övergång till nästa tillstånd ändrar en bit. Kretsen i exemplet följer William F. Clocksins konstruktion. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Vad vi berättar för eyemind

Signalen 1 uppdaterar de tre bitarna enligt grindarnas ekvationer. Signalen 0 behåller tillståndet. Regeln går igenom signalerna i listans ordning.

## Vad eyemind drar för slutsats

```text
hel cykel ger följden [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
växlande klocka ger följden [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
hel cykel ändrar en bit per steg.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar åtta tillstånd i cykeln och en ändrad bit per steg. Med växlande klocka upprepar varje nolla det aktuella tillståndet.

## Prova själv

```sh
node bin/eyemind.js examples/gray-code-counter-sv.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-sv-le.jsonld examples/gray-code-counter-sv.le
```
