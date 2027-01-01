# OWL 2 RL family rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/family-owl.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-owl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-owl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-owl.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-owl.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=family-owl)

## The question

A family ontology says that a father is a parent, that child is the inverse
of parent, that two parent steps make a grandparent, and that a person has
one father. Bob's father is recorded as both Charles and Charlie, who are
also stated to be different. What follows, and where is the conflict?

## Intuitive answer

Alice's grandparents are Charles and Charlie, and there the trouble starts. A person has one father, so if Bob has two
names for his father, these must be the same man. But the data also says that they are different. Both cannot be true,
so this program writes a report that names the two and goes on.

## Historical background

Family relations show quickly what an ontology language can say. The first
OWL, of 2004, had inverse and functional properties, but could not define a
relationship as a chain of others, such as uncle. OWL 2 added that in 2009,
and its RL profile lists the rules by which such statements lead to
conclusions. The grandparent here follows from a chain. The two fathers
clash, because a person has only one and these two are said to be different.
[OWL 2 New Features and Rationale](https://www.w3.org/TR/owl2-new-features/#F8:_Property_Chain_Inclusion) · [OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/)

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
`eq-diff1` and the two names. This program explicitly continues after the
conflict, while the OWL 2 RL profile example halts on the contradiction.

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
node bin/eyemind.js examples/family-owl.jsonld examples/data/family-owl.jsonld
node bin/eyemind.js --proof examples/family-owl.jsonld examples/data/family-owl.jsonld
node bin/eyemind.js --check-proof examples/proof/family-owl.jsonld examples/family-owl.jsonld examples/data/family-owl.jsonld
```
