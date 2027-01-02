<!-- A directory says that Alice is a researcher and that Bob is a colleague. The OWL 2 RL profile adds what the words mean, and this page reads the result.
     Shows a page over a vocabulary with classes and properties. -->

# What does "colleague" tell you?

Nobody wrote that Bob is a person. Still you know it, **from one word**.

## Data

- employee(?who) is a [Employee]
- person(?who) is a [Person]
- knows(?who, ?other) is [knows]
- colleague(?who, ?other) is [colleague]

## Rules

### contact(?who, ?other) if

- knows(?who, ?other)
- person(?who)
- person(?other)

### staff(?who) if

- employee(?who)

### unsure(?who) if

- person(?who)
- not employee(?who)

## Questions

- person(?who)
- staff(?who)
- contact(?who, ?other)
- unsure(?who)

## Checks

Every employee is a person, and every colleague is known.

### staff(?who) only if

- person(?who)
- count(staff(?a)) + count(unsure(?b)) = count(person(?c))

### contact(?who, ?other) only if

- count(colleague(?who, ?other)) = 1
- staff(?who)

## Expectations

- [x] contact([Alice], [Bob])
- [ ] contact([Bob], [Alice])
- [x] staff([Alice])
- [x] unsure([Bob])
- [ ] unsure([Alice])

[Employee]: https://example.org/people#Employee
[Person]: https://example.org/people#Person
[knows]: https://example.org/people#knows
[colleague]: https://example.org/people#colleague
[Alice]: https://example.org/people#Alice
[Bob]: https://example.org/people#Bob
