# Ancestry inside a named graph in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graph-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graph-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graph-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graph-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graph-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=named-graph-jrl)

## The question

The parent links of a family are kept in a named graph, `ex:family`. How do
ancestry rules derive new links inside that graph, without stating them in
the default graph?

## Historical background

Work on named graphs in 2005 tied the identity of a graph to its provenance
and use. RDF 1.1 standardized datasets and TriG in 2014, and JSON-LD writes
a named graph as an object with both `@id` and `@graph`. Here the graph name
stays attached to the data while the ancestry rules run within it.
[Carroll, Bizer, Hayes and Stickler, Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [W3C, RDF 1.1 TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

The JSON-LD data is one named graph, `ex:family`, with two parent links.
Each rule wraps its pattern in a graph node: `{"@id": "var:g", "graph":
...}`. In the premise, `var:g` binds to the name of a named graph, as
SPARQL's `GRAPH ?g` does; in the head, the same node writes the new
ancestor link into that graph. The two-hop rule nests the middle parent as
a node without `@id`.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3)

## What eyemind concludes

The three ancestor links are in `ex:family`, as in the Notation3 example,
and none is in the default graph.

```js
rdf(iri('https://example.org/alice'), iri('https://example.org/ancestor'), iri('https://example.org/bob'), iri('https://example.org/family'))
rdf(iri('https://example.org/bob'), iri('https://example.org/ancestor'), iri('https://example.org/carol'), iri('https://example.org/family'))
```

## What the proof establishes

Each ancestor quad replays from parent quads of the same graph, and the
check that the graph variable names a named graph. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/named-graph-jrl.jrl examples/data/named-graph-jrl.jsonld
node bin/eyemind.js --proof examples/named-graph-jrl.jrl examples/data/named-graph-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/named-graph-jrl.js examples/named-graph-jrl.jrl examples/data/named-graph-jrl.jsonld
```
