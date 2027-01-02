# OWL 2 RL family rules in Logic Markdown

*Bob has one father under two names, and the data also says that these are two people.*

[family-owl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-owl-md.md) · [data/family-owl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-owl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-owl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-owl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-owl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-owl-md)

## The question

A family ontology says that a father is a parent, that child is the inverse
of parent, that two parent steps make a grandparent, and that a person has
one father. Bob's father is recorded as both Charles and Charlie, who are
also stated to be different. What follows, and where is the conflict?

## Intuitive answer

Alice's grandparents are Charles and Charlie, and there the trouble starts. A person has one father, so if Bob has two
names for his father, these must be the same man. But the data also says that they are different. Both cannot be true,
so this program writes a report that names the two and goes on.

## Historical background

Family relations show quickly what an ontology language can say. The first
OWL, of 2004, had inverse and functional properties, but could not define a
relationship as a chain of others, such as uncle. OWL 2 added that in 2009,
and its RL profile lists the rules by which such statements lead to
conclusions. The grandparent here follows from a chain. The two fathers
clash, because a person has only one and these two are said to be different.
[OWL 2 New Features and Rationale](https://www.w3.org/TR/owl2-new-features/#F8:_Property_Chain_Inclusion) · [OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/)

## What we tell eyemind

Every sentence of the vocabulary is one or two rules. The rule `conflict` only reports. A rule with `never if` would stop the page instead.

```markdown
<!-- A family vocabulary as rules: a father is a parent, a parent of a parent is a grandparent, and everyone has one
     father. Two names for one father then clash with the statement that they are different. Shows a conflict that
     the page reports instead of stopping. The rules follow OWL 2 RL (W3C). -->

# Who is Bob's father?

The data says Charles, and it says Charlie. It also says that these are **different** people. Something is wrong.

## Data

Read `parent(Alice, Bob)` as: Alice has the parent Bob.

- given(?who, ?parent) is [parent](https://example.org/family#parent)
- father(?who, ?father) is [father](https://example.org/family#father)
- different(?a, ?b) is [different from](http://www.w3.org/2002/07/owl#differentFrom)

## Rules

### parent(?who, ?parent) if

- given(?who, ?parent)

### parent(?who, ?father) if

- father(?who, ?father)

### child(?parent, ?who) if

- parent(?who, ?parent)

### grandparent(?who, ?old) if

- parent(?who, ?parent)
- parent(?parent, ?old)

### person(?who) if

- parent(?who, ?parent)

### person(?parent) if

- parent(?who, ?parent)

Everyone has one father. So two fathers are one person with two names.

### same(?a, ?b) if

- father(?who, ?a)
- father(?who, ?b)
- ?a != ?b

### conflict(?a, ?b) if

- same(?a, ?b)
- different(?a, ?b)

## Questions

- grandparent(?who, ?old)
- child(?parent, ?who)
- person(?who)
- same(?a, ?b)
- conflict(?a, ?b)

## Checks

### grandparent(?who, ?old) only if

- child(?old, ?between)
- child(?between, ?who)
- person(?old)

### conflict(?a, ?b) only if

- father(?who, ?a)
- father(?who, ?b)
- same(?b, ?a)

### same(?a, ?b) only if

- count(same(?a, ?a)) = 0

Four people occur in the data.

### person(?who) only if

- count(person(?any)) = 4

## Expectations

- [ ] conflict([Charlie], [Charles])
- [x] grandparent([Alice], [Charles])
- [x] child([Bob], [Alice])
- [x] same([Charlie], [Charles])
- [x] conflict([Charles], [Charlie])

[Alice]: https://example.org/family#Alice
[Bob]: https://example.org/family#Bob
[Charles]: https://example.org/family#Charles
[Charlie]: https://example.org/family#Charlie
```

## What eyemind concludes

```text
### grandparent(?who, ?old)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### child(?parent, ?who)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### person(?who)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### same(?a, ?b)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### conflict(?a, ?b)

- conflict([Charles], [Charlie])
```

Alice has two grandparents on paper, Charles and Charlie. They must be one person, and they must be two. The page names them, so that somebody can repair the data.

## What the proof establishes

The verdict is **checked**. The checker follows each rule from the data, also the two that lead to the conflict. It does not decide which statement is wrong.

## Try it

```sh
node bin/eyemind.js examples/family-owl-md.md examples/data/family-owl-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/family-owl-md.md examples/data/family-owl-md.ttl
```

Write the rule about the conflict as `### never if`, with the same two conditions, and remove its question, check and expectation. Now the page stops, and names the two statements that clash.
