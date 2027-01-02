# Family cousins in Logic Markdown

*Cousins are of the same generation and come from different branches of the family.*

[family-cousins-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-cousins-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-cousins-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-cousins-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-cousins-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-cousins-md)

## The question

A small family tree: Adam has two children, Bob and Carol. Bob's children
are Dave and Eve; Carol's are Frank and Grace. Dave has Heidi, Eve has Ivan,
and Frank has Judy.

```text
                adam
          ┌──────┴──────┐
         bob          carol
       ┌──┴──┐       ┌──┴──┐
     dave   eve   frank   grace
       │     │       │
     heidi  ivan    judy
```

Bob's descendants are labelled branch `'b'`, Carol's branch `'c'`. In this
program, two people are cousins when they are in the *same generation* but a
*different branch*.

**Which people are cousins by that definition?**

## Intuitive answer

Dave and Eve are each a cousin of Frank and Grace, and Heidi and Ivan are each a cousin of Judy. Write down two things
about everybody: how many steps below Adam they are, and whether they come from Bob or from Carol. Same number and
another letter means cousins. So this definition also counts Heidi and Judy, whom many of us would call second
cousins.

## Historical background

Kinship has long been measured by counting generations. Roman civil law
counted each generational link up to the common ancestor and down again to
the other person, and forbade marriage within four degrees. Church law, from
about the ninth century, counted only the generations back to the common
ancestor, and the Fourth Lateran Council of 1215 kept that method. Like that
later count, this example gives each person a generation number below the
common ancestor Adam, and compares those numbers.
[Consanguinity, Wikipedia](https://en.wikipedia.org/wiki/Consanguinity)

## What we tell eyemind

The generation goes up by one from parent to child, and the branch stays the same. Cousins share the first and not the second.

```markdown
<!-- Adam has two children, Bob and Carol, and each starts a branch of the family. On this page
     two people are cousins when they are in the same generation and in different branches.
     Shows recursion that counts generations and passes a label on. -->

# Who are cousins?

Adam's children are Bob and Carol. Their children and grandchildren grow up in two branches.

## Facts

- parent(Adam, Bob)
- parent(Adam, Carol)
- parent(Bob, Dave)
- parent(Bob, Eve)
- parent(Carol, Frank)
- parent(Carol, Grace)
- parent(Dave, Heidi)
- parent(Eve, Ivan)
- parent(Frank, Judy)

- branch(Dave, b)
- branch(Eve, b)
- branch(Frank, c)
- branch(Grace, c)

- generation(Adam, 0)
- oldest(10)

## Rules

### generation(?child, ?next) if

- generation(?parent, ?n)
- parent(?parent, ?child)
- oldest(?most)
- ?next = ?n + 1
- ?next <= ?most

Children belong to the branch of their parent.

### branch(?child, ?branch) if

- parent(?parent, ?child)
- branch(?parent, ?branch)

### cousins(?a, ?b) if

- generation(?a, ?n)
- generation(?b, ?n)
- branch(?a, ?x)
- branch(?b, ?y)
- ?x != ?y

## Questions

- cousins(?a, ?b)

## Checks

It works both ways, and cousins never have the same parent.

### cousins(?a, ?b) only if

- cousins(?b, ?a)
- count(parent(?p, ?a), parent(?p, ?b)) = 0
- generation(?a, ?n)
- generation(?b, ?n)

## Expectations

- [x] cousins(Dave, Frank)
- [x] cousins(Heidi, Judy)
- [ ] cousins(Dave, Eve)
- [ ] cousins(Dave, Judy)
```

## What eyemind concludes

```text
### cousins(?a, ?b)

- cousins(Dave, Frank)
- cousins(Dave, Grace)
- cousins(Eve, Frank)
- cousins(Eve, Grace)
- cousins(Frank, Dave)
- cousins(Frank, Eve)
- cousins(Grace, Dave)
- cousins(Grace, Eve)
- cousins(Heidi, Judy)
- cousins(Ivan, Judy)
- cousins(Judy, Heidi)
- cousins(Judy, Ivan)
```

Dave and Eve are cousins of Frank and Grace, and Heidi and Ivan are cousins of Judy. Each pair stands there in both directions.

## What the proof establishes

The verdict is **checked**. The checker follows the generations and branches from parent to child. This is the meaning of cousin on this page, and
not a general calculation of family relations.

## Try it

```sh
node bin/eyemind.js examples/family-cousins-md.md
node bin/eyemind.js --prove-and-check --to md examples/family-cousins-md.md
```

Add `- parent(Grace, Ken)`. Ken is of Judy's generation and branch, so Ken becomes a cousin of Heidi and Ivan.
