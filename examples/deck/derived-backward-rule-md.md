# Two words for one relation in Logic Markdown

*Parent of and child of are opposites, so one fact says both.*

[derived-backward-rule-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/derived-backward-rule-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/derived-backward-rule-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/derived-backward-rule-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/derived-backward-rule-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=derived-backward-rule-md)

## The question

"Parent of" and "child of" are two sides of the same relationship: if Alice is Bob's parent, then Bob is Alice's child. We tell eyemind that the two are
opposites, and that Alice is Bob's parent. We never say that Bob is Alice's child. Can eyemind find out who Bob's parent is from the words "child of"?

## Intuitive answer

Yes, and it finds Alice. You do the same when somebody says "parent of and child of are each other's opposite". From then on you can turn any such sentence
around. Asked whether Bob is anyone's child, the page turns "Alice is a parent of Bob" around.

## Historical background

The Web Ontology Language OWL, a W3C Recommendation of 10 February 2004, lets an ontology declare one property the inverse of another with `owl:inverseOf`, and
uses `hasChild` and `hasParent` as its example: for every pair (x, y) of one property, the pair (y, x) belongs to the other. The table `opposite` does the same here.
[W3C, OWL Web Ontology Language Reference](https://www.w3.org/TR/owl-ref/)

## What we tell eyemind

A relation is a value in the facts. So two rules can turn around every pair in the table, also pairs that come later.

```markdown
<!-- Two relations are each other's opposite, and one fact is given. Shows one rule that turns around every pair of relations in
     a table, as `owl:inverseOf` does in the Web Ontology Language. -->

# Who is Bob's parent?

We only know that Alice is a parent of Bob. And that *child of* is **the other way round**.

## Facts

- opposite("parent of", "child of")
- opposite("teacher of", "pupil of")

- says(Alice, "parent of", Bob)
- says(Carol, "teacher of", Bob)

## Rules

Turn a sentence around, in both directions.

### says(?y, ?other, ?x) if

- opposite(?one, ?other)
- says(?x, ?one, ?y)

### says(?y, ?one, ?x) if

- opposite(?one, ?other)
- says(?x, ?other, ?y)

### parent(?child, ?parent) if

- says(?child, "child of", ?parent)

## Questions

- says(Bob, ?relation, ?who)
- parent(?child, ?parent)

## Checks

### parent(?child, ?parent) only if

- says(?parent, "parent of", ?child)

### says(?x, ?relation, ?y) only if

- says(?y, ?opposite, ?x)
- ?opposite != ?relation

## Expectations

- [x] parent(Bob, Alice)
- [x] says(Bob, "pupil of", Carol)
- [ ] parent(Alice, Bob)
- [x] says(Alice, "parent of", Bob)
```

## What eyemind concludes

```text
### says(Bob, ?relation, ?who)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)

### parent(?child, ?parent)

- parent(Bob, Alice)
```

Bob is a child of Alice and a pupil of Carol. Nobody wrote that down.

## What the proof establishes

The verdict is **checked**. Each answer leads back to one given sentence and one line of the table.

## Try it

```sh
node bin/eyemind.js examples/derived-backward-rule-md.md
node bin/eyemind.js --prove-and-check --to md examples/derived-backward-rule-md.md
```

Add `- opposite("neighbor of", "neighbor of")` and `- says(Bob, "neighbor of", Dan)`, and remove the checks and expectations. Dan is now a neighbor of Bob as well: ask `says(Dan, ?relation, ?who)`.
