# Bibliotheekleningen in RDF

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-nl.le) · [Gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-nl.ttl) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## De vraag

Welke uitlening is op 28 november 2026 te laat en wie krijgt een herinnering?

## Intuïtief antwoord

Uitlening 1 is te laat, en Ann krijgt de herinnering. Een uitlening is te laat als de datum voorbij is en het boek nog
niet terug is. Het tweede boek is terug. Het derde heeft nog tijd. Alleen bij Ann gaat het op beide punten mis.

## Historische achtergrond

Robert Kowalski ontwikkelde Logisch Engels om regels leesbaar te maken. Hier worden de regels gecombineerd met uitleengegevens die als RDF zijn vastgelegd. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Wat we eyemind vertellen

De RDF-gegevens geven de lener, vervaldatum en eventuele retourdatum. Een uitlening is te laat na de vervaldatum zolang er geen retour is geregistreerd.

## Wat eyemind besluit

```text
lib:loan1 is te laat op 2026-11-28.
Ann krijgt een herinnering op 2026-11-28.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt dat alleen lib:loan1 te laat is en dat Ann een herinnering krijgt.

## Probeer het

```sh
node bin/eyemind.js examples/library-loans-nl.le examples/data/library-loans-nl.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-nl-le.jsonld examples/library-loans-nl.le examples/data/library-loans-nl.ttl
```
