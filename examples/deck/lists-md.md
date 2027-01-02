# Lists in Logic Markdown

*Join two lists, square one and add one up, item by item.*

[lists-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/lists-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lists-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lists-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lists-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=lists-md)

## The question

Lists are everywhere: a shopping list, a playlist, a row of numbers. Three
everyday jobs:

- **Join** a, b and c, d into one list.
- **Square** every number in 1, 2, 3, 4.
- **Add up** 1, 2, 3, 4.

**Can we do all three by looking only at the first item and the rest?**

## Intuitive answer

Yes. A list is a first item and the rest. That is all you need. To add up a list, take the first number, add it to the sum so
far, and go on with the rest. To square it, do the same and write down the squares. To join two lists, put the items of both between the same
brackets. The empty list is where it stops.

## Historical background

Lisp, first implemented on the IBM 704 in the late 1950s, built lists
from cons cells of two pointers. Its `car` operation returns the first
element of a list and `cdr` the rest. The pattern `(?first, ...?rest)` on this page makes the same
split.
[CAR and CDR](https://en.wikipedia.org/wiki/CAR_and_CDR)

## What we tell eyemind

`(?first, ...?rest)` takes a list apart. `(...?squares, ?square)` puts one more item at the end of a list.

```markdown
<!-- Three everyday jobs with lists. Shows how `...` takes a list apart and puts one together, with a counter for the items that
     are done. -->

# What can you do with the first item and the rest?

Everything. A list is **a first item and the rest**, and the rest is a list too.

## Facts

- letters((a, b), (c, d))
- numbers((1, 2, 3, 4))

## Rules

Join: put both between the same brackets.

### joined((...?first, ...?second)) if

- letters(?first, ?second)

Square and add up: take one item at a time. Keep what is left, the squares so far and the sum so far.

### work(0, ?numbers, (), 0) if

- numbers(?numbers)

### work(?next, ?rest, (...?squares, ?square), ?total) if

- work(?n, (?first, ...?rest), ?squares, ?sum)
- ?next = ?n + 1
- ?next <= 100
- ?square = ?first * ?first
- ?total = ?sum + ?first

When nothing is left, we are done.

### squared(?squares) if

- work(?n, (), ?squares, ?sum)

### added(?sum) if

- work(?n, (), ?squares, ?sum)

## Questions

- joined(?list)
- squared(?list)
- added(?sum)

## Checks

There are as many squares as numbers.

### squared(?list) only if

- numbers(?numbers)
- length(?list) = length(?numbers)

From 1 to 4, the sum is half of 4 times 5.

### added(?sum) only if

- 2 * ?sum = 4 * 5

## Expectations

- [x] joined((a, b, c, d))
- [x] squared((1, 4, 9, 16))
- [x] added(10)
```

## What eyemind concludes

```text
### joined(?list)

- joined((a, b, c, d))

### squared(?list)

- squared((1, 4, 9, 16))

### added(?sum)

- added(10)
```

The joined list is a, b, c, d. The squares are 1, 4, 9 and 16, and the sum is 10.

## What the proof establishes

The verdict is **checked**. The proof shows what was left, and what was done, after each item.

## Try it

```sh
node bin/eyemind.js examples/lists-md.md
node bin/eyemind.js --prove-and-check --to md examples/lists-md.md
```

Put a 5 behind the 4 in `numbers`. The squares end with 25 and the sum is 15. The second check has to go, because it is about 1 to 4.
