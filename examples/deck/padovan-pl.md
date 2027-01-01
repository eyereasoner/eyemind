# Padovan numbers and the plastic constant

*A tabled recursion with an accumulator computes Padovan numbers exactly, and their ratios approach the plastic constant.*

[padovan-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/padovan-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/padovan-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/padovan-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/padovan-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=padovan-pl)

## The question

The Padovan sequence starts with P(0) = 0, P(1) = P(2) = 1 and continues
with P(n) = P(n−2) + P(n−3). What are P(91) and P(283), exactly,
and how close does the ratio P(n+1)/P(n) come to the plastic constant,
about 1.324718?

## Intuitive answer

P(91) and P(283) come out to the last digit, and the second has 35 of them. The ratio agrees with the constant in all
the digits that a float can show. Each number is the sum of two earlier ones. You skip the last and add the two before
it. Whatever you begin with, the growth soon settles at the same pace.

## Historical background

The architect and monk Dom Hans van der Laan named the plastic number in
1928 and based his system of architectural proportions on it. Ian Stewart
named the sequence after the architect Richard Padovan in his column "Tales
of a Neglected Number" (*Scientific American*, June 1996). The plastic
number is the real root of x³ = x + 1, the limit of the ratios this example
computes.
[Padovan sequence](https://en.wikipedia.org/wiki/Padovan_sequence) · [Plastic ratio](https://en.wikipedia.org/wiki/Plastic_ratio)

## What we tell eyemind

`padovan/5` carries three consecutive terms and counts the index down; each
step shifts them by one and adds the first two:

```prolog
padovan(A, B, C, D, E) :-
    A > 2,
    F is A-1,
    G is B+C,
    padovan(F, C, D, G, E).
```

`plastic_ratio/2` divides two neighbouring terms, exact integers, into a
float.

## What eyemind concludes

```text
% Answer 7
padovan(283, 19834325738278984504790864536272129).

% Answer 10
plastic_ratio(100, 1.324717957244746).

% Answer 11
plastic_ratio(283, 1.324717957244746).
```

P(283) has 35 digits. The ratio reaches 1.324717957244746 by n = 100, and
the goal checks confirm the recurrence at n = 283 with exact integers and
the ratio at n = 283 within 1.0e-14.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [1])
```

## What the proof establishes

The saved proof is **checked**: each term replays the chain of firings that
counts its index down, and the ratios are recomputed from the terms they
divide.

## Try it

```sh
node bin/eyemind.js examples/padovan-pl.pl
node bin/eyemind.js --proof examples/padovan-pl.pl
node bin/eyemind.js --check-proof examples/proof/padovan-pl.jsonld examples/padovan-pl.pl
```
