# De kunst van Logisch Nederlands

*Van een mobiliteitsdossier naar een antwoord dat je kunt nalezen en
controleren. Een kort boek in acht hoofdstukken.*

![Quill schrijft de regels. Mind zoekt de antwoorden en Checker kijkt het bewijs na. Op de map van Milan staan twee scores en een leeg veld voor gebruik van vervoer.](assets/ln-book/01-dossier.svg)

*Quill schrijft de regels, Mind zoekt de antwoorden en Checker kijkt het
bewijs na. Je kent ze misschien al uit het Engelse boek.*
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK)

Milan heeft een score voor zijn loopafstand en voor zelfstandig
verplaatsen. Voor het gebruik van vervoer is nog geen score bekend.
Kan zijn dossier al beoordeeld worden voor een voorbehouden parkeerplaats?
En voor een EU-handicaptenkaart?

We volgen die twee vragen door één programma in Logisch Nederlands.
Alle dossiers en drempels in dit boek zijn fictieve demogegevens.
Je kunt het programma in je browser openen en onderweg zelf een score
veranderen. [Open Mobiliteitsdossiers in de playground](https://eyereasoner.github.io/eyemind/playground/#example=mobiliteitsdossiers-le)
· [Bronbestand](https://github.com/eyereasoner/eyemind/blob/main/examples/mobiliteitsdossiers-le.le)

1. [Hetzelfde model voor twee voorzieningen](#hetzelfde-model-voor-twee-voorzieningen)
2. [Een zin met lege plaatsen](#een-zin-met-lege-plaatsen)
3. [Van een score naar een oordeel](#van-een-score-naar-een-oordeel)
4. [Wat er in een dossier ontbreekt](#wat-er-in-een-dossier-ontbreekt)
5. [Een dossier opvragen](#een-dossier-opvragen)
6. [Een scenario als test](#een-scenario-als-test)
7. [Lees de afleiding](#lees-de-afleiding)
8. [Controleer het bewijs](#controleer-het-bewijs)

## Hetzelfde model voor twee voorzieningen

Begin met wat de voorzieningen gemeen hebben. Voor elke voorziening leg
je vast welke onderdelen meetellen en hoeveel punten elk onderdeel minstens
moet halen. Het dossier bevat één bekende score per ingevuld onderdeel.

| Onderdeel | Voorbehouden parkeerplaats | EU-handicaptenkaart |
| --- | ---: | ---: |
| Loopafstand | 3 | |
| Zelfstandig verplaatsen | 2 | 2 |
| Gebruik van vervoer | | 2 |

Een lege cel betekent dat dit onderdeel voor die voorziening geen
criterium is. De parkeerplaats vraagt bijvoorbeeld een score voor
loopafstand. De kaart vraagt die voor het gebruik van vervoer. De
beoordelingsregels kunnen bij elke voorziening opzoeken welke rij en
drempel ze nodig hebben. Een extra voorziening met hetzelfde soort
criteria vraagt dus alleen nieuwe drempelfeiten.

![Quill wijst naar twee borden. Op het bord voor de parkeerplaats staan loopafstand vanaf 3 en verplaatsen vanaf 2. Op het bord voor de kaart staan verplaatsen en vervoer, elk vanaf 2.](assets/ln-book/04-voorzieningen.svg)

## Een zin met lege plaatsen

In Logisch Nederlands geef je aan welke zinnen je programma kan lezen.
Dat doe je met sjablonen. De asterisken markeren de plaatsen die je kunt
invullen.

```text
de sjablonen zijn:
    *een dossier* heeft voor *een onderdeel* een score van *een score*.
    *een voorziening* vereist voor *een onderdeel* minstens *een grens* punten.
```

De eerste zin krijgt als invulling `dossier-Milan`, `loopafstand` en `4`.
De tweede kan bijvoorbeeld `voorbehouden parkeerplaats`, `loopafstand`
en `3` krijgen.

![Mind zegt dat je de plaatsen kunt invullen. Pijlen verbinden de plaatsen dossier, onderdeel en score met dossier-Milan, loopafstand en 4.](assets/ln-book/02-sjabloon.svg)

```text
dossier-Milan heeft voor loopafstand een score van 4.
voorbehouden parkeerplaats vereist voor loopafstand minstens 3 punten.
```

Zo leg je de gegevens van het dossier en de eisen van de voorziening
allebei vast als feiten. De vaste woorden vertellen de compiler bij
welke relatie een feit hoort. De ingevulde plaatsen worden de
argumenten van die relatie.

## Van een score naar een oordeel

Met `als` maak je van een zin een regel. Dit is de regel die een
dossier met een te lage score kan aanwijzen.

```text
een dossier haalt voor een voorziening een vereiste score niet
    als het dossier wordt beoordeeld
    en de voorziening vereist voor een onderdeel minstens een grens punten
    en het dossier heeft voor het onderdeel een score van een score
    en de score is kleiner dan de grens.
```

`een dossier` introduceert een variabele. `het dossier` verwijst terug
naar precies die variabele. Hetzelfde gebeurt met `een onderdeel` en
`het onderdeel`. Daardoor vergelijkt de regel de drempel voor
loopafstand met de score voor loopafstand.

De kaart vereist minstens 2 punten voor gebruik van vervoer. Zoë heeft
daar 1 punt voor. De vergelijking `1 < 2` slaagt en de regel vindt een
vereiste score die Zoë niet haalt. Voor loopafstand scoort ze precies 3,
de drempel voor de parkeerplaats. Gelijkheid volstaat bij die drempel,
want alleen een strikt lagere score activeert deze regel.

![Mind vergelijkt Zoës vervoersscore van 1 met de drempel van 2 en telt één punt te weinig.](assets/ln-book/05-drempel.svg)

## Wat er in een dossier ontbreekt

Bij Milan zijn er twee scores bekend. Voor het gebruik van vervoer is er
geen score. Het programma zoekt daarnaar met een eigen regel.

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier wordt beoordeeld
    en de voorziening vereist voor het onderdeel minstens een grens punten
    en het is niet zo dat
        het dossier heeft voor het onderdeel een score van een score.
```

De laatste voorwaarde slaagt wanneer het programma voor dat dossier en
onderdeel geen enkele score vindt. Een score van 0 zou wel een bekend
feit zijn. De twee zoekvragen, ontbreekt er iets en is er een te lage
score, leiden samen tot drie mogelijke oordelen.

- **Onvolledig** zodra een vereist onderdeel geen bekende score heeft.
- **Niet in aanmerking** als alle vereiste scores bekend zijn en er minstens
  één onder de drempel ligt.
- **In aanmerking** als de voorziening criteria heeft en alle vereiste
  scores hun drempel halen.

Zo kan Milan voor de parkeerplaats in aanmerking komen en tegelijk nog
een score missen voor de kaart.

![Mind bekijkt het dossier van Milan met een vergrootglas. Het veld voor gebruik van vervoer is leeg.](assets/ln-book/06-ontbreekt.svg)

## Een dossier opvragen

De vraag `scores` laat alle plaatsen open. `welk` en `welke`
introduceren de waarden die je wilt zien.

```text
vraag scores is:
    welk dossier heeft voor welk onderdeel een score van welke score.
```

Wil je Milans dossier opvragen, vervang dan in die vraag `welk dossier`
door `dossier-Milan`. De antwoorden bij zijn scenario geven twee
geregistreerde scores.

```text
% vraag scores bij scenario dossier-Milan
dossier-Milan heeft voor loopafstand een score van 4.
dossier-Milan heeft voor zelfstandig verplaatsen een score van 3.
```

De vraag `beoordeling` toont de oordelen per voorziening. Met
`ontbrekende-scores` vraag je welke gegevens voor een voorziening nog
nodig zijn. Voor gegevens uit een andere bron heb je dezelfde drie
waarden nodig die het scoresjabloon beschrijft. Een omzetting van
dossiergegevens kan die waarden als feiten aanleveren.

![Quill vraagt om het dossier van Milan. De vraag levert een score van 4 voor loopafstand en 3 voor zelfstandig verplaatsen.](assets/ln-book/07-opvragen.svg)

## Een scenario als test

De kennisbank bevat de criteria en regels die voor elk dossier gelden.
Een scenario voegt de feiten voor één dossier toe. In hetzelfde scenario
kun je opschrijven wat een vraag hoort te antwoorden.

```text
scenario dossier-Milan is:
    dossier-Milan wordt beoordeeld.
    dossier-Milan heeft voor loopafstand een score van 4.
    dossier-Milan heeft voor zelfstandig verplaatsen een score van 3.
    beoordeling verwacht antwoorden [
        "dossier-Milan krijgt voor voorbehouden parkeerplaats het oordeel in aanmerking",
        "dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig"].
    ontbrekende-scores verwacht antwoorden [
        "dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer"].
```

Probeer in de playground de volgende zin toe te voegen vóór de
verwachtingen van Milans scenario.

```text
dossier-Milan heeft voor gebruik van vervoer een score van 2.
```

Milan komt nu ook voor de kaart in aanmerking. Het programma meldt een
afwijking bij zowel `beoordeling` als `ontbrekende-scores`. De oude
verwachtingen vermelden nog een onvolledig dossier en een ontbrekende
score. Als dit het bedoelde gedrag is, pas je de eerste verwachting aan
en maak je de tweede leeg met `[]`.

![Naast Quill en Mind hangt een klembord. Met de vervoersscore van 2 komt Milan nu ook voor de kaart in aanmerking. Mind wijst op het gewijzigde oordeel.](assets/ln-book/08-scenario.svg)

## Lees de afleiding

In het oorspronkelijke scenario wil je weten waarom het kaartdossier
onvolledig is. Kies `--explain` in de playground. Je leest het antwoord
met de afleiding uit het gecontroleerde bewijs.

```text
dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig
    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer
        omdat dossier-Milan wordt beoordeeld
        en EU-handicaptenkaart vereist voor gebruik van vervoer minstens 2 punten
        en het is niet zo dat dossier-Milan heeft voor gebruik van vervoer een score van een score.
```

De inspringing laat zien hoe de ene regel de andere nodig heeft. Het oordeel
steunt op het ontbreken van een score. Die conclusie steunt op de
demodrempel voor gebruik van vervoer en op de zoekvraag naar een score bij
Milan. Je kunt de tekst naast de regels en het dossier leggen en zo
terugvinden waar het oordeel vandaan komt.

![Mind leest de afleiding. Het kaartdossier is onvolledig doordat de vereiste score voor gebruik van vervoer ontbreekt.](assets/ln-book/09-afleiding.svg)

## Controleer het bewijs

Wanneer je een beoordeling aan iemand doorgeeft, kun je het bewijs
meesturen. eyemind compileert de Nederlandse zinnen naar Logic Script.
`--proof` schrijft het bewijs voor die gecompileerde regels en feiten.
Een afzonderlijke controle vergelijkt het bewijs met het programma dat
uit dezelfde invoer komt.

![Checker krijgt het LN-invoerbestand en het JavaScript-bewijs. Met zijn vergrootglas controleert hij ze en geeft het verdict checked.](assets/ln-book/03-bewijs.svg)

Voer vanuit de repository dezelfde stappen uit als in de playground.

```sh
node bin/eyemind.js --explain examples/mobiliteitsdossiers-le.le
node bin/eyemind.js --proof examples/mobiliteitsdossiers-le.le > /tmp/mobiliteit-proof.js
node bin/eyemind.js --check-proof /tmp/mobiliteit-proof.js examples/mobiliteitsdossiers-le.le
```

De laatste opdracht schrijft het controlerapport. Bij een geslaagde
controle eindigt het op `verdict('checked')`. Het bewijs ondersteunt
daarmee de antwoorden die uit de ingevoerde feiten en regels volgen.
De keuze van de criteria en de betrouwbaarheid van de scores blijven
vragen voor de mensen die de dossiers en regels beheren.

Probeer dezelfde stappen met een gewijzigd scenario. Vraag eerst de
nieuwe beoordeling op en maak dan een nieuw bewijs dat bij die
invoer hoort. [Taalreferentie Logisch Nederlands](https://eyereasoner.github.io/eyemind/LE-LANGUAGES#logisch-nederlands)
· [Voorbeeldkaart met opgeslagen antwoorden, bewijs en controle](https://eyereasoner.github.io/eyemind/examples/deck/mobiliteitsdossiers-le)
