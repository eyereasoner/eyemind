# Catalan numbers by convolution in Logic Markdown

*One sum over all splits counts trees, brackets and triangles: 208012 for twelve.*

[catalan-convolution-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/catalan-convolution-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/catalan-convolution-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/catalan-convolution-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/catalan-convolution-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=catalan-convolution-md)

## The question

The Catalan numbers start with C(0) = 1, and C(N) is the sum of
C(I) · C(N−1−I) for I from 0 to N−1: every way to split a structure into two
smaller ones. How many triangulations does a 14-sided polygon have, how many
ways are there to parenthesize 13 factors, what is C(12), and what do the
first ten Catalan numbers add up to?

## Intuitive answer

All three are 208012, and the first ten add up to 6918. Cut a polygon into triangles. The triangle on one side splits
the rest into two smaller polygons, and each of these you can cut in its own ways. Brackets do the same: the last
multiplication splits the product in two. It is the same puzzle in other clothes, so it has the same answer.

## Historical background

Leonhard Euler counted the triangulations of convex polygons in a letter to
Christian Goldbach in 1751. Johann Andreas von Segner gave the recurrence that
sums over the splits in 1758, and Eugène Catalan studied the numbers as counts
of parenthesizations in 1838. The program computes them by Segner's
convolution, and the same table answers the polygon and the product.
[Catalan number](https://en.wikipedia.org/wiki/Catalan_number)

## What we tell eyemind

The rule goes through two lists at once, one pair at a time. When nothing is left, the sum is the next number, and the work starts again with longer lists.

```markdown
<!-- Catalan numbers count the shapes of binary trees, the ways to put brackets in a product and the
     ways to cut a polygon into triangles. Shows a list that grows and is multiplied by its
     own reverse, with a counter for every round. -->

# In how many ways can you cut a polygon into triangles?

A square has 2 ways, a pentagon 5. What about a polygon with 14 sides?

## Facts

- last(12)

- asked("product of 13 factors", 12)
- asked("polygon with 14 sides", 12)
- asked("polygon with 6 sides", 4)

## Rules

Split a structure in two smaller ones. For each split, multiply the numbers of both sides, and add all products.
Keep the numbers so far in two lists, one from old to new and one from new to old. Then the pairs to multiply stand in the same place.

Work in rounds of one multiplication. A number is ready when both lists are empty.

### work(0, 0, (1), (1), (1), (1), 0) if

- last(?last)

### work(?next, ?n, ?old, ?new, ?restOld, ?restNew, ?sum) if

- work(?round, ?n, ?old, ?new, (?a, ...?restOld), (?b, ...?restNew), ?before)
- ?next = ?round + 1
- ?next <= 200
- ?sum = ?before + ?a * ?b

### work(?next, ?more, (...?old, ?sum), (?sum, ...?new), (...?old, ?sum), (?sum, ...?new), 0) if

- work(?round, ?n, ?old, ?new, (), (), ?sum)
- last(?last)
- ?next = ?round + 1
- ?next <= 200
- ?more = ?n + 1
- ?more <= ?last

### catalan(?n, ?number) if

- work(?round, ?n, ?old, (?number, ...?new), ?restOld, ?restNew, ?sum)

For the check: this number does not fit the one before.

### wrong(?n) if

- catalan(?n, ?number)
- catalan(?m, ?before)
- ?n = ?m + 1
- (?n + 1) * ?number != (4 * ?n - 2) * ?before

### ways(?what, ?number) if

- asked(?what, ?n)
- catalan(?n, ?number)

### early(?n, ?number) if

- catalan(?n, ?number)
- ?n < 10

### together(?sum) if

- ?sum = sum(?number for early(?n, ?number))

## Questions

- catalan(?n, ?number)
- ways(?what, ?number)
- together(?sum)

## Checks

Each number also follows from the one before by a single multiplication and division.

### catalan(?n, ?number) only if

- last(?last)
- ?n <= ?last
- count(wrong(?n)) = 0

## Expectations

- [x] catalan(4, 14)
- [x] ways("polygon with 14 sides", 208012)
- [x] together(6918)
```

## What eyemind concludes

```text
### catalan(?n, ?number)

- catalan(0, 1)
- catalan(1, 1)
- catalan(2, 2)
- catalan(3, 5)
- catalan(4, 14)
- catalan(5, 42)
- catalan(6, 132)
- catalan(7, 429)
- catalan(8, 1430)
- catalan(9, 4862)
- catalan(10, 16796)
- catalan(11, 58786)
- catalan(12, 208012)

### ways(?what, ?number)

- ways(polygon with 14 sides, 208012)
- ways(polygon with 6 sides, 14)
- ways(product of 13 factors, 208012)

### together(?sum)

- together(6918)
```

Twelve gives 208012: for the triangles in a polygon with 14 sides and for the brackets in a product of 13 factors. The first ten numbers add up to 6918.

## What the proof establishes

The verdict is **checked**. The checker repeats all multiplications. The check uses another formula, which needs only the number before.

## Try it

```sh
node bin/eyemind.js examples/catalan-convolution-md.md
node bin/eyemind.js --prove-and-check --to md examples/catalan-convolution-md.md
```

Ask for the polygon with 8 sides: add `- asked("polygon with 8 sides", 6)`. There are 132 ways.
