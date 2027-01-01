# De Kever met onmogelijke alternatieven

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## De vraag

Welke eigenschappen heeft de Kever als auto’s niet mooi kunnen zijn?

## Intuïtief antwoord

Hij is groen en leuk, en niet aardig. Streep weg, zoals een detective doet. Auto’s zijn hier niet mooi. Blauw zou hem
mooi maken, dus hij is niet blauw, en dan is hij groen. Een groene is leuk of aardig. Ook aardig zou hem mooi maken,
dus hij is leuk.

## Historische achtergrond

Gentzen beschreef regels om uit een disjunctie en een bewijs voor elk afzonderlijk geval een conclusie af te leiden. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Wat we eyemind vertellen

Groen leidt tot leuk of aardig. Blauw en aardig impliceren mooi, maar een auto kan die eigenschap niet hebben. `of` in een conclusie zegt dat minstens één van beide geldt, en `het staat vast dat` vraagt wat in elk geval geldt.

## Wat eyemind besluit

```text
% vraag leuk
het staat vast dat de Kever leuk is.

% vraag groen
het staat vast dat de Kever groen is.

% vraag nooit aardig
het staat vast dat het nooit zo is dat de Kever aardig is.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat eerst blauw en vervolgens aardig afvalt. Groen en leuk blijven over.

## Probeer het

```sh
node bin/eyemind.js examples/beetle6-nl.le
node bin/eyemind.js --check-proof examples/proof/beetle6-nl-le.jsonld examples/beetle6-nl.le
```
