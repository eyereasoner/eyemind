# A transport thesaurus in Logic Markdown

*The SKOS profile walks up the thesaurus, and the page asks for what it found.*

[thesaurus-skos-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/thesaurus-skos-md.md) · [data/thesaurus-skos-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/thesaurus-skos-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/thesaurus-skos-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/thesaurus-skos-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/thesaurus-skos-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=thesaurus-skos-md)

## The question

Which hierarchical, mapping and collection relationships follow from this thesaurus?

## Intuitive answer

That cycling falls under travel, by way of active travel, that it is the same as bike travel, and that it is in the
collection. A thesaurus writes down only the nearest steps. From these you can walk on to the others: the group around
your group is also around you.

## Historical background

The W3C standardized SKOS in 2009 so thesauri, taxonomies, and similar
knowledge organization systems could be shared as RDF. It kept distinctions
such as broader concepts, mappings between schemes, and ordered collections.
The transport example combines all three.
[W3C, 2009 SKOS Reference](https://www.w3.org/TR/2009/REC-skos-reference-20090818/)

## What we tell eyemind

No rule on this page says what a wider word is. The switch `--skos` brings those rules along, and the page reads `broaderTransitive` and `member` as if they stood in the file.

```markdown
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
```

## What eyemind concludes

```text
### far(?word, ?wide)

- far([cycling], [travel])

### synonym([cycling], ?other)

- synonym([cycling], [bike travel])
- synonym([cycling], <https://example.org/transport#biking>)

### place(?text, ?wide, ?collection)

- place(Cycling, [travel], [active modes])
```

Cycling falls under travel, by way of active travel. It is the same as biking and as bike travel, and it is in the collection of active modes.

## What the proof establishes

The verdict is **checked**. The proof has the rules of SKOS as well, and the checker follows them from word to word.

## Try it

```sh
node bin/eyemind.js --skos examples/thesaurus-skos-md.md examples/data/thesaurus-skos-md.ttl
node bin/eyemind.js --prove-and-check --to md --skos examples/thesaurus-skos-md.md examples/data/thesaurus-skos-md.ttl
```

Ask `next([cycling], ?wide)`. Only active travel answers: the profile does not pretend that the thesaurus wrote down more.
