# Modular exponentiation by repeated squaring in Logic Markdown

*Find the remainder of a power with thousands of digits in a few small steps.*

[modular-exponentiation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/modular-exponentiation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/modular-exponentiation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/modular-exponentiation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/modular-exponentiation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=modular-exponentiation-md)

## The question

What are 7^560 mod 561, 2^1000 mod 1009 and
12345678901234567890^12345 mod 1000000007? And since 561 = 3 × 11 × 17,
what does the first say about Fermat's test for primes?

## Intuitive answer

They are 1, 942 and 418431219, and the first shows that 561 can pass for a prime. Multiplying hundreds of times is not
needed. Square, square again, and each step doubles the power. All you keep is the remainder, so the numbers stay
small. A prime always gives 1 in Fermat's test. But 561 = 3 × 11 × 17 gives 1 too, like somebody with a forged
passport.

## Historical background

Pierre de Fermat stated in a letter to Frénicle de Bessy in 1640 that
a^(p−1) − 1 is divisible by a prime p when p does not divide a. The converse
fails: Robert Carmichael published 561 as a composite number with
a^560 ≡ 1 (mod 561) for every a coprime to it, in "Note on a new number
theory function" (*Bulletin of the American Mathematical Society*, 1910).
The first query shows the property for base 7.
[Fermat's little theorem](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem) · [Carmichael number](https://en.wikipedia.org/wiki/Carmichael_number)

## What we tell eyemind

Every round halves the exponent. So 12345 takes 14 rounds, and no number ever gets much longer than the divisor squared.

```markdown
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
```

## What eyemind concludes

```text
### remainder(?base, ?power, ?by, ?result)

- remainder(2, 1000, 1009, 942)
- remainder(7, 560, 561, 1)
- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### passes(?by)

- passes(561)
```

The remainders are 1, 942 and 418431219. The number 561 passes the test of Fermat for 7, and yet it is 3 * 11 * 17.

## What the proof establishes

The verdict is **checked**. The checker repeats each round. For the first two tasks the check writes out the whole power, of up to 474 digits, and divides once.

## Try it

```sh
node bin/eyemind.js examples/modular-exponentiation-md.md
node bin/eyemind.js --prove-and-check --to md examples/modular-exponentiation-md.md
```

Add `- task(7, 560, 563)`. The number 563 is prime, but the exponent is not one less, so the remainder need not be 1.
