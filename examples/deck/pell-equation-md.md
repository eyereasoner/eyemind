# Pell solutions beyond machine-sized integers in Logic Markdown

*One step turns each solution of x² - 2y² = 1 into the next, up to numbers of 38 digits.*

[pell-equation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pell-equation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pell-equation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pell-equation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pell-equation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pell-equation-md)

## The question

**Pell's equation** asks for whole numbers x and y with

**x² − 2y² = 1**.

(3, 2) is a solution, since 9 − 8 = 1. There are infinitely many more, and
they grow quickly. Starting from (1, 0), each *step* turns a solution into
the next one with a fixed recipe.

**What are the solutions at steps 0, 1, 5, 8 and 50, and does each one
really satisfy the equation?** At step 50 the numbers have 38 digits.

## Intuitive answer

They are (1, 0), (3, 2), (3363, 2378), (665857, 470832) and a pair of 38 digits, and each fits exactly. The recipe is
such that whoever puts in a good pair gets a good pair back. So starting from one solution you get as many as you
like. With rounded numbers you would soon be wrong, but these are whole.

## Historical background

The equation now called Pell's equation has a history that includes Indian
methods for quadratic indeterminate equations, from Brahmagupta's composition
rule to later cyclic methods. Fermat posed related problems to European
mathematicians in the seventeenth century. The example uses composition in the
simple case x² − 2y² = 1 to generate one solution from another.
[University of St Andrews, Pell's equation](https://mathshistory.st-andrews.ac.uk/HistTopics/Pell/)

## What we tell eyemind

One rule makes a solution out of the one before. The check does not trust it, and puts all 51 pairs back into the equation.

```markdown
<!-- Pell's equation x * x - 2 * y * y = 1 asks for whole numbers. From (1, 0) each step makes
     a new solution (3x + 4y, 2x + 3y). Shows recursion with a counter and whole numbers of
     any length, and a check that puts each solution back into the equation. -->

# Which squares are almost twice another square?

9 is one more than twice 4. Look for more pairs: **x² = 2y² + 1**.

## Facts

- solution(0, 1, 0)
- steps(50)

- asked(0)
- asked(1)
- asked(5)
- asked(8)
- asked(50)

## Rules

### solution(?next, ?newX, ?newY) if

- solution(?step, ?x, ?y)
- steps(?most)
- ?next = ?step + 1
- ?next <= ?most
- ?newX = 3 * ?x + 4 * ?y
- ?newY = 2 * ?x + 3 * ?y

### shown(?step, ?x, ?y) if

- asked(?step)
- solution(?step, ?x, ?y)

## Questions

- shown(?step, ?x, ?y)

## Checks

Put every solution back into the equation, also those that nobody asked for.

### solution(?step, ?x, ?y) only if

- steps(?most)
- ?x * ?x - 2 * ?y * ?y = 1
- ?step <= ?most

## Expectations

- [x] shown(1, 3, 2)
- [x] shown(5, 3363, 2378)
- [x] shown(50, 94741125149636933417873079920900017937, 66992092050551637663438906713182313772)
- [ ] shown(2, 17, 12)
```

## What eyemind concludes

```text
### shown(?step, ?x, ?y)

- shown(0, 1, 0)
- shown(1, 3, 2)
- shown(5, 3363, 2378)
- shown(8, 665857, 470832)
- shown(50, 94741125149636933417873079920900017937, 66992092050551637663438906713182313772)
```

At step 50 the numbers have 38 digits. Divide x by y and you have a good approximation of the square root of 2.

## What the proof establishes

The verdict is **checked**. The equation holds exactly for all 51 pairs. That there are no other solutions is not on this page.

## Try it

```sh
node bin/eyemind.js examples/pell-equation-md.md
node bin/eyemind.js --prove-and-check --to md examples/pell-equation-md.md
```

Change `+ 4 * ?y` to `+ 5 * ?y`. The check fails and shows a pair that does not fit.
