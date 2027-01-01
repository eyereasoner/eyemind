# Adgangsanmodninger i en Jelly-strøm

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-da.ttl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-da.jelly) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-da.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Spørgsmålet

Hvilke anmodninger giver adgang til den ønskede afdeling?

## Intuitivt svar

Den første og den tredje. Hver anmodning ses for sig. Har denne person mindst det niveau, som denne dør kræver? Hvis
ikke, forbliver døren lukket. Hvad en dør kræver, står på en liste på væggen, og den bliver hængende for hver
anmodning.

## Historisk baggrund

Den 14. august 1973 fik Charles A. Walton et amerikansk patent på et system,
hvor en detektor genkender en genstand i nærheden uden at røre den. Patentet
nævner låse og nøgler blandt anvendelserne. En kortlæser ved en dør er sådan
en detektor. Den siger kun, hvem der står der. Om døren åbner, afgør
reglerne.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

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
