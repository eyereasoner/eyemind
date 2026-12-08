# Ulven, geita og kålen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Spørsmålet

Hvordan kan bonden få ulven, geita og kålen til venstre bredd på sju kryssinger?

## Historisk bakgrunn

Oppgave 18 i middelaldersamlingen Propositiones ad acuendos iuvenes inneholder gåten om ulven, geita og kålen. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Hva vi forteller eyemind

En tilstand angir bredden til hver reisende. Båten tar høyst én last i tillegg til bonden. Uten bonden må geita holdes borte fra ulven og kålen.

## Hva eyemind konkluderer

```text
[geit, ingenting, ulv, geit, kål, ingenting, geit] bringer alle fra [høyre, høyre, høyre, høyre] til venstre bredd på høyst 7 kryssinger.
[geit, ingenting, kål, geit, ulv, ingenting, geit] bringer alle fra [høyre, høyre, høyre, høyre] til venstre bredd på høyst 7 kryssinger.
```

## Hva beviset viser

Resultatet **checked** bekrefter to planer med sju kryssinger. Geita er med først og sist i begge.

## Prøv selv

```sh
node bin/eyemind.js examples/river-crossing-no.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-no-le.js examples/river-crossing-no.le
```
