# Kortste routes

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## De vraag

Wat zijn de snelste routes van het atrium naar de haven?

## Intuïtief antwoord

Er zijn er twee even snel: via de bibliotheek en via de tuin, elk in tien minuten. De directe weg lijkt korter, maar
duurt vijftien minuten. Vergelijk alle routes en houd die over waar geen andere van wint. De weg terug telt niet mee,
want een rondje lopen levert nooit tijd op.

## Historische achtergrond

Dijkstra bestudeerde in 1959 kortste routes in gewogen grafen. Dit voorbeeld kan alle routes binnen een kleine lengtegrens opsommen. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Wat we eyemind vertellen

Elke route bevat maximaal vier wegen en keert niet terug naar het vertrekpunt. De route rechtstreeks duurt vijftien minuten.

## Wat eyemind besluit

```text
[atrium, bibliotheek, haven] is een snelste route van atrium naar haven in 10 minuten.
[atrium, tuin, haven] is een snelste route van atrium naar haven in 10 minuten.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt twee snelste routes van tien minuten, via de bibliotheek en via de tuin.

## Probeer het

```sh
node bin/eyemind.js examples/shortest-path-nl.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-nl-le.jsonld examples/shortest-path-nl.le
```
