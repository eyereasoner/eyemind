<!-- A ladder of a thousand categories. Shows that a long proof is no harder to check than a short one: a thousand times the same
     step. -->

# Can you climb a thousand levels?

One step is easy. A thousand steps are a thousand times **as easy**, and nobody gets tired here.

## Facts

- start(ind)
- top(1000)

- branch(left)
- branch(right)

## Rules

### level(0, ?thing) if

- start(?thing)

One rule for every step up.

### level(?next, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

### at_top(?thing) if

- top(?top)
- level(?top, ?thing)

A side branch is open to whoever is one level lower. This page names only the last two.

### side(?branch, ?top, ?thing) if

- branch(?branch)
- top(?top)
- level(?below, ?thing)
- ?below = ?top - 1

## Questions

- at_top(?thing)
- side(?branch, ?level, ?thing)

## Checks

Count the levels: 1,000 steps make 1,001 levels.

### at_top(?thing) only if

- top(?top)
- count(level(?n, ?thing)) = ?top + 1

## Expectations

- [x] at_top(ind)
- [x] side(left, 1000, ind)
- [x] side(right, 1000, ind)
- [ ] level(1001, ind)
