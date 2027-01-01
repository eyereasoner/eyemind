# Wolf, geit en kool

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## De vraag

Hoe brengt de boer de wolf, de geit en de kool in zeven overtochten naar de linkeroever?

## Intuïtief antwoord

Er zijn twee manieren. De geit is het probleem, want die kan bij de wolf noch bij de kool blijven. Ze gaat dus als
eerste over. De truc is om haar één keer *terug* te brengen, wanneer de volgende aankomt. Of dat de wolf is of de kool
maakt niets uit, en daarom zijn er twee plannen.

## Historische achtergrond

Opgave 18 uit de middeleeuwse Propositiones ad acuendos iuvenes bevat het probleem van de wolf, de geit en de kool. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Wat we eyemind vertellen

Een toestand geeft de oever van de boer, de wolf, de geit en de kool. De boot neemt maximaal één lading mee. Zonder boer mag de geit bij geen van beide andere ladingen achterblijven.

## Wat eyemind besluit

```text
[geit, niets, wolf, geit, kool, niets, geit] brengt iedereen van [rechts, rechts, rechts, rechts] naar de linkeroever in hoogstens 7 overtochten.
[geit, niets, kool, geit, wolf, niets, geit] brengt iedereen van [rechts, rechts, rechts, rechts] naar de linkeroever in hoogstens 7 overtochten.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt twee plannen met zeven overtochten. In beide gaat de geit als eerste en als laatste mee.

## Probeer het

```sh
node bin/eyemind.js examples/river-crossing-nl.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-nl-le.jsonld examples/river-crossing-nl.le
```
