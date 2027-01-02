# People with OWL 2 RL in Logic Markdown

*One link between colleagues tells more than it says, once you know what the words mean.*

[people-owl2rl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/people-owl2rl-md.md) · [data/people-owl2rl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/people-owl2rl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/people-owl2rl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/people-owl2rl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/people-owl2rl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=people-owl2rl-md)

## The question

Alice is a researcher and Bob is her colleague. Researchers are employees,
employees are people, and the colleague property has employee domain and
person range. Every colleague relation is also a knows relation.

What types and relations follow from this directory?

## Intuitive answer

Alice is also an employee and a person, she knows Bob, and Bob is a person. The words themselves tell you so. Who says
"colleague" also says that the first one is an employee, that the second one is a person, and that they know each
other. Nobody had to write that down for Alice and Bob.

## Historical background

OWL became a W3C Recommendation in 2004. OWL 2 introduced profiles, including
RL for rule-based reasoning over RDF. The directory example shows a small part
of that profile, where class and property rules add standard consequences to
ordinary person records.
[W3C, 2004 RDF and OWL announcement](https://www.w3.org/press-releases/2004/sws/) · [OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/)

## What we tell eyemind

The file says what the words mean: a researcher is an employee, and a colleague of somebody is known to them. With `--owl2rl` all of that is worked out before the page reads it.

```markdown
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
```

## What eyemind concludes

```text
### person(?who)

- person([Alice])
- person([Bob])

### staff(?who)

- staff([Alice])

### contact(?who, ?other)

- contact([Alice], [Bob])

### unsure(?who)

- unsure([Bob])
```

Alice and Bob are people, Alice is an employee and knows Bob. We do not learn that Bob is an employee: the word "colleague" says so only of the one who has the colleague.

## What the proof establishes

The verdict is **checked**. The proof contains the rules of the profile, so the checker follows each type back to the vocabulary.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/people-owl2rl-md.md examples/data/people-owl2rl-md.ttl
node bin/eyemind.js --prove-and-check --to md --owl2rl examples/people-owl2rl-md.md examples/data/people-owl2rl-md.ttl
```

Remove the expectations and run the page without `--owl2rl`. Nobody is a person then, and there is no answer at all.
