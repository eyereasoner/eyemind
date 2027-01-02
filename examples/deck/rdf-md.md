# RDF-shaped triples in Logic Markdown

*Triples with web addresses put Socrates among the mortals.*

[rdf-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/rdf-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rdf-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rdf-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rdf-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=rdf-md)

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
in 2014, with IRIs naming subjects and predicates. This page keeps the same
shape in one relation of triples.
[RDF Model and Syntax Specification, W3C](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/) · [Resource Description Framework, Wikipedia](https://en.wikipedia.org/wiki/Resource_Description_Framework)

## What we tell eyemind

The predicate stands inside the triple, so a rule can also ask about it. The short names between brackets have their addresses at the end of the page.

```markdown
<!-- Socrates is a human, and every human is mortal, as triples of a subject, a predicate and an object. Shows one relation
     for all triples, links as names, and a rule that concludes more triples. -->

# What type is Socrates?

Every statement has three parts: a thing, a property, and a value. **One relation** is enough for all of them.

## Facts

- triple([Socrates], [type], [Human])
- triple([Human], [subclass of], [Mortal])

## Rules

### triple(?thing, [type], ?wider) if

- triple(?thing, [type], ?class)
- triple(?class, [subclass of], ?wider)

## Questions

- triple(?who, [type], [Mortal])

## Checks

Whoever is mortal has a class of its own that leads there.

### triple(?who, [type], [Mortal]) only if

- triple(?who, [type], ?class)
- triple(?class, [subclass of], [Mortal])

## Expectations

- [x] triple([Socrates], [type], [Mortal])
- [ ] triple([Human], [type], [Mortal])

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[subclass of]: http://www.w3.org/2000/01/rdf-schema#subClassOf
[Socrates]: https://example.org/Socrates
[Human]: https://example.org/Human
[Mortal]: https://example.org/Mortal
```

## What eyemind concludes

```text
### triple(?who, [type], [Mortal])

- triple([Socrates], [type], [Mortal])
```

Socrates is mortal. The class of humans is not a mortal: it is a part of the class of mortals.

## What the proof establishes

The verdict is **checked**. The proof has one step, which uses both triples.

## Try it

```sh
node bin/eyemind.js examples/rdf-md.md
node bin/eyemind.js --prove-and-check --to md examples/rdf-md.md
```

Add `- triple([Mortal], [subclass of], [Thing])` and an address for `[Thing]`, such as `https://example.org/Thing`. Ask `triple([Socrates], [type], ?class)` and Socrates has three types.
