<!-- A ladder of a hundred categories that all work in the same way. Shows a counted rule that takes the place of a hundred rules, and
     side branches that go nowhere. -->

# Who writes a hundred rules?

Nobody. Every level works the same: whoever is at level 7 is at level 8 too. So **one rule** is enough.

## Facts

- start(ind)
- top(100)

## Rules

### level(0, ?thing) if

- start(?thing)

One rule for every step up.

### level(?next, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

At every level above the first there are two side branches, left and right.

### side(?next, left, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

### side(?next, right, ?thing) if

- side(?next, left, ?thing)

### at_top(?thing) if

- top(?top)
- level(?top, ?thing)

### categories(?number) if

- ?number = count(level(?n, ?thing)) + count(side(?m, ?branch, ?any))

## Questions

- at_top(?thing)
- categories(?number)

## Checks

No level was skipped: there are 101 of them, with level 0.

### at_top(?thing) only if

- start(?thing)
- count(level(?n, ?thing)) = 101

## Expectations

- [x] at_top(ind)
- [x] categories(301)
- [x] side(100, right, ind)
- [ ] level(101, ind)
