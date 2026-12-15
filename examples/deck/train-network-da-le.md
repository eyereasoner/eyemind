# Et jernbanenet med kredsløb

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Spørgsmålet

Hvilke byer kan man nå med tog fra Amsterdam? Kan man vende tilbage til Amsterdam?

## Historisk baggrund

Roy og Warshall undersøgte den transitive lukning, som samler alle forbindelser dannet af direkte forbindelser i rækkefølge. Eksemplet udtrykker relationen med regler. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Hvad vi fortæller eyemind

Togene kører begge veje mellem Amsterdam og Bruxelles og mellem Bruxelles og Paris. Et tog kører fra Paris til Lyon, og et andet fra London til Paris.

## Hvad eyemind konkluderer

```text
Amsterdam når Bruxelles.
Amsterdam når Amsterdam.
Amsterdam når Paris.
Amsterdam når Lyon.
London er utilgængelig fra Amsterdam.
```

## Hvad beviset viser

Resultatet **checked** bekræfter lukningen af forbindelserne, inklusive turen tilbage til Amsterdam. Kun London ligger udenfor.

## Prøv selv

```sh
node bin/eyemind.js examples/train-network-da.le
node bin/eyemind.js --check-proof examples/proof/train-network-da-le.jsonld examples/train-network-da.le
```
