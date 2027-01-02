<!-- Small calculations where programs easily differ: the quotient of a negative number, rounding a half, a greatest common
     divisor, and bits. Shows exact whole numbers and decimals, the constants pi and e, and recursion
     with a counter for the last two. -->

# What is -7 divided by 3?

Is it -2 or -3, and what is left? Both answers are right. They only round **in another direction**.

## Facts

This is one more than 2^53. An ordinary computer number skips it.

- large(-9007199254740993)

- divide(-7, 3)
- divide(7, 3)
- half(-2.5)
- pair(-42, 30)
- bits(13, 6)
- radius(3)

- rounds(20)

## Rules

### size(?n, ?size) if

- large(?n)
- ?size = abs(?n)

Toward zero, or down. Each has its own remainder.

### quotient(?a, ?b, "toward zero", ?q, ?rest) if

- divide(?a, ?b)
- ?a < 0
- ?rest = 0 - mod(0 - ?a, ?b)
- ?q = (?a - ?rest) / ?b

### quotient(?a, ?b, "toward zero", ?q, ?rest) if

- divide(?a, ?b)
- ?a >= 0
- ?rest = mod(?a, ?b)
- ?q = (?a - ?rest) / ?b

### quotient(?a, ?b, down, ?q, ?rest) if

- divide(?a, ?b)
- ?rest = mod(?a, ?b)
- ?q = (?a - ?rest) / ?b

A half goes to the even neighbor.

### rounded(?n, ?down, ?up, ?nearest) if

- half(?n)
- ?down = floor(?n)
- ?up = ceiling(?n)
- ?nearest = round(?n)

The divisor of Euclid.

### step(0, ?a, ?b, ?x, ?y) if

- pair(?a, ?b)
- ?x = abs(?a)
- ?y = abs(?b)

### step(?next, ?a, ?b, ?y, ?rest) if

- step(?n, ?a, ?b, ?x, ?y)
- rounds(?most)
- ?y > 0
- ?next = ?n + 1
- ?next <= ?most
- ?rest = mod(?x, ?y)

### gcd(?a, ?b, ?divisor) if

- step(?n, ?a, ?b, ?divisor, 0)

Look at the last bit of both numbers, and then halve them. Each bit is worth twice the one before.

### bit(0, ?a, ?b, ?a, ?b, 1, 0, 0) if

- bits(?a, ?b)

### bit(?next, ?a, ?b, ?halfX, ?halfY, ?double, ?newBoth, ?newAny) if

- bit(?n, ?a, ?b, ?x, ?y, ?worth, ?both, ?any)
- rounds(?most)
- ?x + ?y > 0
- ?next = ?n + 1
- ?next <= ?most
- ?p = mod(?x, 2)
- ?q = mod(?y, 2)
- ?halfX = (?x - ?p) / 2
- ?halfY = (?y - ?q) / 2
- ?double = 2 * ?worth
- ?newBoth = ?both + ?worth * ?p * ?q
- ?newAny = ?any + ?worth * max(?p, ?q)

In both, in at least one, and in exactly one.

### combined(?a, ?b, ?both, ?any, ?one) if

- bit(?n, ?a, ?b, 0, 0, ?worth, ?both, ?any)
- ?one = ?any - ?both

### shifted(?a, ?left, ?right) if

- bits(?a, ?b)
- ?left = ?a * 2 ^ 3
- ?right = floor(?a / 2 ^ 3)

### circle(?radius, ?around) if

- radius(?radius)
- ?around = round(2 * pi * ?radius * 1000000000) / 1000000000

## Questions

- size(?n, ?size)
- quotient(?a, ?b, ?way, ?q, ?rest)
- rounded(?n, ?down, ?up, ?nearest)
- gcd(?a, ?b, ?divisor)
- combined(?a, ?b, ?both, ?any, ?one)
- shifted(?a, ?left, ?right)
- circle(?radius, ?around)

## Checks

Quotient and remainder always make the number again.

### quotient(?a, ?b, ?way, ?q, ?rest) only if

- divide(?a, ?b)
- ?q * ?b + ?rest = ?a
- abs(?rest) < ?b

### gcd(?a, ?b, ?divisor) only if

- pair(?a, ?b)
- mod(?a, ?divisor) = 0
- mod(?b, ?divisor) = 0

Count every bit once in each number: that is the sum.

### combined(?a, ?b, ?both, ?any, ?one) only if

- bits(?a, ?b)
- ?both + ?any = ?a + ?b

### circle(?radius, ?around) only if

- radius(?radius)
- abs(?around / ?radius - 2 * pi) < 0.00000001

## Expectations

- [x] size(-9007199254740993, 9007199254740993)
- [x] quotient(-7, 3, "toward zero", -2, -1)
- [x] quotient(-7, 3, down, -3, 2)
- [x] quotient(7, 3, "toward zero", 2, 1)
- [x] quotient(7, 3, down, 2, 1)
- [ ] quotient(7, 3, "toward zero", 3, -2)
- [ ] quotient(-7, 3, "toward zero", -3, 2)
- [x] rounded(-2.5, -3, -2, -2)
- [x] gcd(-42, 30, 6)
- [x] combined(13, 6, 4, 15, 11)
- [x] shifted(13, 104, 1)
- [x] circle(3, 18.849555922)
