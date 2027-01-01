# Routes door het museum

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## De vraag

Bereikt Alex met een dagpas de tentoonstelling via elke route?

## Intuïtief antwoord

Ja, zolang alle deuren open zijn. Redeneer terug vanaf de tentoonstelling. Vanuit elk van de drie zalen aan het eind
kun je naar binnen. De binnenplaats en de galerij leiden alleen naar die zalen, dus die zijn ook goed. Dan is de
ingang het ook, hoe je ook loopt. Gaat er één deur dicht, dan is het niet meer zeker: misschien kom je er nog, maar
het is niet beloofd.

## Historische achtergrond

Gentzen formaliseerde bewijs per geval. In dit voorbeeld is toegang gegarandeerd als elke tak van de route toegang geeft. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Wat we eyemind vertellen

De binnenplaats en de galerij leiden allebei naar de westzaal. Daarnaast leidt de binnenplaats naar de oostzaal en de galerij naar het atrium.

## Wat eyemind besluit

```text
ingang leidt naar binnenplaats of naar galerij.
binnenplaats leidt naar oostzaal of naar westzaal.
galerij leidt naar westzaal of naar atrium.
alex bereikt gegarandeerd de tentoonstelling.
ingang leidt naar binnenplaats of naar galerij.
binnenplaats leidt naar oostzaal of naar westzaal.
galerij leidt naar westzaal of naar atrium.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt de toegangsgarantie als alle drie de zalen een open deur hebben. Als het atrium dicht is, vervalt de garantie.

## Probeer het

```sh
node bin/eyemind.js examples/museum-routes-nl.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-nl-le.jsonld examples/museum-routes-nl.le
```
