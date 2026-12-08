# Adgangsforespørsler i en Jelly-strøm

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-no.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-no.ttl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-no.jelly) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-no.le) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Spørsmålet

Hvilke forespørsler gir adgang til den ønskede avdelingen?

## Historisk bakgrunn

Jelly ble utviklet som et binært RDF-format blant annet for strømmer. Hver melding inneholder én eller flere adgangsforespørsler. [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Hva vi forteller eyemind

En forespørsel godkjennes hvis kortets nivå når avdelingens minstekrav. Kravene brukes for hver melding.

## Hva eyemind konkluderer

Alice og Dave får adgang. Bob og Erin får avslag.

```text
ex:request1 godkjennes.
ex:request2 avslås.
ex:request3 godkjennes.
ex:request4 avslås.
```

## Prøv selv

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-no.le examples/data/badge-requests-no.ttl examples/data/badge-requests-no.jelly
```
