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
