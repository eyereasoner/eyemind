# Bijstand in Diemen in Logisch Nederlands

*De landelijke norm geeft het beginbedrag. Diemen vult het percentage in.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-pl-le)

## De vraag

Een fictieve alleenstaande van 35 jaar woont in Diemen. Het dossier valt
in gedragscategorie 2. Hoe groot zijn de verlaging en de uitkering in
dit model?

## Intuïtief antwoord

De verlaging is 30 procent gedurende één maand: € 327,51 eraf, en er blijft € 764,20 over. De landelijke wet zegt dat
er een verlaging moet zijn en laat de hoogte aan de gemeente over. Zoek dus eerst welke gemeente het is, kijk dan in
haar eigen regel bij de categorie, en reken dan pas. Een andere categorie geeft langs dezelfde weg een ander
percentage.

## Historische achtergrond

De Participatiewet geeft in artikel 21 een landelijke norm en draagt
gemeenten in artikel 8 op regels te stellen over verlagingen. Artikel 9
van de Diemense verordening uit 2015 verbindt de tweede categorie aan
30 procent voor één maand.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Wat we eyemind vertellen

De peildatum, gemeentecode en gedragscategorie staan in het dossier.
Het model gebruikt een norm van 109171 eurocent. De verlaging telt
honderdsten van een eurocent, dus norm maal percentage is meteen een
geheel getal in de gekozen eenheid. Artikel 43 trekt de verlaging van
de norm in dezelfde eenheid af.

## Wat eyemind besluit

Categorie 2 geeft **30 procent gedurende één maand**. De berekening
geeft 32751,30 eurocent verlaging en 76419,70 eurocent uitkering.
Bij categorie 1 wordt het 5 procent en 103712,45 eurocent uitkering.
Voor beide besluiten volgen motivering (Awb 3:46) en zes weken voor
bezwaar (Awb 6:7).

```js
struct('le:answer', 'maatregel', 'Diemen', 'dossier-Diemen', 'Diemen art. 9', 30, 1)
struct('le:answer', 'uitkering', 'Diemen', 'dossier-Diemen', 7641970)
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. De uitleg voert de gekozen gemeentelijke regel terug op plaats, datum
en categorie. Het bewijs controleert vervolgens de vermenigvuldiging en
de aftrekking met gehele getallen.

## Probeer het

```sh
node bin/eyemind.js examples/diemen-social-assistance-nl.le
node bin/eyemind.js --explain examples/diemen-social-assistance-nl.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-nl-le.jsonld examples/diemen-social-assistance-nl.le
```

Verander in scenario `Diemen` gedragscategorie 2 in 1. De uitkering komt
dan overeen met die van het tweede dossier.
