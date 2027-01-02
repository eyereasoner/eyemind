# Euler's totient and its sum in Logic Markdown

*Cross out what shares a divisor, count what is left, and add it up to 30.*

[totient-summatory-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/totient-summatory-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/totient-summatory-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/totient-summatory-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/totient-summatory-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=totient-summatory-md)

## The question

Euler's totient phi(N) counts the integers from 1 through N that share no
common factor with N. What are phi(36), phi(97) and phi(84), and what is
phi(1) + phi(2) + ... + phi(30)?

## Intuitive answer

They are 12, 96 and 24, and the sum is 278. Two numbers share nothing when they can be divided by the same number only
if that is 1. Go through the numbers below 36 and cross out every multiple of 2 and of 3. Twelve are left. For a prime
such as 97 there is nothing to cross out but the number itself.

## Historical background

Leonhard Euler introduced the totient in "Theoremata arithmetica nova methodo
demonstrata" (1763), and Carl Friedrich Gauss wrote it φ(n) in the
*Disquisitiones Arithmeticae* (1801). The name came later. Here the totient is found by
crossing out.
[Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## What we tell eyemind

The rule `crossed` finds what shares a divisor with the number. The rest is a subtraction.

```markdown
<!-- Euler's totient counts the numbers up to N that share no divisor with N. Shows `count` over what is crossed out,
     and a running sum over a range. -->

# How many numbers share nothing with 36?

Cross out every multiple of 2 and of 3, because these divide 36. **What is left?**

## Facts

Two digits make the numbers from 1 to 100.

- tens(0)
- tens(1)
- tens(2)
- tens(3)
- tens(4)
- tens(5)
- tens(6)
- tens(7)
- tens(8)
- tens(9)

- ones(1)
- ones(2)
- ones(3)
- ones(4)
- ones(5)
- ones(6)
- ones(7)
- ones(8)
- ones(9)
- ones(10)

The primes that we need.

- prime(2)
- prime(3)
- prime(5)
- prime(7)
- prime(11)
- prime(13)
- prime(17)
- prime(19)
- prime(23)
- prime(29)
- prime(97)

- asked(36)
- asked(97)
- asked(84)

## Rules

### number(?n) if

- tens(?a)
- ones(?b)
- ?n = 10 * ?a + ?b

### wanted(?n) if

- asked(?n)

### wanted(?n) if

- number(?n)
- ?n <= 30

### divides(?d, ?n) if

- number(?d)
- wanted(?n)
- mod(?n, ?d) = 0

Cross out the multiples of each prime that divides N.

### crossed(?n, ?k) if

- divides(?d, ?n)
- prime(?d)
- number(?k)
- ?k <= ?n
- mod(?k, ?d) = 0

### phi(?n, ?left) if

- wanted(?n)
- ?left = ?n - count(crossed(?n, ?k))

Add up the numbers left, from 1 to 30.

### upto(0, 0) if

- wanted(30)

### upto(?next, ?sum) if

- upto(?n, ?before)
- phi(?number, ?left)
- ?next = ?n + 1
- ?next <= 30
- ?number = ?next
- ?sum = ?before + ?left

### shown(?n, ?left) if

- asked(?n)
- phi(?n, ?left)

## Questions

- shown(?n, ?left)
- upto(30, ?sum)

## Checks

When K is left for N, so is N - K. So the numbers come in pairs, and there is an even number of them. At least 1 and N - 1 are left.

### shown(?n, ?left) only if

- asked(?n)
- mod(?left, 2) = 0
- ?left >= 2
- ?left < ?n

## Expectations

- [x] shown(36, 12)
- [x] shown(97, 96)
- [x] shown(84, 24)
- [x] upto(4, 6)
- [x] upto(30, 278)
- [ ] shown(30, 8)
```

## What eyemind concludes

```text
### shown(?n, ?left)

- shown(36, 12)
- shown(84, 24)
- shown(97, 96)

### upto(30, ?sum)

- upto(30, 278)
```

Twelve numbers share nothing with 36. For the prime 97 only 97 itself is crossed out. The first thirty totients add up to 278.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of crossed numbers is complete. The check uses that they come in pairs.

## Try it

```sh
node bin/eyemind.js examples/totient-summatory-md.md
node bin/eyemind.js --prove-and-check --to md examples/totient-summatory-md.md
```

Add `- asked(100)`. There are 40 numbers that share nothing with 100.
