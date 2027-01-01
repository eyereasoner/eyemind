# Et jernbanenet med kredsløb

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Spørgsmålet

Hvilke byer kan man nå med tog fra Amsterdam? Kan man vende tilbage til Amsterdam?

## Intuitivt svar

Bruxelles, Paris og Lyon, og ja, man kan også vende tilbage til Amsterdam. Følg togene, og sæt et flueben ved hver by,
du kommer til. Når intet tog fører til en ny by, er du færdig. London har intet flueben, så dertil kommer man ikke.

## Historisk baggrund

Den første jernbane i Nederlandene åbnede i 1839 på den korte strækning
mellem Amsterdam og Haarlem. I 1847 nåede den til Haag og Rotterdam. Siden
har en rejsende kunnet spørge, hvilke byer en kæde af tog når frem til. I
matematikken er det den transitive lukning af de direkte forbindelser, og
reglerne beregner den her.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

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
