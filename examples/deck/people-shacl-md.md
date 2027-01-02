# Validate a directory in Logic Markdown

*Read a validation report and make a letter out of it for each person who failed.*

[people-shacl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/people-shacl-md.md) · [data/people-shacl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/people-shacl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/people-shacl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/people-shacl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/people-shacl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=people-shacl-md)

## The question

Does each person have one string name and an integer age of at least eighteen?

## Intuitive answer

Alice does and Bob does not. Think of a form with a checklist next to it. Is there exactly one name, and is it text?
Is the age a whole number of at least 18? Bob fails twice, and each failure gets a line of its own, so that it can be
put right.

## Historical background

SHACL became a W3C Recommendation in 2017 for describing and checking the
expected shape of RDF data. It gives violations a standard RDF result
structure. The directory uses it to express requirements for names and ages
and to report which entries fail them.
[W3C, 2017 SHACL Recommendation](https://www.w3.org/TR/2017/REC-shacl-20170720/)

## What we tell eyemind

With `--shacl` eyemind checks the shapes and makes a report. It has a result for each problem, with the person, the box and a message. The page puts those on one line.

```markdown
<!-- A directory demands one name and an age of at least 18. The SHACL profile checks the entries, and this page reads its report. Shows what was wrong in each entry,
     and who has nothing to put right. -->

# What does each person have to put right?

The checklist stands in the file, as shapes. SHACL goes through it. We only **read the report**.

## Data

- person(?who) is a [Person]
- focus(?result, ?who) is [focus node]
- message(?result, ?text) is [result message]
- where(?result, ?box) is [result path]
- kind(?result, ?rule) is [constraint component]
- conforms(?report, ?answer) is [conforms]

## Rules

### correct(?who, ?box, ?text) if

- focus(?result, ?who)
- where(?result, ?box)
- message(?result, ?text)

### missing(?who, ?box) if

- focus(?result, ?who)
- where(?result, ?box)
- kind(?result, [at least so many])

### failed(?who) if

- correct(?who, ?box, ?text)

### fine(?who) if

- person(?who)
- not failed(?who)

## Questions

- conforms(?report, ?answer)
- correct(?who, ?box, ?text)
- missing(?who, ?box)
- fine(?who)

## Checks

Every line of the report becomes one correction.

### correct(?who, ?box, ?text) only if

- count(correct(?a, ?b, ?c)) = count(focus(?result, ?d))
- count(fine(?who)) = 0

### missing(?who, ?box) only if

- failed(?who)

## Expectations

- [x] correct([Bob], [name], Supply one name.)
- [x] correct([Bob], [age], The directory requires adults.)
- [x] missing([Bob], [name])
- [ ] missing([Bob], [age])
- [x] fine([Alice])

[Person]: https://example.org/directory#Person
[name]: https://example.org/directory#name
[age]: https://example.org/directory#age
[Alice]: https://example.org/directory#Alice
[Bob]: https://example.org/directory#Bob
[focus node]: http://www.w3.org/ns/shacl#focusNode
[result message]: http://www.w3.org/ns/shacl#resultMessage
[result path]: http://www.w3.org/ns/shacl#resultPath
[constraint component]: http://www.w3.org/ns/shacl#sourceConstraintComponent
[conforms]: http://www.w3.org/ns/shacl#conforms
[at least so many]: http://www.w3.org/ns/shacl#MinCountConstraintComponent
```

## What eyemind concludes

```text
### conforms(?report, ?answer)

- conforms(*blank node 1*, false)

### correct(?who, ?box, ?text)

- correct([Bob], [age], The directory requires adults.)
- correct([Bob], [name], Supply one name.)

### missing(?who, ?box)

- missing([Bob], [name])

### fine(?who)

- fine([Alice])
```

Bob has to supply a name, and is too young for the directory. Alice has nothing to put right.

## What the proof establishes

The verdict is **checked**. The proof has the rules of the shapes too, so the checker goes through the checklist again.

## Try it

```sh
node bin/eyemind.js --shacl examples/people-shacl-md.md examples/data/people-shacl-md.ttl
node bin/eyemind.js --prove-and-check --to md --shacl examples/people-shacl-md.md examples/data/people-shacl-md.ttl
```

Give Bob a name in the data, with `:Bob :name "Bob" .`, and remove the expectations. One line remains, about the age.
