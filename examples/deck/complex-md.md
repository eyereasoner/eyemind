# Which number squares to minus one? in Logic Markdown

*Exact products give the square roots of minus one, and the polar form gives powers, an arcsine and an arccosine.*

[complex-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/complex-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/complex-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/complex-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/complex-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=complex-md)

## The question

No real number has a negative square. Which complex numbers do? And what is i to
the power i?

## Historical background

In 1545 Gerolamo Cardano met square roots of negative numbers while solving
cubic equations and called them as subtle as they are useless. Rafael Bombelli
worked out the rules for calculating with them. In 1748 Leonhard Euler published the formula that joins the
exponential function to the sine and the cosine. In 1799 Caspar Wessel described complex numbers
as points in a plane, where multiplying by i is a quarter turn. [Complex number](https://en.wikipedia.org/wiki/Complex_number) ·
Numbers with two whole parts, as in the first table, are called
[Gaussian integers](https://en.wikipedia.org/wiki/Gaussian_integer), after Gauss's
work of 1832.

## What we tell eyemind

The first half uses whole numbers. The rule for `product` multiplies two rows and
`times` looks up the name of the result. The second half works with
lengths and angles, as the [Notation3 example](https://eyereasoner.github.io/eyemind/examples/deck/complex-n3) does. There the
rules spell out each step as a triple. Here a formula such as
`?length ^ ?c * exp(0 - ?d * ?angle)` stays in one piece.

```markdown
<!-- Complex numbers as pairs of a real and an imaginary part. Exact products
     find square roots of -1. The polar form gives powers with any complex
     exponent, and an arcsine and arccosine beyond 1.
     See https://en.wikipedia.org/wiki/Complex_number -->

# Which number squares to minus one?

No real number does. A **complex number** has two parts, a real one and an
imaginary one. With a rule for multiplying them we get square roots of
minus 1, and with angles we even get i to the power i.

## Facts

These numbers have whole parts, so their products are exact.

### whole

| Number | Real | Imaginary |
| --- | ---: | ---: |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| i | 0 | 1 |
| minus 1 | -1 | 0 |
| minus i | 0 | -1 |
| 2 + i | 2 | 1 |
| minus 2 - i | -2 | -1 |
| 3 + 4i | 3 | 4 |
| minus 4 + 3i | -4 | 3 |

These have decimals, and calculations with them are rounded.

### decimal

| Number | Real | Imaginary |
| --- | ---: | ---: |
| half | 0.5 | 0 |
| e | 2.718281828459045 | 0 |
| pi times i | 0 | 3.141592653589793 |
| minus half pi | -1.5707963267948966 | 0 |

## Rules

### number(?x, ?a, ?b)

- whole(?x, ?a, ?b)

### number(?x, ?a, ?b)

- decimal(?x, ?a, ?b)

Multiply out the brackets. The product of the imaginary parts counts as
negative, because i times i is minus 1.

### product(?x, ?y, ?real, ?imaginary)

- whole(?x, ?a, ?b)
- whole(?y, ?c, ?d)
- ?real = ?a * ?c - ?b * ?d
- ?imaginary = ?a * ?d + ?b * ?c

### times(?x, ?y, ?result)

- product(?x, ?y, ?real, ?imaginary)
- whole(?result, ?real, ?imaginary)

### squareRoot(?root, ?of)

- times(?root, ?root, ?of)

In polar form a number has a length and an angle. Zero has no angle.

### polar(?x, ?length, ?angle)

- number(?x, ?a, ?b)
- ?length = sqrt(?a ^ 2 + ?b ^ 2)
- ?length > 0
- ?angle = atan2(?b, ?a)

The logarithm of a number is the logarithm of its length, plus i times its
angle. Multiply it by the exponent c + di and take the exponential.

### power(?x, ?y, ?real, ?imaginary)

- polar(?x, ?length, ?angle)
- number(?y, ?c, ?d)
- ?size = ?length ^ ?c * exp(0 - ?d * ?angle)
- ?turn = ?d * ln(?length) + ?c * ?angle
- ?real = ?size * cos(?turn)
- ?imaginary = ?size * sin(?turn)

Half the difference and half the sum of the distances to minus 1 and 1 give
the arcsine and the arccosine. The first lies between -1 and 1 and the second
is at least 1. The rule keeps rounding from crossing those limits.

### distances(?x, ?e, ?f)

- number(?x, ?a, ?b)
- ?left = sqrt((1 + ?a) ^ 2 + ?b ^ 2)
- ?right = sqrt((1 - ?a) ^ 2 + ?b ^ 2)
- ?e = max(-1, min(1, (?left - ?right) / 2))
- ?f = max(1, (?left + ?right) / 2)

### arcsine(?x, ?real, ?imaginary)

- distances(?x, ?e, ?f)
- ?real = asin(?e)
- ?imaginary = ln(?f + sqrt(?f ^ 2 - 1))

### arccosine(?x, ?real, ?imaginary)

- distances(?x, ?e, ?f)
- ?real = acos(?e)
- ?imaginary = 0 - ln(?f + sqrt(?f ^ 2 - 1))

Two rounded results agree when they differ by less than a billionth.

### isAbout(?x, ?y, ?z)

- power(?x, ?y, ?real, ?imaginary)
- number(?z, ?a, ?b)
- abs(?real - ?a) < 1e-9
- abs(?imaginary - ?b) < 1e-9

## Questions

- squareRoot(?root, minus 1)
- squareRoot(?root, 3 + 4i)
- times(i, ?x, ?turned)
- power(minus 1, half, ?real, ?imaginary)
- power(e, pi times i, ?real, ?imaginary)
- power(i, i, ?real, ?imaginary)
- power(e, minus half pi, ?real, ?imaginary)
- arcsine(2, ?real, ?imaginary)
- arccosine(2, ?real, ?imaginary)

## Expectations

- [x] squareRoot(i, minus 1)
- [x] squareRoot(minus i, minus 1)
- [x] times(i, 3 + 4i, minus 4 + 3i)
- [ ] squareRoot(1, minus 1)
- [x] isAbout(minus 1, half, i)
- [x] isAbout(e, pi times i, minus 1)
```

## What eyemind concludes

```text
### squareRoot(?root, minus 1)

| root |
| --- |
| i |
| minus i |

### squareRoot(?root, 3 + 4i)

| root |
| --- |
| 2 + i |
| minus 2 - i |

### times(i, ?x, ?turned)

| x | turned |
| --- | --- |
| 1 | i |
| 3 + 4i | minus 4 + 3i |
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |

### power(minus 1, half, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 6.123233995736766e-17 | 1.0 |

### power(e, pi times i, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| -1.0 | 1.2246467991473532e-16 |

### power(i, i, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.20787957635076193 | 0.0 |

### power(e, minus half pi, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.20787957635076193 | 0.0 |

### arcsine(2, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 1.5707963267948966 | 1.3169578969248166 |

### arccosine(2, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.0 | -1.3169578969248166 |
```

## What the proof establishes

The verdict is **checked**. Both i and minus i square to minus 1. These products are
exact, and the roots are found among the nine whole numbers of the table. Multiplying
by i four times leads from 1 to i, minus 1, minus i and back.

The powers are rounded to 64-bit floating point. The first has a real part of
6 × 10⁻¹⁷ and not 0, so the expectations ask for a difference below a billionth.
The power i to the i is the real number 0.2078…, the same as e to -π/2. The checker calculates every
step again. It establishes these rounded results.

## Try it

```sh
node bin/eyemind.js examples/complex-md.md
node bin/eyemind.js --explain examples/complex-md.md
node bin/eyemind.js --prove-and-check examples/complex-md.md
```

Add the row `| 1 + i | 1 | 1 |` and the row `| 2i | 0 | 2 |` to `whole`. Then ask
`squareRoot(?root, 2i)`. One root is in the table. Which row is needed for
the other?

Then remove the condition `?length > 0` and add the row `| 0 | 0 | 0 |`. The run
stops at the rule for `power`, because zero has no logarithm.
