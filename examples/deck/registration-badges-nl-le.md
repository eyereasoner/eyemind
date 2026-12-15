# Bezoekersbadges

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## De vraag

Welke badge krijgt elke geregistreerde bezoeker? Wie heeft de badge van Bob?

## Historische achtergrond

Bij skolemisatie hangt een getuige voor het bestaan af van eerder gekozen waarden. In dit voorbeeld bepaalt de naam van de bezoeker de bijbehorende badge. [Historische bron](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Wat we eyemind vertellen

Alice en Bob zijn geregistreerd. De regel geeft ieder een badge met het label badge en de eigen naam.

## Wat eyemind besluit

```text
Alice heeft badge [badge, Alice].
Bob heeft badge [badge, Bob].
Bob heeft badge [badge, Bob].
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt beide badges en vindt Bob bij zijn badge. Alice heeft geen blauwe badge.

## Probeer het

```sh
node bin/eyemind.js examples/registration-badges-nl.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-nl-le.jsonld examples/registration-badges-nl.le
```
