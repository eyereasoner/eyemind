# Factuurbedrag

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## De vraag

Wat is het totaal van Factuur-A?

## Intuïtief antwoord

Het is 5,80 euro: 2,35 en 2,35 en 1,10. Twee regels hebben hetzelfde bedrag, maar het zijn twee regels. Zou je elk
bedrag maar één keer opschrijven, dan kwam je te laag uit. Aan de kassa betaal je twee gelijke broden ook twee keer.

## Historische achtergrond

Peppol begon in mei 2008 als een Europees project van elf landen, zodat een
bedrijf ook met een overheid in een ander land elektronisch zaken kon doen.
De regels voor facturen leggen vast hoe de bedragen samenhangen. Het totaal
van de regels is de som van hun nettobedragen, en die som maakt dit
voorbeeld.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Wat we eyemind vertellen

De factuur bevat twee posten van 2.35 euro en één van 1.1 euro. Elk bedrag telt mee.

## Wat eyemind besluit

Drie posten, waarvan twee met hetzelfde bedrag, geven exact 5.8 euro.

```text
Factuur-A bedraagt 5.8 euro.
```

## Wat het bewijs vaststelt

Het bewijs verzamelt alle drie de bedragen. De twee posten van 2.35 euro tellen elk mee in de som. De controle bevestigt de antwoorden bij het programma met het verdict **checked**.

## Probeer het

Voer het programma uit en controleer het opgeslagen bewijs.

```sh
node bin/eyemind.js examples/invoice-line-total-nl.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-nl-le.jsonld examples/invoice-line-total-nl.le
```
