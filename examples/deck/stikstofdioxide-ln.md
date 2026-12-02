# Stikstofdioxide per uur in Logisch Nederlands

*Welke uren lagen boven de uurgrenswaarde, en waarom ontbreekt een meting?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/stikstofdioxide-ln.ln) · [Turtle-gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/stikstofdioxide-ln.ttl) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/stikstofdioxide-ln.ln) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/stikstofdioxide-ln.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/stikstofdioxide-ln.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=stikstofdioxide-ln)

## The question

Drie fictieve meetstations meten van 7 tot 11 uur elk uur stikstofdioxide.
Elk station bewaart zijn uurwaarden als één RDF-literal: een SPARQL CDT-map
van uur naar waarde, met `null` voor een uur zonder meting. Welke uren
liggen boven de uurgrenswaarde van 200 µg/m³, hoe vaak gebeurt dat per
station, wat is de hoogste uurwaarde, en valt een ontbrekende meting samen
met onderhoud?

## Historische achtergrond

Richtlijn 2008/50/EG legt voor stikstofdioxide een uurgrenswaarde van
200 µg/m³ vast, die niet vaker dan 18 keer per kalenderjaar overschreden mag
worden. Het voorbeeld telt alleen de overschrijdingen van één ochtend.
[Richtlijn 2008/50/EG](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig en Gregory Todd Williams stelden de SPARQL CDTs voor: lijsten en
maps als RDF-literals met de datatypes `cdt:List` en `cdt:Map`, met
functies, de aggregatie FOLD en de operator UNFOLD in SPARQL. Een reeks
metingen blijft zo één waarde in de graaf.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)

## What we tell eyemind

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
    als het station heeft de uurwaarden een tabel
    en [T, W] zit in de tabel
    en W verschilt van null.
```

Een uur met `[T, null]` in de tabel mist een meting. Het staat in de
onderhoudsuren, of de reden is onbekend.

## What eyemind concludes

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

## What the proof establishes

Het rapport geeft `verdict('checked')`. Elk antwoord rust op de map zoals
eyemind haar uit de Turtle-gegevens leest. Het aantal en het maximum
verzamelen alle uren uit volledige tabellen.

## Try it

```sh
node bin/eyemind.js examples/stikstofdioxide-ln.ln examples/data/stikstofdioxide-ln.ttl
node bin/eyemind.js --check-proof examples/proof/stikstofdioxide-ln.js examples/stikstofdioxide-ln.ln examples/data/stikstofdioxide-ln.ttl
node bin/eyemind.js --explain examples/stikstofdioxide-ln.ln examples/data/stikstofdioxide-ln.ttl
```

Voeg `9` toe aan de onderhoudsuren van `ex:parkweg`. De ontbrekende meting
van 9 uur is dan verklaard door onderhoud.
