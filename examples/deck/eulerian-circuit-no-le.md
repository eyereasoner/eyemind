# Eulerkrets

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Spørsmålet

Hvilke grafer har en lukket vandring som bruker hver kant én gang?

## Historisk bakgrunn

Euler undersøkte vandringer over broene i Königsberg. Graden til en node teller kantene som er knyttet til den. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Hva vi forteller eyemind

Vi finner noder som kan nås fra starten og teller naboene deres. En Eulerkrets krever sammenheng og partallsgrader.

## Hva eyemind konkluderer

```text
v1 har grad 4.
v2 har grad 4.
v3 har grad 4.
v4 har grad 4.
v5 har grad 2.
v6 har grad 4.
grafen får vurderingen krets finnes.
v1 har grad 1.
v2 har grad 2.
v3 har grad 1.
grafen får vurderingen oddetallsgrad.
v1 har grad 2.
v2 har grad 2.
v3 har grad 2.
v4 har grad 2.
v5 har grad 2.
v6 har grad 2.
grafen får vurderingen usammenhengende.
```

## Hva beviset viser

Resultatet **checked** bekrefter kretsen i grafen med seks noder. Den åpne kjeden har oddetallsgrader, og trekantene ligger hver for seg.

## Prøv selv

```sh
node bin/eyemind.js examples/eulerian-circuit-no.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-no-le.js examples/eulerian-circuit-no.le
```
