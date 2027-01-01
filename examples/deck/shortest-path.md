# The cheapest route

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/shortest-path.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path)

## The question

A small one-way network has five links, each with a cost. What does the
cheapest route from `a` to `d` cost?

## Intuitive answer

It costs 6, by way of c and then b. The cheapest route is not the one with the fewest stops: going straight through b
costs 7. List all routes, and keep the one for which no cheaper one exists.

## Historical background

Dijkstra's 1959 shortest-path paper showed how to compute distances on a
weighted graph by settling one vertex at a time. This small example lists
every route instead, and expresses minimality as a separate test, so the
proof accounts for the search for cheaper routes.
[Dijkstra's original paper](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## What we tell eyemind

The JSON-LD data writes each link as a node of type `ex:Link` with `from`,
`to` and `cost`, and the question as an `ex:Question` from `a` to `d`. A
route needs a cost of its own, so it is a node too: the first rule makes a
new `ex:Route` node for each link, and the second a new one for each route
followed by a link, at the sum of their costs. A route is the shortest
when `not` finds no route between the same nodes that costs less: the
other route's cost is `var:_1`, bound by the pattern inside the negation,
compared by `lt`, and anonymous to the negation. That rule's head is a
logical relation, which the query reads to answer the question.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path)

## What eyemind concludes

From `a` to `d` there are three routes, a-b-d costing 7, a-c-d costing 10
and a-c-b-d costing 6, so the shortest costs 6, as in the Logic Script
example.

```js
result_rdf(iri('http://example.org/network#trip'), iri('http://example.org/network#shortest'), 6, 'default_graph')
```

## What the proof establishes

Each route node is a witness the checker recomputes from its firing, and
the negation is decided against the closed set of routes. The report ends
with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/shortest-path.jsonld examples/data/shortest-path.jsonld
node bin/eyemind.js --proof examples/shortest-path.jsonld examples/data/shortest-path.jsonld
node bin/eyemind.js --check-proof examples/proof/shortest-path.jsonld examples/shortest-path.jsonld examples/data/shortest-path.jsonld
```
