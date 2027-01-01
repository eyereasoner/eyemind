# De Kever

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=beetle-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## De vraag

Is de Kever mooi als elke mogelijke kleur mooi is?

## Intuïtief antwoord

Ja, welke kleur hij ook heeft. Is hij groen, dan is hij mooi. Is hij blauw, dan is hij ook mooi. Je hoeft dus niet
naar buiten om te kijken. Dat hij groen is, is iets anders, want hij kan net zo goed blauw zijn.

## Historische achtergrond

Gentzen beschreef regels om uit een disjunctie en een bewijs voor elk afzonderlijk geval een conclusie af te leiden. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Wat we eyemind vertellen

De Kever is een auto. Auto’s zijn groen of blauw, en beide kleuren maken iets mooi. `of` in een conclusie zegt dat minstens één van beide geldt, en `het staat vast dat` vraagt wat in elk geval geldt.

## Wat eyemind besluit

```text
% vraag mooi
het staat vast dat de Kever mooi is.

% vraag open geval
het is open of de Kever groen is, zoals in [de Kever is blauw, de Kever is mooi, het is nooit zo dat de Kever groen is].
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dezelfde conclusie voor beide kleuren.

## Probeer het

```sh
node bin/eyemind.js examples/beetle-nl.le
node bin/eyemind.js --check-proof examples/proof/beetle-nl-le.jsonld examples/beetle-nl.le
```
