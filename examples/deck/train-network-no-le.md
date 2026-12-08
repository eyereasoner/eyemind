# Et jernbanenett med sykler

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=train-network-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Spørsmålet

Hvilke byer kan man nå med tog fra Amsterdam? Kan man komme tilbake til Amsterdam?

## Historisk bakgrunn

Roy og Warshall undersøkte den transitive tillukningen, som samler alle forbindelser som dannes ved å følge direkte forbindelser. Eksemplet uttrykker forholdet med regler. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Hva vi forteller eyemind

Togene går begge veier mellom Amsterdam og Brussel og mellom Brussel og Paris. Et tog går fra Paris til Lyon og et annet fra London til Paris.

## Hva eyemind konkluderer

```text
Amsterdam når Brussel.
Amsterdam når Amsterdam.
Amsterdam når Paris.
Amsterdam når Lyon.
London er utilgjengelig fra Amsterdam.
```

## Hva beviset viser

Resultatet **checked** bekrefter tillukningen, inkludert reisen tilbake til Amsterdam. Bare London er utilgjengelig.

## Prøv selv

```sh
node bin/eyemind.js examples/train-network-no.le
node bin/eyemind.js --check-proof examples/proof/train-network-no-le.js examples/train-network-no.le
```
