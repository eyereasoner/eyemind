# Collecting leaves from an orchard map in Logic Markdown

*Thread the fruit of a branching tree on one string, from left to right.*

[tree-leaves-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/tree-leaves-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/tree-leaves-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/tree-leaves-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/tree-leaves-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=tree-leaves-md)

## The question

Can we read the fruit labels on a branching orchard map from left to right
without building two separate lists and appending them at every fork?

## Intuitive answer

Yes. Walk through the tree from left to right with one long string in your hand, and thread each fruit on it. At a
fork, go left and remember the right side for later. So nothing has to be tied together
afterwards. Two plums are two beads, even if they look the same.

## Historical background

In *The Art of Prolog*, first published in 1986, Leon Sterling and Ehud
Shapiro teach how to flatten nested lists. Keeping track of the end lets one result continue where
the previous one ends. This page does so with one list that grows at its end, and another one
for the trees still to visit.
[*The Art of Prolog*, MIT Press](https://mitpress.mit.edu/9780262691055/the-art-of-prolog/)

## What we tell eyemind

The rules look at the first tree that is still to do. A fork puts two trees in its place, a leaf adds its fruit to the string, and an empty place just goes away.

```markdown
<!-- A tree is a list: an empty place, a leaf with a fruit, or a fork with two trees. Shows a walk through nested lists
     that keeps what is still to do in one list, and the fruit so far in another. -->

# Which fruit hangs on the tree, from left to right?

At a fork, first go left. Remember the right side for later. And thread each fruit on **one string**.

## Facts

- tree(mixed, (fork, (fork, (leaf, pear), (leaf, quince)), (leaf, plum)))
- tree(repeated, (fork, (empty), (fork, (leaf, plum), (leaf, plum))))

## Rules

The first list has the trees still to visit, and the second one the fruit.

### walk(?tree, 0, (?whole), ()) if

- tree(?tree, ?whole)

### walk(?tree, ?next, (?left, ?right, ...?later), ?fruit) if

- walk(?tree, ?n, ((fork, ?left, ?right), ...?later), ?fruit)
- ?next = ?n + 1
- ?next <= 100

### walk(?tree, ?next, ?later, (...?fruit, ?one)) if

- walk(?tree, ?n, ((leaf, ?one), ...?later), ?fruit)
- ?next = ?n + 1
- ?next <= 100

### walk(?tree, ?next, ?later, ?fruit) if

- walk(?tree, ?n, ((empty), ...?later), ?fruit)
- ?next = ?n + 1
- ?next <= 100

### leaves(?tree, ?fruit) if

- walk(?tree, ?n, (), ?fruit)

## Questions

- leaves(?tree, ?fruit)

## Checks

A tree with a fork everywhere has one leaf or empty place more than it has forks. So the number of steps is odd.

### walk(?tree, ?steps, (), ?fruit) only if

- leaves(?tree, ?fruit)
- mod(?steps, 2) = 1
- length(?fruit) <= (?steps + 1) / 2

## Expectations

- [x] leaves(mixed, (pear, quince, plum))
- [x] leaves(repeated, (plum, plum))
```

## What eyemind concludes

```text
### leaves(?tree, ?fruit)

- leaves(mixed, (pear, quince, plum))
- leaves(repeated, (plum, plum))
```

The first tree gives pear, quince and plum. The second one has two plums, and both are on the string.

## What the proof establishes

The verdict is **checked**. The checker follows the walk step by step. Each fruit is added once, at the end, so nothing has to be put together afterwards.

## Try it

```sh
node bin/eyemind.js examples/tree-leaves-md.md
node bin/eyemind.js --prove-and-check --to md examples/tree-leaves-md.md
```

Add `- tree(small, (leaf, apple))`. A tree of one leaf takes one step.
