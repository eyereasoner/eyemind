# Onbekende feiten in Logisch Nederlands

*Een open vakje en een bevestigde afwezigheid hebben elk hun eigen betekenis.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/onbekende-feiten-ln.ln) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/onbekende-feiten-ln.ln) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/onbekende-feiten-ln.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/onbekende-feiten-ln.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=onbekende-feiten-ln)

## The question

Het proefregister bevestigt dat er geen beschikking is. De huur van
de aanvrager en de huur van de partner zijn nog onbekend. Welke
uitkomsten kunnen we al berekenen?

## Historische achtergrond

Jan Łukasiewicz en Clarence Irving Lewis legden de basis van de
driewaardige logica; Łukasiewicz ontwikkelde ze voor het probleem van
toekomstige contingenties. Kleene gebruikte een derde waarde voor
wat geen algoritme als waar of onwaar kan beslissen. In zijn sterke logica
is waar OF onbekend waar, en onwaar EN onbekend onwaar. SQL gebruikt een
deel van die logica voor vergelijkingen met NULL. Dit voorbeeld beslist een
conjunctie en een disjunctie op dezelfde manier als de huur onbekend is.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic)

## What we tell eyemind

Een veld kan een waarde bevatten of uitdrukkelijk als afwezig geboekt
staan. Een veld zonder beide registraties is onbekend. De huurtoets
vergelijkt het huurcijfer met 500. Vier combinaties gebruiken daarnaast
een vergelijking van de bekende dossiernaam met zichzelf of haar
ontkenning. Bij een conjunctie beslist een onware rechterwaarde, bij
een disjunctie beslist een ware rechterwaarde.

## What eyemind concludes

Het open dossier heeft twee definitieve logische uitkomsten. De
conjunctie met onwaar geeft onwaar en de disjunctie met waar geeft waar.
De overige tien uitkomsten noemen welke gegevens ontbreken. De
vergelijking met partnerhuur noemt beide huurvelden. In het tweede
dossier zijn beide huren 650, zodat de verhoging 750 geeft en de
vergelijking van beide huren waar is.

```js
struct('le:answer', 'registerstatus', 'open-velden', 'open-dossier', 'beschikking', 'afwezig')
struct('le:answer', 'waarden', 'open-velden', 'open-dossier', 'hoog-of-waar', 'waar')
struct('le:answer', 'waarden', 'ingevulde-velden', 'ingevuld-dossier', 'verhoogde-huur', 750)
```

## What the proof establishes

Het controlerapport eindigt met `verdict('checked')`. De checker controleert welke velden het dossier bevat en welke
berekeningen daarvan afhangen. De beslissende waarde bij de conjunctie
en disjunctie staat in de uitleg, ook wanneer de huur nog openstaat.

## Try it

```sh
node bin/eyemind.js examples/onbekende-feiten-ln.ln
node bin/eyemind.js --explain examples/onbekende-feiten-ln.ln
node bin/eyemind.js --check-proof examples/proof/onbekende-feiten-ln.js examples/onbekende-feiten-ln.ln
```

Geef het open dossier een huurbedrag. Dan volgen onder andere de
huurklasse en de verhoging. Voor de vergelijking met de partner blijft
de partnerhuur nodig.
