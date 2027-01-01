# A voucher of one's own

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/customer-vouchers.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/customer-vouchers.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/customer-vouchers.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/customer-vouchers.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/customer-vouchers.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=customer-vouchers)

## The question

A shop gives every customer who spent at least 10 and is not blocked a
voucher of their own. Ada bought a book for 12 and a pen for 3; Bea, who is
blocked, bought a map for 7. Who gets a voucher, and for what total?

## Intuitive answer

Ada, for a total of 15. Add up what each customer spent: 12 and 3 for Ada, 7 for Bea. Ada is above 10 and nobody
blocked her. Bea misses on both counts. The voucher is made for Ada and her total, so it is hers alone.

## Historical background

Skolem normal form, named after the Norwegian mathematician Thoralf Skolem,
removes an existential quantifier by replacing its variable with a term
built from a new function symbol. The function's arguments are the
universally quantified variables that precede it, so each choice of them
names its own witness. The voucher here is such a witness: a node made once
for each customer and total.
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## What we tell eyemind

The JSON-LD data nests each customer's purchase lines, with an item and a
price, inside the customer; Bea also has `"blocked": true`. One rule binds a
customer, then in its `and` collects the prices of that customer's lines
with `findall_sorted` over a graph pattern whose line is a node without
`@id`, adds them with `rdf_sum`, tests with `not` that the customer is not
blocked, and compares the total with 10. Its head nests the voucher as a
node without `@id`, so each firing makes a new voucher node with its total.
[Prolog version](https://eyereasoner.github.io/eyemind/examples/deck/customer-vouchers-pl)

## What eyemind concludes

Ada gets one voucher, with total 15; Bea, blocked and below 10, gets none:
the answer of the Prolog example. The voucher is a Skolem term named after
the customer and total that made it.

```js
rdf(iri('http://example.org/shop#ada'), iri('http://example.org/shop#voucher'), skolem(15, 'W_1', [iri('http://example.org/shop#ada'), 15]), 'default_graph')
```

## What the proof establishes

The checker recomputes the collection of Ada's prices, the sum, the
negation and the comparison, and the voucher witness from the rule and its
bindings. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/customer-vouchers.jsonld examples/data/customer-vouchers.jsonld
node bin/eyemind.js --proof examples/customer-vouchers.jsonld examples/data/customer-vouchers.jsonld
node bin/eyemind.js --check-proof examples/proof/customer-vouchers.jsonld examples/customer-vouchers.jsonld examples/data/customer-vouchers.jsonld
```
