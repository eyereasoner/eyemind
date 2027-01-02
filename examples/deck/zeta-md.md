# The zeta function in Logic Markdown

*One series gives pi squared over six, minus one twelfth, and a famous zero.*

[zeta-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/zeta-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/zeta-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/zeta-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/zeta-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=zeta-md)

## The question

The Riemann zeta function is ζ(s) = 1 + 1/2ˢ + 1/3ˢ + …, a series that
converges for real part greater than 1, continued to the whole complex plane.
The Riemann hypothesis says that every zero in the strip between real parts
0 and 1, the nontrivial zeros, has real part ½.

What can one short series tell us about ζ, at whole numbers and at the height of its first nontrivial zero?

## Intuitive answer

It tells ζ(2) = π²/6 and ζ(−1) = −1/12 to many digits, and it finds the zero to within a tiny error. You add 24 terms with
clever weights, and the rest no longer matters. At one height on the critical line the result is smaller than a
ten millionth. That points to a zero but does not prove it.

## Historical background

Euler studied reciprocal power sums, including the result ζ(2) = π²/6.
Riemann's 1859 memoir extended the analysis to complex arguments and linked
the zeros to the distribution of primes. This page compares its sums with Euler's
results, and uses Peter Borwein's numerical series for
evaluating the function at complex points.
[Riemann's manuscript](https://www.claymath.org/collections/riemanns-1859-manuscript/) · [Borwein, An Efficient Algorithm for the Riemann Zeta Function](https://www.cecm.sfu.ca/~pborwein/PAPERS/papers.html#2000)

## What we tell eyemind

Each term of the series is an arrow with a length and a direction. At a zero, the 24 arrows lead back to where they began.

```markdown
<!-- The Riemann zeta function at five points, from one series with 24 terms. Shows sums of sines and cosines, complex numbers as two
     numbers, and results that are compared with known values. -->

# What is 1 + 1/4 + 1/9 + 1/16 and so on?

It is pi squared divided by 6, as Leonhard Euler found. The same function has **zeros** that nobody fully understands.

## Facts

A name, and the point s: its real part and its height.

- point("s = 2", 2, 0)
- point("s = -1", -1, 0)
- point("s = -2", -2, 0)
- point("first zero", 0.5, 14.134725141734693)
- point("not a zero", 0.5, 10)

- terms(24)

Here we compare with a power of pi.

- even("s = 2", 2)

## Rules

Borwein's trick: the series 1 - 1/2 + 1/3 - ... swings up and down, and with the right weights a few dozen terms are enough. The weights
come from whole numbers, added up one by one.

### weights(0, 1, 1) if

- terms(?most)

### weights(?next, ?larger, ?total) if

- weights(?n, ?term, ?sum)
- terms(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?larger = ?term * 4 * (?most + ?n) * (?most - ?n) / ((2 * ?n + 1) * (2 * ?n + 2))
- ?total = ?sum + ?larger

### weight(?n, ?weight) if

- weights(?n, ?term, ?sum)
- terms(?most)
- ?n < ?most
- weights(?most, ?last, ?all)
- ?weight = (-1) ^ ?n * (?all - ?sum) / ?all

Term n is a little arrow. Its length depends on the real part of s, and its direction on the height.

### arrow(?name, ?n, ?east, ?north) if

- point(?name, ?real, ?height)
- weight(?n, ?weight)
- ?log = ln(?n + 1)
- ?length = ?weight * exp(0 - ?real * ?log)
- ?east = ?length * cos(?height * ?log)
- ?north = 0 - ?length * sin(?height * ?log)

Put all arrows behind each other.

### path(0, ?name, 0, 0) if

- point(?name, ?real, ?height)

### path(?next, ?name, ?x, ?y) if

- path(?n, ?name, ?a, ?b)
- arrow(?name, ?n, ?east, ?north)
- terms(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?x = ?a + ?east
- ?y = ?b + ?north

From the swinging series to zeta itself: divide by 1 - 2 ^ (1 - s).

### zeta(?name, ?x, ?y) if

- terms(?most)
- path(?most, ?name, ?a, ?b)
- point(?name, ?real, ?height)
- ?c = 1 - 2 ^ (1 - ?real) * cos(?height * ln(2))
- ?d = 2 ^ (1 - ?real) * sin(?height * ln(2))
- ?x = (?a * ?c + ?b * ?d) / (?c * ?c + ?d * ?d)
- ?y = (?b * ?c - ?a * ?d) / (?c * ?c + ?d * ?d)

### value(?name, ?x, ?y) if

- zeta(?name, ?a, ?b)
- ?x = round(1000000000 * ?a) / 1000000000
- ?y = round(1000000000 * ?b) / 1000000000

### zero(?name) if

- zeta(?name, ?a, ?b)
- sqrt(?a * ?a + ?b * ?b) < 0.0000001

Divide a power of pi by the value. Is it a whole number?

### whole(?name, ?number) if

- zeta(?name, ?a, ?b)
- even(?name, ?real)
- ?number = round(pi ^ ?real / ?a)
- abs(pi ^ ?real / ?a - ?number) < 0.000000001

## Questions

- value(?name, ?x, ?y)
- zero(?name)
- whole(?name, ?number)

## Checks

Without a height there is nothing to turn, so the second part is 0.

### value(?name, ?x, ?y) only if

- point(?name, ?real, ?height)
- abs(?y) <= abs(?height)

A zero of this kind is on the line with real part one half, or it is s = -2.

### zero(?name) only if

- point(?name, ?real, ?height)
- (?real - 0.5) * (?real + 2) = 0

## Expectations

- [x] value("s = -1", -0.083333333, 0)
- [x] value("s = 2", 1.644934067, 0)
- [x] zero("s = -2")
- [x] zero("first zero")
- [x] value("not a zero", 1.54489522, -0.115336465)
- [ ] zero("not a zero")
- [x] whole("s = 2", 6)
```

## What eyemind concludes

```text
### value(?name, ?x, ?y)

- value(first zero, 0, 0)
- value(not a zero, 1.54489522, -0.115336465)
- value(s = -1, -0.083333333, 0)
- value(s = -2, 0, 0)
- value(s = 2, 1.644934067, 0)

### zero(?name)

- zero(first zero)
- zero(s = -2)

### whole(?name, ?number)

- whole(s = 2, 6)
```

At 2 the value is pi squared over 6. At -1 it is -1/12, and at -2 it is 0. At the height of 14.1347 the value is less than a ten millionth.

## What the proof establishes

The verdict is **checked**. The checker repeats the sums with floats, which are rounded. So this points to a zero, but it does not prove it.

## Try it

```sh
node bin/eyemind.js examples/zeta-md.md
node bin/eyemind.js --prove-and-check --to md examples/zeta-md.md
```

Add `- point("s = 4", 4, 0)` and `- even("s = 4", 4)`. The whole number is 90. With 6 it is 945.
