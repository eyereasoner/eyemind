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
