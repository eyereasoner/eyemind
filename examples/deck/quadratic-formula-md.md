# Quadratic formula in Logic Markdown

*Solve two quadratic equations and put the solutions back.*

[quadratic-formula-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/quadratic-formula-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quadratic-formula-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quadratic-formula-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quadratic-formula-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quadratic-formula-md)

## The question

What are the real roots of x² − 5x + 6 = 0 and 2x² − 4x − 6 = 0, by the
quadratic formula x = (−B ± √(B² − 4AC)) / 2A?

## Intuitive answer

For the first 2 and 3, and for the second 3 and −1. The curve of such an equation is a bowl, and its two sides are
mirror images. So start in the middle, at −B/2A, and go equally far left and right. How far is what the square root
says. Put each root back into the equation, and it gives 0.

## Historical background

Brahmagupta stated a rule for a root of a quadratic equation in words in his
*Brāhmasphuṭasiddhānta* (628). Muhammad ibn Mūsā al-Khwārizmī solved the
standard forms geometrically in his *Al-kitāb al-mukhtaṣar fī ḥisāb al-jabr
wa'l-muqābala* (about 820). Here the formula is spelled out step by step, one
rule for each part, and only a nonnegative discriminant gives roots.
[Quadratic formula](https://en.wikipedia.org/wiki/Quadratic_formula)

## What we tell eyemind

The formula has a plus and a minus, so there are two rules. Both need a discriminant that is not negative.

```markdown
<!-- The quadratic formula finds where a*x^2 + b*x + c is zero. Shows a square root, two rules for the two
     solutions, and a check that puts them back into the equation. -->

# For which x is it zero?

Solve x² - 5x + 6 = 0 and 2x² - 4x - 6 = 0.

## Facts

- equation(first, 1, -5, 6)
- equation(second, 2, -4, -6)

## Rules

This number tells how many solutions there are.

### discriminant(?name, ?d) if

- equation(?name, ?a, ?b, ?c)
- ?d = ?b ^ 2 - 4 * ?a * ?c

### solution(?name, ?x) if

- discriminant(?name, ?d)
- equation(?name, ?a, ?b, ?c)
- ?d >= 0
- ?x = round(1000000000000 * (sqrt(?d) - ?b) / (2 * ?a)) / 1000000000000

### solution(?name, ?x) if

- discriminant(?name, ?d)
- equation(?name, ?a, ?b, ?c)
- ?d >= 0
- ?x = round(1000000000000 * (0 - sqrt(?d) - ?b) / (2 * ?a)) / 1000000000000

## Questions

- discriminant(?name, ?d)
- solution(?name, ?x)

## Checks

Put each solution back.

### solution(?name, ?x) only if

- equation(?name, ?a, ?b, ?c)
- abs(?a * ?x ^ 2 + ?b * ?x + ?c) < 0.000000001

## Expectations

- [x] discriminant(first, 1)
- [x] discriminant(second, 64)
- [x] solution(first, 2)
- [x] solution(first, 3)
- [x] solution(second, -1)
- [x] solution(second, 3)
```

## What eyemind concludes

```text
### discriminant(?name, ?d)

- discriminant(first, 1)
- discriminant(second, 64)

### solution(?name, ?x)

- solution(first, 2)
- solution(first, 3)
- solution(second, -1)
- solution(second, 3)
```

The first equation has the solutions 2 and 3, the second one -1 and 3.

## What the proof establishes

The verdict is **checked**. The check does not use the formula. It puts each number into the equation and finds zero.

## Try it

```sh
node bin/eyemind.js examples/quadratic-formula-md.md
node bin/eyemind.js --prove-and-check --to md examples/quadratic-formula-md.md
```

Add `- equation(third, 1, 0, 1)`. No number has a square of -1, so it has no answer here.
