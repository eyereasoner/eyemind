# Stock across locations in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/inventory-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/inventory-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/inventory-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/inventory-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/inventory-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=inventory-jrl)

## The question

How many locations hold each product, how many units are there in total,
and what are the smallest and largest recorded stock quantities?

## Historical background

The W3C SPARQL 1.1 Recommendation specifies aggregates such as `COUNT`,
`SUM`, `MIN` and `MAX` over multisets. A multiset can count two records that
hold the same quantity twice. The stock rule uses that distinction by
counting distinct places while adding every recorded amount.
[SPARQL 1.1 aggregates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#aggregates)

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
node bin/eyemind.js examples/inventory-jrl.jrl examples/data/inventory-jrl.jsonld
node bin/eyemind.js --proof examples/inventory-jrl.jrl examples/data/inventory-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/inventory-jrl.js examples/inventory-jrl.jrl examples/data/inventory-jrl.jsonld
```
