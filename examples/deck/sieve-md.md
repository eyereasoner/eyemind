# The sieve of Eratosthenes in Logic Markdown

*Strike out every multiple of a smaller number, and the 25 primes up to 100 remain.*

[sieve-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/sieve-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sieve-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sieve-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sieve-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=sieve-md)

## The question

Write down the numbers from 2 to 100. Keep the first, strike out its
multiples, keep the next number still standing, strike out its multiples,
and repeat. Which numbers up to 100 are prime?

## Intuitive answer

There are 25 of them, from 2 to 97. Strike out every multiple of 2, then of 3, and so on. A number that is still
standing when its turn comes is no multiple of anything smaller, and that is just what a prime is.

## Historical background

Nicomachus of Gerasa's Introduction to Arithmetic, from about AD 100, Book
I, Chapter 13, gives the earliest surviving account of the method and says
that Eratosthenes named it a sieve: the odd numbers are set out in order and
the multiples of each one left standing are struck out. The example performs
the same striking out on a list, number by number.
[Nicomachus, Introduction to Arithmetic, Book I, Chapter 13](https://geometor.github.io/nicomachus/introductio_arithmetica/book_01/ch_13/)

## What we tell eyemind

The sieve itself is the rule `struck`. What it leaves is prime, and `list` puts the primes in one row.

```markdown
<!-- The sieve of Eratosthenes finds the primes up to 100: strike out every multiple of a smaller
     number, and keep what is left. Shows `mod` for multiples, `not` for what remains, and
     `list` to put the results in order. -->

# Which numbers up to 100 are prime?

A prime has no divisor but 1 and itself. Write down all numbers from 2 to 100 and strike out the multiples.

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

## Rules

### number(?n) if

- tens(?a)
- ones(?b)
- ?n = 10 * ?a + ?b
- ?n > 1

A number up to 100 that is no prime has a divisor of at most 10, as 11 * 11 is already too much.

### struck(?n) if

- number(?n)
- ones(?d)
- ?d > 1
- ?d < ?n
- mod(?n, ?d) = 0

### prime(?n) if

- number(?n)
- not struck(?n)

For the check below: all products up to 100.

### product(?n) if

- number(?a)
- number(?b)
- ?a <= ?b
- ?a * ?b <= 100
- ?n = ?a * ?b

### primes(?list) if

- ?list = list(?n for prime(?n))

### many(?count) if

- primes(?list)
- ?count = length(?list)

## Questions

- primes(?list)
- many(?count)

## Checks

Now multiply instead of divide. No two numbers make a prime.

### prime(?n) only if

- number(?n)
- not product(?n)

## Expectations

- [x] many(25)
- [x] prime(97)
- [ ] prime(91)
```

## What eyemind concludes

```text
### primes(?list)

- primes((2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97))

### many(?count)

- many(25)
```

There are 25 primes up to 100. The number 91 looks like one, but it is 7 * 13.

## What the proof establishes

The verdict is **checked**. A prime rests on absence: no divisor strikes it out. The checker confirms the complete list of struck numbers first.

## Try it

```sh
node bin/eyemind.js examples/sieve-md.md
node bin/eyemind.js --prove-and-check --to md examples/sieve-md.md
```

Ask `struck(91)` and choose `--explain`. The explanation shows the divisor.
