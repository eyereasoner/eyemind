# A greatest common divisor with coefficients in Logic Markdown

*The greatest common divisor of two numbers is always a sum of whole multiples of them.*

[gcd-bezout-identity-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/gcd-bezout-identity-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gcd-bezout-identity-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gcd-bezout-identity-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gcd-bezout-identity-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=gcd-bezout-identity-md)

## The question

The **greatest common divisor** (gcd) of two whole numbers is the largest
number that divides both: the gcd of 48 and 18 is 6. A classic fact,
**Bezout's identity**, says that the gcd can always be written as a
combination of the two numbers: for integers A and B there are whole
numbers S and T, possibly negative, with

**A × S + B × T = G = gcd(A, B)**.

For 48 and 18, one such *certificate* is G = 6, S = −1 and T = 3:
48 × (−1) + 18 × 3 = 6. Anyone can check it with a multiplication and an
addition.

**For seven pairs of numbers, can eyemind find G, S and T, and confirm
independently that each identity holds?**

## Intuitive answer

Yes, for all seven. Take 48 and 18, and keep taking the smaller from the larger: 48 − 18 − 18 is 12, and 18 − 12 is 6.
That 6 is the largest common divisor. You only ever subtracted 48s and 18s from each other, so 6 must be made of them:
three times 18, less 48. Remember the steps, and you have the certificate.

## Historical background

Euclid's algorithm finds a common measure by repeated remainder steps. Reading
those steps in reverse expresses the measure as a linear combination of the
original inputs. The identity bears Étienne Bézout's name and has an analogue
for polynomials, the setting of his eighteenth-century work on algebraic
equations.
[Euclid's Elements, Book VII, Proposition 2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html) · [Bézout's 1779 treatise](https://www.e-rara.ch/zut/content/titleinfo/1228071)

## What we tell eyemind

The rule is the algorithm of Euclid, and it carries `?s` and `?t` along. So for every remainder it knows how to make that number from A and B.

```markdown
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
```

## What eyemind concludes

```text
### identity(?name, ?divisor, ?s, ?t)

- identity(common factor, 6, -1, 3)
- identity(coprime, 1, 215, -47)
- identity(large, 6, -649, 10155)
- identity(larger, 6, 5, -7)
- identity(negative, 9, 1, 1)
- identity(zero left, 5, 0, 1)
- identity(zero right, 5, 1, 0)
```

Six is 48 * (-1) + 18 * 3: pour in three jugs of 18 and take out one of 48. Every pair has such a sum, also with a zero or a negative number.

## What the proof establishes

The verdict is **checked**. The check uses separate arithmetic. It shows that the divisor fits into both numbers and is a sum of multiples of them, so
nothing larger fits into both. That holds for these seven pairs. The page does not prove it for all numbers.

## Try it

```sh
node bin/eyemind.js examples/gcd-bezout-identity-md.md
node bin/eyemind.js --prove-and-check --to md examples/gcd-bezout-identity-md.md
```

Add `- pair(mine, 1071, 462)`. The divisor is 21, and the answer says how to make it.
