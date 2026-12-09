# OWL 2 RL family rules in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/family-owl-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-owl-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-owl-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-owl-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-owl-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=family-owl-jrl)

## The question

A family ontology says that a father is a parent, that child is the inverse
of parent, that two parent steps make a grandparent, and that a person has
one father. Bob's father is recorded as both Charles and Charlie, who are
also stated to be different. What follows, and where is the conflict?

## Historical background

OWL 2 included the RL profile to support rule-based entailment, and its
specification lists the entailment as a table of named rules. Family
relationships make the rule patterns easy to see, since a declared property
can imply another relationship between the same people or connect
relationships along a chain.
[W3C, OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/)

## What we tell eyemind

The JSON-LD data holds the ontology and the family facts; the property
chain is an `@list` of two properties. The rules are the rows of the OWL 2
RL/RDF table this ontology needs, each commented with its name: `prp-spo1`
for subproperties, `prp-inv1` and `prp-inv2` for inverses, `prp-dom` and
`prp-rng` for domains and ranges, `prp-spo2` for chains of two steps, read
with an `@list` pattern of two variables, and `prp-fp` for functional
properties. Every rule reads the ontology's property with a variable key,
`"var:p"`. Where OWL 2 RL's `eq-diff1` concludes false, the last rule
reports the conflict as a new node, so reasoning goes on.
[OWL 2 RL profile version](https://eyereasoner.github.io/eyemind/examples/deck/family-owl2rl)

## What eyemind concludes

Alice's grandparents are Charles and Charlie, Bob is their child, everyone
is a person, Charles and Charlie are the same, and a conflict report names
`eq-diff1` and the two names: the family conclusions and the conflict of
the OWL 2 RL profile example, without the general consequences the whole
table adds.

```js
rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charlie'), 'default_graph')
```

## What the proof establishes

Each conclusion replays from the ontology triple and facts its rule
matched; the conflict node is a witness the checker recomputes. The report
ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/family-owl-jrl.jrl examples/data/family-owl-jrl.jsonld
node bin/eyemind.js --proof examples/family-owl-jrl.jrl examples/data/family-owl-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/family-owl-jrl.js examples/family-owl-jrl.jrl examples/data/family-owl-jrl.jsonld
```
