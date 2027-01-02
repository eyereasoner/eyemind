# Five queens in Logic Markdown

*Place five queens on a five by five board in ten ways, with one variable for each column.*

[five-queens-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/five-queens-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/five-queens-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/five-queens-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/five-queens-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=five-queens-md)

## The question

In how many ways can five queens stand on a five by five board so that no
queen attacks another along a row, a column or a diagonal?

## Intuitive answer

In ten ways. Give each row one queen and each column one. Then a placement is just an order of the numbers 1 to 5, and
there are 120 of those. So rows and columns are fine by themselves. Only the diagonals still have to be checked, and
ten orders pass.

## Historical background

The chess composer Max Bezzel published the eight queens puzzle in 1848,
and Franz Nauck published the first solutions in 1850. For boards of one to
eight squares a side, the numbers of placements are 1, 0, 0, 2, 10, 4, 40
and 92, so five queens have ten. In 1971 Niklaus Wirth used the eight queens
problem to show program development by stepwise refinement. Testing every
board configuration would take hours, so he first restricted the candidates
to one queen in each column, a strategy of preselection. This example goes
one step further: the rows form a permutation, so rows and columns are apart
by construction, and only the diagonals remain to test.
[Eight queens puzzle](https://en.wikipedia.org/wiki/Eight_queens_puzzle) · [Queens problem, MathWorld](https://mathworld.wolfram.com/QueensProblem.html) · [Wirth, Program development by stepwise refinement](https://people.inf.ethz.ch/wirth/Articles/StepwiseRefinement.pdf)

## What we tell eyemind

Each variable is the row of the queen in one column. The rule `peace` says when two queens leave each other alone, and a placement asks that of all ten pairs.

```markdown
<!-- Five queens on a board of five by five, and none may attack another. Each column has
     exactly one queen, so a placement is five rows. Shows a search with comparisons,
     and a count over all solutions. -->

# How can five queens live in peace?

A queen attacks along rows, columns and diagonals. We put one queen in each column and only
have to choose her row.

## Facts

- row(1)
- row(2)
- row(3)
- row(4)
- row(5)

- distance(1)
- distance(2)
- distance(3)
- distance(4)

## Rules

Two queens, some columns apart, leave each other alone when they stand in different rows and on different
diagonals.

### peace(?apart, ?a, ?b) if

- distance(?apart)
- row(?a)
- row(?b)
- ?a != ?b
- abs(?a - ?b) != ?apart

### queens(?a, ?b, ?c, ?d, ?e) if

- peace(1, ?a, ?b)
- peace(1, ?b, ?c)
- peace(2, ?a, ?c)
- peace(1, ?c, ?d)
- peace(2, ?b, ?d)
- peace(3, ?a, ?d)
- peace(1, ?d, ?e)
- peace(2, ?c, ?e)
- peace(3, ?b, ?e)
- peace(4, ?a, ?e)

### placements(?number) if

- ?number = count(queens(?a, ?b, ?c, ?d, ?e))

## Questions

- queens(?a, ?b, ?c, ?d, ?e)
- placements(?number)

## Checks

Look at the board in a mirror. The queens still live in peace, and they fill every row once, so the rows add up to 15.

### queens(?a, ?b, ?c, ?d, ?e) only if

- queens(?e, ?d, ?c, ?b, ?a)
- ?a + ?b + ?c + ?d + ?e = 15

## Expectations

- [x] placements(10)
- [x] queens(1, 3, 5, 2, 4)
- [ ] queens(1, 2, 3, 4, 5)
```

## What eyemind concludes

```text
### queens(?a, ?b, ?c, ?d, ?e)

- queens(1, 3, 5, 2, 4)
- queens(1, 4, 2, 5, 3)
- queens(2, 4, 1, 3, 5)
- queens(2, 5, 3, 1, 4)
- queens(3, 1, 4, 2, 5)
- queens(3, 5, 2, 4, 1)
- queens(4, 1, 3, 5, 2)
- queens(4, 2, 5, 3, 1)
- queens(5, 2, 4, 1, 3)
- queens(5, 3, 1, 4, 2)

### placements(?number)

- placements(10)
```

There are ten placements. Each answer gives the rows from left to right.

## What the proof establishes

The verdict is **checked**. In every placement all ten pairs of queens are at peace, and the complete list has ten.

## Try it

```sh
node bin/eyemind.js examples/five-queens-md.md
node bin/eyemind.js --prove-and-check --to md examples/five-queens-md.md
```

Ask for `queens(1, ?b, ?c, ?d, ?e)`. With the first queen in row 1, two placements are left.
