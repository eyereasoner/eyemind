# Socrates is sterfelijk

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-is-sterfelijk-le.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-is-sterfelijk-le.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-is-sterfelijk-le.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-is-sterfelijk-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-is-sterfelijk-le)

## De vraag

Socrates is een mens, en de klasse van de mensen is een deelklasse van de sterfelijken. Tot welke klassen behoort Socrates? De versies in Logic Script, Notation3 en SPARQL 1.2 RL stellen dezelfde vraag met dezelfde structuur: één algemene regel volgt de klassenhiërarchie.

## Historische achtergrond

Aristoteles werkte de leer van de syllogismen systematisch uit. Het voorbeeld van Socrates past een algemene regel toe op één persoon. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Wat we eyemind vertellen

De sjablonen `*een ding* is een type van *een klasse*` en `*een klasse* is een deelklasse van *een klasse*` geven de twee zinsvormen. De regel zegt dat een ding een type van een andere klasse is als het ding een type van een klasse is en de klasse een deelklasse van de andere klasse is. De voorwaarden zijn bijzinnen met het werkwoord achteraan. De feiten zeggen dat Socrates een type van Mens is en dat Mens een deelklasse van Sterfelijk is.

## Wat eyemind besluit

De regel volgt de hiërarchie: Socrates is een type van Mens, dus ook van Sterfelijk.

```text
% vraag sterfelijk
Socrates is een type van Sterfelijk.
Socrates is een type van Mens.
```

## Wat het bewijs vaststelt

Het bewijs past de regel toe op de twee feiten, net zoals in de versie in Logic Script. De controle bevestigt de antwoorden bij het programma met het verdict **checked**.

## Probeer het

Voer het programma uit en controleer het opgeslagen bewijs.

```sh
node bin/eyemind.js examples/socrates-is-sterfelijk-le.le
node bin/eyemind.js --check-proof examples/proof/socrates-is-sterfelijk-le.js examples/socrates-is-sterfelijk-le.le
```
