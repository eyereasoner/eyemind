# RDF-shaped triples

*A rule over a relation of triples carries Socrates's class along a subclass link.*

[rdf-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/rdf-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rdf-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rdf-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rdf-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=rdf-pl)

## The question

Socrates is a human, and the class of humans is a subclass of the mortals.
Written as triples with full IRIs, which things are of type Mortal?

## Intuitive answer

Socrates. The small box "humans" is inside the big box "mortals", so whatever is in the one is in the other too. That
names are written here as long web addresses changes nothing. It only makes sure that everybody means the same
Socrates.

## Historical background

The Resource Description Framework became a W3C Recommendation on
22 February 1999, in the RDF Model and Syntax Specification edited by Ora
Lassila and Ralph Swick. It calls the three parts of a statement the
subject, the predicate and the object. RDF 1.0 followed in 2004 and RDF 1.1
in 2014, with IRIs naming subjects and predicates. Here the same
subject–predicate–object shape is kept in a Prolog relation of triples.
[RDF Model and Syntax Specification, W3C](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/) · [Resource Description Framework, Wikipedia](https://en.wikipedia.org/wiki/Resource_Description_Framework)

## What we tell eyemind

Two facts of `triple/3` and one rule, in the way RDF Schema reads
`rdfs:subClassOf`:

```prolog
triple(Thing, type, Superclass) :-
    triple(Thing, type, Class),
    triple(Class, subclass, Superclass).
```

The IRIs are quoted atoms and the triples ordinary Prolog facts; eyemind
reads RDF itself from Turtle and other RDF formats, not from a `.pl` file.

## What eyemind concludes

```text
% Answer 1
triple('https://example.org/Socrates', type, 'https://example.org/Mortal').
```

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['https://example.org/Socrates'])
```

## What the proof establishes

The saved proof is **checked**: the answer replays one firing of the rule
from the two facts.

## Try it

```sh
node bin/eyemind.js examples/rdf-pl.pl
node bin/eyemind.js --proof examples/rdf-pl.pl
node bin/eyemind.js --check-proof examples/proof/rdf-pl.jsonld examples/rdf-pl.pl
```
