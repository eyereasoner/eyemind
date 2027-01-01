# De Kever met geneste alternatieven

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## De vraag

Is de Kever mooi als groen nog twee keer vertakt?

## Intuïtief antwoord

Ja. Stel je een pad voor dat zich telkens splitst. Blauw leidt meteen naar mooi. De groene kant splitst zich drie keer
en komt op acht plaatsen uit, en elk daarvan heet mooi. Waar je ook afslaat, je komt er altijd uit. Je hoeft de weg
dus niet te kennen om het einde te kennen.

## Historische achtergrond

Gentzen beschreef regels om uit een disjunctie en een bewijs voor elk afzonderlijk geval een conclusie af te leiden. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Wat we eyemind vertellen

Groen splitst in leuk en aardig, elk met vier eindtakken. Blauw en de acht eindtakken leiden tot mooi. `of` in een conclusie zegt dat minstens één van beide geldt, en `het staat vast dat` vraagt wat in elk geval geldt.

## Wat eyemind besluit

```text
% vraag mooi
het staat vast dat de Kever mooi is.

% vraag open geval
het is open of de Kever leuk is, zoals in [de Kever is aardig, de Kever is aardig1, de Kever is aardig11, de Kever is aardig21, de Kever is groen, de Kever is mooi, het is nooit zo dat de Kever leuk is].
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat elke tak, ook blauw, de conclusie draagt.

## Probeer het

```sh
node bin/eyemind.js examples/beetle12-nl.le
node bin/eyemind.js --check-proof examples/proof/beetle12-nl-le.jsonld examples/beetle12-nl.le
```
