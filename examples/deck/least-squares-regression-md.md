# Fit a line and explain when fitting fails in Logic Markdown

*Draw the best line through some points, or say why there is none.*

[least-squares-regression-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/least-squares-regression-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/least-squares-regression-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/least-squares-regression-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/least-squares-regression-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=least-squares-regression-md)

## The question

You have measured some points, say (1, 2), (2, 3), (3, 5) and (4, 4), and
want the straight line Y = slope × X + intercept that runs closest to them.
The usual meaning of "closest" is **least squares**: measure each point's
vertical distance to the line, square it, add them up, and make that total
as small as possible.

How good is the line? **R²** ("R squared") says how much of the up and down
of Y the line explains, from 0 (nothing) to 1 (the points lie exactly on
it).

Some data cannot be fitted at all: a single point, points stacked straight
above each other, or points that are all at the same height.

**What is the best line for each dataset, and when there is none, why not?**

## Intuitive answer

Y = 0.8X + 1.5, and it explains 64 % of the ups and downs. Imagine a rod held by springs to each of the points. It
comes to rest where the springs pull the least in all. You need not try any lines: a few sums over the points give the
place. With only one point, or all points above each other, the rod can turn freely or stands upright, and then there
is no such line.

## Historical background

Adrien-Marie Legendre published the method of least squares in 1805 in a work
on estimating comet orbits. Different observations could give conflicting
equations. Minimizing the sum of squared residuals gave a rule for combining
them, the same criterion used here to fit a line.
[Legendre's original text](https://www.bibnum.education.fr/sites/default/files/legendre-texte.pdf)

## What we tell eyemind

Everything is measured from the middle of the points. The slope is how much x and y go together, divided by how far x spreads.

```markdown
<!-- Five small sets of points. Shows sums for each set, a line from a formula, and a reason for each set that has no line. -->

# Which line fits best?

Four points, and one straight line that comes **as close as it can** to all of them.

## Facts

- point(demo, 1, 2)
- point(demo, 2, 3)
- point(demo, 3, 5)
- point(demo, 4, 4)

- point(declining, 0, 3)
- point(declining, 1, 1)
- point(declining, 2, -1)

- point(vertical, 1, 2)
- point(vertical, 1, 3)

- point(constant, 0, 2)
- point(constant, 1, 2)

- point(single, 1, 2)

## Rules

### set(?name) if

- point(?name, ?x, ?y)

The middle of the points.

### middle(?name, ?n, ?x, ?y) if

- set(?name)
- ?n = count(point(?name, ?a, ?b))
- ?x = sum(?a for point(?name, ?a, ?b)) / ?n
- ?y = sum(?b for point(?name, ?a, ?b)) / ?n

How far is each point from the middle?

### away(?name, ?a, ?b, ?dx, ?dy) if

- point(?name, ?a, ?b)
- middle(?name, ?n, ?x, ?y)
- ?dx = ?a - ?x
- ?dy = ?b - ?y

### spread(?name, ?wide, ?high, ?both) if

- set(?name)
- ?wide = sum(?dx * ?dx for away(?name, ?a, ?b, ?dx, ?dy))
- ?high = sum(?dy * ?dy for away(?name, ?a, ?b, ?dx, ?dy))
- ?both = sum(?dx * ?dy for away(?name, ?a, ?b, ?dx, ?dy))

The line goes through the middle.

### fit(?name, ?slope, ?start, ?r2) if

- spread(?name, ?wide, ?high, ?both)
- ?wide > 0
- ?high > 0
- middle(?name, ?n, ?x, ?y)
- ?slope = ?both / ?wide
- ?start = ?y - ?slope * ?x
- ?r2 = ?both * ?both / (?wide * ?high)

Without a line there is a reason.

### rejected(?name, "too few points") if

- middle(?name, 1, ?x, ?y)

### rejected(?name, "all above each other") if

- spread(?name, 0, ?high, ?both)
- middle(?name, ?n, ?x, ?y)
- ?n > 1

### rejected(?name, "all at the same height") if

- spread(?name, ?wide, 0, ?both)
- middle(?name, ?n, ?x, ?y)
- ?n > 1

How much is left between the points and the line, and how much when the line turns a little?

### error(?name, ?turn, ?error) if

- fit(?name, ?slope, ?start, ?r2)
- turn(?turn)
- ?error = sum((?dy - (?slope + ?turn) * ?dx) ^ 2 for away(?name, ?a, ?b, ?dx, ?dy))

### turn(0) if

- set(demo)

### turn(0.1) if

- set(demo)

### turn(-0.1) if

- set(demo)

## Questions

- fit(?name, ?slope, ?start, ?r2)
- rejected(?name, ?reason)

## Checks

Turn the line a little to either side. The squares only get larger.

### fit(?name, ?slope, ?start, ?r2) only if

- error(?name, 0, ?least)
- error(?name, 0.1, ?up)
- error(?name, -0.1, ?down)
- ?least < ?up
- ?least < ?down

### rejected(?name, ?reason) only if

- count(fit(?name, ?slope, ?start, ?r2)) = 0

## Expectations

- [x] fit(demo, 0.8, 1.5, 0.64)
- [x] fit(declining, -2, 3, 1)
- [x] rejected(single, "too few points")
- [x] rejected(vertical, "all above each other")
- [ ] rejected(single, "all above each other")
- [ ] rejected(single, "all at the same height")
- [x] rejected(constant, "all at the same height")
```

## What eyemind concludes

```text
### fit(?name, ?slope, ?start, ?r2)

- fit(declining, -2, 3, 1)
- fit(demo, 0.8, 1.5, 0.64)

### rejected(?name, ?reason)

- rejected(constant, all at the same height)
- rejected(single, too few points)
- rejected(vertical, all above each other)
```

The best line for the first set is 0.8 x + 1.5, and it explains 64 % of the ups and downs. The second set is exactly on a line. Three sets have none, each for its own reason.

## What the proof establishes

The verdict is **checked**. The checker adds up all the squares again. The first check turns each line a little, and it only gets worse.

## Try it

```sh
node bin/eyemind.js examples/least-squares-regression-md.md
node bin/eyemind.js --prove-and-check --to md examples/least-squares-regression-md.md
```

Add `- point(demo, 5, 6)`. The slope becomes 0.9 and the start 1.3.
