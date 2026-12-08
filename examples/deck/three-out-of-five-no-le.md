# Tre av fem

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Spørsmålet

Hvilke søknader oppfyller minst tre av de fem kriteriene?

## Historisk bakgrunn

McCulloch og Pitts beskrev i 1943 en nervecelle som aktiveres når en terskel nås. Her teller en regel de gyldige kriteriene og setter terskelen til tre. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Hva vi forteller eyemind

Bare kriteriene 1 til 5 teller. De fire søknadene oppfyller henholdsvis tre, to, fem og null gyldige kriterier.

## Hva eyemind konkluderer

```text
poengsummen for eksempel er 3.
poengsummen for nesten er 2.
poengsummen for fullstendig er 5.
poengsummen for tom er 0.
eksempel kvalifiserer.
fullstendig kvalifiserer.
```

## Hva beviset viser

Resultatet **checked** bekrefter de fire poengsummene og de to søknadene som når terskelen.

## Prøv selv

```sh
node bin/eyemind.js examples/three-out-of-five-no.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-no-le.js examples/three-out-of-five-no.le
```
