# Factuurbedrag

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/factuurbedrag-le.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/factuurbedrag-le.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/factuurbedrag-le.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/factuurbedrag-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=factuurbedrag-le)

## De vraag

Wat is het totaal van Factuur-A?

## Historische achtergrond

De specificatie Peppol BIS Billing onderscheidt bedragen per factuurregel en hun totaal. Dit voorbeeld past die optelling toe op een kleine factuur. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/factuurbedrag-le.le
node bin/eyemind.js --check-proof examples/proof/factuurbedrag-le.js examples/factuurbedrag-le.le
```
