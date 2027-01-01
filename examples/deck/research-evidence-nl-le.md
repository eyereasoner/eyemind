# Veranderend onderzoeksbewijs

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## De vraag

Een fictief onderzoeksteam vraagt of reflecterende daken de hoogste binnentemperaturen verlagen. Een pilot meldt afkoeling, een replicatie een onduidelijk effect, en een correctie van de replicatie toch afkoeling. Hoe verandert de beoordeling, en welke rapporten ondersteunen elke beoordeling?

## Intuïtief antwoord

Van “voorlopige steun” naar “gemengd” en dan naar “steun die herhaald is”. Een oordeel hoort bij een datum. In maart
kon je nog niets weten van de correctie in april. Elke beoordeling kijkt dus alleen naar wat er toen was. De correctie
komt in de plaats van het oude rapport, maar wist het niet uit. Je kunt nog altijd zien waarom er in maart twijfel
was.

## Historische achtergrond

De term replicatiecrisis ontstond begin jaren 2010, toen onderzoekers merkten dat veel gepubliceerde resultaten bij herhaling niet standhielden. In 2015 herhaalde het Reproducibility Project: Psychology, gecoördineerd door Brian Nosek, 100 studies; van 97 oorspronkelijke studies met significante effecten werd 36% met succes gerepliceerd. Het voorbeeld redeneert op dezelfde manier over een fictieve studie. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Wat we eyemind vertellen

Elk rapport is een gedateerd feit. Een beoordeling gebruikt per studie het laatste rapport dat op die datum gepubliceerd was, gekozen met negatie. Het beoordelingsbeleid telt de studies met afkoeling en met een onduidelijk effect.

## Wat eyemind besluit

```text
per 2026-01-31 heeft de hypothese de beoordeling geen-bevindingen.
per 2026-02-10 heeft de hypothese de beoordeling voorlopige-steun.
per 2026-03-10 heeft de hypothese de beoordeling gemengde-bevindingen.
per 2026-04-10 heeft de hypothese de beoordeling gerepliceerde-steun.
pilotrapport levert afkoeling voor dakpilot per 2026-02-10.
pilotrapport levert afkoeling voor dakpilot per 2026-03-10.
replicatierapport levert onduidelijk-effect voor dakreplicatie per 2026-03-10.
pilotrapport levert afkoeling voor dakpilot per 2026-04-10.
correctierapport levert afkoeling voor dakreplicatie per 2026-04-10.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat elke beoordeling de juiste rapporten uit het publicatieoverzicht koos en het beoordelingsbeleid daarop toepaste.

## Probeer het

```sh
node bin/eyemind.js examples/research-evidence-nl.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-nl-le.jsonld examples/research-evidence-nl.le
```

Verplaats de correctie naar `2026-04-11`: de beoordeling van 10 april blijft dan gemengde-bevindingen, en de uitvoer meldt afwijkingen.
