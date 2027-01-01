# Property paths

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/property-paths.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/property-paths.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/property-paths.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/property-paths.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/property-paths.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=property-paths)

## The question

Alice is Bob's parent and Bob is Carol's. Who is a grandparent of whom,
and who has which parent, when the data only states `parentOf`?

## Intuitive answer

Alice is Carol's grandparent, Bob has Alice as a parent and Carol has Bob. A link is a road you can use in two ways.
Follow two of them, one after the other, and you are at a grandchild. Follow one backwards, and you go from child to
parent.

## Historical background

SPARQL 1.1 added property paths in 2013, so a pattern can follow several
links in sequence or one link in reverse. JSON-LD already had both shapes
for data: a nested node object is a link to a further node, and `@reverse`
states a link from the other side. Written as rule patterns, they express
the same two paths.
[W3C, SPARQL 1.1 Property Paths](https://www.w3.org/TR/sparql11-query/#propertypaths)

## What we tell eyemind

The JSON-LD data states the two `parentOf` links. The grandparent rule
nests one `parentOf` inside another. The nested node has no `@id`, so it is
a blank node: in a premise, a variable that no head needs, like the middle
of the SPARQL path `:parentOf/:parentOf`. The second rule writes the
inverse path `^:parentOf` as `@reverse`.
[SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/property-paths-srl)

## What eyemind concludes

Alice is Carol's grandparent, Bob has Alice as parent, and Carol has Bob.
With `--all`, the output is the SPARQL RL example's inference graph: the
data and these three triples.

```js
rdf(iri('http://example.org/property-paths#alice'), iri('http://example.org/property-paths#grandparentOf'), iri('http://example.org/property-paths#carol'), 'default_graph')
rdf(iri('http://example.org/property-paths#bob'), iri('http://example.org/property-paths#hasParent'), iri('http://example.org/property-paths#alice'), 'default_graph')
rdf(iri('http://example.org/property-paths#carol'), iri('http://example.org/property-paths#hasParent'), iri('http://example.org/property-paths#bob'), 'default_graph')
```

## What the proof establishes

The grandparent fact replays from both parent links, the middle node bound
to Bob; each inverse fact replays from its one parent link. The report ends
with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/property-paths.jsonld examples/data/property-paths.jsonld
node bin/eyemind.js --proof examples/property-paths.jsonld examples/data/property-paths.jsonld
node bin/eyemind.js --check-proof examples/proof/property-paths.jsonld examples/property-paths.jsonld examples/data/property-paths.jsonld
```
