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
