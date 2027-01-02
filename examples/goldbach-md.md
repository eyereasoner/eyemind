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
