# Bøjning af bjælker

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Spørgsmålet

Hvilken af de fire bjælker overskrider grænsen for bøjespænding?

## Intuitivt svar

Den overbelastede, med 22500 kPa. Læg en lineal over et hul, og tryk. Fladt bøjer den let, på højkant næsten ikke.
Højden tæller dobbelt. Dobbelt last giver dobbelt spænding, og derfor går den overbelastede bjælke over grænsen. Den
højere, med 5000, ligger langt under.

## Historisk baggrund

Euler og Bernoullis bjælketeori forbinder bøjning med lasten og bjælkens geometri. Her bærer en simpelt understøttet bjælke en punktlast på midten. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Hvad vi fortæller eyemind

Det største moment er P×L/4, og modstandsmomentet for det rektangulære tværsnit er W×H²/6. Reglen beregner spændingen i kPa og sammenligner brøken med grænsen.

## Hvad eyemind konkluderer

```text
let hylde har bøjespændingen 8333,333333333334 kPa.
gulvbjælke har bøjespændingen 11250 kPa.
overbelastet bjælke har bøjespændingen 22500 kPa.
højere bjælke har bøjespændingen 5000 kPa.
let hylde får vurderingen inden for grænsen.
gulvbjælke får vurderingen inden for grænsen.
højere bjælke får vurderingen inden for grænsen.
overbelastet bjælke får vurderingen over grænsen.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at kun lasten 10 000 N giver en spænding over 12 000 kPa. Sammenligningen bruger eksakt krydsmultiplikation.

## Prøv selv

```sh
node bin/eyemind.js examples/beam-bending-da.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-da-le.jsonld examples/beam-bending-da.le
```
