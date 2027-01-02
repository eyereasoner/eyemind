# Deep taxonomy (100 levels) in Logic Markdown

*Let a counter write a ladder of a hundred levels.*

[deep-taxonomy-100-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-100-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-100-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-100-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-100-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-100-md)

## The question

A *taxonomy* is a tree of categories: a robin is a bird, a bird is an animal, and so on. Here the tree is a hundred levels deep,
and at every level it has two side branches that lead nowhere.

**Is the individual `ind`, which is at level 0, also at level 100? And does that take a hundred rules?**

## Intuitive answer

Yes, it is, and no, one rule is enough. It is a row of a hundred dominoes: each one tips the next. You need not describe every domino, only
how one tips another. The side branches are dominoes with nothing behind them.

## Historical background

The third-century philosopher Porphyry introduced Aristotle's *Categories*
with a classification in which every class falls under a wider one. Later
editors drew it as a tree, and through Boethius's Latin it became standard
teaching. The Deep Taxonomy benchmark, from the WellnessRules project of
2009, is such a tree with most of its branches cut off. This version has a
hundred levels.
[Porphyrian tree](https://en.wikipedia.org/wiki/Porphyrian_tree) · [Boley, Osmun and Craig, *WellnessRules*](https://link.springer.com/chapter/10.1007/978-3-642-04985-9_7)

## What we tell eyemind

The level is a number, and the rule adds 1. `top` says where the ladder ends, and without that the page would not run.

```markdown
<!-- A ladder of a hundred categories that all work in the same way. Shows a counted rule that takes the place of a hundred rules, and
     side branches that go nowhere. -->

# Who writes a hundred rules?

Nobody. Every level works the same: whoever is at level 7 is at level 8 too. So **one rule** is enough.

## Facts

- start(ind)
- top(100)

## Rules

### level(0, ?thing) if

- start(?thing)

One rule for every step up.

### level(?next, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

At every level above the first there are two side branches, left and right.

### side(?next, left, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

### side(?next, right, ?thing) if

- side(?next, left, ?thing)

### at_top(?thing) if

- top(?top)
- level(?top, ?thing)

### categories(?number) if

- ?number = count(level(?n, ?thing)) + count(side(?m, ?branch, ?any))

## Questions

- at_top(?thing)
- categories(?number)

## Checks

No level was skipped: there are 101 of them, with level 0.

### at_top(?thing) only if

- start(?thing)
- count(level(?n, ?thing)) = 101

## Expectations

- [x] at_top(ind)
- [x] categories(301)
- [x] side(100, right, ind)
- [ ] level(101, ind)
```

## What eyemind concludes

```text
### at\_top(?thing)

- at\_top(ind)

### categories(?number)

- categories(301)
```

Yes, `ind` is at the top. It went through 101 levels and passed 200 side branches.

## What the proof establishes

The verdict is **checked**. There is one rule, but the proof still has a hundred steps, each resting on the one before.

## Try it

```sh
node bin/eyemind.js examples/deep-taxonomy-100-md.md
node bin/eyemind.js --prove-and-check --to md examples/deep-taxonomy-100-md.md
```

Change `top(100)` to `top(50)`, and remove the expectations and the check. The number of categories becomes 151.
