# Stock across locations

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/inventory.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/inventory.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/inventory.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/inventory.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/inventory.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=inventory)

## The question

How many locations hold each product, how many units are there in total,
and what are the smallest and largest recorded stock quantities?

## Intuitive answer

Bolts lie in two places, 80 and 120 of them, so 200 in all. Nuts lie in one place, 500 of them. It is like sorting the
stock cards into one pile per product and then counting each pile. For gears there is no card, so there is no pile and
nothing to report.

## Historical background

Counting stock is older than writing. In the ancient Near East small clay
tokens stood for amounts of livestock and goods, and they were in use from
the ninth millennium BC. Later the tokens were pressed into clay envelopes
and then into flat tablets, and out of those marks came cuneiform. The
question has not changed: how much is there of each product, and in how many
places?
[Cuneiform](https://en.wikipedia.org/wiki/Cuneiform) · [SPARQL 1.1 aggregates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#aggregates)

## What we tell eyemind

For each product with at least one stock record, `findall_sorted` collects
places and quantities over graph patterns. The stock record in each pattern
is a node object without `@id`, so every record is a match of its own, and
two records with the same quantity both count toward the total.
`rdf_count_distinct` counts locations and the other aggregates use the
collected quantities. [SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl)

## What eyemind concludes

The results agree with the SRL grouping. Bolts have 200 units across two
locations, with quantities 80 and 120. Nuts have 500 units at one location.
There is no stock summary for gears.

```js
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#locations'), 2, 'default_graph')
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#total'), 200, 'default_graph')
rdf(iri('http://example.org/inventory#nut'), iri('http://example.org/inventory#total'), 500, 'default_graph')
```

## What the proof establishes

The checked collections account for the records of each product and the
replay recomputes the aggregates from those records. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/inventory.jsonld examples/data/inventory.jsonld
node bin/eyemind.js --proof examples/inventory.jsonld examples/data/inventory.jsonld
node bin/eyemind.js --check-proof examples/proof/inventory.jsonld examples/inventory.jsonld examples/data/inventory.jsonld
```
