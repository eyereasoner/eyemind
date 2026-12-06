# Socrates is sterfelijk

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-is-sterfelijk-le.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-is-sterfelijk-le.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-is-sterfelijk-le.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-is-sterfelijk-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-is-sterfelijk-le)

## De vraag

Wat volgt er over Socrates?

## Historische achtergrond

Aristoteles werkte de leer van de syllogismen systematisch uit. Het voorbeeld van Socrates past een algemene regel toe op één persoon. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Wat we eyemind vertellen

Elke mens is sterfelijk en Socrates is een mens.

## Wat eyemind besluit

De algemene regel voor mensen levert op dat Socrates sterfelijk is.

```text
Socrates is sterfelijk.
```

## Wat het bewijs vaststelt

Het bewijs past de regel voor sterfelijkheid toe op het feit dat Socrates een mens is. De controle bevestigt de antwoorden bij het programma met het verdict **checked**.

## Probeer het

Voer het programma uit en controleer het opgeslagen bewijs.

```sh
node bin/eyemind.js examples/socrates-is-sterfelijk-le.le
node bin/eyemind.js --check-proof examples/proof/socrates-is-sterfelijk-le.js examples/socrates-is-sterfelijk-le.le
```
