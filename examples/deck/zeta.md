# The zeta function

*Exact values from Bernoulli numbers, and zeros on Riemann's critical line, in Logic Script.*

[zeta.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/zeta.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/zeta.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/zeta.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/zeta.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=zeta)

---

## The question

The Riemann zeta function is ζ(s) = 1 + 1/2ˢ + 1/3ˢ + …, a series that
converges for real part greater than 1, continued to the whole complex plane.
The Riemann hypothesis says that every zero in the strip between real parts
0 and 1, the nontrivial zeros, has real part ½.

What can a program establish about ζ, exactly and numerically? The
[polynomial roots](https://eyereasoner.github.io/eyemind/examples/deck/polynomial)
example finds zeros of polynomials. Here the function is defined by a series
and evaluated at complex numbers.

---

## Intuitive answer

Some things exactly, such as ζ(2) = π²/6, and others to within a tiny error. At special points the endless series
folds into a fraction or a power of π, and there is nothing to round. Elsewhere you add terms until the rest no longer
matters. At three heights on the critical line the result is smaller than a millionth of a millionth. That points to a
zero but does not prove it.

---

## Historical background

Euler studied reciprocal power sums, including the result ζ(2) = π²/6.
Riemann's 1859 memoir extended the analysis to complex arguments and linked
the zeros to the distribution of primes. The program combines exact
evaluations in Euler's tradition with Peter Borwein's numerical series for
evaluating the function at complex points.
[Riemann's manuscript](https://www.claymath.org/collections/riemanns-1859-manuscript/) · [Borwein, An Efficient Algorithm for the Riemann Zeta Function](https://www.cecm.sfu.ca/~pborwein/PAPERS/papers.html#2000)

---

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. Forward rules (`Rule`)
tabulate what many computations share, once: the factorials
up to 80 and Borwein's exact sums d₀, …, d₄₀ with their float weights.
Backward rules (`BackwardRule`) compute the rest on demand, calling those
facts.

**Exact values.** The Bernoulli numbers come from
Bₘ = Σₖ (Σⱼ (−1)ʲ C(k, j) (j+1)ᵐ) / (k+1): `inner_sum` and `outer_sum` add
the integer terms by recursion, and `bernoulli_fraction` divides by
lcm(1, …, m+1) and reduces by the `gcd`. Then ζ(−n) = −Bₙ₊₁/(n+1) and
ζ(2n) = (−1)ⁿ⁺¹ B₂ₙ 2²ⁿ⁻¹ / (2n)! · π²ⁿ, both exact integer arithmetic.

**Numerical values.** As in the complex example, a complex number is a term
`complex(Re, Im)`, a `call` of `complex` with two `args`. `eta_from` adds
Borwein's terms (−1)ᵏ wₖ (k+1)⁻ˢ, with
(k+1)⁻ˢ = e^(−σL) (cos(tL) − i sin(tL)) and L = log(k+1), and `zeta`
divides by 1 − 2¹⁻ˢ:

```json
{
  "@type": "BackwardRule",
  "comment": "zeta(s) = eta(s) / (1 - 2^(1-s)), a complex division.",
  "and": [
    {
      "call": "eta_from",
      "args": [
        { "@id": "var:Sigma" },
        { "@id": "var:T" },
        0,
        { "call": "complex", "args": [{ "@id": "var:R" }, { "@id": "var:I" }] }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:A" },
        { "call": "pow", "args": [2, { "call": "sub", "args": [1, { "@id": "var:Sigma" }] }] }
      ]
    },
    …
  ],
  "then": {
    "call": "zeta",
    "args": [
      { "@id": "var:Sigma" },
      { "@id": "var:T" },
      { "call": "complex", "args": [{ "@id": "var:X" }, { "@id": "var:Y" }] }
    ]
  }
},
```

The rule's `and` lists the goals that must hold, in order, and its `then`
is what then holds; `{ "@id": "var:Sigma" }` and the like are variables.
Each `is` goal evaluates the arithmetic of its second argument, such as
`pow`, into its first.

The points are the first three nontrivial zeros from Odlyzko's tables,
½ + 20i, which is not a zero, and s = 2. Each is a fact with a real and an
imaginary part, written as `Float` values:

```json
{
  "@type": "Fact",
  "comment": "The points: the first three nontrivial zeros, a point on the critical line that is not a zero, and s = 2.",
  "then": {
    "call": "point",
    "args": [
      "first_zero",
      { "@value": "0.5", "@type": "Float" },
      { "@value": "14.134725141734693", "@type": "Float" }
    ]
  }
},
```

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
bernoulli(12, -691, 2730)
zeta_at_negative(0, -1, 2)
zeta_at_negative(1, -1, 12)
zeta_at_negative(3, 1, 120)
trivial_zero(-2)
zeta_at_even(2, 1, 6)
zeta_at_even(4, 1, 90)
zeta_at_even(6, 1, 945)
critical_line_zero('first_zero')
critical_line_zero('second_zero')
critical_line_zero('third_zero')
nonzero_point('not_a_zero', 1.1478424121852016)
euler_agrees(2, 1.6449340668482264, 1.6449340668482264)
```

| Result | Value |
| --- | --- |
| ζ(0), ζ(−1), ζ(−3) | −1/2, −1/12, 1/120 |
| trivial zeros | −2, −4, −6, −8, −10 |
| ζ(2), ζ(4), ζ(6) | π²/6, π⁴/90, π⁶/945 |
| \|ζ(½ + it)\| below 10⁻¹² | t = 14.1347…, 21.0220…, 25.0108… |
| \|ζ(½ + 20i)\| | about 1.148, not a zero |

The exact values are exact: B₁₂ is the reduced fraction −691/2730, and
ζ(12) is 691π¹²/638512875. The zeros are numerical, with |ζ| about 10⁻¹⁵ at
the three heights. Here the series gives ζ(2) equal to π²/6 in every digit
of a binary64 float; adding the terms in another order can change the last
digit.

---

## What the proof establishes

The saved proof is **checked** against the program. It establishes the
exact values from the integer arithmetic, and that the float computations
give values below the tolerance at the three points. eyemind computes
`exp`, `log`, `cos` and `sin` itself, so the proof checks on every computer.
Another implementation may differ in the last place, and the proof may then
not check there.

None of this proves the Riemann hypothesis. Three zeros on the critical
line, found to within 10⁻¹², are evidence at three points; the
[zeros on the critical line](https://eyereasoner.github.io/eyemind/examples/deck/zeta-zeros)
example proves those three with exact interval arithmetic. Billions of
zeros have been verified numerically, and none lies off the line, but a
proof must cover all of them.

---

## Try it

```sh
node bin/eyemind.js examples/zeta.jsonld
node bin/eyemind.js --check-proof examples/proof/zeta.jsonld examples/zeta.jsonld
```

Round the first zero's height, the `@value` `"14.134725141734693"` of the
`first_zero` point, to `"14.1347"`: |ζ| is then about 2·10⁻⁵, and
`first_zero` becomes a nonzero point.
