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
