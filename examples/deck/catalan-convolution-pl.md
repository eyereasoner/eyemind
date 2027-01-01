# Catalan numbers by convolution

*Tabled, demand-driven recursion sums the splits of each Catalan number exactly, reusing every smaller count.*

[catalan-convolution-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/catalan-convolution-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/catalan-convolution-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/catalan-convolution-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/catalan-convolution-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=catalan-convolution-pl)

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

`catalan/2` and `convolution/3` are tabled. The convolution is an explicit
recursive sum over the split point, whose calls demand smaller Catalan
numbers; each is answered once and reused:

```prolog
convolution(I, Last, 0) :- I > Last.
convolution(I, Last, Count) :-
    I =< Last, J is Last-I, catalan(I, Left), catalan(J, Right),
    Next is I+1, convolution(Next, Last, Rest), Count is Left*Right+Rest.
```

`polygon_triangulations/2` and `parenthesizations/2` shift the index, and
the sum of the first ten uses `aggregate_all(sum(C), ...)` over
`in_range(0, 9, N)`.

## What eyemind concludes

```text
% Answer 1
catalan_answer(catalan_12, 208012).
catalan_answer(triangulations_14_gon, 208012).
catalan_answer(parenthesizations_13_factors, 208012).
catalan_answer(first_ten_sum, 6918).

% Answer 2
catalan(4, 14).
```

The three counts of 208012 are the same number, C(12), reached three ways.
All seven goal checks report `true`, including that `catalan(-1, 0)` does
not hold.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, [14])
```

## What the proof establishes

The saved proof is **checked**: each Catalan number and each partial sum is a
derived fact whose firing is replayed from the program, behind the demand
facts that asked for it, and the sum of the first ten rests on the complete
listing of `in_range(0, 9, N)`.

## Try it

```sh
node bin/eyemind.js examples/catalan-convolution-pl.pl
node bin/eyemind.js --proof examples/catalan-convolution-pl.pl
node bin/eyemind.js --check-proof examples/proof/catalan-convolution-pl.jsonld examples/catalan-convolution-pl.pl
```
