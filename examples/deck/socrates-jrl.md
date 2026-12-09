# Socrates in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/socrates-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-jrl)

## The question

Socrates is human and every human is mortal. What new class membership
follows from those two facts?

## Historical background

The W3C standardized RDF Schema in 2004 and republished it with RDF 1.1 in
2014. Its `rdfs:subClassOf` property means that members of the subclass are
also members of the superclass. The JSON-LD rule here expresses that one
inference explicitly, using `rdf:type` for class membership.
[W3C RDF Schema 1.1](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/#ch_subclassof)

## What we tell eyemind

The `.jsonld` data gives Socrates the type `Human` and links `Human` to
`Mortal` with `rdfs:subClassOf`. The `.jrl` rule's `if` and `then` are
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
node bin/eyemind.js examples/socrates-jrl.jrl examples/data/socrates-jrl.jsonld
node bin/eyemind.js --proof examples/socrates-jrl.jrl examples/data/socrates-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/socrates-jrl.js examples/socrates-jrl.jrl examples/data/socrates-jrl.jsonld
```
