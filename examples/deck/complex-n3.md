# Powers of complex numbers in Notation3

*Powers, an arcsine and an arccosine of complex numbers through their polar form.*

[complex-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/complex-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/complex-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/complex-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/complex-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=complex-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/complex-md)

## The question

What is the square root of -1, and what is i to the power i? And which angle
has a sine of 2?

## Intuitive answer

The square root of −1 is i, and i to the power i is an ordinary number, about 0.2079. Think of arrows from the middle
of a page. To multiply two of them, multiply the lengths and add the angles. Then i is a quarter turn, and two of
these make the half turn that leads to −1. No real angle has a sine of 2, but a complex one does.

## Historical background

In 1545 Gerolamo Cardano met square roots of negative numbers while solving
cubic equations and called them as subtle as they are useless. Rafael Bombelli
worked out the rules for calculating with them. In 1748 Leonhard Euler
published the formula that joins the exponential function to the sine and the
cosine. The rules here use it for every power.
[Complex number](https://en.wikipedia.org/wiki/Complex_number)

## What we tell eyemind

A complex number is a pair such as `(0 1)` for i. The polar form gives its
length and its angle.

```n3
# The polar form has a length R and an angle Tp.
{
    (?X ?Y) complex:polar (?R ?Tp).
} <= {
    (?X 2) math:exponentiation ?Z1.
    (?Y 2) math:exponentiation ?Z2.
    (?Z1 ?Z2) math:sum ?Z3.
    (?Z3 0.5) math:exponentiation ?R.
    ?X math:absoluteValue ?Z4.
    (?Z4 ?R) math:quotient ?Z5.
    ?Z5 math:acos ?T.
    (?X ?Y ?T) complex:dial ?Tp.
}.
```

A power then needs the logarithm of the length. The rule finds it by running
`math:exponentiation` backward, from the base e and the length `?R` to the
exponent `?Z5`.

```n3
# Write the base as R e^(iT). Its logarithm is ln R + iT, so a power is an
# exponential of the exponent times that logarithm.
{
    ((?A ?B) (?C ?D)) complex:exponentiation (?E ?F).
} <= {
    (?A ?B) complex:polar (?R ?T).
    (?R ?C) math:exponentiation ?Z1.
    ?D math:negation ?Z2.
    (?Z2 ?T) math:product ?Z3.
    (2.718281828459045 ?Z3) math:exponentiation ?Z4.
    (2.718281828459045 ?Z5) math:exponentiation ?R.
    (?D ?Z5) math:product ?Z6.
    (?C ?T) math:product ?Z7.
    (?Z6 ?Z7) math:sum ?Z8.
    ?Z8 math:cos ?Z9.
    (?Z1 ?Z4 ?Z9) math:product ?E.
    ?Z8 math:sin ?Z10.
    (?Z1 ?Z4 ?Z10) math:product ?F.
}.
```

## What eyemind concludes

```n3
@prefix complex: <https://eyereasoner.github.io/eye/complex#> .
@prefix : <http://example.org/#> .

:test :is { ((-1 0) (0.5 0)) complex:exponentiation (0.00000000000000006123233995736766 1.0). ((2.718281828459045 0) (0 3.141592653589793)) complex:exponentiation (-1.0 0.00000000000000012246467991473532). ((0 1) (0 1)) complex:exponentiation (0.20787957635076193 0.0). ((2.718281828459045 0) (-1.57079632679 0)) complex:exponentiation (0.20787957635177984 0.0). (2 0) complex:asin (1.5707963267948966 1.3169578969248166). (2 0) complex:acos (0.0 -1.3169578969248166) } .
```

The corresponding claim in the check report is

```js
rdf(iri('http://example.org/#test'), iri('http://example.org/#is'), graph([rdf([[-1, 0], [literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0]], iri('https://eyereasoner.github.io/eye/complex#exponentiation'), [literal('0.00000000000000006123233995736766', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]), rdf([[literal('2.718281828459045', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0], [0, literal('3.141592653589793', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]], iri('https://eyereasoner.github.io/eye/complex#exponentiation'), [literal('-1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('0.00000000000000012246467991473532', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]), rdf([[0, 1], [0, 1]], iri('https://eyereasoner.github.io/eye/complex#exponentiation'), [literal('0.20787957635076193', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('0.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]), rdf([[literal('2.718281828459045', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0], [literal('-1.57079632679', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0]], iri('https://eyereasoner.github.io/eye/complex#exponentiation'), [literal('0.20787957635177984', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('0.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]), rdf([2, 0], iri('https://eyereasoner.github.io/eye/complex#asin'), [literal('1.5707963267948966', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('1.3169578969248166', datatype('http://www.w3.org/2001/XMLSchema#decimal'))]), rdf([2, 0], iri('https://eyereasoner.github.io/eye/complex#acos'), [literal('0.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), literal('-1.3169578969248166', datatype('http://www.w3.org/2001/XMLSchema#decimal'))])]))
```

The square root of -1 is i. Raising e to πi gives -1, which is Euler's identity.
The power i to the i is the real number 0.2078…, and so is e to -π/2. The
arcsine and the arccosine of 2 have an imaginary part, since no real angle has a
sine of 2.

## What the proof establishes

The verdict is **checked**. The checker calculates every step again. Sums,
products and whole powers are exact decimals, but roots, sines and cosines are
rounded to 64-bit floating point, so the real part of the square root is
6 × 10⁻¹⁷ and not 0. The proof is about these calculated values.

## Try it

```sh
node bin/eyemind.js examples/complex-n3.n3
node bin/eyemind.js --prove-and-check examples/complex-n3.n3
```

Replace `(0.5 0)` by `(2 0)` in both places. The result is the square of -1, up to
rounding.
