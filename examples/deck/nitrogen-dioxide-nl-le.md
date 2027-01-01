# Stikstofdioxide per uur in Logisch Nederlands

*Welke uren lagen boven de uurgrenswaarde, en waarom ontbreekt een meting?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-nl.le) · [Turtle-gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-nl.ttl) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-pl-le)

## De vraag

Drie fictieve meetstations meten van 7 tot 11 uur elk uur stikstofdioxide.
Elk station bewaart zijn uurwaarden als één RDF-literal: een SPARQL CDT-map
van uur naar waarde, met `null` voor een uur zonder meting. Welke uren
liggen boven de uurgrenswaarde van 200 µg/m³, hoe vaak gebeurt dat per
station, wat is de hoogste uurwaarde, en valt een ontbrekende meting samen
met onderhoud?

## Intuïtief antwoord

Stationsplein en Havenkade gaan elk twee keer over de grens, en Parkweg nooit. De hoogste waarde is 231, op
Stationsplein. Loop de uren langs en leg elke waarde naast de 200. Een lege plek is geen nul. Het betekent dat we het
niet weten. Bij elk gat is de volgende vraag dus waarom: op Stationsplein was er onderhoud, en voor Parkweg weet
niemand het.

## Historische achtergrond

Richtlijn 2008/50/EG legt voor stikstofdioxide een uurgrenswaarde van
200 µg/m³ vast, die niet vaker dan 18 keer per kalenderjaar overschreden mag
worden. Het voorbeeld telt alleen de overschrijdingen van één ochtend.
[Richtlijn 2008/50/EG](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig en Gregory Todd Williams stelden de SPARQL CDTs voor: lijsten en
maps als RDF-literals met de datatypes `cdt:List` en `cdt:Map`, met
functies, de aggregatie FOLD en de operator UNFOLD in SPARQL. Een reeks
metingen blijft zo één waarde in de graaf.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Wat we eyemind vertellen

De Turtle-gegevens geven elk station een map en een lijst:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logisch Nederlands leest een `cdt:List` als lijst en een `cdt:Map` als
lijst van `[sleutel, waarde]`-paren. `null` wordt de naam `null`. De
regels gebruiken daarom gewone lijstvoorwaarden:

```text
een station meet om een tijdstip T uur een concentratie van een waarde W µg per m3
    als het station de uurwaarden een tabel heeft
    en [T, W] in de tabel zit
    en W van null verschilt.
```

Een uur met `[T, null]` in de tabel mist een meting. Het staat in de
onderhoudsuren, of de reden is onbekend.

## Wat eyemind besluit

```text
% vraag overschrijdingen
ex:stationsplein overschrijdt om 8 uur de uurgrenswaarde met 5 µg per m3.
ex:stationsplein overschrijdt om 9 uur de uurgrenswaarde met 31 µg per m3.
ex:havenkade overschrijdt om 9 uur de uurgrenswaarde met 14 µg per m3.
ex:havenkade overschrijdt om 10 uur de uurgrenswaarde met 2 µg per m3.

% vraag aantallen
ex:stationsplein overschrijdt de uurgrenswaarde 2 keer.
ex:parkweg overschrijdt de uurgrenswaarde 0 keer.
ex:havenkade overschrijdt de uurgrenswaarde 2 keer.

% vraag hoogste
ex:stationsplein meet ten hoogste 231 µg per m3.
ex:parkweg meet ten hoogste 81 µg per m3.
ex:havenkade meet ten hoogste 214 µg per m3.

% vraag ontbrekend
ex:stationsplein mist de meting van 10 uur wegens onderhoud.
ex:parkweg mist de meting van 9 uur wegens onbekend.
```

```js
struct('le:answer', 'aantallen', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'ontbrekend', iri('https://example.org/lucht/parkweg'), 9, 'onbekend')
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Elk antwoord rust op de map zoals
eyemind haar uit de Turtle-gegevens leest. Het aantal en het maximum
verzamelen alle uren uit volledige tabellen.

## Probeer het

```sh
node bin/eyemind.js examples/nitrogen-dioxide-nl.le examples/data/nitrogen-dioxide-nl.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-nl-le.jsonld examples/nitrogen-dioxide-nl.le examples/data/nitrogen-dioxide-nl.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-nl.le examples/data/nitrogen-dioxide-nl.ttl
```

Voeg `9` toe aan de onderhoudsuren van `ex:parkweg`. De ontbrekende meting
van 9 uur is dan verklaard door onderhoud.
