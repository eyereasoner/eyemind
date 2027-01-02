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
