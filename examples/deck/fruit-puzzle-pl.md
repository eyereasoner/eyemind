# The three-fruit puzzle

*A bounded search finds four ordered triples using exact integer arithmetic.*

[fruit-puzzle-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/fruit-puzzle-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fruit-puzzle-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fruit-puzzle-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fruit-puzzle-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fruit-puzzle-pl)

## The question

Give the apple, banana and pineapple values *a*, *b* and *c* so that

```text
a/(b + c) + b/(a + c) + c/(a + b) = 4
```

The image leaves the number domain open. In this example, the fruit
values and their three pair sums are integers from −22 to 22. Require
*a* ≤ *b* ≤ *c* to list each combination once. Every denominator
must be nonzero.
[Puzzle image](https://github.com/user-attachments/assets/deab9a05-f76b-483e-acbc-d96c4a52277b)

## Intuitive answer

There are four ways, such as −1, 4 and 11. With only positive numbers you find nothing within these bounds, so you
have to allow negative ones as well. eyemind tries all combinations within the limits and calculates with exact
fractions. So 4 really is four, and not 3.9999. Outside the limits there may be others.

## Historical background

In 2014, Andrew Bremner and Allan Macleod studied the equation with 4
replaced by an integer parameter. Clearing the denominators gives a cubic
that they transform into an elliptic curve. For 4, they identified the
generator *G* = (−4, 28) and used *9G* to obtain a positive solution.
Their 2025 corrigendum notes that this case inspired the fruit puzzle.
[Bremner and Macleod, An unusual cubic representation problem, §2](https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf#page=4) · [2025 corrigendum](https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_62_from26to27.pdf)

## What we tell eyemind

`fruit_values/3` uses `between/3` to enumerate the values in the
finite domain. Once it chooses `A` and `B`, it checks their order
and sum before considering any `C`. It then checks the order and
the other two sums. Multiplying both sides by the product of the
nonzero denominators lets the rule check the equation with exact integers.

## What eyemind concludes

```text
% Answer 1
fruit_values(-11, -4, 1).
fruit_values(-11, -9, 5).
fruit_values(-5, 9, 11).
fruit_values(-1, 4, 11).
```

The check report records each answer as a term.

```js
struct('$pl:answer', 1, [-11, -4, 1])
struct('$pl:answer', 1, [-11, -9, 5])
struct('$pl:answer', 1, [-5, 9, 11])
struct('$pl:answer', 1, [-1, 4, 11])
```

## What the proof establishes

The saved proof is **checked**. It establishes that every listed triple
satisfies the ordering, the bounds, and the exact equation, and that
the bounded search yields all four answers.

## Try it

```sh
node bin/eyemind.js examples/fruit-puzzle-pl.pl
node bin/eyemind.js --proof examples/fruit-puzzle-pl.pl
node bin/eyemind.js --check-proof examples/proof/fruit-puzzle-pl.jsonld examples/fruit-puzzle-pl.pl
```
