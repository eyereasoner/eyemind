# A family with OWL 2 RL

*A property chain discovers a grandparent; equality exposes a contradiction.*

[family-owl2rl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/family-owl2rl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-owl2rl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-owl2rl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-owl2rl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-owl2rl)

## The question

Alice is Bob's parent. Bob has two named fathers, Charles and Charlie, and
the father property is functional. The graph also states that Charles and
Charlie are different individuals.

Which relationships follow, and which assertions conflict?

## Intuitive answer

Charles and Charlie must be one and the same, and the data says that they are not. That is the conflict. You can have
only one father, so two names for him must point at the same man. If nobody had said that they differ, there would be
no problem: one man can have two names. Before it stops, eyemind also finds Alice's grandparents.

## Historical background

Not every ontology can be handled by rules alone. When W3C published OWL 2
in 2009, it came with profiles, subsets chosen for one kind of use. The RL
profile is the one for rule engines, and its specification prints the rules
in tables. This family uses three of them. A chain gives a grandparent, a
functional property makes two fathers one, and a stated difference between
those two is then a contradiction.
[OWL 2 Profiles, 2009](https://www.w3.org/TR/2009/REC-owl2-profiles-20091027/)

## What we tell eyemind

One Turtle file supplies the family data and ontology. A father is a parent,
child is the inverse of parent, and two parent steps form a grandparent
relationship. `--owl2rl` adds the inference and contradiction rules as LS.

The rules follow the [W3C OWL 2 RL/RDF rule tables](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs).
The implemented coverage and datatype limits are described in
[RDF profiles in detail](https://eyereasoner.github.io/eyemind/BOOK#19-rdf-profiles-in-detail).

## What eyemind concludes

Reasoning derives Alice's grandparent relationships, Bob's inverse child
relationship and the equality of Charles and Charlie before it halts.
The halted LS conclusions include these facts and end with `'false'`.

```js
rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charlie'), 'default_graph')
'false'
```

Functional properties infer equality between their values. Two different
names alone would be consistent; the explicit `owl:differentFrom` assertion
creates the contradiction through rule `eq-diff1`. The command exits 65
with a diagnostic on standard error. The RDF output is empty.

## What the proof establishes

The saved proof is **checked** against the input facts and compiled rules.
It establishes the relationships derived before the halt and the firing
that concluded `'false'`. The check report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/family-owl2rl.ttl
node bin/eyemind.js --owl2rl --program --to ls-jsonld examples/family-owl2rl.ttl > /tmp/family-owl2rl.jsonld
node bin/eyemind.js --owl2rl --to eyemind examples/family-owl2rl.ttl
node bin/eyemind.js --owl2rl --proof examples/family-owl2rl.ttl
node bin/eyemind.js --owl2rl --check-proof examples/proof/family-owl2rl.jsonld examples/family-owl2rl.ttl
```

Remove the `owl:differentFrom` assertion. Equality and the family relationships
then follow in a completed RDF result with exit code 0.
