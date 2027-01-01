# The law of cosines

*Floats with cos and sqrt find a triangle's third side from two sides and the angle between them.*

[law-of-cosines-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/law-of-cosines-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/law-of-cosines-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/law-of-cosines-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/law-of-cosines-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=law-of-cosines-pl)

## The question

Six triangles each give two sides and the angle between them, in radians.
What is the third side of each, by W² = U² + V² − 2UV·cos(angle), and does
every computed side satisfy the law?

## Intuitive answer

The sides are 5, 6.245, 5.568, 1.615, 15.063 and 13, rounded, and all six satisfy the law. Think of a pair of
compasses. The more you open it, the further the two points are apart. At a right angle this is just Pythagoras. For
other angles you add or take away a correction.

## Historical background

Euclid's *Elements* (about 300 BC), Book II, Propositions 12 and 13, state
the law geometrically for obtuse and acute triangles, as a correction to the
Pythagorean theorem. Jamshīd al-Kāshī gave it in trigonometric form in *The
Key to Arithmetic* (1427). With a right angle the cosine vanishes, and cases
t1 and t6 give back the 3-4-5 and 5-12-13 right triangles.
[Law of cosines](https://en.wikipedia.org/wiki/Law_of_cosines)

## What we tell eyemind

`side/3` checks that the sides are positive and the angle lies strictly
between zero and `pi`, then applies the law with `cos` and `sqrt`:

```prolog
side(Case, Which, Length) :-
    given(Case, Which, U, V, Angle),
    U > 0, V > 0, Angle > 0, Angle < pi,
    Squared is U*U + V*V - 2*U*V*cos(Angle),
    Squared >= 0, Length is sqrt(Squared).
```

`rounded_side/3` rounds to twelve decimal places, and `identity_holds/1`
puts each computed side back into the law, within 10⁻¹⁰.

## What eyemind concludes

```text
% Answer 1
rounded_side(t1, c, 5.0).
rounded_side(t2, c, 6.244997998398).
rounded_side(t3, a, 5.56776436283).
rounded_side(t4, b, 1.614835952841).
rounded_side(t5, c, 15.062650137854).
rounded_side(t6, a, 13.0).
```

The goal checks confirm, each within 10⁻¹², that t1 has side 5, t6 side 13,
and that the squares of t2, t3 and t4 are 39, 31 and 13 − 6√3; the identity
holds for all six cases.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, [5.0])
```

## What the proof establishes

The saved proof is **checked**: each side rests on its `given` fact and the
arithmetic of `side/3`, which the checker evaluates again, and the count of
six on the complete listing of `identity_holds/1`. eyemind computes
`cos` itself, so the proof checks on every computer. Another implementation
may differ in the last place, and the proof may then not check there.

## Try it

```sh
node bin/eyemind.js examples/law-of-cosines-pl.pl
node bin/eyemind.js --proof examples/law-of-cosines-pl.pl
node bin/eyemind.js --check-proof examples/proof/law-of-cosines-pl.jsonld examples/law-of-cosines-pl.pl
```
