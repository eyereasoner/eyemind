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
