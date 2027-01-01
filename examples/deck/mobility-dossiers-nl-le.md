# Mobiliteitsdossiers

*Eén beoordelingsmodel voor een voorbehouden parkeerplaats en een EU-handicaptenkaart.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-pl-le)

## De vraag

Welke mobiliteitsscores staan in elk dossier? Voor welke voorziening komt
het dossier volgens de demoregels in aanmerking? Welke vereiste score ontbreekt?

## Intuïtief antwoord

Elk dossier heeft zijn eigen scores, en die bepalen welke voorziening past. Een voorziening is een lijst met eisen,
elk met een minimum. Leg het dossier naast de lijst. Is een score te laag, dan is het antwoord nee. *Ontbreekt* er een
score, dan is het geen nee maar “onvolledig”, en er staat bij welke score nog nodig is.

## Historische achtergrond

Een aanbeveling van de EU uit 1998 legde de basis voor wederzijdse erkenning
van parkeerkaarten voor personen met een handicap. Richtlijn (EU) 2024/2841
introduceerde een Europese handicapkaart en een vernieuwde Europese
parkeerkaart. De demo gebruikt fictieve scores en drempels om te tonen hoe één
beoordelingsmodel meerdere voorzieningen kan behandelen.
[Richtlijn (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Wat we eyemind vertellen

Elk scenario bevat één fictief dossier met maximaal één score per onderdeel.
De criteria koppelen een voorziening aan een onderdeel en een minimumscore.
De voorzieningen en hun eisen zijn feiten. Zo kan dezelfde set regels een
andere voorziening beoordelen zodra je er nieuwe criteria voor toevoegt.
De dossiers, scores en toelatingsdrempels zijn verzonnen voor de demo.

| Onderdeel | Voorbehouden parkeerplaats | EU-handicaptenkaart |
| --- | ---: | ---: |
| Loopafstand | 3 | |
| Zelfstandig verplaatsen | 2 | 2 |
| Gebruik van vervoer | | 2 |

Een dossier is onvolledig zodra een vereiste score ontbreekt. Bij een
volledig dossier volstaat één score onder de drempel voor het oordeel
`niet in aanmerking`. Als alle vereiste scores de drempel halen, volgt
`in aanmerking`.

## Wat eyemind besluit

```text
% vraag scores bij scenario dossier-Milan
dossier-Milan heeft voor loopafstand een score van 4.
dossier-Milan heeft voor zelfstandig verplaatsen een score van 3.

% vraag beoordeling bij scenario dossier-Milan
dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig.
dossier-Milan krijgt voor voorbehouden parkeerplaats het oordeel in aanmerking.

% vraag ontbrekende-scores bij scenario dossier-Milan
dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer.
```

De JavaScript-termen van het controlerapport geven dezelfde antwoorden.

```js
struct('le:answer', 'beoordeling', 'dossier-Milan', 'dossier-Milan', 'EU-handicaptenkaart', 'onvolledig')
```

## Wat het bewijs vaststelt

Het rapport geeft **checked**. Het bewijs verantwoordt de scores, beoordelingen
en ontbrekende gegevens die uit de ingevoerde democriteria en scenario’s
volgen. Met `--explain` lees je per antwoord welke dossiergegevens en
criteria de afleiding gebruikt.

## Probeer het

```sh
node bin/eyemind.js examples/mobility-dossiers-nl.le
node bin/eyemind.js --explain examples/mobility-dossiers-nl.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-nl-le.jsonld examples/mobility-dossiers-nl.le
```

Vervang in `vraag scores` de woorden `welk dossier` door `dossier-Milan` om
alleen de geregistreerde scores van Milan op te vragen.
