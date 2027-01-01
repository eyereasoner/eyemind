# Onbekende feiten in Logisch Nederlands

*Een open vakje en een bevestigde afwezigheid hebben elk hun eigen betekenis.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-pl-le)

## De vraag

Het proefregister bevestigt dat er geen beschikking is. De huur van
de aanvrager en de huur van de partner zijn nog onbekend. Welke
uitkomsten kunnen we al berekenen?

## Intuïtief antwoord

Twee. “Onwaar en iets onbekends” is onwaar, wat dat onbekende ook blijkt te zijn. “Waar of iets onbekends” is waar. De
andere tien moeten wachten op een huur, en bij elke staat op welke. De ontbrekende beschikking is geen gat: het
register bevestigt dat ze er niet is, en dat weten we dus.

## Historische achtergrond

Jan Łukasiewicz publiceerde in 1920 de eerste uitgewerkte driewaardige
logica. In 1938 gebruikte Stephen Kleene een derde waarde voor wat geen
algoritme als waar of onwaar kan beslissen. In zijn sterke logica is waar OF
onbekend waar, en onwaar EN onbekend onwaar. SQL gebruikt een deel van die
logica voor vergelijkingen met NULL. Dit voorbeeld beslist een conjunctie en
een disjunctie op dezelfde manier als de huur onbekend is.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Wat we eyemind vertellen

Een veld kan een waarde bevatten of uitdrukkelijk als afwezig geboekt
staan. Een veld zonder beide registraties is onbekend. De huurtoets
vergelijkt het huurcijfer met 500. Vier combinaties gebruiken daarnaast
een vergelijking van de bekende dossiernaam met zichzelf of haar
ontkenning. Bij een conjunctie beslist een onware rechterwaarde, bij
een disjunctie beslist een ware rechterwaarde.

## Wat eyemind besluit

Het open dossier heeft twee definitieve logische uitkomsten. De
conjunctie met onwaar geeft onwaar en de disjunctie met waar geeft waar.
De overige tien uitkomsten noemen welke gegevens ontbreken. De
vergelijking met partnerhuur noemt beide huurvelden. In het tweede
dossier zijn beide huren 650, zodat de verhoging 750 geeft en de
vergelijking van beide huren waar is.

```js
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'beschikking', 'afwezig')
struct('le:answer', 'waarden', 'open-velden', 'open-dossier', 'hoog-of-waar', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'verhoogde-huur', 750)
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. De checker controleert welke velden het dossier bevat en welke
berekeningen daarvan afhangen. De beslissende waarde bij de conjunctie
en disjunctie staat in de uitleg, ook wanneer de huur nog openstaat.

## Probeer het

```sh
node bin/eyemind.js examples/unknown-facts-nl.le
node bin/eyemind.js --explain examples/unknown-facts-nl.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-nl-le.jsonld examples/unknown-facts-nl.le
```

Geef het open dossier een huurbedrag. Dan volgen onder andere de
huurklasse en de verhoging. Voor de vergelijking met de partner blijft
de partnerhuur nodig.
