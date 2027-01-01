# Negation and collection

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/graphs.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/graphs.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graphs.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graphs.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graphs.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=graphs)

## The question

Alice is the parent of Bob and Carol, and Bob is blocked. Who are Alice's
children, which of them is allowed, and what is the list of her children?

## Intuitive answer

Bob and Carol are her children, and only Carol is allowed. Making the list of children means looking through all links
once. For "allowed" we look for something that is *not* there: nobody blocked Carol. That is only safe when the whole
list of blocked people is known.

## Historical background

Negation as failure concludes that a statement is false when it cannot be
derived; it has been part of logic programming since Planner and early
Prolog. Keith Clark showed in 1978 that it is correct with respect to the
program's completion, which reads the rules' "if" as "if and only if". The
negation here works that way: Carol is allowed because no `blocked` triple
can be found for her.
[Negation as failure, Wikipedia](https://en.wikipedia.org/wiki/Negation_as_failure)

## What we tell eyemind

The JSON-LD data gives Alice two children with one `parentOf` array, and
Bob `"blocked": true`. The first rule turns each parent link around. The
second rule's `and` calls `not` with a graph pattern: it succeeds when the
child has no `blocked` triple. The third rule collects every child of a
parent with `findall_sorted` over a graph pattern; eyemind runs it only once
all `childOf` triples are derived. A list is no RDF term, so that rule's
head is a logical relation, `children`, which the JSON-LD output carries as
a `ls:Answer` node.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/graphs)

## What eyemind concludes

The four conclusions of the Logic Script example: Bob and Carol are
children of Alice, only Carol is allowed, and Alice's children are Bob and
Carol.

```js
rdf(iri('http://example.org/graphs#carol'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/graphs#Allowed'), 'default_graph')
children(iri('http://example.org/graphs#alice'), [iri('http://example.org/graphs#bob'), iri('http://example.org/graphs#carol')])
```

## What the proof establishes

The negation is replayed against the closed list of `blocked` triples, and
the collection against the closed list of `childOf` triples, so both are
decided as the run decided them. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/graphs.jsonld examples/data/graphs.jsonld
node bin/eyemind.js --proof examples/graphs.jsonld examples/data/graphs.jsonld
node bin/eyemind.js --check-proof examples/proof/graphs.jsonld examples/graphs.jsonld examples/data/graphs.jsonld
```
