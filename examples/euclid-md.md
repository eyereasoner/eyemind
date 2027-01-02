<!-- Euclid's algorithm finds the greatest common divisor of two numbers: replace them by the
     second one and the remainder, until the remainder is 0. Shows recursion with a counter and
     `mod`. After Euclid's Elements, Book VII, Propositions 1 and 2. -->

# What is the largest tile that fits?

A floor of 1071 by 462 must get square tiles, all of one size, without cutting any. How large can they be?

## Facts

- pair(1071, 462)
- pair(35, 64)
- pair(84, 126)

- rounds(100)

## Rules

### divide(?a, ?b, 0, ?a, ?b) if

- pair(?a, ?b)

What is left over becomes the new divisor.

### divide(?a, ?b, ?next, ?y, ?rest) if

- divide(?a, ?b, ?round, ?x, ?y)
- rounds(?most)
- ?y > 0
- ?next = ?round + 1
- ?next <= ?most
- ?rest = mod(?x, ?y)

### gcd(?a, ?b, ?divisor) if

- divide(?a, ?b, ?round, ?divisor, 0)

### coprime(?a, ?b) if

- gcd(?a, ?b, 1)

The least common multiple, and the fraction in its simplest form.

### multiple(?a, ?b, ?least) if

- gcd(?a, ?b, ?divisor)
- ?least = ?a * ?b / ?divisor

### simplest(?a, ?b, ?top, ?bottom) if

- gcd(?a, ?b, ?divisor)
- ?top = ?a / ?divisor
- ?bottom = ?b / ?divisor

## Questions

- gcd(?a, ?b, ?divisor)
- coprime(?a, ?b)
- multiple(?a, ?b, ?least)
- simplest(?a, ?b, ?top, ?bottom)

## Checks

It divides both numbers.

### gcd(?a, ?b, ?divisor) only if

- pair(?a, ?b)
- mod(?a, ?divisor) = 0
- mod(?b, ?divisor) = 0

Both numbers fit into the multiple.

### multiple(?a, ?b, ?least) only if

- pair(?a, ?b)
- mod(?least, ?a) = 0
- mod(?least, ?b) = 0

Two fractions are equal when their cross products are, and the smaller form has whole numbers.

### simplest(?a, ?b, ?top, ?bottom) only if

- pair(?a, ?b)
- ?a * ?bottom = ?b * ?top
- mod(?top, 1) = 0

## Expectations

- [x] gcd(1071, 462, 21)
- [x] coprime(35, 64)
- [ ] coprime(84, 126)
- [x] multiple(1071, 462, 23562)
- [x] simplest(84, 126, 2, 3)
