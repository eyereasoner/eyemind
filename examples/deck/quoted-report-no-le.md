# Siterte rapporter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-no.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-no.n3) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Spørsmålet

Hvilken rapport gir Milan gangskåren 4? Hvilken skår ble registrert?

## Historisk bakgrunn

Dörthe Arndt og Pierre-Antoine Champin beskriver hvordan Notation3 bruker siterte grafer som verdier. Her siterer hver rapport en graf med sin påstand. [Arndt & Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Hva vi forteller eyemind

Regelen søker etter skåren i den siterte grafen. Den registrerte målingen står utenfor sitatet.

## Hva eyemind konkluderer

```text
ex:original oppgir gangskåren 4 for ex:milan.
ex:milan har den registrerte gangskåren 6.
```

## Hva beviset viser

Resultatet **checked** bekrefter skåren 4 i den opprinnelige rapporten og skåren 6 utenfor sitatet.

## Prøv selv

```sh
node bin/eyemind.js examples/quoted-report-no.le examples/data/quoted-report-no.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-no-le.js examples/quoted-report-no.le examples/data/quoted-report-no.n3
```
