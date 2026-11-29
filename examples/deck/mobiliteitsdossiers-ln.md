# Mobiliteitsdossiers

*Eén beoordelingsmodel voor een voorbehouden parkeerplaats en een EU-handicaptenkaart.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/mobiliteitsdossiers-ln.ln) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobiliteitsdossiers-ln.ln) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobiliteitsdossiers-ln.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobiliteitsdossiers-ln.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=mobiliteitsdossiers-ln)

## The question

Welke mobiliteitsscores staan in elk dossier? Voor welke voorziening komt
het dossier volgens de demoregels in aanmerking? Welke vereiste score ontbreekt?

## What we tell eyemind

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

## What eyemind concludes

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

## What the proof establishes

Het rapport geeft **checked**. Het bewijs verantwoordt de scores, beoordelingen
en ontbrekende gegevens die uit de ingevoerde democriteria en scenario’s
volgen. Met `--explain` lees je per antwoord welke dossiergegevens en
criteria de afleiding gebruikt.

## Try it

```sh
node bin/eyemind.js examples/mobiliteitsdossiers-ln.ln
node bin/eyemind.js --explain examples/mobiliteitsdossiers-ln.ln
node bin/eyemind.js --check-proof examples/proof/mobiliteitsdossiers-ln.js examples/mobiliteitsdossiers-ln.ln
```

Vervang in `vraag scores` de woorden `welk dossier` door `dossier-Milan` om
alleen de geregistreerde scores van Milan op te vragen.
