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
