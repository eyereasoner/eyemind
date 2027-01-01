# Multiplying two small matrices

*Exact integer arithmetic shows that matrix multiplication depends on order.*

[matrix-multiplication-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/matrix-multiplication-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/matrix-multiplication-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/matrix-multiplication-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/matrix-multiplication-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=matrix-multiplication-pl)

## The question

The matrix A has rows [1, 2] and [0, 1], and B has rows [1, 0] and [3, 1].
What are A·B and B·A, and what is their difference, the commutator
A·B − B·A?

## Intuitive answer

A·B is [7, 2; 3, 1], B·A is [1, 2; 3, 7], and the difference is [6, 0; 0, −6]. A matrix does something to a shape,
such as slanting it. First slanting sideways and then upwards gives another result than the other way round. Socks
first and then shoes is not the same as shoes first. The commutator says how much it matters.

## Historical background

Arthur Cayley defined matrix multiplication as the composition of linear
transformations in "A Memoir on the Theory of Matrices" (Philosophical
Transactions of the Royal Society, 1858), and noted that it is not
commutative. Here two 2-by-2 matrices give different products in the two
orders.
[Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication)

## What we tell eyemind

The term `m(A, B, C, D)` holds the rows [A, B] and [C, D]. Each entry of the
product is a row of the left matrix times a column of the right one:

```prolog
multiply(m(A, B, C, D), m(E, F, G, H), m(I, J, K, L)) :-
  I is A*E + B*G,
  J is A*F + B*H,
  K is C*E + D*G,
  L is C*F + D*H.
```

`commutator/3` subtracts the two products entry by entry.

## What eyemind concludes

```text
% Answer 1
product(a, b, m(7, 2, 3, 1)).

% Answer 2
product(b, a, m(1, 2, 3, 7)).

% Answer 3
matrix(a, m(1, 2, 0, 1)).
matrix(b, m(1, 0, 3, 1)).
commutator(m(1, 2, 0, 1), m(1, 0, 3, 1), m(6, 0, 0, -6)).
```

The goal checks confirm that the products differ and that multiplying A by
the identity gives A.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [m(7, 2, 3, 1)])
```

## What the proof establishes

The saved proof is **checked**: each product and the commutator are
recomputed from the matrices with the same integer arithmetic.

## Try it

```sh
node bin/eyemind.js examples/matrix-multiplication-pl.pl
node bin/eyemind.js --proof examples/matrix-multiplication-pl.pl
node bin/eyemind.js --check-proof examples/proof/matrix-multiplication-pl.jsonld examples/matrix-multiplication-pl.pl
```
