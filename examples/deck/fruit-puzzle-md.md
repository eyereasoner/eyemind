# The three-fruit puzzle in Logic Markdown

*Look through all whole numbers from -22 to 22 and find four triples with exact arithmetic.*

[fruit-puzzle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/fruit-puzzle-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fruit-puzzle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fruit-puzzle-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fruit-puzzle-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fruit-puzzle-md)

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

The rule `pair` keeps only the combinations that are allowed, so few are left for the equation. The check uses another form of the
same equation, so a slip in one of the two shows.

```markdown
<!-- Find whole numbers for the apple, the banana and the pineapple so that
     a/(b + c) + b/(a + c) + c/(a + b) = 4, with every value and every pair sum from -22 to 22.
     Shows a search over a small range and an equation without fractions. Andrew Bremner and
     Allan Macleod studied the equation in "An unusual cubic representation problem" (2014):
     https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf -->

# Which fruit has which value?

Divide each fruit by the sum of the other two, and add the three results. You must get **exactly 4**.

## Facts

Two digits make all numbers from -22 to 22: five steps of nine, and nine steps of one.

- nines(0)
- nines(1)
- nines(2)
- nines(3)
- nines(4)

- ones(0)
- ones(1)
- ones(2)
- ones(3)
- ones(4)
- ones(5)
- ones(6)
- ones(7)
- ones(8)

## Rules

### value(?n) if

- nines(?a)
- ones(?b)
- ?n = ?a * 9 + ?b - 22

Two fruits form a pair when their sum stays in the range and is not zero, as we divide by it.
We put them in order, so that each solution comes only once.

### pair(?a, ?b) if

- value(?a)
- value(?b)
- ?a <= ?b
- ?a + ?b >= -22
- ?a + ?b <= 22
- ?a + ?b != 0

Multiply both sides by the three sums, and the fractions are gone.

### fruit(?a, ?b, ?c) if

- pair(?a, ?b)
- pair(?b, ?c)
- pair(?a, ?c)
- ?a * (?a + ?c) * (?a + ?b) + ?b * (?b + ?c) * (?a + ?b) + ?c * (?b + ?c) * (?a + ?c) = 4 * (?b + ?c) * (?a + ?c) * (?a + ?b)

## Questions

- fruit(?apple, ?banana, ?pineapple)

## Checks

Add 1 to each of the three fractions. Each becomes the sum of all fruit divided by a pair sum, and
together they make 7 instead of 4. The order and the range must be right as well.

### fruit(?a, ?b, ?c) only if

- value(?a)
- ?a <= ?b
- ?b <= ?c
- ?a + ?b >= -22
- ?b + ?c <= 22
- (?b + ?c) * (?a + ?c) * (?a + ?b) != 0
- (?a + ?b + ?c) * ((?b + ?c) * (?a + ?c) + (?b + ?c) * (?a + ?b) + (?a + ?c) * (?a + ?b)) = 7 * (?b + ?c) * (?a + ?c) * (?a + ?b)

## Expectations

- [x] fruit(-1, 4, 11)
- [ ] fruit(1, 4, 11)
```

## What eyemind concludes

```text
### fruit(?apple, ?banana, ?pineapple)

- fruit(-11, -9, 5)
- fruit(-11, -4, 1)
- fruit(-5, 9, 11)
- fruit(-1, 4, 11)
```

There are four solutions within these bounds, and each of them has a negative number.

## What the proof establishes

The verdict is **checked**. Every triple meets the equation exactly, and the complete list of pairs leaves no fifth one. It says nothing about numbers outside the bounds.

## Try it

```sh
node bin/eyemind.js examples/fruit-puzzle-md.md
node bin/eyemind.js --prove-and-check --to md examples/fruit-puzzle-md.md
```

Ask for `fruit(?apple, ?banana, 5)`. One triple remains, with -11 and -9.
