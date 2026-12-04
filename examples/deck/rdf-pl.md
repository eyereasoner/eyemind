# RDF-shaped triples

*A rule over a relation of triples carries Socrates's class along a subclass link.*

[rdf-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/rdf-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rdf-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rdf-pl.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rdf-pl.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=rdf-pl)

## The question

Socrates is a human, and the class of humans is a subclass of the mortals.
Written as triples with full IRIs, which things are of type Mortal?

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
node bin/eyemind.js --check-proof examples/proof/rdf-pl.js examples/rdf-pl.pl
```
