# Adding invoice lines

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-totals.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/invoice-totals.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-totals.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-totals.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-totals.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-totals)

## The question

Which invoice is large when all its recorded line amounts are added?

## Intuitive answer

The first one, with a total of 245. No single line says that an invoice is large. You see it only when you add up all
its lines. So first collect everything that belongs to one invoice, then add, and only then compare with 200.

## Historical background

In 1494 Luca Pacioli published the *Summa de arithmetica* in Venice, a
textbook for the schools of northern Italy. It gathered the mathematics of
its time and described double-entry bookkeeping, which made Pacioli known as
the father of accounting. The rule here adds up an invoice. It collects all
the amounts first, since a sum is only right when no line is missing.
[Luca Pacioli](https://en.wikipedia.org/wiki/Luca_Pacioli) · [Notation3 Builtin Functions](https://w3c-cg.github.io/n3Builtins/)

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
node bin/eyemind.js examples/invoice-totals.jsonld examples/data/invoice-totals.jsonld
node bin/eyemind.js --proof examples/invoice-totals.jsonld examples/data/invoice-totals.jsonld
node bin/eyemind.js --check-proof examples/proof/invoice-totals.jsonld examples/invoice-totals.jsonld examples/data/invoice-totals.jsonld
```
