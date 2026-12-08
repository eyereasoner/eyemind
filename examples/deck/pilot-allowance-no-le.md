# Forsøk med inntektstillegg

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Spørsmålet

Hvor stort blir tillegget under inntektsgrensen? Hva skjer akkurat ved grensen?

## Historisk bakgrunn

Den nederlandske deltakelsesloven fra 2015 åpner for å supplere inntekten opp til et sosialt minimum. Det fiktive programmet viser beregningen med en fast grense. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Hva vi forteller eyemind

Grensen er 200000 eurocent. Inntekt og tillegg oppgis i hundredeler av en cent slik at subtraksjonen blir eksakt.

## Hva eyemind konkluderer

```text
testsøknad får vedtaket innvilget.
grensetilfelle får vedtaket avslått.
testsøknad får et tillegg på 1234568 hundredeler av en eurocent.
grensetilfelle får et tillegg på 0 hundredeler av en eurocent.
```

## Hva beviset viser

Resultatet **checked** bekrefter 12345,68 eurocent til testsøknaden og null i tillegg ved grensen.

## Prøv selv

```sh
node bin/eyemind.js examples/pilot-allowance-no.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-no-le.js examples/pilot-allowance-no.le
```
