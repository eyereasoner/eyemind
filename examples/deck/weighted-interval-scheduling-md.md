# Weighted interval scheduling in Logic Markdown

*Take or leave each of eight bookings, and earn 13 with three of them.*

[weighted-interval-scheduling-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/weighted-interval-scheduling-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/weighted-interval-scheduling-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/weighted-interval-scheduling-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/weighted-interval-scheduling-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=weighted-interval-scheduling-md)

## The question

Eight intervals, each with a start, a finish and a value, compete for one
resource. Which intervals that do not overlap give the greatest total value?
An interval may start exactly when another finishes.

## Intuitive answer

Intervals 1, 4 and 8, together 13. Ask one question about each interval, from the first one on: do I take it or not?
If you take it, everything that overlaps with it is out. If you leave it, go on with the rest. Look at all plans
in the end, and keep the one that earns the most.

## Historical background

Weighted interval scheduling is the opening example of dynamic programming
in Jon Kleinberg and Éva Tardos, *Algorithm Design* (2005), Section 6.1:
sort by finish time, and take the better of including or skipping each interval.
The page makes the same choices in the same order. It keeps all plans that fit, which
is no problem for eight of them, while the book keeps only the best value so far.
[Lecture slides for Kleinberg and Tardos, Algorithm Design, Section 6.1](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/)

## What we tell eyemind

Each booking has two rules: leave it or take it. So every plan that fits is there, and the best one is easy to find.

```markdown
<!-- Eight bookings want one room, each with a start, an end and a value. Shows choices that are made one by one, a list
     of what was taken, and `max` for the best result. -->

# Which bookings earn the most?

Two bookings at once do not fit. A new one may start exactly when the last one ends.

## Facts

Number, start, end and value, in the order of the end.

- booking(1, 1, 4, 5)
- booking(2, 3, 5, 1)
- booking(3, 0, 6, 8)
- booking(4, 4, 7, 4)
- booking(5, 3, 9, 6)
- booking(6, 5, 9, 3)
- booking(7, 6, 10, 2)
- booking(8, 8, 11, 4)

- last(8)

## Rules

Remember when the room is free again, what we took, and what it earns.

### plan(0, 0, (), 0) if

- last(?last)

Leave the next booking.

### plan(?next, ?free, ?taken, ?value) if

- plan(?n, ?free, ?taken, ?value)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last

Or take it, if the room is free.

### plan(?next, ?end, (...?taken, ?next), ?value) if

- plan(?n, ?free, ?taken, ?before)
- booking(?number, ?start, ?end, ?worth)
- last(?last)
- ?next = ?n + 1
- ?number = ?next
- ?next <= ?last
- ?start >= ?free
- ?value = ?before + ?worth

### best(?taken, ?value) if

- last(?last)
- plan(?last, ?free, ?taken, ?value)
- ?value = max(?any for plan(?last, ?when, ?others, ?any))

### chosen(?n, ?start, ?end, ?worth) if

- best(?taken, ?value)
- ?n in ?taken
- booking(?n, ?start, ?end, ?worth)

### clash(?n, ?m) if

- chosen(?n, ?a, ?b, ?v)
- chosen(?m, ?c, ?d, ?w)
- ?n < ?m
- ?c < ?b
- ?a < ?d

## Questions

- best(?taken, ?value)
- chosen(?n, ?start, ?end, ?worth)

## Checks

Nothing overlaps, and the values add up.

### best(?taken, ?value) only if

- last(?last)
- count(clash(?n, ?m)) = 0
- sum(?worth for chosen(?n, ?start, ?end, ?worth)) = ?value

## Expectations

- [x] best((1, 4, 8), 13)
- [ ] best((3, 8), 12)
```

## What eyemind concludes

```text
### best(?taken, ?value)

- best((1, 4, 8), 13)

### chosen(?n, ?start, ?end, ?worth)

- chosen(1, 1, 4, 5)
- chosen(4, 4, 7, 4)
- chosen(8, 8, 11, 4)
```

Take bookings 1, 4 and 8 for a value of 13. The most valuable one, number 3, is not among them.

## What the proof establishes

The verdict is **checked**. The checker confirms that all plans are there, so none earns more.

## Try it

```sh
node bin/eyemind.js examples/weighted-interval-scheduling-md.md
node bin/eyemind.js --prove-and-check --to md examples/weighted-interval-scheduling-md.md
```

Change the value of booking 3 to 10 and remove the expectations. Now it is best to take 3 and 8, for 14.
