# SKOS thesaurus rules in Logic Markdown

*Rules on the page complete a small thesaurus of travel words.*

[thesaurus-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/thesaurus-md.md) · [data/thesaurus-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/thesaurus-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/thesaurus-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/thesaurus-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/thesaurus-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=thesaurus-md)

## The question

A transport thesaurus says that cycling is a kind of active travel, which
is a kind of travel; that cycling matches biking exactly, and biking bike
travel; that walking is related to cycling; and that an ordered collection
lists cycling and walking. What does SKOS let us conclude?

## Intuitive answer

That cycling is a form of travel, that cycling, biking and bike travel are the same notion, and that walking is also
related to cycling. A thesaurus says only the shortest steps. The rest you fill in: a kind of a kind is also a kind,
and what matches one way also matches the other way.

## Historical background

The W3C standardized SKOS in 2009 so thesauri, taxonomies, and similar
knowledge organization systems could be shared as RDF. It kept distinctions
such as broader concepts, mappings between schemes, and ordered
collections, and stated their consequences as numbered entailment rules.
The transport example combines all three.
[W3C, 2009 SKOS Reference](https://www.w3.org/TR/2009/REC-skos-reference-20090818/)

## What we tell eyemind

Under `## Data` the page names five properties of SKOS. Each rule then says what one of them means, such as that a match goes both ways.

```markdown
<!-- A thesaurus of travel words in SKOS (W3C, 2009). The rules of this page add what its links mean: wide words, equal
     words and related words. Shows recursion over RDF data, without a profile. -->

# What does a thesaurus leave out?

It says only the shortest steps: cycling is a kind of active travel, and active travel is a kind of travel. **You** put the steps together.

## Data

- top(?scheme, ?concept) is [has top concept](http://www.w3.org/2004/02/skos/core#hasTopConcept)
- broader(?word, ?wider) is [broader](http://www.w3.org/2004/02/skos/core#broader)
- match(?word, ?other) is [exact match](http://www.w3.org/2004/02/skos/core#exactMatch)
- link(?word, ?other) is [related](http://www.w3.org/2004/02/skos/core#related)
- member(?collection, ?word) is [member](http://www.w3.org/2004/02/skos/core#member)

## Rules

### under(?word, ?wide) if

- broader(?word, ?wide)

### under(?word, ?wide) if

- broader(?word, ?between)
- under(?between, ?wide)

Equal words match both ways, and a match of a match is a match.

### equal(?a, ?b) if

- match(?a, ?b)

### equal(?b, ?a) if

- match(?a, ?b)

### equal(?a, ?c) if

- equal(?a, ?b)
- equal(?b, ?c)

### related(?a, ?b) if

- link(?a, ?b)

### related(?b, ?a) if

- link(?a, ?b)

Everything in the collection, with the widest word above it.

### listed(?word, ?top) if

- member(?collection, ?word)
- under(?word, ?top)
- top(?scheme, ?top)

## Questions

- under(?word, ?wide)
- equal(?a, ?b)
- related(?a, ?b)
- listed(?word, ?top)

## Checks

A wide word is never under its own narrow word.

### under(?word, ?wide) only if

- broader(?word, ?next)
- count(under(?wide, ?word)) = 0

### equal(?a, ?b) only if

- equal(?b, ?a)

### related(?a, ?b) only if

- related(?b, ?a)

## Expectations

- [ ] listed([active travel], [travel])
- [x] under([cycling], [travel])
- [x] equal([cycling], [bike travel])
- [x] equal([bike travel], [cycling])
- [x] related([cycling], [walking])
- [x] listed([cycling], [travel])
- [ ] listed([walking], [travel])
- [ ] listed([cycling], [active travel])

[cycling]: https://example.org/transport#cycling
[biking]: https://example.org/transport#biking
[bike travel]: https://example.org/transport#bikeTravel
[active travel]: https://example.org/transport#activeTravel
[travel]: https://example.org/transport#travel
[walking]: https://example.org/transport#walking
```

## What eyemind concludes

```text
### under(?word, ?wide)

- under([active travel], [travel])
- under([cycling], [active travel])
- under([cycling], [travel])

### equal(?a, ?b)

- equal([bike travel], [bike travel])
- equal([bike travel], [biking])
- equal([bike travel], [cycling])
- equal([biking], [bike travel])
- equal([biking], [biking])
- equal([biking], [cycling])
- equal([cycling], [bike travel])
- equal([cycling], [biking])
- equal([cycling], [cycling])

### related(?a, ?b)

- related([cycling], [walking])
- related([walking], [cycling])

### listed(?word, ?top)

- listed([cycling], [travel])
```

Cycling is under active travel and under travel. Cycling, biking and bike travel are one notion. Because a match goes both ways, each word also matches itself.

## What the proof establishes

The verdict is **checked**. The checker follows the links until nothing new appears. Walking is not under travel, because nobody wrote down that it is.

## Try it

```sh
node bin/eyemind.js examples/thesaurus-md.md examples/data/thesaurus-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/thesaurus-md.md examples/data/thesaurus-md.ttl
```

Add `:walking skos:broader :activeTravel .` to the data, and remove the expectations. Now walking is listed under travel as well.
