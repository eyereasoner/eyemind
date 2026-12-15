# Bereikbare getallen

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## De vraag

Nul is bereikbaar en na elk bereikbaar getal volgt weer een bereikbaar getal. Is 3 bereikbaar?

## Historische achtergrond

Tamaki en Sato beschreven in 1986 hoe tabellen antwoorden tijdens het zoeken bewaren. Dit voorbeeld gebruikt die techniek voor een recursieve vraag over de natuurlijke getallen. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Wat we eyemind vertellen

De regel zoekt eerst een bereikbaar getal en telt daarna één op. Met `--tabling` stopt het zoeken zodra de vraag over 3 is beantwoord.

## Wat eyemind besluit

```text
3 is bereikbaar.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt de afleiding van 3 vanaf 0.

## Probeer het

```sh
node bin/eyemind.js --tabling examples/reachable-number-nl.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-nl-le.jsonld --tabling examples/reachable-number-nl.le
```
