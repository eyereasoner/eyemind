# Erfgrens in Amsterdam in Logisch Nederlands

*Dezelfde boom krijgt in het ene postcodegebied een andere afstand.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-pl-le)

## De vraag

Een dossier betreft een boom in postcodegebied 1012. Een tweede dossier
ligt in 1019. Welke minimale afstand tot de erfgrens geeft het model, en
welke gegevens zijn nodig voor de vervolgvragen?

## Intuïtief antwoord

Eén meter voor de boom in 1012 en twee meter voor die in 1019. De wet zegt twee meter, tenzij een plaatselijke regel
iets anders bepaalt. De plaatselijke regel in dit voorbeeld geldt alleen in 1012. Kijk dus eerst of de bijzondere
regel van toepassing is, en val anders terug op de algemene. Voor de vervolgvragen ontbreekt er nog iets, en bij elk
dossier staat wat het eerste is.

## Historische achtergrond

Nederland kreeg in 1838 een eigen Burgerlijk Wetboek, met veel Franse
invloed. Het huidige Boek 5, over zakelijke rechten, geldt sinds 1 januari
1992. Artikel 42 houdt bomen op twee meter van de grens en laat een
plaatselijke regel minder toe. Daarom begint een dossier over een
Amsterdamse boom met het adres. De postcodegebieden en de Amsterdamse
regeling in het voorbeeld zijn fictief.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Burgerlijk Wetboek Boek 5, artikel 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Wat we eyemind vertellen

De fictieve regel geldt vanaf 1 januari 2024 voor bomen in de gemeente
Amsterdam met postcode 1011 tot en met 1018. Waar die regel geldt,
levert zij de afstand. Anders gebruikt eyemind de landelijke afstand.
De vervolgvragen vragen om toestemming, hoogte ten opzichte van de
scheidsmuur en de datum van aanmaning.

## Wat eyemind besluit

In 1012 volgt **100 centimeter** uit de fictieve regel. In 1019 volgt
**200 centimeter** uit artikel 42. Voor de overige beoordelingen
benoemt eyemind per dossier het eerste ontbrekende gegeven.

```js
struct('le:answer', 'centimeters', 'bomen', 'centrumboom', 100, 'fictieve APV 2.75')
struct('le:answer', 'centimeters', 'bomen', 'buitenboom', 200, 'BW 5:42 lid 2')
struct('le:answer', 'ontbrekend', 'bomen', 'centrumboom', 'geoorloofdheid', 'toestemming-nabuur')
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. Het bewijs controleert dat de fictieve regel bij de eerste gemeente,
peildatum en postcode past en dat het tweede dossier buiten haar
postcodegebied ligt. De ontbrekende gegevens volgen uit de feiten die
voor het dossier zijn opgegeven.

## Probeer het

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-nl.le
node bin/eyemind.js --explain examples/amsterdam-property-boundary-nl.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-nl-le.jsonld examples/amsterdam-property-boundary-nl.le
```

Verander de postcode van `buitenboom` van 1019 in 1018. De afwijkende
afstand van één meter geldt dan in beide dossiers.
