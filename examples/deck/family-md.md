# Three generations in Logic Markdown

*Trace Alice's descendants across two branches of a family.*

[family-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-md)

## The question

Can both Eli and Finn descend from Alice even though Ben is an ancestor of only one of them?

## Intuitive answer

Yes, each through another child. Two branches leave Alice, and Eli and Finn are at the end of different ones. Ben is
on one branch only, so he is an ancestor of one of the two. Start at Alice, go down along every branch, and you meet
them both.

## Historical background

Counting descendants is harder than counting ancestors, since nobody knows
beforehand how many children there will be. In 1870 the *New England
Historical and Genealogical Register* introduced a numbering that lists a
family generation by generation from one forebear down. Alice's family is
followed in the same direction here, across both of its branches.
[Genealogical numbering systems](https://en.wikipedia.org/wiki/Genealogical_numbering_systems)

## What we tell eyemind

Each fact records one generation. Both rules have the same
head. One starts a path and the other adds a child at its far end.

```markdown
<!-- A family records parent and child pairs. Two rules find Alice's descendants
     across three generations and test a claim about the other branch. -->

# Three generations

Who descends from **Alice**? Follow each branch as far as the records go.

## Facts

Alice is a parent of Ben, and so on.

- parent(Alice, Ben)
- parent(Alice, Cleo)
- parent(Ben, Dana)
- parent(Dana, Eli)
- parent(Cleo, Finn)

## Rules

A parent is an ancestor. The second rule extends that relationship one generation at a time.

### ancestor(?person, ?child) if

- parent(?person, ?child)

### ancestor(?person, ?child) if

- ancestor(?person, ?middle)
- parent(?middle, ?child)

## Questions

- ancestor(Alice, ?descendant)
- ancestor(Ben, Finn)

## Checks

Look from both ends. An ancestor has a child, a descendant has a parent, and
nobody descends from a descendant.

### ancestor(?person, ?descendant) only if

- parent(?person, ?child)
- parent(?parent, ?descendant)
- not ancestor(?descendant, ?person)

## Expectations

- [x] ancestor(Alice, Eli)
- [x] ancestor(Cleo, Finn)
- [ ] ancestor(Ben, Finn)
```

## What eyemind concludes

```text
### ancestor(Alice, ?descendant)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Alice, Dana)
- ancestor(Alice, Eli)
- ancestor(Alice, Finn)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] ancestor(?person, ?descendant): holds for 9 answers, shares the rules of ancestor
```

## What the proof establishes

Alice reaches Eli through Ben and Dana. Finn belongs to Cleo's branch,
so the answer to the second question is No. The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/family-md.md
node bin/eyemind.js --explain examples/family-md.md
node bin/eyemind.js --prove-and-check --to md examples/family-md.md
```

Change the second question to `ancestor(Cleo, Finn)`. The first answer stays the same and the second answer becomes Yes.
