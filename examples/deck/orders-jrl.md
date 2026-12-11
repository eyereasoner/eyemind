# One invoice per order in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/orders-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/orders-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orders-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orders-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orders-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=orders-jrl)

## The question

Two orders have the same customer and total. How can we give each order its
own invoice and attach both details to the appropriate invoice?

## Historical background

SPARQL 1.1 describes how a blank node in a `CONSTRUCT` template denotes a
fresh node for each solution and can appear together in several triples of
that solution. The invoice rule uses the same grouping of triples. A new
invoice node holds both its customer and its total.
[SPARQL 1.1 graph templates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#construct)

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
node bin/eyemind.js examples/orders-jrl.jrl examples/data/orders-jrl.jsonld
node bin/eyemind.js --proof examples/orders-jrl.jrl examples/data/orders-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/orders-jrl.js examples/orders-jrl.jrl examples/data/orders-jrl.jsonld
```
