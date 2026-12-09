# Incomplete inspection records in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/complete-inspections-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/complete-inspections-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/complete-inspections-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/complete-inspections-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/complete-inspections-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=complete-inspections-jrl)

## The question

A workshop lists three machines and their recorded inspections. Does every
machine have a passing inspection on record, and if not, which machine
lacks one?

## Historical background

SPARQL 1.0 became a W3C Recommendation on 15 January 2008. A 2009 working
draft on SPARQL 1.1 features noted that negation by failure was possible in
SPARQL 1.0 with `OPTIONAL` and `!BOUND()`, but not intuitive to write. The
SPARQL 1.1 Recommendation of 21 March 2013 has `NOT EXISTS`, which tests
whether a graph pattern does not match. "Every machine passed" is written
as two such tests, one inside the other.
[SPARQL, Wikipedia](https://en.wikipedia.org/wiki/SPARQL) · [SPARQL New Features and Rationale, W3C](https://www.w3.org/TR/sparql-features/) · [SPARQL 1.1 Query Language, W3C](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

The JSON-LD data lists the machines and one inspection each. The first
query states the records complete when the inventory has a machine and
`not` finds a machine with no passing inspection: a negation around a
conjunction that holds a negation. The machine of the outer pattern is
`var:_1`: shared with the inner negation's pattern, and anonymous to the
outer negation, which would otherwise require it to be bound. The
inspection has no `@id`, so it is a blank node local to its pattern. The
second query names each machine without a passing inspection.
[SPARQL query version](https://eyereasoner.github.io/eyemind/examples/deck/complete-inspections-rq)

## What eyemind concludes

The records are not complete, as the SPARQL query's `false` says, and the
lift is the machine without a pass. With a passing lift inspection, the
first query states `ex:records ex:complete true` instead.

```js
result_rdf(iri('https://example.org/workshop#lift'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/workshop#WithoutPass'), 'default_graph')
```

## What the proof establishes

The proof answers the first query with no instance, and the checker decides
both negations again against the inspection records. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/complete-inspections-jrl.jrl examples/data/complete-inspections-jrl.jsonld
node bin/eyemind.js --proof examples/complete-inspections-jrl.jrl examples/data/complete-inspections-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/complete-inspections-jrl.js examples/complete-inspections-jrl.jrl examples/data/complete-inspections-jrl.jsonld
```
