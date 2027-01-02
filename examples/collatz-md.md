<!-- The Collatz sequence: halve an even number, replace an odd number by three times it plus
     one, and stop at 1. Shows recursion with a counter, `mod` for even and odd, and a
     list that grows at its end. Nobody knows whether every start reaches 1. -->

# Does every number come down to 1?

Is your number even? Halve it. Is it odd? Multiply it by three and add one. Go on until you reach 1.

## Facts

- tens(0)
- tens(1)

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

Nobody can say beforehand how long it takes. So give up after 25 steps.

- patience(25)

## Rules

### start(?n) if

- tens(?a)
- ones(?b)
- ?n = 10 * ?a + ?b

### path(?n, 0, ?n, (?n)) if

- start(?n)

An even number.

### path(?n, ?next, ?half, (...?seen, ?half)) if

- path(?n, ?step, ?value, ?seen)
- patience(?most)
- ?value > 1
- mod(?value, 2) = 0
- ?next = ?step + 1
- ?next <= ?most
- ?half = ?value / 2

An odd number.

### path(?n, ?next, ?more, (...?seen, ?more)) if

- path(?n, ?step, ?value, ?seen)
- patience(?most)
- ?value > 1
- mod(?value, 2) = 1
- ?next = ?step + 1
- ?next <= ?most
- ?more = 3 * ?value + 1

### arrives(?n, ?numbers) if

- path(?n, ?step, 1, ?numbers)

### arrived(?n) if

- arrives(?n, ?numbers)

### lost(?n) if

- start(?n)
- not arrived(?n)

### longest(?n, ?length) if

- arrives(?n, ?numbers)
- ?length = length(?numbers)
- ?length = max(?step + 1 for path(?any, ?step, ?value, ?seen))

## Questions

- arrives(?n, ?numbers)
- longest(?n, ?length)
- lost(?n)

## Checks

A path holds its start and its end, and never comes down to 0.

### arrives(?n, ?numbers) only if

- start(?n)
- ?n in ?numbers
- 1 in ?numbers
- 0 not in ?numbers

## Expectations

- [x] longest(18, 21)
- [x] longest(19, 21)
- [ ] longest(1, 21)
- [ ] longest(1, 1)
- [ ] lost(1)
