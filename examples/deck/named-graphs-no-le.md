# Navngitte grafer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-no.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-no.trig) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Spørsmålet

Hvilken graf inneholder hvilken gangskår for Milan?

## Historisk bakgrunn

W3C publiserte TriG som anbefaling i 2014. I dette RDF-datasettet gir hver rapport navn til sin graf. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Hva vi forteller eyemind

Den opprinnelige rapporten oppgir 4, og rettelsen oppgir 6. Malen spør etter person, skår og grafnavn. Skåren 9 står i standardgrafen, som mangler navn.

## Hva eyemind konkluderer

```text
ex:milan har gangskåren 4 i grafen ex:original.
ex:milan har gangskåren 6 i grafen ex:corrected.
```

## Hva beviset viser

Resultatet **checked** bekrefter begge skårene med de tilhørende grafnavnene.

## Prøv selv

```sh
node bin/eyemind.js examples/named-graphs-no.le examples/data/named-graphs-no.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-no-le.js examples/named-graphs-no.le examples/data/named-graphs-no.trig
```
