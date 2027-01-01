# Ancestry in JSON-LD

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/family.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=family)

## The question

Alice is Bob's parent and Bob is Carol's parent. Who descends from Alice?

## Intuitive answer

Bob and Carol. Bob is Alice's child, and Carol is a child of Bob. A descendant is a child, or a descendant of a child.
With that one sentence you can walk down a family of any size, one step at a time.

## Historical background

In 1590 the historian Michaël Eytzinger published a way to number a person's
ancestors, with Henry III of France as number 1. A father gets twice the
number of the child, and a mother one more. The scheme is still in use, also
under the name of Jerónimo de Sosa, who popularized it in 1676. Like the two
rules in this example, it builds every ancestor out of a single step, from
child to parent.
[Ahnentafel](https://en.wikipedia.org/wiki/Ahnentafel)

## What we tell eyemind

The first rule makes every parent an ancestor. The second extends each
ancestor relationship by one parent link, written as a node object nested
under `ancestor`, as JSON-LD data would nest it. The rules declare
`parent` and `ancestor` as the data does. The query finds matches for Alice
as an ancestor and projects a `descendant` statement for each match.

## What eyemind concludes

The query returns Bob and Carol as Alice's descendants. The JSON-LD output
holds both values under Alice's `descendant` property. The check report
expresses those same quads as Logic Script terms.

```js
result_rdf(iri('https://example.org/family/alice'), iri('https://example.org/family/descendant'), iri('https://example.org/family/bob'), 'default_graph')
result_rdf(iri('https://example.org/family/alice'), iri('https://example.org/family/descendant'), iri('https://example.org/family/carol'), 'default_graph')
```

## What the proof establishes

The checker verifies the query's two answers against the compiled program,
including the recursive rule firing that establishes Alice's ancestry of
Carol. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/family.jsonld examples/data/family.jsonld
node bin/eyemind.js --proof examples/family.jsonld examples/data/family.jsonld
node bin/eyemind.js --check-proof examples/proof/family.jsonld examples/family.jsonld examples/data/family.jsonld
```
