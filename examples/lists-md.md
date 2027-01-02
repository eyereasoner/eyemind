<!-- Three everyday jobs with lists. Shows how `...` takes a list apart and puts one together, with a counter for the items that
     are done. -->

# What can you do with the first item and the rest?

Everything. A list is **a first item and the rest**, and the rest is a list too.

## Facts

- letters((a, b), (c, d))
- numbers((1, 2, 3, 4))

## Rules

Join: put both between the same brackets.

### joined((...?first, ...?second)) if

- letters(?first, ?second)

Square and add up: take one item at a time. Keep what is left, the squares so far and the sum so far.

### work(0, ?numbers, (), 0) if

- numbers(?numbers)

### work(?next, ?rest, (...?squares, ?square), ?total) if

- work(?n, (?first, ...?rest), ?squares, ?sum)
- ?next = ?n + 1
- ?next <= 100
- ?square = ?first * ?first
- ?total = ?sum + ?first

When nothing is left, we are done.

### squared(?squares) if

- work(?n, (), ?squares, ?sum)

### added(?sum) if

- work(?n, (), ?squares, ?sum)

## Questions

- joined(?list)
- squared(?list)
- added(?sum)

## Checks

There are as many squares as numbers.

### squared(?list) only if

- numbers(?numbers)
- length(?list) = length(?numbers)

From 1 to 4, the sum is half of 4 times 5.

### added(?sum) only if

- 2 * ?sum = 4 * 5

## Expectations

- [x] joined((a, b, c, d))
- [x] squared((1, 4, 9, 16))
- [x] added(10)
