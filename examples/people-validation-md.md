<!-- A directory demands one name and an age of at least 18 for every person. Shows a validation that a page does with
     its own rules: how often a property may occur, and how low a number may be. -->

# Is every entry complete?

Go through the checklist for each person. Every box that stays empty is a problem.

## Data

- person(?who) is a [Person](https://example.org/directory#Person)
- name(?who, ?name) is [name](https://example.org/directory#name)
- age(?who, ?age) is [age](https://example.org/directory#age)

## Facts

At least and at most so many values.

- demand(name, 1, 1, "Supply one name.")
- demand(age, 1, 1, "Supply one age.")

- adult(18, "The directory requires adults.")

## Rules

### values(?who, name, ?number) if

- person(?who)
- ?number = count(name(?who, ?name))

### values(?who, age, ?number) if

- person(?who)
- ?number = count(age(?who, ?age))

### problem(?who, ?box, ?text) if

- values(?who, ?box, ?number)
- demand(?box, ?least, ?most, ?text)
- ?number < ?least

### problem(?who, ?box, ?text) if

- values(?who, ?box, ?number)
- demand(?box, ?least, ?most, ?text)
- ?number > ?most

### problem(?who, age, ?text) if

- age(?who, ?age)
- person(?who)
- adult(?least, ?text)
- ?age < ?least

### failed(?who) if

- problem(?who, ?box, ?text)

### complete(?who) if

- person(?who)
- not failed(?who)

## Questions

- problem(?who, ?box, ?text)
- complete(?who)

## Checks

A complete entry has a name, and an age of at least 18.

### complete(?who) only if

- name(?who, ?name)
- age(?who, ?age)
- ?age >= 18

## Expectations

- [x] problem([Bob], name, "Supply one name.")
- [x] problem([Bob], age, "The directory requires adults.")
- [ ] problem([Bob], age, "Supply one age.")
- [x] complete([Alice])
- [ ] complete([Bob])

[Alice]: https://example.org/directory#Alice
[Bob]: https://example.org/directory#Bob
