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
