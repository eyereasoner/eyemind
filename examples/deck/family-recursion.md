# Ancestry on demand

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/family-recursion.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-recursion.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-recursion.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-recursion.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-recursion.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=family-recursion)

## The question

Ann is Bob's parent, Bob is Cat's parent, and Cat is Dan's parent. Who can
we establish that Ann is an ancestor of?

## Intuitive answer

Of Bob, Cat and Dan. Bob is Ann's child. To find the others, ask the same question again, one generation down: who
descends from Bob? Each answer is one of Ann's descendants too. It stops at Dan, because Dan has no children.

## Historical background

Tim Berners-Lee's 2005 description of Notation3 Logic gives a family rule
as an example and describes backward chaining as a way to establish a
requested consequence without computing a whole deductive closure. The
ancestry query illustrates that approach by starting with Ann and following
the parent links needed to answer the query.
[Notation3 Logic](https://www.w3.org/DesignIssues/Notation3)

## What we tell eyemind

The JSON-LD data states the three parent links. Two backward rules cover
direct ancestry and ancestry through an intermediate parent. The recursive
rule matches the parent link in `if` and the further ancestry as a graph
goal in `and`, which fixes the order: the parent is known before the call
recurses. The query asks for and projects each `ex:ancestor` triple whose
subject is `ex:ann`.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3)

## What eyemind concludes

Both versions answer with the same RDF triples. Ann is an ancestor of Bob,
Cat and Dan.

```js
result_rdf(iri('http://example.org/family#ann'), iri('http://example.org/family#ancestor'), iri('http://example.org/family#bob'), 'default_graph')
result_rdf(iri('http://example.org/family#ann'), iri('http://example.org/family#ancestor'), iri('http://example.org/family#cat'), 'default_graph')
result_rdf(iri('http://example.org/family#ann'), iri('http://example.org/family#ancestor'), iri('http://example.org/family#dan'), 'default_graph')
```

## What the proof establishes

The checker verifies the backward calls down to the three parent facts
and accounts for every projected answer. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/family-recursion.jsonld examples/data/family-recursion.jsonld
node bin/eyemind.js --proof examples/family-recursion.jsonld examples/data/family-recursion.jsonld
node bin/eyemind.js --check-proof examples/proof/family-recursion.jsonld examples/family-recursion.jsonld examples/data/family-recursion.jsonld
```
