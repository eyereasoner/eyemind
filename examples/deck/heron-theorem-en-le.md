# Heron's formula in Logical English

[heron-theorem-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-pl-le)

---

## The question

Given three proposed side lengths, can they form a triangle, and what
area do they enclose? What happens when the sides just meet on a straight
line or the longest side cannot be reached by the other two?

## Intuitive answer

Most can, and 3, 4, 5 encloses an area of 6. Take three sticks. If the two short ones together are longer than the
long one, they make a triangle. If they are exactly as long, they lie flat on it and there is no area. If they are
shorter, they never meet. When it is a triangle, the lengths alone tell you how large it is.

## Historical background

Proposition 8 in Book I of Heron of Alexandria's *Metrica* gives an area
method from the three sides alone. It works through sides 7, 8 and 9,
forming the product 720 and taking its square root. The same triple
appears here as the scalene case. [Heron, *Metrica* I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## What we tell eyemind

For sides `a`, `b` and `c` with semiperimeter `s`, the squared area is
`s * (s - a) * (s - b) * (s - c)`. We give the sides in tenths of a unit
and compute the product with all four factors doubled. This keeps the classification
exact, even with fractional side lengths. For positive lengths, a
positive product describes a proper triangle, zero marks a collinear
case, and a negative product marks an impossible triple. A nonpositive
length also makes the triple invalid.

The program takes the square root and converts back to square units. A
second calculation uses the equivalent polynomial in the squares of the
sides to check the integer product before taking the root.

## What eyemind concludes

| Side lengths | Status | Area in square units |
| --- | --- | ---: |
| 3, 4, 5 | Proper | 6 |
| 1, 1, 1 | Proper | ≈ 0.433013 |
| 5, 5, 6 | Proper | 12 |
| 7, 8, 9 | Proper | ≈ 26.832816 |
| 1, 2, 3 | Degenerate | 0 |
| 2.5, 4.7, 5.1 | Proper | ≈ 5.846052 |
| 1, 2, 4 | Invalid | |
| 0, 2, 2 | Invalid | |

```js
struct('le:answer', 'areas', 'side lengths', 'right triangle', 6.0)
struct('le:answer', 'checks', 'side lengths', 'fractional sides')
```

## What the proof establishes

The saved proof is **checked**. The squared-area check holds exactly for
all six cases with an area, including the zero-area case. The printed
areas use floating-point square roots.

## Try it

```sh
node bin/eyemind.js examples/heron-theorem-en.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-en-le.jsonld examples/heron-theorem-en.le
```

Change the `too long` case from 40 to 30 tenths on its longest side.
It becomes degenerate and gains an area of zero.
