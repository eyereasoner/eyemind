# Schema inference

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/schema-inference.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/schema-inference.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/schema-inference.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/schema-inference.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/schema-inference.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=schema-inference)

## The question

Cats are mammals, mammals are animals, and being a parent of someone is a
way of being related to them. Whoever is a parent, and whoever has one, is
a person. Which facts follow for Koko the cat, and for Alice, the parent of
Bob?

## Intuitive answer

Koko is a mammal and an animal, Alice is related to Bob, and both of them are people. The data never says so, but the
vocabulary does. A word brings its meaning along: who says "parent" also says "related", and also that two people are
involved.

## Historical background

In 2004 W3C's RDF Schema gave Web vocabularies standard terms for subclass,
subproperty, domain and range relationships. Because a schema is itself RDF
data, rules can read it from the same graph as the facts it describes. This
example states the schema with those standard terms in JSON-LD and applies
it with five rules.
[W3C, RDF Schema 1.1](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/)

## What we tell eyemind

The JSON-LD data uses `rdfs:subClassOf`, `rdfs:subPropertyOf`,
`rdfs:domain` and `rdfs:range`, and states that Koko is a cat and Alice is
Bob's parent. The first rule nests one subclass link inside another, so it
reads like the chain it follows. The subproperty, domain and range rules do
not know which property they meet: each matches it with a variable
predicate, written as the key `"var:p"`, and then looks that property up in
the schema. [Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/schema-inference)

## What eyemind concludes

The six derived facts are the six of the Logic Script example, now as RDF:
a cat is an animal, Koko is a mammal and an animal, Alice is related to
Bob, and Alice and Bob are people.

```js
rdf(iri('http://example.org/schema#Cat'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/schema#Animal'), 'default_graph')
rdf(iri('http://example.org/schema#koko'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/schema#Animal'), 'default_graph')
rdf(iri('http://example.org/schema#koko'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/schema#Mammal'), 'default_graph')
```

## What the proof establishes

Each derived fact is replayed from the rule that fired and the data or
derived facts it matched, down to the schema statements. The report ends
with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/schema-inference.jsonld examples/data/schema-inference.jsonld
node bin/eyemind.js --proof examples/schema-inference.jsonld examples/data/schema-inference.jsonld
node bin/eyemind.js --check-proof examples/proof/schema-inference.jsonld examples/schema-inference.jsonld examples/data/schema-inference.jsonld
```
