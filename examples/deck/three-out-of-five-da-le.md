# Tre af fem

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Spørgsmålet

Hvilke ansøgninger opfylder mindst tre af de fem kriterier?

## Intuitivt svar

Eksemplet med 3 og den fuldstændige med 5. Den, der næsten når det, har 2, og den tomme har 0. Tag listen, og tæl
fluebenene. Kun det, der står på listen, tæller: noget ekstra er pænt, men giver ingen point.

## Historisk baggrund

McCulloch og Pitts beskrev i 1943 en nervecelle, som aktiveres, når en tærskel nås. Her tæller en regel de gyldige kriterier og sætter tærsklen til tre. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Hvad vi fortæller eyemind

Kun kriterium 1 til 5 tæller. De fire ansøgninger opfylder henholdsvis tre, to, fem og nul gyldige kriterier.

## Hvad eyemind konkluderer

```text
scoren for eksempel er 3.
scoren for næsten er 2.
scoren for fuldstændig er 5.
scoren for tom er 0.
eksempel kvalificerer sig.
fuldstændig kvalificerer sig.
```

## Hvad beviset viser

Resultatet **checked** bekræfter de fire scorer og de to ansøgninger, der når tærsklen.

## Prøv selv

```sh
node bin/eyemind.js examples/three-out-of-five-da.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-da-le.jsonld examples/three-out-of-five-da.le
```
