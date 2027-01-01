# Euklids algoritme

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Spørgsmålet

Hvad er den største fælles divisor for 1071 og 462? Hvordan forkortes 84/126?

## Intuitivt svar

Divisoren er 21, og 84/126 bliver til 2/3. Forestil dig et gulv på 1071 gange 462, der skal dækkes med så store
kvadratiske fliser som muligt. Tag kvadrater på 462 væk, indtil der er en strimmel tilbage, og gør det samme med
strimlen. Det sidste kvadrat, der passer præcist, er din flise: 21. Divider en brøk foroven og forneden med sådan et
tal, og den er så enkel, som den kan blive.

## Historisk baggrund

I bog VII af Elementer finder Euklid det største fælles mål ved gentagen subtraktion. Her samler resten ved heltalsdivision subtraktionerne i én operation. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Hvad vi fortæller eyemind

Når B er positiv, erstatter reglen A og B med B og resten ved division af A med B. Når B er nul, er resultatet A.

## Hvad eyemind konkluderer

```text
parret 1071 og 462 har største fælles divisor 21 og mindste fælles multiplum 23562.
parret 35 og 64 har største fælles divisor 1 og mindste fælles multiplum 2240.
parret 48 og 180 har største fælles divisor 12 og mindste fælles multiplum 720.
35 og 64 er indbyrdes primiske.
84 over 126 forkortes til 2 over 3.
1071 over 462 forkortes til 51 over 22.
17 over 51 forkortes til 1 over 3.
10 over 7 forkortes til 10 over 7.
```

## Hvad beviset viser

Resultatet **checked** bekræfter divisorer, multipla og forkortede brøker. Den største fælles divisor for 1071 og 462 er 21, og 84/126 forkortes til 2/3.

## Prøv selv

```sh
node bin/eyemind.js examples/euclid-da.le
node bin/eyemind.js --check-proof examples/proof/euclid-da-le.jsonld examples/euclid-da.le
```
