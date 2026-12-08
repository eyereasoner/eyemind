# Adgangsanmodninger i en Jelly-strøm

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-da.ttl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-da.jelly) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-da.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Spørgsmålet

Hvilke anmodninger giver adgang til den ønskede afdeling?

## Historisk baggrund

Jelly blev udviklet som et binært RDF-format blandt andet til strømme. Hver besked rummer en eller flere adgangsanmodninger. [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Hvad vi fortæller eyemind

En anmodning godkendes, hvis kortets niveau mindst svarer til afdelingens krav. Afdelingens krav bruges ved hver besked.

## Hvad eyemind konkluderer

Alice og Dave får adgang. Bob og Erin får afslag.

```text
ex:request1 godkendes.
ex:request2 afvises.
ex:request3 godkendes.
ex:request4 afvises.
```

## Prøv selv

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-da.le examples/data/badge-requests-da.ttl examples/data/badge-requests-da.jelly
```
