# A bicycle's bill of materials

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/bill-of-materials.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/bill-of-materials.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/bill-of-materials.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/bill-of-materials.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/bill-of-materials.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=bill-of-materials)

## The question

A bicycle is built from a frame assembly, two wheel assemblies, a
drivetrain with a crankset, and a saddle. How many of each purchased part
does one bicycle need, and what do the parts of each assembly cost?

## Intuitive answer

64 spokes and 9 bolts, for example, and all parts together cost 625.30. Unpack the bicycle box by box. A wheel has 32
spokes and there are two wheels, so multiply on the way down. A bolt turns up in several boxes, so add these up. The
costs work in the same way.

## Historical background

A bill of materials lists the assemblies, components and parts of a
product, with the quantity of each, from parent to child. Exploding it
breaks each assembly into its components. IBM developed its
Bill-of-Materials Processor in the mid-1960s, and its IMS database, with its
hierarchical data model, was first meant for bill-of-materials processing.
Joseph Orlicky developed material requirements planning (MRP), which
Black & Decker adopted in 1964. His 1975 book *Material Requirements
Planning* called it "The New Way of Life in Production and Inventory
Management". MRP plans purchases from the quantities that such an explosion
yields. Here the explosion is a recursive rule over the product structure
as linked data.
[Bill of materials](https://en.wikipedia.org/wiki/Bill_of_materials) · [Material requirements planning](https://en.wikipedia.org/wiki/Material_requirements_planning)

## What we tell eyemind

In the JSON-LD data each assembly lists its `component` links as blank
nodes, each with an `item` and a `quantity`, and each purchased part has
an `xsd:decimal` unit cost. A tabled backward rule, `uses`, gives every
path of links from an assembly down to an item with the product of the
quantities along it. The path, a `list` of the link nodes, keeps two routes
with equal quantities apart, so the table holds each route once. The
exploded quantity of a part sums its paths with `findall` and `rdf_sum`.
The bolts are reached through the frame assembly and through the crankset.
The rolled-up cost multiplies each exploded quantity by its unit cost with
`rdf_mul` and sums the lines exactly. One query writes each product's
exploded parts list in the named graph of that product, and another the
rolled-up cost of every assembly.

## What eyemind concludes

One bicycle needs 64 spokes, 9 bolts and two each of the rims, hubs, tires,
tubes, pedals and crank arms. Its parts cost 625.30, written in canonical
form as 625.3. A wheel's parts cost 104.98, the frame assembly's 273.65, the
drivetrain's 106.70 and the crankset's 59.95.

```js
result_rdf(iri('http://example.org/bom#spoke'), iri('http://example.org/bom#quantity'), 64, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#bolt'), iri('http://example.org/bom#quantity'), 9, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#bicycle'), iri('http://example.org/bom#rolledUpCost'), literal('625.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
result_rdf(iri('http://example.org/bom#wheel-assembly'), iri('http://example.org/bom#rolledUpCost'), literal('104.98', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
```

## What the proof establishes

The proof holds one `uses` table per assembly, with every path and its
quantity, and the checker expands each against the program and the
component links of the data. The decimal products and sums are replayed
digit by digit, so every cost is exact. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/bill-of-materials.jsonld examples/data/bill-of-materials.jsonld
node bin/eyemind.js --proof examples/bill-of-materials.jsonld examples/data/bill-of-materials.jsonld
node bin/eyemind.js --check-proof examples/proof/bill-of-materials.jsonld examples/bill-of-materials.jsonld examples/data/bill-of-materials.jsonld
```
