# Ancestry inside a named graph

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graph.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graph.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graph.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graph.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graph.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=named-graph)

## The question

The parent links of a family are kept in a named graph, `ex:family`. How do
ancestry rules derive new links inside that graph, without stating them in
the default graph?

## Intuitive answer

By taking the address of the graph along. Think of the family's links as written in a notebook of their own. The rule
reads two links in a notebook and writes the new one in that same notebook. So the ancestors end up in the family's
notebook, and the table stays empty.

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
node bin/eyemind.js examples/named-graph.jsonld examples/data/named-graph.jsonld
node bin/eyemind.js --proof examples/named-graph.jsonld examples/data/named-graph.jsonld
node bin/eyemind.js --check-proof examples/proof/named-graph.jsonld examples/named-graph.jsonld examples/data/named-graph.jsonld
```
