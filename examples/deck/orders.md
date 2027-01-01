# One invoice per order

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/orders.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/orders.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orders.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orders.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orders.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=orders)

## The question

Two orders have the same customer and total. How can we give each order its
own invoice and attach both details to the appropriate invoice?

## Intuitive answer

Give each order its own blank sheet. The two orders look alike, but they are two orders, so they get two invoices.
Both details, the customer and the total, go on the same sheet. That works because the sheet belongs to the order and
not to what is written on it.

## Historical background

A web of data needs new things as well as links between known ones. The
first SPARQL Recommendation of January 2008 had a way to make them: a blank
node in the template of `CONSTRUCT` stands for a fresh node in every
solution. SPARQL 1.1 kept that in 2013. The invoice rule follows the same
principle. Two orders with the same customer and total still get two
invoices.
[SPARQL Query Language for RDF, 2008](https://www.w3.org/TR/rdf-sparql-query/) · [SPARQL 1.1 graph templates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#templatesWithBNodes)

## What we tell eyemind

Both orders are for Alice and cost 25. The head nests the invoice as a node
object without `@id` under the order. It links the order to the invoice,
gives the invoice its customer, and gives it a total. Each firing makes a
new node for it, as a blank node in a SPARQL `CONSTRUCT` template does, and
a new binding of the order distinguishes the two invoices.
[SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl)

## What eyemind concludes

The two outputs are the same RDF graph up to blank node labels. Order `o1`
and order `o2` each have an invoice for Alice with total 25. There are two
distinct invoice nodes.

```js
rdf(iri('http://example.org/orders#o1'), iri('http://example.org/orders#invoice'), skolem(5, 'W_1', [iri('http://example.org/orders#o1'), iri('http://example.org/orders#alice'), 25]), 'default_graph')
rdf(iri('http://example.org/orders#o2'), iri('http://example.org/orders#invoice'), skolem(5, 'W_1', [iri('http://example.org/orders#o2'), iri('http://example.org/orders#alice'), 25]), 'default_graph')
```

## What the proof establishes

The checker recomputes the witness for each firing from the rule and its
head bindings. Each invoice's triples use that firing's witness. The report
ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/orders.jsonld examples/data/orders.jsonld
node bin/eyemind.js --proof examples/orders.jsonld examples/data/orders.jsonld
node bin/eyemind.js --check-proof examples/proof/orders.jsonld examples/orders.jsonld examples/data/orders.jsonld
```
