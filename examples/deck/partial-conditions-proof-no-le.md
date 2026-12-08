# Delvilkår med bevis på logisk norsk

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## Spørsmålet

For et fiktivt rabattkort må man være eldre enn 65 den 1. juli 2026 og ha
tjent mindre enn 20 000 € i 2025. Kan man påvise det og samtidig ivareta
personvernet sitt?

## Historisk bakgrunn

Med et nullkunnskapsbevis kan Bo vise kontrolløren at et vilkår er oppfylt,
uten å avsløre fødselsdatoen eller inntekten sin. Alderstesten er også et
eksempel i W3Cs implementeringsveiledning.
[W3C om predikatbevis](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Hva vi forteller eyemind

Ada gir eyemind fødselsdatoen og inntekten sin. Bo gir to bevis til en
kontrollør. For Bo får eyemind bare de to bekreftelsene. Demoen bruker
fiktive testfakta for dem.

Hvert vilkår har et navn. Den samme kortregelen spør for Ada og for Bo om
begge vilkårene er påvist. For hvert vilkår kan grunnlaget være en beregning
eller en bekreftelse.

## Hva eyemind konkluderer

Både Ada og Bo oppfyller vilkårene. Svarene nevner opplysningene som ble
brukt for Ada, og de to bekreftelsene for Bo.

```text
søknad-Ada fra Ada påviser eldre-enn-65 gjennom fødselsdato.
søknad-Ada fra Ada påviser inntekt-under-grense gjennom inntektsopplysning.
søknad-Bo fra Bo påviser eldre-enn-65 gjennom bevisbekreftelse.
søknad-Bo fra Bo påviser inntekt-under-grense gjennom bevisbekreftelse.
søknad-Ada fra Ada oppfyller vilkårene for rabattkortet.
søknad-Bo fra Bo oppfyller vilkårene for rabattkortet.
```

## Hva beviset viser

Rapporten gir `verdict('checked')`. eyemind kontrollerer beregningene for Ada,
og at bekreftelsene for Bo passer til søknaden hans og de to testene. Den
kryptografiske kontrollen hører til den eksterne kontrolløren.

## Prøv selv

```sh
node bin/eyemind.js examples/partial-conditions-proof-no.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-no-le.js examples/partial-conditions-proof-no.le
```

Fjern inntektsbekreftelsen for Bo. Da oppfyller bare Ada fortsatt vilkårene.
