# Integer partitions in Logic Markdown

*Write 12 as a sum in 77 ways, and 15 in 176, without listing any of them.*

[integer-partitions-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/integer-partitions-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/integer-partitions-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/integer-partitions-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/integer-partitions-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=integer-partitions-md)

## The question

A partition of N writes it as an unordered sum of positive integers: the
partitions of 4 are 4, 3+1, 2+2, 2+1+1 and 1+1+1+1. How many partitions do
12 and 15 have, how many partitions of 16 use parts of at most 5, and what
do the counts for 1 through 8 add up to?

## Intuitive answer

For 12 there are 77 and for 15 there are 176. With parts of at most 5, 16 can be split in 101 ways, and the first
eight counts add up to 66. Think of stacks of coins. Either you use the largest coin at least once, or you do not use
it at all. Both are smaller questions of the same kind. Each is answered once and remembered.

## Historical background

Leonhard Euler founded the study of partitions with generating functions,
set out in chapter 16 of his *Introductio in analysin infinitorum* (1748).
G. H. Hardy and Srinivasa Ramanujan gave an asymptotic formula for p(n) in
"Asymptotic Formulae in Combinatory Analysis", *Proceedings of the London
Mathematical Society* (1918). This example uses the elementary recurrence on
the largest allowed part instead, and counts exactly.
[Partition function](https://en.wikipedia.org/wiki/Partition_function_(number_theory))

## What we tell eyemind

The rule adds two numbers: the ways without the new coin, and the ways that use it at least once. No way is ever written down.

```markdown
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
```

## What eyemind concludes

```text
### shown(?amount, ?coin, ?ways)

- shown(12, 12, 77)
- shown(15, 15, 176)
- shown(16, 5, 101)

### together(?sum)

- together(66)
```

You can pay 12 in 77 ways and 15 in 176 ways. With coins of at most 5 there are 101 ways to pay 16.

## What the proof establishes

The verdict is **checked**. The checker repeats each addition. The check looks at coins of 1 and 2, where you can count the ways by heart.

## Try it

```sh
node bin/eyemind.js examples/integer-partitions-md.md
node bin/eyemind.js --prove-and-check --to md examples/integer-partitions-md.md
```

Add `- asked(16, 16)`. There are 231 ways.
