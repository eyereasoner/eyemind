<!-- The Fibonacci numbers start with 0 and 1, and each next one is the sum of the two before
     it. Shows a rule that builds on its own results and counts its rounds up to a limit,
     with whole numbers of any length. -->

# How fast do the numbers of Fibonacci grow?

Start with 0 and 1. Add the last two numbers, again and again.

## Facts

Keep two neighbors at a time: the number at a place, and the one after it.

- neighbors(0, 0, 1)
- last(301)

- asked(10)
- asked(100)
- asked(300)

## Rules

Move up one place. The old second number becomes the first, and their sum comes after it.

### neighbors(?next, ?b, ?sum) if

- neighbors(?n, ?a, ?b)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?a + ?b

### fibonacci(?n, ?number) if

- asked(?n)
- neighbors(?n, ?number, ?after)

Cassini found that the product of the two numbers around a place differs by 1 from its square.

### cassini(?n, ?difference) if

- asked(?n)
- neighbors(?before, ?a, ?b)
- ?before = ?n - 1
- neighbors(?n, ?b, ?c)
- ?difference = ?c * ?a - ?b * ?b

## Questions

- fibonacci(?n, ?number)
- cassini(?n, ?difference)

## Checks

At an even place the difference of Cassini is 1, and at an odd place it is -1.

### cassini(?n, ?difference) only if

- asked(?n)
- ?difference = 1 - 2 * mod(?n, 2)

Two neighbors also keep a rule of their own: take the square of the larger, and subtract their product and the square of the smaller.

### neighbors(?n, ?a, ?b) only if

- last(?last)
- ?n <= ?last
- ?b * ?b - ?a * ?b - ?a * ?a = 1 - 2 * mod(?n, 2)

## Expectations

- [x] fibonacci(10, 55)
- [x] fibonacci(100, 354224848179261915075)
- [ ] fibonacci(0, 0)
- [x] cassini(300, 1)
