# One invoice per order

*Each order gets its own invoice with a customer and total.*

[orders-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/orders-srl.srl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orders-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orders-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orders-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=orders-srl)

---

## The question

Do two identical order amounts create one invoice or two?

---

## Intuitive answer

Two. They look alike, but they are two orders, and each gets a sheet of its own. What counts is which order an invoice
belongs to, and not what is written on it.

---

## Historical background

RDF blank nodes have no identifiers in the abstract syntax; RDF 1.1 lets
systems replace them with newly minted Skolem IRIs. The name comes from
Thoralf Skolem, after whom Skolem normal form is named: there an
existentially quantified variable is replaced by a term built from a new
function symbol. A blank node in a rule head works the same way: each
order gets its own new invoice.
[RDF 1.1 Concepts, Section 3.5](https://www.w3.org/TR/rdf11-concepts/#section-skolemization) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

---

## What the program says

`orders-srl.srl`:

```srl
# Each order gets a fresh invoice, a blank node made per order, which states
# the amount and the customer. Two orders give two invoices, even for the same
# customer and amount. Shows blank nodes in a rule head.
PREFIX : <http://example.org/orders#>

DATA {
  :o1 :customer :alice ; :amount 25 .
  :o2 :customer :alice ; :amount 25 .
}

RULE { ?o :invoice [ :billedTo ?c ; :total ?a ] } WHERE { ?o :customer ?c ; :amount ?a }
```

---

## What eyemind concludes

The command writes these conclusions in its native output format:

```ttl
PREFIX : <http://example.org/orders#>

:o1 :customer :alice .
:o1 :amount 25 .
:o2 :customer :alice .
:o2 :amount 25 .
_:b0 :billedTo :alice .
_:b0 :total 25 .
:o1 :invoice _:b0 .
_:b1 :billedTo :alice .
_:b1 :total 25 .
:o2 :invoice _:b1 .
```

Each firing creates its own invoice blank node. The two orders both bill Alice for 25, but their invoices remain distinct. SRL output includes the order data and both witnessed invoices.

The check report records the corresponding claims as JavaScript expressions:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
inf(skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]), iri('http://example.org/orders#billedTo'), iri('http://example.org/orders#alice'))
inf(skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]), iri('http://example.org/orders#total'), 25)
inf(iri('http://example.org/orders#o1'), iri('http://example.org/orders#invoice'), skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]))
inf(skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]), iri('http://example.org/orders#billedTo'), iri('http://example.org/orders#alice'))
inf(skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]), iri('http://example.org/orders#total'), 25)
inf(iri('http://example.org/orders#o2'), iri('http://example.org/orders#invoice'), skolem(9, 'Bb1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]))
inf(iri('http://example.org/orders#o1'), iri('http://example.org/orders#customer'), iri('http://example.org/orders#alice'))
inf(iri('http://example.org/orders#o1'), iri('http://example.org/orders#amount'), 25)
inf(iri('http://example.org/orders#o2'), iri('http://example.org/orders#customer'), iri('http://example.org/orders#alice'))
inf(iri('http://example.org/orders#o2'), iri('http://example.org/orders#amount'), 25)
```

---

## What the proof establishes

The saved report ends with `verdict('checked')`.
The checker reads the clauses from the compiled program, not from the
proof, and never calls the reasoning engine. It answers the original
questions from the proof's call tables, checking each table by expanding its
call one level against the program; it requires each `derived` listing to be
closed under the forward rules; and it replays the recorded firing of each
listed fact, computing primitives again. A step, table or listing the check
does not use fails it.

The verdict establishes that the displayed claims follow from the compiled
program and are every answer of its original questions.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/orders-srl.srl
node bin/eyemind.js --proof examples/orders-srl.srl
node bin/eyemind.js --check-proof examples/proof/orders-srl.jsonld examples/orders-srl.srl
```
