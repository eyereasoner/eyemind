# In welke graaf staat Milans loopscore?

*Het oorspronkelijke rapport en de correctie houden elk hun eigen score.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/benoemde-grafen-ln.ln) · [TriG-gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/benoemde-grafen-ln.trig) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/benoemde-grafen-ln.ln) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/benoemde-grafen-ln.js) · [Controle](https://github.com/eyereasoner/eyemind/blob/main/examples/check/benoemde-grafen-ln.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=benoemde-grafen-ln)

## The question

In het oorspronkelijke rapport krijgt Milan loopscore 4. In de correctie
krijgt hij 6. In welke graaf staat welke score?

## Historische achtergrond

TriG werd in 2014 een W3C-aanbeveling. Het formaat kan een RDF-dataset
met benoemde grafen en een standaardgraaf weergeven. Hier draagt elke
benoemde graaf de naam van een rapport. [W3C-aanbeveling voor TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

Het LN-sjabloon heeft drie plaatsen voor de persoon, de score en de
graafnaam. In de standaardgraaf staat ook een score van 9. Die score
heeft geen graafnaam om de derde plaats te vullen.

## What eyemind concludes

```text
ex:milan heeft een loopscore van 4 in ex:original.
ex:milan heeft een loopscore van 6 in ex:corrected.
```

```js
struct('le:answer', 'gerapporteerde_scores', 4, iri('https://example.org/study/original'))
struct('le:answer', 'gerapporteerde_scores', 6, iri('https://example.org/study/corrected'))
```

## What the proof establishes

Het rapport geeft `verdict('checked')`. De feiten die het bewijs gebruikt,
bevatten zowel de score als de graafnaam.

## Try it

```sh
node bin/eyemind.js examples/benoemde-grafen-ln.ln examples/data/benoemde-grafen-ln.trig
node bin/eyemind.js --check-proof examples/proof/benoemde-grafen-ln.js examples/benoemde-grafen-ln.ln examples/data/benoemde-grafen-ln.trig
```
