# Diamantegenskapen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Spørsmålet

Hvilke grafer får eller beholder diamantegenskapen når løkkene legges til?

## Historisk bakgrunn

Bezem formaliserte i Isabelle at refleksiv tillukning bevarer diamantegenskapen. Her kontrollerer vi tre konkrete endelige grafer. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Hva vi forteller eyemind

To trinn fra én node må kunne møtes i en felles node med ett trinn til på hver gren. Tillukningen legger en løkke til hver node.

## Hva eyemind konkluderer

```text
opprinnelig har diamantvurderingen oppfylt.
refleksiv tillukning har diamantvurderingen oppfylt.
venstre og høyre møtes i topp i relasjonen refleksiv tillukning.
refleksiv tillukning har diamantvurderingen oppfylt.
opprinnelig har diamantvurderingen brutt.
opprinnelig har diamantvurderingen brutt.
refleksiv tillukning har diamantvurderingen brutt.
```

## Hva beviset viser

Resultatet **checked** bekrefter at tillukningen reparerer den enkle kanten og bevarer den samlede forgreningen. Den åpne forgreningen forblir åpen.

## Prøv selv

```sh
node bin/eyemind.js examples/diamond-property-no.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-no-le.js examples/diamond-property-no.le
```
