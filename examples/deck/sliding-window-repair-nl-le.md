# Herstel in een schuivend venster

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## De vraag

Welke meldingen komen bij de schuivende grens binnen of vallen weg, en wanneer beslist het systeem over de deur?

## Intuïtief antwoord

Bericht 5 en 6 komen binnen, 2 en 3 vallen weg, en vanaf 5 is de deur dicht. Het systeem kijkt door een venster waarin
drie berichten passen. Komt er een bij, dan valt het oudste eruit. Spreken ze elkaar tegen, dan wint het bericht met
de hoogste prioriteit. Zijn ze even sterk, zoals bij 4, dan gokt het systeem niet. Het zegt dat het dat nog niet weet.

## Historische achtergrond

Rond 2003 ontstonden systemen zoals Aurora, die vragen beantwoorden over
gegevens die blijven binnenkomen. Zo’n stroom heeft geen einde, dus kijkt
het systeem telkens naar een stuk ervan. Een schuivend venster is zo’n stuk.
Het nieuwste bericht komt erbij en het oudste valt eraf. Deze deurbewaking
onthoudt zo de laatste drie berichten.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Wat we eyemind vertellen

Een venster bewaart drie berichten. Alle toestanden met de hoogste prioriteit blijven kandidaat. Bij een gelijke hoogste prioriteit blijft het oordeel onbeslist.

## Wat eyemind besluit

```text
venster 5 markeert bericht 5 als binnengekomen.
venster 6 markeert bericht 6 als binnengekomen.
venster 5 markeert bericht 2 als vervallen.
venster 6 markeert bericht 3 als vervallen.
venster 4 heeft strijdige meldingen.
venster 5 heeft strijdige meldingen.
venster 5 heeft oordeel gesloten.
venster 6 heeft oordeel gesloten.
venster 4 heeft oordeel onbeslist.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt het onbesliste venster 4, een gesloten deur vanaf venster 5 en het verval van de open melding in venster 6.

## Probeer het

```sh
node bin/eyemind.js examples/sliding-window-repair-nl.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-nl-le.jsonld examples/sliding-window-repair-nl.le
```
