# A polygon's area by the shoelace formula

*Tabled recursion over a list of points sums the cross products of neighbouring points into an oriented area.*

[shoelace-polygon-area-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/shoelace-polygon-area-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shoelace-polygon-area-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shoelace-polygon-area-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shoelace-polygon-area-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shoelace-polygon-area-pl)

## The question

A six-sided outline runs through (3, 2), (6, 2), (7, 6), (4, 6), (5, 5) and
(5, 3), and back to (3, 2). Each pair of neighbouring points contributes
(X1·Y2 − Y1·X2)/2. What is the polygon's oriented area, and what happens
when the points run the other way?

## Intuitive answer

It is 7.5, and the other way round it is −7.5. Walk along the edge with one end of a rope fixed in the corner of the
map. The rope sweeps over the ground. What it sweeps over outside the shape on the way out, it takes back on the way
home. What is left is the shape. In the other direction you take back first, hence the minus sign.

## Historical background

Albrecht Ludwig Friedrich Meister described the shoelace formula in 1769.
It is also called Gauss's area formula and the surveyor's formula, and
rests on the trapezoid formula described by Carl Friedrich Gauss and C. G.
J. Jacobi. Its name comes from the cross-multiplication of coordinates,
which looks like lacing a shoe; the example sums exactly those cross
products, one pair of neighbouring points at a time.
[Shoelace formula, Wikipedia](https://en.wikipedia.org/wiki/Shoelace_formula)

## What we tell eyemind

`area/2` is tabled and walks the list: a single point closes the sum, and
each step adds one halved cross product to the area of the rest of the
list, which it calls for first:

```prolog
area([_], 0).
area([[A, B], [C, D]|Rest], Total) :-
    area([[C, D]|Rest], Subtotal),
    Ad is A * D,
    Bc is B * C,
    Cross is Ad - Bc,
    Half is Cross / 2.0,
    Total is Half + Subtotal.
```

The coordinates are integers, and dividing by `2.0` makes each term a
float. The polygon is assumed simple and closed.

## What eyemind concludes

```text
% Answer 1
polygon_area(sample, 7.5).
```

The goal checks confirm the area of 7.5, the 0 of a single point, −7.5 for
the same outline in reverse order, and 2.0 for a right triangle with legs
of 2.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['sample', 7.5])
```

## What the proof establishes

The saved proof is **checked**: the area rests on the call for each suffix
of the list, demanded by the call before it, and the arithmetic of each
step, which the checker evaluates again.

## Try it

```sh
node bin/eyemind.js examples/shoelace-polygon-area-pl.pl
node bin/eyemind.js --proof examples/shoelace-polygon-area-pl.pl
node bin/eyemind.js --check-proof examples/proof/shoelace-polygon-area-pl.jsonld examples/shoelace-polygon-area-pl.pl
```
