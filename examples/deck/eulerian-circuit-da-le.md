# Eulerkreds

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Spørgsmålet

Hvilke grafer har en lukket vandring, der bruger hver kant én gang?

## Intuitivt svar

Kun den første. Hver gang man går gennem et punkt, skal man bruge en kant til at komme ind og en til at gå ud. Hvert
punkt skal altså have et lige antal kanter. Kæden har løse ender, og der sidder man fast. De to trekanter er gode hver
for sig, men ingen vej fører fra den ene til den anden.

## Historisk baggrund

Euler undersøgte vandringer over Königsbergs broer. En knudes grad tæller de kanter, der støder op til den. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Hvad vi fortæller eyemind

Vi finder knuder, som kan nås fra starten, og tæller deres naboer. En Eulerkreds kræver sammenhæng og lige grader.

## Hvad eyemind konkluderer

```text
v1 har grad 4.
v2 har grad 4.
v3 har grad 4.
v4 har grad 4.
v5 har grad 2.
v6 har grad 4.
grafen får vurderingen kreds findes.
v1 har grad 1.
v2 har grad 2.
v3 har grad 1.
grafen får vurderingen ulige grad.
v1 har grad 2.
v2 har grad 2.
v3 har grad 2.
v4 har grad 2.
v5 har grad 2.
v6 har grad 2.
grafen får vurderingen ikke sammenhængende.
```

## Hvad beviset viser

Resultatet **checked** bekræfter kredsen i grafen med seks knuder. Den åbne kæde har ulige grader, og trekanterne er adskilt.

## Prøv selv

```sh
node bin/eyemind.js examples/eulerian-circuit-da.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-da-le.jsonld examples/eulerian-circuit-da.le
```
