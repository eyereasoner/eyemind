# Beam deflection

*A cantilever under an end load bends 3.90625 mm, within its 5 mm limit.*

[beam-deflection-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-deflection-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-deflection-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-deflection-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-deflection-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-deflection-pl)

## The question

A beam 2.5 m long is fixed at one end and carries 1200 N at its free end. Its
Young's modulus is 200 GPa and the second moment of area of its cross-section
is 8 × 10⁻⁶ m⁴. How far does the free end bend, and does that stay within
5 mm?

## Intuitive answer

It bends about 3.9 mm, so it stays within 5. Think of a diving board. Twice the weight bends it twice as far, but a
board twice as long bends *eight* times as far. A stiffer material or a thicker beam bends less. The formula is just
that, with the numbers filled in.

## Historical background

Young's modulus, the stiffness E in the deflection formula, is named after
the British scientist Thomas Young, though Leonhard Euler developed the
concept in 1727 and Giordano Riccati experimented with it in 1782. The
Euler–Bernoulli beam theory, first stated around 1750, gives the end
deflection of a cantilever under an end load as PL³/(3EI). That is the
formula the example evaluates.
[Young's modulus, Wikipedia](https://en.wikipedia.org/wiki/Young%27s_modulus) · [Euler–Bernoulli beam theory, Wikipedia](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## What we tell eyemind

`deflection_mm/2` applies δ = F L³ / (3 E I), in millimeters, after
checking that the inputs are physically sensible:

```prolog
deflection_mm(Beam, Delta) :-
    beam(Beam, Force, Length, Modulus, Moment, _),
    Force >= 0, Length > 0, Modulus > 0, Moment > 0,
    Delta is 1000*Force*Length**3/(3*Modulus*Moment).
```

`within_limit/1` compares the deflection with the beam's limit, and a goal
check substitutes the deflection back into the formula and compares with a
tolerance.

## What eyemind concludes

```text
deflection_mm(demo, 3.90625).
within_limit(demo).
```

The formula assumes a uniform beam, elastic behaviour and small deflections.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['demo'])
```

## What the proof establishes

The saved proof is **checked**: the checker recomputes the float arithmetic
of the firing that derived the deflection and the comparison with the limit,
from the beam's single fact.

## Try it

```sh
node bin/eyemind.js examples/beam-deflection-pl.pl
node bin/eyemind.js --proof examples/beam-deflection-pl.pl
node bin/eyemind.js --check-proof examples/proof/beam-deflection-pl.jsonld examples/beam-deflection-pl.pl
```
