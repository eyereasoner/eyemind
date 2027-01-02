# Counting species with a query over OWL 2 RL in Logic Markdown

*Count the animals of each class, also those that are written down in a smaller class.*

[species-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/species-md.md) · [data/species-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/species-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/species-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/species-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/species-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=species-md)

## The question

A zoo records each animal in its most specific class, and which class lies
under which. How many animals belong to each class of the taxonomy, counting
an animal in every class above its own?

## Intuitive answer

Five animals in all: three mammals, of which two dogs and one cat, and one bird. A dog is written down only as a dog,
but it counts as a mammal and as an animal too. So first carry each animal up to all the boxes around its own, and
then count what is in each box. The fifth is written down only as an animal.

## Historical background

Taxonomies and counting met on the web in steps. The OWL 2 profiles, first
recommended in October 2009, include OWL 2 RL, which can be implemented with
rule-based reasoning engines. SPARQL 1.1, a Recommendation of 21 March 2013,
defines COUNT and other aggregates. This page counts on the graph that the
rules of OWL 2 RL entail, with a `count` of its own.
[SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/) · [OWL 2 Web Ontology Language Profiles](https://www.w3.org/TR/owl2-profiles/)

## What we tell eyemind

The page has a rule that counts, and one for animals without a smaller class. The option `--owl2rl` carries each animal up to the wider classes first.

```markdown
<!-- Five animals, each in its own class, and a small taxonomy. The OWL 2 RL profile puts every animal in all the wider classes, and this
     page counts. Shows a page that reads what a profile adds. -->

# How many mammals are there?

The list says: two dogs and a cat. Nowhere does it say "mammal". Still there are **three**.

## Data

- under(?class, ?wider) is [subclass of](http://www.w3.org/2000/01/rdf-schema#subClassOf)
- is(?animal, ?class) is [type](http://www.w3.org/1999/02/22-rdf-syntax-ns#type)

## Rules

### class(?class) if

- under(?class, [Animal])

### number(?class, ?number) if

- class(?class)
- ?number = count(is(?animal, ?class))

An animal that is in no smaller class.

### sorted(?animal) if

- class(?class)
- is(?animal, ?class)
- ?class != [Animal]

### unsorted(?animal) if

- is(?animal, [Animal])
- not sorted(?animal)

## Questions

- number(?class, ?number)
- unsorted(?animal)

## Checks

A wider class has at least as many animals.

### number(?class, ?number) only if

- ?number <= count(is(?animal, [Animal]))
- ?number >= 1
- under(?class, [Animal])

## Expectations

- [x] number([Animal], 5)
- [x] number([Mammal], 3)
- [x] number([Dog], 2)
- [x] number([Bird], 1)
- [x] number([Cat], 1)
- [x] unsorted([Nemo])
- [ ] unsorted([Rex])

[Animal]: https://example.org/zoo#Animal
[Mammal]: https://example.org/zoo#Mammal
[Dog]: https://example.org/zoo#Dog
[Cat]: https://example.org/zoo#Cat
[Bird]: https://example.org/zoo#Bird
[Nemo]: https://example.org/zoo#nemo
[Rex]: https://example.org/zoo#rex
```

## What eyemind concludes

```text
### number(?class, ?number)

- number([Animal], 5)
- number([Bird], 1)
- number([Cat], 1)
- number([Dog], 2)
- number([Mammal], 3)

### unsorted(?animal)

- unsorted([Nemo])
```

There are five animals: three mammals, of which two dogs and one cat, and one bird. The fifth, Nemo, is only an animal.

## What the proof establishes

The verdict is **checked**. The proof has the rules of the profile as well, so the checker follows each animal up to its classes before it counts.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/species-md.md examples/data/species-md.ttl
node bin/eyemind.js --prove-and-check --to md --owl2rl examples/species-md.md examples/data/species-md.ttl
```

Remove the expectations and run the page without `--owl2rl`. Only the bird is counted. Mammals stand at 0, because nobody is written down as just a mammal, and the check complains.
