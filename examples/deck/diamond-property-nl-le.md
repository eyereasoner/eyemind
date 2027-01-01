# Diamanteigenschap

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## De vraag

Welke graaf behoudt of krijgt de diamanteigenschap na toevoeging van lussen?

## Intuïtief antwoord

De gesloten vork behoudt ze, de losse pijl krijgt ze, en de open vork niet. Jij en een vriend gaan op een kruispunt
uit elkaar. Kunnen jullie elkaar na nog één stap terugvinden? Met een lus mag je ook blijven staan. Dat helpt als er
maar één weg was, want wie er al is, kan wachten. Het helpt niet als twee wegen uit elkaar lopen.

## Historische achtergrond

Bezem formaliseerde het behoud van de diamanteigenschap bij reflexieve afsluiting in Isabelle. Hier onderzoeken we drie afzonderlijke eindige grafen. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Wat we eyemind vertellen

Twee uitgaande stappen moeten in één volgende stap per tak bij dezelfde knoop komen. De afsluiting voegt voor elke knoop een stap naar zichzelf toe.

## Wat eyemind besluit

```text
oorspronkelijk krijgt diamantoordeel geldt.
reflexieve afsluiting krijgt diamantoordeel geldt.
links en rechts komen samen bij top in reflexieve afsluiting.
reflexieve afsluiting krijgt diamantoordeel geldt.
oorspronkelijk krijgt diamantoordeel geldt niet.
oorspronkelijk krijgt diamantoordeel geldt niet.
reflexieve afsluiting krijgt diamantoordeel geldt niet.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat de afsluiting een losse pijl herstelt, de gesloten vork behoudt en de open vork niet herstelt.

## Probeer het

```sh
node bin/eyemind.js examples/diamond-property-nl.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-nl-le.jsonld examples/diamond-property-nl.le
```
