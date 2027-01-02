<!-- The remainder of a large power after division, by halving the exponent and keeping only
     remainders. Shows recursion with a running result and whole numbers that stay small. The first
     task shows a number that passes a test for primes and is none. -->

# What is the last part of an enormous power?

Nobody writes out 7 to the power 560. But we can know its remainder after division by 561.

## Facts

- task(7, 560, 561)
- task(2, 1000, 1009)
- task(12345678901234567890, 12345, 1000000007)

- rounds(100)

## Rules

### step(?base, ?power, ?by, 0, ?base, ?power, 1) if

- task(?base, ?power, ?by)

Halve the exponent and square the base. In an odd round, also multiply the result. Keep only remainders.

### step(?base, ?power, ?by, ?next, ?square, ?half, ?result) if

- step(?base, ?power, ?by, ?round, ?x, ?left, ?before)
- rounds(?most)
- ?left > 0
- ?next = ?round + 1
- ?next <= ?most
- ?half = (?left - mod(?left, 2)) / 2
- ?square = mod(?x * ?x, ?by)
- ?result = mod(?before * ?x ^ mod(?left, 2), ?by)

### remainder(?base, ?power, ?by, ?result) if

- step(?base, ?power, ?by, ?round, ?x, 0, ?result)

Fermat: for a prime the remainder would be 1. But 1 does not mean that the number is prime.

### passes(?by) if

- remainder(?base, ?power, ?by, 1)
- ?power = ?by - 1

For the check: write out powers up to 1000, divide once, and compare.

### clash(?base, ?power, ?by) if

- remainder(?base, ?power, ?by, ?result)
- ?power <= 1000
- ?result != mod(?base ^ ?power, ?by)

## Questions

- remainder(?base, ?power, ?by, ?result)
- passes(?by)

## Checks

The long way gives nothing else, and a remainder is smaller than the divisor.

### remainder(?base, ?power, ?by, ?result) only if

- task(?base, ?power, ?by)
- count(clash(?base, ?power, ?by)) = 0
- ?result >= 0
- ?result < ?by

### passes(?by) only if

- task(?base, ?power, ?by)
- ?by = 3 * 11 * 17

## Expectations

- [x] remainder(7, 560, 561, 1)
- [x] remainder(2, 1000, 1009, 942)
- [x] passes(561)
- [x] remainder(12345678901234567890, 12345, 1000000007, 418431219)
