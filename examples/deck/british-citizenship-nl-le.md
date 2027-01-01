# Britse nationaliteit

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## De vraag

Artikel 1 van de British Nationality Act 1981 maakt wie na de inwerkingtreding in het Verenigd Koninkrijk geboren is Brits staatsburger, als een ouder toen staatsburger of er gevestigd was. Een pasgeboren vondeling krijgt dezelfde behandeling, tenzij het tegendeel is aangetoond. Wie van de tien personen is staatsburger?

## Intuïtief antwoord

Anna, Ben en Eve door deze regels, en Gwen was het al. Staatsburgerschap wordt doorgegeven, als een fakkel. Farid was
gevestigd, dus Anna is staatsburger, en dus ook haar zoon Ben. Eve is als baby gevonden en niemand heeft het tegendeel
aangetoond, dus krijgt ze het voordeel van de twijfel. Bij Finn is dat wel aangetoond. De anderen missen iets: te
vroeg geboren, in het buitenland geboren, of een ouder die zich te laat vestigde.

## Historische achtergrond

De wet trad op 1 januari 1983 in werking. In 1986 publiceerden Sergot, Sadri, Kowalski, Kriwaczek, Hammond en Cory haar formalisering als logisch programma. Dit voorbeeld volgt dat werk in Logical English, ontwikkeld door Kowalski en zijn collega's. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Wat we eyemind vertellen

Elk lid van artikel 1 is één regel. Een ouder kwalificeert als staatsburger, of als gevestigd op of voor de geboorte; de inspringing groepeert die alternatieven. Gwen is staatsburger volgens eerder recht, als feit gegeven.

## Wat eyemind besluit

```text
Eve is Brits staatsburger.
Gwen is Brits staatsburger.
Anna is Brits staatsburger.
Ben is Brits staatsburger.
Farid is een kwalificerende ouder van Anna.
Gwen is een kwalificerende ouder van Hugo.
Anna is een kwalificerende ouder van Ben.
Anna is een kwalificerende ouder van Jo.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat elke staatsburger volgt uit een van de twee regels, die van Ben via het afgeleide staatsburgerschap van Anna, en dat voor Eve geen tegenbewijs is vastgelegd.

## Probeer het

```sh
node bin/eyemind.js examples/british-citizenship-nl.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-nl-le.jsonld examples/british-citizenship-nl.le
```

Verander de vestigingsdatum van Ivan in `1999-01-01`: Dara wordt dan staatsburger, en de uitvoer meldt een afwijking van de verwachte antwoorden.
