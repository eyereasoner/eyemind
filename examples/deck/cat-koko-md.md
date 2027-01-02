# Two rules, two fresh witnesses in Logic Markdown

*Two rules each speak of an animal without a name, and the page does not say that it is the same one.*

[cat-koko-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/cat-koko-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/cat-koko-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/cat-koko-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/cat-koko-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=cat-koko-md)

## The question

One rule says that there is a cat, and another one that there is a British
Shorthair. Both start from Koko. Do they speak of the same animal?

## Intuitive answer

Nobody said so, and so the page keeps them apart. Both rules speak of an animal without a name, and each makes a
placeholder of its own. The two might be the same animal. But there are two placeholders, and as names they differ.

## Historical background

What does a node without a name mean? The RDF Semantics of 2004, edited by
Pat Hayes, answers that it simply indicates that a thing exists, without
saying anything about its name. Two such nodes may therefore be two things
or one. This page makes a choice when it creates them: each rule with `some`
brings its own.
[RDF Semantics, blank nodes](https://www.w3.org/TR/2004/REC-rdf-mt-20040210/)

## What we tell eyemind

Both rules have the same condition and the same line `some ?cat`. But they are two rules, so there are two unnamed animals.

```markdown
<!-- Koko is an animal. One rule speaks of some cat and another one of some British Shorthair. Shows that each rule with `some` has an unnamed
     thing of its own. -->

# Is the cat the British Shorthair?

"There is a cat." "There is a British Shorthair." It **may** be one animal. But nobody says so.

## Facts

- animal(Koko)

## Rules

### cat(?cat) if

- animal(Koko)
- some ?cat

### shorthair(?cat) if

- animal(Koko)
- some ?cat

### apart(yes) if

- cat(?x)
- shorthair(?y)
- ?x != ?y

### same(yes) if

- cat(?x)
- shorthair(?x)

## Questions

- cat(?cat)
- shorthair(?cat)
- apart(yes)
- same(yes)

## Checks

### apart(?yes) only if

- count(cat(?x)) = 1
- count(shorthair(?y)) = 1
- count(same(?any)) = 0

## Expectations

- [x] apart(yes)
- [ ] same(yes)
```

## What eyemind concludes

```text
### cat(?cat)

- cat(*cat 1*)

### shorthair(?cat)

- shorthair(*cat 2*)

### apart(yes)

Yes.

### same(yes)

No.
```

The cat and the British Shorthair are kept apart. That is a statement about placeholders, and not about animals.

## What the proof establishes

The verdict is **checked**. The checker makes the same two placeholders again, one for each rule, and sees that they differ.

## Try it

```sh
node bin/eyemind.js examples/cat-koko-md.md
node bin/eyemind.js --prove-and-check --to md examples/cat-koko-md.md
```

Replace the two conditions of the second rule by `cat(?cat)`, and remove the expectations and the check. Now a British Shorthair is a cat, and there is one animal.
