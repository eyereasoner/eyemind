# Ancestry in JSON-LD

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/family-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=family-jrl)

## The question

Alice is Bob's parent and Bob is Carol's parent. Who descends from Alice?

## Historical background

When W3C revised JSON-LD 1.0, its 1.1 Recommendation described how to map a
JSON array to an ordered RDF list using `@container` with `@list`. The
ancestry program uses this mapping for its ordered statements and the
patterns in each rule, so a JSON-LD processor can expand the file and
preserve the structure eyemind needs to compile it.
[W3C JSON-LD 1.1](https://www.w3.org/TR/json-ld11/#representing-lists-as-arrays)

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
node bin/eyemind.js examples/family-jrl.jrl examples/data/family-jrl.jsonld
node bin/eyemind.js --proof examples/family-jrl.jrl examples/data/family-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/family-jrl.js examples/family-jrl.jrl examples/data/family-jrl.jsonld
```
