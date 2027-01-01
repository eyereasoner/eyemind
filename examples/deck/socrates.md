# Socrates

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/socrates.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates)

## The question

Socrates is human and every human is mortal. What new class membership
follows from those two facts?

## Intuitive answer

That Socrates is mortal. Think of a box in a bigger box: what is in the small one is also in the big one. Socrates is
in the box of humans, and that box is in the box of mortals. One rule says this for anything and for any two boxes, so
eyemind can do the same with cats and animals.

## Historical background

The W3C standardized RDF Schema in 2004 and republished it with RDF 1.1 in
2014. Its `rdfs:subClassOf` property means that members of the subclass are
also members of the superclass. The JSON-LD rule here expresses that one
inference explicitly, using `rdf:type` for class membership.
[W3C RDF Schema 1.1](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/#ch_subclassof)

## What we tell eyemind

The `.jsonld` data gives Socrates the type `Human` and links `Human` to
`Mortal` with `rdfs:subClassOf`. The `.jsonld` rule's `if` and `then` are
JSON-LD graphs, written like that data with variables in place of names.
`var:class` appears in both premises, so the class named in the first must
also be the subclass in the second. The head gives the person the
superclass as another `@type`.

## What eyemind concludes

The output gives Socrates the type `Mortal`. The corresponding checked
conclusion is an RDF quad in the default graph.

```js
rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')
```

## What the proof establishes

The proof records the two data facts used in the rule firing. The checker
replays that firing against the compiled program and confirms its answer.
The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/socrates.jsonld examples/data/socrates.jsonld
node bin/eyemind.js --proof examples/socrates.jsonld examples/data/socrates.jsonld
node bin/eyemind.js --check-proof examples/proof/socrates.jsonld examples/socrates.jsonld examples/data/socrates.jsonld
```
