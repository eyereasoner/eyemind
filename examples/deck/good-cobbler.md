# A good cobbler

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/good-cobbler.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/good-cobbler.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/good-cobbler.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/good-cobbler.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/good-cobbler.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=good-cobbler)

## The question

Joe is described as "good cobbler", kept together as one ordered list. How
can a rule read the trade out of that list, and classify Joe by it?

## Intuitive answer

By holding up a template: "good", and then a blank. "Good cobbler" fits, and the blank turns out to be cobbler. So the
rule reads that Joe is a cobbler. The order matters, and that is why the two words stay together in one list.

## Historical background

Peter Geach's 1956 essay "Good and Evil" used the dependence of "good" on
the noun it modifies to explain why some ordinary inferences fail: a good
cobbler need not be a good man. The example therefore keeps the quality and
the trade together in one RDF list, and a pattern recovers the trade from
its position in the list.
[Geach, Good and Evil, Analysis 17(2), 1956](https://doi.org/10.1093/analys/17.2.33)

## What we tell eyemind

The JSON-LD data writes Joe's description with `@list`, which becomes an
RDF list of two cells. The rules use the same `@list` with a variable as
its second item. Each list cell is a blank node, and a blank node in a
premise is a variable, so the pattern matches the cells, their
`rdf:first` values and the closing `rdf:nil` in turn.
[SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/good-cobbler-srl)

## What eyemind concludes

The test is good at cobbling, and Joe is classified as a cobbler. With
`--all`, the output is the SPARQL RL example's inference graph up to blank
node labels.

```js
rdf(iri('http://example.org/good-cobbler#test'), iri('http://example.org/good-cobbler#goodAt'), iri('http://example.org/good-cobbler#Cobbler'), 'default_graph')
rdf(iri('http://example.org/good-cobbler#joe'), iri('http://example.org/good-cobbler#classifiedAs'), iri('http://example.org/good-cobbler#Cobbler'), 'default_graph')
```

## What the proof establishes

Each conclusion replays from the five list triples of the data, with both
cells bound to the list's blank nodes. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/good-cobbler.jsonld examples/data/good-cobbler.jsonld
node bin/eyemind.js --proof examples/good-cobbler.jsonld examples/data/good-cobbler.jsonld
node bin/eyemind.js --check-proof examples/proof/good-cobbler.jsonld examples/good-cobbler.jsonld examples/data/good-cobbler.jsonld
```
