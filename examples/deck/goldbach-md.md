# Goldbach in Logic Markdown

*Write each power of two up to 65,536 as the sum of two primes.*

[goldbach-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/goldbach-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/goldbach-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/goldbach-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/goldbach-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=goldbach-md)

## The question

A **prime** is a whole number greater than 1 that only 1 and itself divide:
2, 3, 5, 7, 11, …

Goldbach's conjecture says that **every even number greater than 2 is
the sum of two primes**, as in 8 = 3 + 5 and 16 = 3 + 13. It remains open.
This page tests it on every power of two from 4 = 2² to 2¹⁶ = 65,536.

**Does each of these 15 numbers split into two primes, and what is the split
whose smaller prime is as small as possible?**

## Intuitive answer

Yes, all 15 of them. Try the smallest prime, see whether what is left is prime too, and otherwise take the next one.
Often 3 works at once. For 65,536 you have to go on to 17. This shows it for these 15 numbers, and not for all
even numbers. Nobody has proved that yet.

## Historical background

In their 1742 correspondence, Goldbach and Euler discussed expressing integers
as sums of primes. Euler gave the even-number formulation used here. The
correspondence sometimes counted 1 as prime, and the modern statement uses
the convention that primes start at 2.
[Euler–Goldbach correspondence, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/788/)

## What we tell eyemind

Take away a small prime, and look whether the rest is a prime too. The rule `beaten` leaves only the smallest one that works.

```markdown
<!-- Powers of two as sums of two primes. Shows a counter that makes the numbers, primes as numbers without a divisor, and the
     smallest answer as the one that nothing beats. -->

# Is every power of two a sum of two primes?

8 is 3 + 5, and 16 is 3 + 13. Christian Goldbach thought that **every even number** above 2 can be written that way.

## Facts

- power(2, 4)

## Rules

The powers of two from 4 to 65,536.

### power(?next, ?double) if

- power(?n, ?number)
- ?next = ?n + 1
- ?next <= 16
- ?double = 2 * ?number

### number(2) if

- power(2, 4)

### number(?next) if

- number(?n)
- ?next = ?n + 1
- ?next <= 255

A number is composite when a smaller one divides it. Up to 255, it is enough to try up to 15.

### composite(?n) if

- number(?d)
- ?d <= 15
- number(?n)
- ?n >= ?d * ?d
- mod(?n, ?d) = 0

### prime(?n) if

- number(?n)
- not composite(?n)

Take a small prime. What is left can be large. It has no divisor if no prime up to 255 divides it, as 256 * 256 is 65,536.

### tried(?number, ?p, ?rest) if

- power(?n, ?number)
- prime(?p)
- ?p <= 19
- ?rest = ?number - ?p
- ?rest >= ?p

### divisible(?rest) if

- tried(?number, ?p, ?rest)
- prime(?d)
- ?d * ?d <= ?rest
- mod(?rest, ?d) = 0

### split(?number, ?p, ?rest) if

- tried(?number, ?p, ?rest)
- not divisible(?rest)

### beaten(?number, ?p) if

- split(?number, ?p, ?rest)
- split(?number, ?smaller, ?other)
- ?smaller < ?p

### goldbach(?number, ?p, ?rest) if

- split(?number, ?p, ?rest)
- not beaten(?number, ?p)

For the check, without using that the divisor is a prime.

### divides(?d, ?rest) if

- split(?number, ?p, ?rest)
- number(?d)
- ?d < ?rest
- mod(?rest, ?d) = 0

## Questions

- goldbach(?number, ?p, ?rest)

## Checks

Together they make the number, and no number from 2 to 255 divides the large one.

### goldbach(?number, ?p, ?rest) only if

- ?p + ?rest = ?number
- count(divides(?d, ?rest)) = 0

Every power has an answer.

### power(?n, ?number) only if

- goldbach(?number, ?p, ?rest)

## Expectations

- [x] goldbach(4, 2, 2)
- [x] goldbach(8, 3, 5)
- [x] goldbach(128, 19, 109)
- [x] goldbach(65536, 17, 65519)
- [ ] goldbach(16, 5, 11)
- [ ] prime(9)
```

## What eyemind concludes

```text
### goldbach(?number, ?p, ?rest)

- goldbach(4, 2, 2)
- goldbach(8, 3, 5)
- goldbach(16, 3, 13)
- goldbach(32, 3, 29)
- goldbach(64, 3, 61)
- goldbach(128, 19, 109)
- goldbach(256, 5, 251)
- goldbach(512, 3, 509)
- goldbach(1024, 3, 1021)
- goldbach(2048, 19, 2029)
- goldbach(4096, 3, 4093)
- goldbach(8192, 13, 8179)
- goldbach(16384, 3, 16381)
- goldbach(32768, 19, 32749)
- goldbach(65536, 17, 65519)
```

All fifteen powers have an answer, and often 3 is enough. For 128, 2,048 and 32,768 you have to go on to 19.

## What the proof establishes

The verdict is **checked**. The checker redoes each remainder. It proves the answers for these fifteen numbers, and not Goldbach's conjecture.

## Try it

```sh
node bin/eyemind.js examples/goldbach-md.md
node bin/eyemind.js --prove-and-check --to md examples/goldbach-md.md
```

Ask `split(1024, ?p, ?rest)`. There are three ways with a small prime of at most 19: 3 + 1021, 5 + 1019 and 11 + 1013.
