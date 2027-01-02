<!-- Bezout's identity: the greatest common divisor G of A and B is A * S + B * T for some whole
     numbers S and T. The extended algorithm of Euclid finds them along the way. Shows
     recursion that carries more values along, for seven pairs. -->

# Can you measure 6 liters with jugs of 48 and 18?

Pour full jugs in and out. Every amount you can get is a sum of multiples of both. **Which is the smallest?**

## Facts

- pair(common factor, 48, 18)
- pair(coprime, 101, 462)
- pair(zero left, 0, 5)
- pair(zero right, 5, 0)
- pair(larger, 270, 192)
- pair(negative, -27, 36)
- pair(large, 123456, 7890)

- rounds(100)

## Rules

Each line has a number R and says how to make it: R = A * S + B * T. Start with A and B themselves.

### lines(?name, 0, ?a, 1, 0, ?b, 0, 1) if

- pair(?name, ?a, ?b)

Take the second number away from the first as often as you can, and do the same with S and T.

### lines(?name, ?next, ?r, ?s, ?t, ?rest, ?newS, ?newT) if

- lines(?name, ?round, ?before, ?u, ?v, ?r, ?s, ?t)
- rounds(?most)
- ?r != 0
- ?next = ?round + 1
- ?next <= ?most
- ?rest = mod(?before, abs(?r))
- ?times = (?before - ?rest) / ?r
- ?newS = ?u - ?times * ?s
- ?newT = ?v - ?times * ?t

When nothing is left, the last number is the divisor. Turn the signs around if it is negative.

### identity(?name, ?divisor, ?s, ?t) if

- lines(?name, ?round, ?divisor, ?s, ?t, 0, ?newS, ?newT)
- ?divisor > 0

### identity(?name, ?divisor, ?minusS, ?minusT) if

- lines(?name, ?round, ?negative, ?s, ?t, 0, ?newS, ?newT)
- ?negative < 0
- ?divisor = 0 - ?negative
- ?minusS = 0 - ?s
- ?minusT = 0 - ?t

## Questions

- identity(?name, ?divisor, ?s, ?t)

## Checks

Put the numbers into the identity, and see that the divisor fits into both. Whoever divides both A and B
also divides A * S + B * T. So no common divisor is larger.

### identity(?name, ?divisor, ?s, ?t) only if

- pair(?name, ?a, ?b)
- ?a * ?s + ?b * ?t = ?divisor
- ?divisor > 0
- mod(?a, ?divisor) = 0
- mod(?b, ?divisor) = 0

## Expectations

- [x] identity(common factor, 6, -1, 3)
