<!-- A faulty list maximum says 1 for (1, 5, 3). Compare each step with what it should give: the faulty step
     is the one that gets the right value from below and still gives a wrong one. Shows lists that
     are taken apart, and a diagnosis with `not`. -->

# Where does the calculation go wrong?

The largest of 1, 5 and 3 is 5. Our rules say 1. **Which step** made the mistake?

## Facts

- asked((1, 5, 3))

## Rules

Start from the end of the list and work to the front.

### part(?list) if

- asked(?list)

### part(?rest) if

- part((?first, ...?rest))
- length(?rest) >= 1

### says((?x), ?x) if

- part((?x))

Here is the mistake. A larger number in front should win, but the old one stays.

### says((?x, ...?rest), ?before) if

- part((?x, ...?rest))
- says(?rest, ?before)
- ?x > ?before

### says((?x, ...?rest), ?x) if

- part((?x, ...?rest))
- says(?rest, ?before)
- ?x <= ?before

What it should be: a value of the list that no other value exceeds.

### exceeded(?list, ?x) if

- part(?list)
- ?x in ?list
- ?y in ?list
- ?y > ?x

### largest(?list, ?x) if

- part(?list)
- ?x in ?list
- not exceeded(?list, ?x)

### right(?list) if

- says(?list, ?x)
- largest(?list, ?x)

Blame a step when all it got from below was right.

### blame((?x, ...?rest), ?said, ?expected) if

- says((?x, ...?rest), ?said)
- largest((?x, ...?rest), ?expected)
- ?said != ?expected
- right(?rest)

## Questions

- says(?list, ?x)
- largest(?list, ?x)
- blame(?list, ?said, ?expected)

## Checks

The mistake is real: the step says something smaller than a value of its list.

### blame(?list, ?said, ?expected) only if

- part(?list)
- ?expected in ?list
- ?said < ?expected

### largest(?list, ?x) only if

- part(?list)
- ?x in ?list
- count(exceeded(?list, ?x)) = 0

## Expectations

- [x] says((1, 5, 3), 1)
- [ ] says((1, 5, 3), 3)
- [x] largest((1, 5, 3), 5)
- [x] blame((5, 3), 3, 5)
- [ ] blame((1, 5, 3), 1, 5)
