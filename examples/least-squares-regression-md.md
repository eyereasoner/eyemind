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
