# Five queens

*The library's numlist, permutation and nth1 with forall place five queens in all ten ways.*

[five-queens-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/five-queens-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/five-queens-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/five-queens-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/five-queens-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=five-queens-pl)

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

The input is [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC). A
placement lists the row of the queen in each column. `queens/2` takes the
rows from `numlist(1, N, Rows)`, orders them with `permutation/2`, and keeps
an order when `safe/1` holds. `safe/1` is a `forall/2` over a conjunction:
for every pair of columns `I < J`, found with `nth1/3`, the rows must not
differ by `J - I` either way. The second query collects the placements with
`findall/3` and counts them with `length/2`. The library supplies
`numlist/3`, `permutation/2`, `nth1/3` and `length/2`, since the program does
not define them.

## What eyemind concludes

```text
% Answer 1
queens(5, [2, 4, 1, 3, 5]).
queens(5, [3, 1, 4, 2, 5]).
queens(5, [1, 3, 5, 2, 4]).
queens(5, [2, 5, 3, 1, 4]).
queens(5, [1, 4, 2, 5, 3]).
queens(5, [5, 2, 4, 1, 3]).
queens(5, [4, 1, 3, 5, 2]).
queens(5, [5, 3, 1, 4, 2]).
queens(5, [3, 5, 2, 4, 1]).
queens(5, [4, 2, 5, 3, 1]).
```

The second query gives the ten placements in sorted order and `Count = 10`.
The check report holds the answers as terms of the compiled LS program:

```js
struct('$pl:answer', 1, [[2, 4, 1, 3, 5]])
struct('$pl:answer', 1, [[1, 3, 5, 2, 4]])
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, which
includes the library's clauses for the predicates the program uses. Each
placement replays its permutation and its diagonal test, and the count
rests on the complete table of `queens(5, Q)`. The proof establishes that
these ten placements are all there are.

## Try it

```sh
node bin/eyemind.js examples/five-queens-pl.pl
node bin/eyemind.js --program examples/five-queens-pl.pl > /tmp/five-queens-pl.js
node bin/eyemind.js --prove-and-check examples/five-queens-pl.pl
```
