<!-- Three whole numbers and their squares. Shows the smallest useful rule: one fact in, one calculation, one conclusion out. -->

# What is the square of -3?

Minus times minus is **plus**. So it is not -9.

## Facts

- number(-3)
- number(0)
- number(4)

## Rules

### square(?y, ?x) if

- number(?x)
- ?y = ?x * ?x

## Questions

- square(?y, ?x)

## Checks

A square is never below zero, and the opposite number has the same square.

### square(?y, ?x) only if

- ?y >= 0
- ?y = (0 - ?x) * (0 - ?x)

## Expectations

- [x] square(9, -3)
- [x] square(0, 0)
- [x] square(16, 4)
- [ ] square(-9, -3)
