<!-- A partition writes a number as a sum where the order does not matter: 4 is 4, 3+1, 2+2, 2+1+1 and
     1+1+1+1. Shows a table that is filled row by row, with a counter for the rounds. -->

# In how many ways can you pay an amount?

You have coins of 1, 2, 3 and so on, as many as you like. In how many ways can you pay 4? In **five** ways.

## Facts

Without coins you can pay 0 in one way, and nothing else. This list says it for 0, 1, 2 and so on up to 16.

- without((1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
- largest(16)

- asked(12, 12)
- asked(15, 15)
- asked(16, 5)

## Rules

Take the coins of 1, 2, 3 and so on one after the other. For each coin, go through the amounts from 0 up.

There are the old ways, without the new coin. And there are the ways with it: pay that coin, and then the rest, which is an amount we just did.
For a coin of 3 that was three places ago, so keep the last three results in a queue.

### fill(0, 1, ?old, (0), (0), ()) if

- without(?old)

### fill(?next, ?coin, ?old, (...?queue, ?ways), ?zeros, (...?new, ?ways)) if

- fill(?round, ?coin, (?a, ...?old), (?b, ...?queue), ?zeros, ?new)
- ?next = ?round + 1
- ?next <= 300
- ?ways = ?a + ?b

All amounts are done: take the next coin. Its queue is one place longer.

### fill(?next, ?more, ?new, (0, ...?zeros), (0, ...?zeros), ()) if

- fill(?round, ?coin, (), ?queue, ?zeros, ?new)
- largest(?most)
- ?next = ?round + 1
- ?next <= 300
- ?more = ?coin + 1
- ?more <= ?most

The place in the list is the amount.

### ways(?amount, ?coin, ?ways) if

- fill(?round, ?coin, (?a, ...?old), (?b, ...?queue), ?zeros, ?new)
- ?amount = length(?new)
- ?ways = ?a + ?b

### shown(?amount, ?coin, ?ways) if

- asked(?amount, ?coin)
- ways(?amount, ?coin, ?ways)

### small(?n, ?ways) if

- ways(?n, ?n, ?ways)
- ?n <= 8

### together(?sum) if

- ?sum = sum(?ways for small(?n, ?ways))

## Questions

- shown(?amount, ?coin, ?ways)
- together(?sum)

## Checks

With coins of 1 and 2 only, you just choose how many twos: from none to half the amount.

### ways(?amount, 2, ?ways) only if

- largest(?most)
- ?amount <= ?most
- 2 * ?ways = ?amount + 2 - mod(?amount, 2)

Nobody asks for coins larger than the amount.

### shown(?amount, ?coin, ?ways) only if

- asked(?amount, ?coin)
- ?coin <= ?amount

## Expectations

- [x] ways(4, 4, 5)
- [x] shown(12, 12, 77)
- [x] shown(15, 15, 176)
- [x] shown(16, 5, 101)
- [x] together(66)
