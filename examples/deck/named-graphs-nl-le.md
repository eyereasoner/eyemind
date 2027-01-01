# In welke graaf staat Milans loopscore?

*Het oorspronkelijke rapport en de correctie houden elk hun eigen score.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-nl.le) · [TriG-gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-nl.trig) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-nl-le.jsonld) · [Controle](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-nl-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## De vraag

In het oorspronkelijke rapport krijgt Milan loopscore 4. In de correctie
krijgt hij 6. In welke graaf staat welke score?

## Intuïtief antwoord

De 4 staat in het oorspronkelijke rapport en de 6 in de correctie. Elke graaf is een map met een naam erop. eyemind
leest de score *en* de naam van de map waarin ze zat. De twee getallen botsen dus niet: het is wat twee documenten
zeggen.

## Historische achtergrond

TriG werd in 2014 een W3C-aanbeveling. Het formaat kan een RDF-dataset
met benoemde grafen en een standaardgraaf weergeven. Hier draagt elke
benoemde graaf de naam van een rapport. [W3C-aanbeveling voor TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Wat we eyemind vertellen

Het LN-sjabloon heeft drie plaatsen voor de persoon, de score en de
graafnaam. In de standaardgraaf staat ook een score van 9. Die score
heeft geen graafnaam om de derde plaats te vullen.

## Wat eyemind besluit

```text
ex:milan heeft een loopscore van 4 in ex:original.
ex:milan heeft een loopscore van 6 in ex:corrected.
```

```js
struct('le:answer', 'gerapporteerde_scores', 4, iri('https://example.org/study/original'))
struct('le:answer', 'gerapporteerde_scores', 6, iri('https://example.org/study/corrected'))
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. De feiten die het bewijs gebruikt,
bevatten zowel de score als de graafnaam.

## Probeer het

```sh
node bin/eyemind.js examples/named-graphs-nl.le examples/data/named-graphs-nl.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-nl-le.jsonld examples/named-graphs-nl.le examples/data/named-graphs-nl.trig
```
