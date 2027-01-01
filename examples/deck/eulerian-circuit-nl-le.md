# Eulercircuit

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## De vraag

Welke van de drie grafen hebben een gesloten wandeling die elke kant één keer gebruikt?

## Intuïtief antwoord

Alleen de eerste. Telkens als je door een punt komt, gebruik je één kant om binnen te komen en één om weg te gaan. Elk
punt heeft dus een even aantal kanten nodig. De keten heeft losse eindjes, en daar loop je vast. De twee driehoeken
zijn elk in orde, maar er is geen weg van de ene naar de andere.

## Historische achtergrond

Euler onderzocht welke wandelingen mogelijk waren over de bruggen van Koningsbergen. De graad van een knoop telt hoeveel kanten daar samenkomen. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Wat we eyemind vertellen

We bereiken knopen vanaf de startknoop en tellen hun buren. Een eulercircuit vereist samenhang en even graden.

## Wat eyemind besluit

```text
v1 heeft graad 4.
v2 heeft graad 4.
v3 heeft graad 4.
v4 heeft graad 4.
v5 heeft graad 2.
v6 heeft graad 4.
de graaf krijgt oordeel circuit bestaat.
v1 heeft graad 1.
v2 heeft graad 2.
v3 heeft graad 1.
de graaf krijgt oordeel oneven graad.
v1 heeft graad 2.
v2 heeft graad 2.
v3 heeft graad 2.
v4 heeft graad 2.
v5 heeft graad 2.
v6 heeft graad 2.
de graaf krijgt oordeel niet samenhangend.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt het circuit voor de graaf met zes knopen. De open keten heeft oneven graden en de twee driehoeken zijn niet samenhangend.

## Probeer het

```sh
node bin/eyemind.js examples/eulerian-circuit-nl.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-nl-le.jsonld examples/eulerian-circuit-nl.le
```
