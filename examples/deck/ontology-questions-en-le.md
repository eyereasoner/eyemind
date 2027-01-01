# Ontology competency questions in Logical English

[ontology-questions-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-en.le) · [Turtle ontology](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-en.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-pl-le)

---

## The question

What questions could help review the schema of a research catalog?
The ontology declares studies, replications, datasets and properties
that link them.

## Intuitive answer

There are six, such as: what makes a replication different from a study? An ontology says which kinds of things there
are and how they are linked. Each of these statements can be turned into a question. If you cannot answer one,
something is missing or not clear. A good teacher does the same with a lesson.

## Historical background

In 1995 Michael Grüninger and Mark Fox used competency questions to express
what an ontology should enable users to ask. Here the schema is the input
and the rules derive candidate questions for review. [Grüninger and Fox,
*Methodology for the Design and Evaluation of
Ontologies*](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## What we tell eyemind

RDF property bindings read class, subclass, object-property, domain,
range and inverse declarations from Turtle. Each generated question
starts with a kind, followed by its IRI slots. The answer shape says
what a later query or review should return. [W3C OWL 2 Primer](https://www.w3.org/TR/owl2-primer/)

## What eyemind concludes

The catalog generates six questions. For example, the subclass assertion
suggests asking what distinguishes a replication from a study. The
domain and range of `ex:uses` suggest asking which study–dataset
pairs are linked by that property.

```js
struct('le:answer', 'questions', 'research catalog', ['distinguish', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'definition')
```

## What the proof establishes

The proof is **checked** against the catalog and its question rules.
It verifies which suggestions follow from the schema declarations.

## Try it

```sh
node bin/eyemind.js examples/ontology-questions-en.le examples/data/ontology-questions-en.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-en-le.jsonld examples/ontology-questions-en.le examples/data/ontology-questions-en.ttl
```

Add `ex:Review a owl:Class.` to the Turtle file and see its instance
question appear.
