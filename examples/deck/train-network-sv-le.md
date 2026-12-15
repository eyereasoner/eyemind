# Ett järnvägsnät med cykler

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=train-network-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Frågan

Vilka städer går att nå från Amsterdam med tåg? Går det att återvända till Amsterdam?

## Historisk bakgrund

Roy och Warshall undersökte det transitiva höljet, som omfattar alla förbindelser som kan bildas av direkta länkar i följd. Här uttrycks samma relation med regler. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Vad vi berättar för eyemind

Tågen går i båda riktningarna mellan Amsterdam och Bryssel och mellan Bryssel och Paris. Det går också ett tåg från Paris till Lyon och ett från London till Paris.

## Vad eyemind drar för slutsats

```text
Amsterdam når Bryssel.
Amsterdam når Amsterdam.
Amsterdam når Paris.
Amsterdam når Lyon.
London går inte att nå från Amsterdam.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar alla härledda förbindelser, inklusive återresan till Amsterdam. Bara London går inte att nå.

## Prova själv

```sh
node bin/eyemind.js examples/train-network-sv.le
node bin/eyemind.js --check-proof examples/proof/train-network-sv-le.jsonld examples/train-network-sv.le
```
