# Passerkort i en Jelly-ström

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-sv.ttl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-sv.jelly) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-sv.le) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Frågan

Vilka begäranden ger tillträde till den önskade avdelningen?

## Historisk bakgrund

Jelly utvecklades som ett binärt RDF-format bland annat för strömmar. Varje meddelande innehåller en eller flera begäranden om tillträde. [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Vad vi berättar för eyemind

En begäran godkänns om passerkortets nivå når avdelningens miniminivå. Kraven gäller för varje meddelande.

## Vad eyemind drar för slutsats

Alice och Dave får tillträde. Bob och Erin får avslag.

```text
ex:request1 godkänns.
ex:request2 avslås.
ex:request3 godkänns.
ex:request4 avslås.
```

## Prova själv

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-sv.le examples/data/badge-requests-sv.ttl examples/data/badge-requests-sv.jelly
```
