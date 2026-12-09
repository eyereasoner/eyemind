# Tabled Fibonacci numbers in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/fibonacci-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/fibonacci-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fibonacci-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fibonacci-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fibonacci-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=fibonacci-jrl)

## The question

What are F(10), F(100) and F(300), exactly? And does Cassini's identity,
F(n+1) F(n-1) − F(n)² = (−1)ⁿ, hold at n = 300?

## Historical background

Leonardo of Pisa included the rabbit population problem in *Liber Abaci*,
first written in 1202 and revised in 1228. Giovanni Domenico Cassini noted
the identity named after him in 1680. Here the recurrence runs as written,
and the identity checks 63-digit numbers exactly.
[Leonardo of Pisa, Liber Abaci](https://geometor.github.io/fibonacci/liber_abbaci/) · [Cassini's identity](https://en.wikipedia.org/wiki/Cassini_and_Catalan_identities)

## What we tell eyemind

The JSON-LD data states the questions as RDF: three `ex:Question` nodes
with an index, and one `ex:CassiniCheck`. The numbers themselves are a
logical relation, `fibonacci(N, F)`, with two facts and one backward rule
that calls the two smaller indexes. `Tabled` makes each call run once and
its answers be reused, so the recursion takes time linear in the index.
One query attaches each value to its question; the other evaluates
Cassini's identity with `eq` and `pow` over exact integers.
[Prolog version](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl)

## What eyemind concludes

The three values are those of the Prolog example, and the identity holds:
`ex:cassini300 ex:holds true`. JSON-LD carries the 63-digit F(300) as an
`xsd:integer` literal, without rounding.

```js
result_rdf(iri('http://example.org/fibonacci#f10'), iri('http://example.org/fibonacci#value'), 55, 'default_graph')
result_rdf(iri('http://example.org/fibonacci#f100'), iri('http://example.org/fibonacci#value'), 354224848179261915075, 'default_graph')
result_rdf(iri('http://example.org/fibonacci#cassini300'), iri('http://example.org/fibonacci#holds'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')
```

## What the proof establishes

The proof keeps the table of `fibonacci` calls, and the checker answers each
call again from the program, one level at a time, down to the two facts.
The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/fibonacci-jrl.jrl examples/data/fibonacci-jrl.jsonld
node bin/eyemind.js --proof examples/fibonacci-jrl.jrl examples/data/fibonacci-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/fibonacci-jrl.js examples/fibonacci-jrl.jrl examples/data/fibonacci-jrl.jsonld
```
