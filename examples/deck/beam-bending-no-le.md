# Bøyning av bjelker

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Spørsmålet

Hvilken av de fire bjelkene overskrider grensen for bøyespenning?

## Historisk bakgrunn

Euler og Bernoullis bjelketeori knytter bøyningen til lasten og bjelkens geometri. Her bærer en fritt opplagt bjelke en punktlast på midten. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Hva vi forteller eyemind

Det største momentet er P×L/4, og motstandsmomentet for det rektangulære tverrsnittet er W×H²/6. Regelen beregner spenningen i kPa og sammenligner brøken med grensen.

## Hva eyemind konkluderer

```text
lett hylle har bøyespenningen 8333,333333333334 kPa.
gulvbjelke har bøyespenningen 11250 kPa.
overbelastet bjelke har bøyespenningen 22500 kPa.
høyere bjelke har bøyespenningen 5000 kPa.
lett hylle får vurderingen innenfor grensen.
gulvbjelke får vurderingen innenfor grensen.
høyere bjelke får vurderingen innenfor grensen.
overbelastet bjelke får vurderingen over grensen.
```

## Hva beviset viser

Resultatet **checked** bekrefter at bare lasten 10 000 N gir en spenning over 12 000 kPa. Sammenligningen bruker eksakt kryssmultiplikasjon.

## Prøv selv

```sh
node bin/eyemind.js examples/beam-bending-no.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-no-le.js examples/beam-bending-no.le
```
