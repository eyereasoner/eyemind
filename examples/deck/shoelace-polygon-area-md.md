# A polygon's area by the shoelace formula in Logic Markdown

*Walk around a piece of land once, and the corners give its area.*

[shoelace-polygon-area-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shoelace-polygon-area-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shoelace-polygon-area-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shoelace-polygon-area-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shoelace-polygon-area-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shoelace-polygon-area-md)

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

Each step takes one corner off the list and adds to the sum. At the last corner the walk is complete.

```markdown
<!-- The shoelace formula finds the area of a polygon from its corners. Shows recursion over a list of points, where
     each point is a list itself, with a running sum. -->

# How large is this piece of land?

Walk around it and write down the corners. **Nothing else** is needed.

## Facts

The last corner is the first one again.

- land(sample, ((3, 2), (6, 2), (7, 6), (4, 6), (5, 5), (5, 3), (3, 2)))

- most(100)

## Rules

### walk(?land, 0, ?corners, 0) if

- land(?land, ?corners)

Take two corners in a row, and multiply crosswise.

### walk(?land, ?next, ((?c, ?d), ...?rest), ?sum) if

- walk(?land, ?n, ((?a, ?b), (?c, ?d), ...?rest), ?before)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?sum = ?before + ?a * ?d - ?b * ?c

### area(?land, ?area) if

- walk(?land, ?n, (?last), ?sum)
- ?area = abs(?sum) / 2

For the check below.

### piece(?land, ?n, ?part) if

- walk(?land, ?n, ((?a, ?b), (?c, ?d), ...?rest), ?sum)
- ?part = (?a + ?c) * (?d - ?b)

## Questions

- area(?land, ?area)

## Checks

Another formula: each side with the vertical axis makes a strip. Add the strips going up and subtract those going down.

### area(?land, ?area) only if

- land(?land, ?corners)
- abs(sum(?part for piece(?land, ?n, ?part))) = 2 * ?area

## Expectations

- [x] area(sample, 7.5)
```

## What eyemind concludes

```text
### area(?land, ?area)

- area(sample, 7.5)
```

The area is 7.5. The dent in the left side costs as much as it should.

## What the proof establishes

The verdict is **checked**. The checker walks around the land again. The check adds strips instead of cross products and finds the same area.

## Try it

```sh
node bin/eyemind.js examples/shoelace-polygon-area-md.md
node bin/eyemind.js --prove-and-check --to md examples/shoelace-polygon-area-md.md
```

Walk the other way: write the corners in the opposite order. The area stays the same, because `abs` takes the sign away.
