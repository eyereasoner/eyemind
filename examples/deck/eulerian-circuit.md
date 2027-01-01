# Eulerian circuits in named graphs

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/eulerian-circuit.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit)

## The question

Can you start and finish at the same vertex while traversing every
undirected edge exactly once? Three networks ask it: one of six vertices,
an open chain and two disjoint triangles.

## Intuitive answer

In the first network, yes. In the other two, no. Each time you pass through a point, you use one edge to come in and
one to leave, so every point needs an even number of edges. The chain has loose ends, where you get stuck. The
triangles are each fine, but there is no way from the one to the other.

## Historical background

Leonhard Euler's *Solutio problematis ad geometriam situs pertinentis*,
written in 1735 and published in 1741, settled the Königsberg bridge
problem by reducing it to the number of bridges meeting each land mass, the
degrees of the vertices of a graph. In a closed walk each arrival at a
vertex pairs with a departure, so every degree must be even. The example
applies the same parity test, together with connectivity, to each network.
[Euler's original paper, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/)

## What we tell eyemind

Each network is a named graph of the JSON-LD data, with its edges listed
once and its starting vertex typed `ex:StartingVertex`. The vertex names
repeat across the graphs, so every rule matches inside one graph through a
`graph` node whose `@id` is the variable `var:g`, and writes its
conclusions into that same graph. Rules make the edges run both ways, spread
reachability from the starting vertex, and count each vertex's neighbours
with `findall_sorted` over a graph pattern and `rdf_count`. Verdicts about
a whole graph go into the default graph: disconnected when a vertex is not
reachable, odd degree when a degree is odd, and a circuit when negations
over both verdicts succeed.
[Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## What eyemind concludes

The answers are those of the Logical English example. The six-vertex
network has degrees 4, 4, 4, 4, 2 and 4 and a circuit; the chain fails the
degree test at both ends; the triangles pass it and fail the connectivity
test.

```js
result_rdf(iri('http://example.org/euler#v5'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#sixVertices'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#circuitExists'), 'default_graph')
result_rdf(iri('http://example.org/euler#openChain'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#oddDegree'), 'default_graph')
result_rdf(iri('http://example.org/euler#twoTriangles'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#disconnected'), 'default_graph')
```

## What the proof establishes

The proof records the forward steps that derive adjacency, reachability,
degrees and verdicts, each in its graph. The checker replays them, closes
the listings of derived quads under the rules, and confirms that each
negation found no match. The degree count uses `findall_sorted`: a
collection over derived facts depends on which facts there are, not on the
order the rounds produced them, so it can be checked. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/eulerian-circuit.jsonld examples/data/eulerian-circuit.jsonld
node bin/eyemind.js --proof examples/eulerian-circuit.jsonld examples/data/eulerian-circuit.jsonld
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit.jsonld examples/eulerian-circuit.jsonld examples/data/eulerian-circuit.jsonld
```
