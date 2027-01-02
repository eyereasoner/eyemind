<!-- A small thesaurus of travel words. The SKOS profile adds the wider words, the equal words and the members of a list, and this page reads them. Shows a page
     without any rule for SKOS itself. -->

# Where does cycling belong?

A thesaurus notes only the next word up. The profile **walks on** for you.

## Data

- wider(?word, ?wide) is [broader transitive]
- next(?word, ?wide) is [broader]
- equal(?word, ?other) is [exact match]
- member(?collection, ?word) is [member]
- label(?word, ?text) is [label]

## Rules

### far(?word, ?wide) if

- wider(?word, ?wide)
- not next(?word, ?wide)

### synonym(?word, ?other) if

- equal(?word, ?other)
- ?word != ?other

### place(?text, ?wide, ?collection) if

- label(?word, ?text)
- far(?word, ?wide)
- member(?collection, ?word)

## Questions

- far(?word, ?wide)
- synonym([cycling], ?other)
- place(?text, ?wide, ?collection)

## Checks

There is always a word in between.

### far(?word, ?wide) only if

- next(?word, ?between)
- wider(?between, ?wide)

### synonym(?word, ?other) only if

- synonym(?other, ?word)

## Expectations

- [x] far([cycling], [travel])
- [ ] far([cycling], [active travel])
- [x] synonym([cycling], [bike travel])
- [ ] synonym([cycling], [cycling])
- [x] place(Cycling, [travel], [active modes])

[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[broader]: http://www.w3.org/2004/02/skos/core#broader
[exact match]: http://www.w3.org/2004/02/skos/core#exactMatch
[member]: http://www.w3.org/2004/02/skos/core#member
[label]: http://www.w3.org/2000/01/rdf-schema#label
[cycling]: https://example.org/transport#cycling
[active travel]: https://example.org/transport#activeTravel
[travel]: https://example.org/transport#travel
[bike travel]: https://example.org/transport#bikeTravel
[active modes]: https://example.org/transport#activeModes
