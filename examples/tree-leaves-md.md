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
