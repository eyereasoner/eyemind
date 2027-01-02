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
