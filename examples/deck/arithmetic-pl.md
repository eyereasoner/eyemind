# Integer and float arithmetic

*Exact integers and floats side by side: division, rounding, bits, extrema and a trigonometric round trip.*

[arithmetic-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/arithmetic-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/arithmetic-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/arithmetic-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/arithmetic-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=arithmetic-pl)

## The question

What do the integer divisions of −7 by 3 give, how does −2.5 round, what are
the bit operations on 13 and 6, and what happens to integers too large for a
float, such as 2⁵³ + 1 and 10²¹ + 1?

## Intuitive answer

They give −2 or −3, −2.5 rounds to −3 or −2, and large numbers stay exact. It depends on which way you round: towards
zero or down. For −7 apples among 3 both can be defended, as long as quotient and remainder fit together. A float has
only so many digits, so a very large number loses its last ones. A whole number does not.

## Historical background

The IEEE 754 floating-point standard was established in 1985, with William
Kahan as a primary architect, and revised in 2008 and 2019. Its double
precision format has 53 significand bits, so not every integer beyond 2⁵³
has an exact float. Its default rounding for binary arithmetic is round to
nearest, ties to even. The example keeps unbounded integers apart from such
floats, so the two never get mixed up.
[IEEE 754, Wikipedia](https://en.wikipedia.org/wiki/IEEE_754)

## What we tell eyemind

Each case is a fact, and a tabled rule computes its result with `is/2`.
The division rule gives the four integer divisions:

```prolog
result(division, [Quot, Div, Rem, Mod]) :-
    inputs(division, [A, B]),
    Quot is A // B,
    Div is A div B,
    Rem is A rem B,
    Mod is A mod B.
```

Integers are exact and unbounded, and an integer is never turned into a
float: `min` and `max` of `1000000000000000000001` and `1e+21` return each
as it was given.

## What eyemind concludes

```text
% Answer 1
absolute(magnitude, 9007199254740993).

% Answer 2
result(division, [-2, -3, -1, 2]).

% Answer 3
result(rounding, [-3, -2, -2, -2, -2.0, -0.5]).

% Answer 4
result(extrema, [1e21, 1000000000000000000001]).

% Answer 6
result(bits, [4, 15, 11, -14, 104, 1]).

% Answer 9
'round-trip'(trigonometry, 0.9999999999999999).

% Goal check 12
check_result(12, true).
```

`//` and `rem` round toward zero, `div` and `mod` toward negative infinity;
goal checks 12 and 13 confirm that both pairs rebuild −7. `tan(atan(1))`
misses 1 in the last place, and goal check 23 confirms it is within 1e-12.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 5, [6])
```

## What the proof establishes

The saved proof is **checked**: each answer replays the firing of its rule
from the input facts, recomputing the arithmetic, and each goal check is
answered from the same facts. eyemind computes
`tan` and `atan` itself, so the proof checks on every computer. Another
implementation may differ in the last place.

## Try it

```sh
node bin/eyemind.js examples/arithmetic-pl.pl
node bin/eyemind.js --proof examples/arithmetic-pl.pl
node bin/eyemind.js --check-proof examples/proof/arithmetic-pl.jsonld examples/arithmetic-pl.pl
```
