# Euclid's algorithm in Logic Markdown

*Divide and keep the remainder until nothing is left: that gives the greatest common divisor.*

[euclid-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=euclid-md)

## The question

What is the greatest common divisor of two numbers, and what does it say about their least common multiple and their simplest fraction?

## Intuitive answer

Of 1071 and 462 it is 21. Think of a floor that you want to cover with square tiles. Put in the largest squares that fit, and do the same with the strip
that is left, until nothing remains. The last square fits everywhere. The numbers 35 and 64 have only 1 in common, and 84/126 is simply 2/3.

## Historical background

Book VII of Euclid's Elements, from about 300 BC, finds the greatest common
measure of two numbers by repeatedly subtracting the smaller from the
larger, then continuing with the remainder, until a remainder measures the
number before it (Proposition 2). Proposition 1 shows that when the process
ends at the unit, the numbers are prime to one another. Taking a remainder
does a whole run of those subtractions at once, which is the step the rules
recurse on.
[Euclid's Elements, Book VII, Proposition 2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## What we tell eyemind

One rule does the dividing. It stops by itself when nothing is left, and the counter says so beforehand: a hundred rounds at most, far more than these numbers need.

```markdown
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
```

## What eyemind concludes

```text
### gcd(?a, ?b, ?divisor)

- gcd(35, 64, 1)
- gcd(84, 126, 42)
- gcd(1071, 462, 21)

### coprime(?a, ?b)

- coprime(35, 64)

### multiple(?a, ?b, ?least)

- multiple(35, 64, 2240)
- multiple(84, 126, 252)
- multiple(1071, 462, 23562)

### simplest(?a, ?b, ?top, ?bottom)

- simplest(35, 64, 35, 64)
- simplest(84, 126, 2, 3)
- simplest(1071, 462, 51, 22)
```

The largest tile measures 21. The numbers 35 and 64 have only 1 in common.

## What the proof establishes

The verdict is **checked**. The checker repeats each division. The checks show that the results divide both numbers. That no larger one does follows from the method.

## Try it

```sh
node bin/eyemind.js examples/euclid-md.md
node bin/eyemind.js --prove-and-check --to md examples/euclid-md.md
```

Add `- pair(123456, 7890)`. The largest tile for that floor measures 6.
