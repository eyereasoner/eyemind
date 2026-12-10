# Adding invoice lines in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-totals-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/invoice-totals-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-totals-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-totals-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-totals-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-totals-jrl)

## The question

Which invoice is large when all its recorded line amounts are added?

## Historical background

The Notation3 builtins are defined in the W3C N3 Community Group's report
*Notation3 Builtin Functions*, edited by William Van Woensel and Patrick
Hochstenbach; it is not a W3C Standard. There `log:collectAllIn`
"collects all values matching a given clause and adds them to a list", and
`math:greaterThan` checks that one number is greater than another. The
Notation3 version totals and classifies invoices with them; here a
collection over a JSON-LD graph pattern and the RDF functions `rdf_sum`
and `rdf_order` do the same.
[Notation3 Builtin Functions, W3C N3 Community Group](https://w3c-cg.github.io/n3Builtins/)

## What we tell eyemind

The JSON-LD data gives each invoice its lines, node objects without
`@id` and so blank nodes, each with an `amount`. A forward rule
collects the amounts of an invoice with `findall_sorted` over the
pattern `{"@id": "var:invoice", "line": {"amount": "var:amount"}}`: the
line is a blank node of the pattern, so each line contributes its own
amount, also two equal ones. `rdf_sum` adds them exactly. A second rule
makes an invoice with a total above 200 a large invoice.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/invoice-totals-n3)

## What eyemind concludes

The totals are 245 for inv1 and 25 for inv2, and only inv1 is a large
invoice: the conclusions of the Notation3 example.

```js
rdf(iri('http://example.org/invoice#inv1'), iri('http://example.org/invoice#total'), 245, 'default_graph')
rdf(iri('http://example.org/invoice#inv2'), iri('http://example.org/invoice#total'), 25, 'default_graph')
rdf(iri('http://example.org/invoice#inv1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/invoice#LargeInvoice'), 'default_graph')
```

## What the proof establishes

Each total rests on a sorted collection of amounts, which depends only on
which amounts there are and how often, not on the order in which rules
published facts; the checker collects them again and computes the sum. The
report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/invoice-totals-jrl.jrl examples/data/invoice-totals-jrl.jsonld
node bin/eyemind.js --proof examples/invoice-totals-jrl.jrl examples/data/invoice-totals-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/invoice-totals-jrl.js examples/invoice-totals-jrl.jrl examples/data/invoice-totals-jrl.jsonld
```
