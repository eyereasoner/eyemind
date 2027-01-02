# Peano in Logic Markdown

*Count with strokes only, and get as far as five factorial.*

[peano-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/peano-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/peano-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/peano-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/peano-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=peano-md)

## The question

Can you do arithmetic using only **zero** and **the next number after**
(the *successor*)? Addition, multiplication and factorial can then be
defined by a few rules, with no calculator at all.

- **In how many ways can 3 be split into two numbers that add up to it?**
- **What is (1 × 2) + 3, and what is its factorial?** (The factorial of 5,
  written 5!, is 5 × 4 × 3 × 2 × 1.)

## Intuitive answer

Three splits into two numbers in four ways. And (1 × 2) + 3 is 5, whose factorial is 120. Think of numbers as rows of
strokes. Adding is moving the strokes of one row to the other, one by one. Read backwards, the same rule takes a row
of three apart in every possible way.

## Historical background

Giuseppe Peano's 1889 Arithmetices principia presented axioms for arithmetic
with a starting number, a successor operation, and induction. The rows on this page follow
that idea: the next number is the same row with one stroke more, and every calculation goes
one stroke at a time.
[Peano's original text](https://books.google.com/books?id=z80GAAAAYAAJ)

## What we tell eyemind

A number is a list of strokes, and `...` puts a whole list inside another one. That is plus. Only `length`, at the end, turns a row into an ordinary number.

```markdown
<!-- Arithmetic with rows of strokes: three is (i, i, i). Shows that plus, times and factorial need nothing more than putting lists
     behind each other. -->

# Can you calculate with strokes only?

Forget the digits. Three is `(i, i, i)`, and zero is the empty row `()`. **Plus** puts two rows behind each other.

## Facts

- row(two, (i, i))
- row(three, (i, i, i))

## Rules

Move strokes from the right to the left, one by one. So a row falls apart in every possible way.

### split(0, (), ?row) if

- row(three, ?row)

### split(?next, (...?left, ?stroke), ?right) if

- split(?n, ?left, (?stroke, ...?right))
- ?next = ?n + 1
- ?next <= 3

### makes_three(?left, ?right) if

- split(?n, ?left, ?right)

The sum of 1 * 2 and 3. Once the row of two, and then the row of three behind it.

### sum_row((...?a, ...?b)) if

- row(two, ?a)
- row(three, ?b)

Factorial: 1 * 2 * 3 * 4 * 5. Times is plus again and again. This rule keeps four rows: the number we are at, how often we still have to add,
what we add, and the sum so far.

### work(0, (i), (i), (i), ()) if

- sum_row(?five)

Add once more, and cross off a stroke.

### work(?next, ?number, ?still, ?piece, (...?sum, ...?piece)) if

- work(?n, ?number, (?stroke, ...?still), ?piece, ?sum)
- ?next = ?n + 1
- ?next <= 25

Nothing to cross off: go to the next number, and add the whole sum that many times.

### work(?next, (i, ...?number), (i, ...?number), ?sum, ()) if

- work(?n, ?number, (), ?piece, ?sum)
- sum_row(?five)
- length(?number) < length(?five)
- ?next = ?n + 1
- ?next <= 25

### factorial(?number, ?strokes) if

- work(?n, ?number, (), ?piece, ?sum)
- ?strokes = length(?sum)

## Questions

- makes_three(?left, ?right)
- sum_row(?row)
- factorial((i, i, i, i, i), ?strokes)

## Checks

Three strokes stay three strokes.

### makes_three(?left, ?right) only if

- length(?left) + length(?right) = 3

Ordinary numbers say the same.

### factorial((i, i, i, i, i), ?strokes) only if

- ?strokes = 1 * 2 * 3 * 4 * 5

## Expectations

- [x] makes_three((), (i, i, i))
- [x] makes_three((i), (i, i))
- [x] makes_three((i, i, i), ())
- [x] sum_row((i, i, i, i, i))
- [x] factorial((i, i, i, i), 24)
- [x] factorial((i, i, i, i, i), 120)
```

## What eyemind concludes

```text
### makes\_three(?left, ?right)

- makes\_three((), (i, i, i))
- makes\_three((i), (i, i))
- makes\_three((i, i), (i))
- makes\_three((i, i, i), ())

### sum\_row(?row)

- sum\_row((i, i, i, i, i))

### factorial((i, i, i, i, i), ?strokes)

- factorial((i, i, i, i, i), 120)
```

Three falls apart in four ways. 1 * 2 + 3 gives a row of five strokes, and its factorial is a row of 120.

## What the proof establishes

The verdict is **checked**. The proof holds the rows themselves, up to the one of 120 strokes.

## Try it

```sh
node bin/eyemind.js examples/peano-md.md
node bin/eyemind.js --prove-and-check --to md examples/peano-md.md
```

Ask `factorial(?number, ?strokes)`. You see 1, 2, 6, 24 and 120.
