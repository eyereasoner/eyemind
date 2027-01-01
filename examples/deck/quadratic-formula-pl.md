# Quadratic formula

*The quadratic formula finds the real roots of two equations, and a goal check substitutes each root back.*

[quadratic-formula-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/quadratic-formula-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quadratic-formula-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quadratic-formula-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quadratic-formula-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quadratic-formula-pl)

## The question

What are the real roots of x² − 5x + 6 = 0 and 2x² − 4x − 6 = 0, by the
quadratic formula x = (−B ± √(B² − 4AC)) / 2A?

## Intuitive answer

For the first 2 and 3, and for the second 3 and −1. The curve of such an equation is a bowl, and its two sides are
mirror images. So start in the middle, at −B/2A, and go equally far left and right. How far is what the square root
says. Put each root back into the equation, and it gives 0.

## Historical background

Brahmagupta stated a rule for a root of a quadratic equation in words in his
*Brāhmasphuṭasiddhānta* (628). Muhammad ibn Mūsā al-Khwārizmī solved the
standard forms geometrically in his *Al-kitāb al-mukhtaṣar fī ḥisāb al-jabr
wa'l-muqābala* (about 820). Here the formula is spelled out step by step, one
rule for each part, and only a nonnegative discriminant gives roots.
[Quadratic formula](https://en.wikipedia.org/wiki/Quadratic_formula)

## What we tell eyemind

Rules compute the discriminant, its square root, −B and 2A. The square root
needs a nonnegative discriminant, and a root comes from either branch:

```prolog
sqrt_discriminant(Case, S) :-
    discriminant(Case, D),
    D >= 0.0,
    S is D ** 0.5.

root(Case, Root) :- root_plus(Case, Root).
root(Case, Root) :- root_minus(Case, Root).
```

`root_satisfies/2` substitutes a root into its equation and requires a
residual below 10⁻¹².

## What eyemind concludes

```text
discriminant(eq1, 1.0).
discriminant(eq2, 64.0).
root(eq1, 3.0).
root(eq2, 3.0).
root(eq1, 2.0).
root(eq2, -1.0).
```

The goal checks confirm each root, that all four satisfy their equations,
and that 0 is not a root of the first.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['eq1', 1.0])
```

## What the proof establishes

The saved proof is **checked**: each root replays the float arithmetic of
its firings from the equation's coefficients, the count of four rests on
the complete listing of `root_satisfies/2`, and the negated check on there
being no `root(eq1, 0.0)`.

## Try it

```sh
node bin/eyemind.js examples/quadratic-formula-pl.pl
node bin/eyemind.js --proof examples/quadratic-formula-pl.pl
node bin/eyemind.js --check-proof examples/proof/quadratic-formula-pl.jsonld examples/quadratic-formula-pl.pl
```
