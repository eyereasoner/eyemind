# Validating a directory with SHACL shapes in Logic Markdown

*A checklist finds that Bob has no name and is too young for the directory.*

[people-validation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/people-validation-md.md) · [data/people-validation-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/people-validation-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/people-validation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/people-validation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/people-validation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=people-validation-md)

## The question

A people directory requires every person to have exactly one string name
and an integer age of at least 18. Alice is 28; Bob is 17 and has no name.
Which entries fail, and why?

## Intuitive answer

Bob's entry fails, and it fails twice: the name is missing, and 17 is below 18. Think of a form with a checklist next
to it. Go through it for each person and note every box that stays empty. Alice has them all, so there is nothing to
note.

## Historical background

SHACL became a W3C Recommendation in 2017 for describing and checking the
expected shape of RDF data. It gives violations a standard RDF result
structure. This page expresses the same requirements for names and ages in
rules of its own, and reports which entries fail them.
[W3C, 2017 SHACL Recommendation](https://www.w3.org/TR/2017/REC-shacl-20170720/)

## What we tell eyemind

The demands are facts. One rule finds boxes with too few values, one finds too many, and one looks at the age.

```markdown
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
```

## What eyemind concludes

```text
### problem(?who, ?box, ?text)

- problem([Bob], age, The directory requires adults.)
- problem([Bob], name, Supply one name.)

### complete(?who)

- complete([Alice])
```

Bob's entry has two problems, each with its own message. Alice's entry is complete.

## What the proof establishes

The verdict is **checked**. To say that a name is missing, the checker confirms that the list of Bob's names is empty.

## Try it

```sh
node bin/eyemind.js examples/people-validation-md.md examples/data/people-validation-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/people-validation-md.md examples/data/people-validation-md.ttl
```

Give Alice a second name in the data: `:Alice :name "Ali" .`, and remove the expectations. Now Alice's entry has a problem too: one name is the most.
