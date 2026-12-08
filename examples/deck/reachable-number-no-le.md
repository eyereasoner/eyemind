# Tall som kan nås

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Spørsmålet

Null kan nås, og hvis et tall kan nås, kan det neste også nås. Kan 3 nås?

## Historisk bakgrunn

Tamaki og Sato beskrev i 1986 hvordan svar kan lagres i tabeller under søket. Eksemplet bruker metoden til en rekursiv spørring om naturlige tall. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Hva vi forteller eyemind

Regelen søker først etter et tall som kan nås, og legger deretter til én. Med `--tabling` slutter søket så snart spørringen om 3 er besvart.

## Hva eyemind konkluderer

```text
3 kan nås.
```

## Hva beviset viser

Resultatet **checked** bekrefter at 3 kan utledes fra 0.

## Prøv selv

```sh
node bin/eyemind.js --tabling examples/reachable-number-no.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-no-le.js --tabling examples/reachable-number-no.le
```
