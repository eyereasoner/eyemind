# Drie van de vijf

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## De vraag

Welke inzendingen voldoen aan minstens drie van de vijf criteria?

## Intuïtief antwoord

Het voorbeeld met 3 en de volledige inzending met 5. Die er bijna is, heeft er 2, en de lege heeft er 0. Neem de
checklist en tel de vinkjes. Alleen wat op de lijst staat telt, dus iets extra’s is mooi meegenomen maar levert geen
punt op.

## Historische achtergrond

McCulloch en Pitts beschreven in 1943 een model van een neuron dat bij een bepaalde drempel actief wordt. Hier telt een regel de geldige criteria en legt de drempel op drie. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Wat we eyemind vertellen

We tellen uitsluitend criteria 1 tot en met 5. De vier inzendingen halen respectievelijk drie, twee, vijf en nul geldige criteria.

## Wat eyemind besluit

```text
de score van voorbeeld is 3.
de score van bijna is 2.
de score van volledig is 5.
de score van leeg is 0.
voorbeeld komt in aanmerking.
volledig komt in aanmerking.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt de vier scores en de twee inzendingen die de drempel halen.

## Probeer het

```sh
node bin/eyemind.js examples/three-out-of-five-nl.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-nl-le.jsonld examples/three-out-of-five-nl.le
```
