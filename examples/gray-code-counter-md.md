<!-- Logic gates calculate the next state of a three-bit counter. Shows gates as sums and products of zeros and ones, and recursion that
     follows a clock. The circuit is from William F. Clocksin, Clause and Effect, chapter 8. -->

# Does only one switch move?

When the clock is 1, the gates give the next state. When it is **0**, nothing happens.

## Facts

Run, moment and clock.

- clock(full, 0, 1)
- clock(full, 1, 1)
- clock(full, 2, 1)
- clock(full, 3, 1)
- clock(full, 4, 1)
- clock(full, 5, 1)
- clock(full, 6, 1)
- clock(full, 7, 1)
- clock(full, 8, 1)

- clock(stutter, 0, 1)
- clock(stutter, 1, 0)
- clock(stutter, 2, 1)
- clock(stutter, 3, 0)
- clock(stutter, 4, 1)

- start(full, 0, 0, 0)
- start(stutter, 0, 0, 0)

- last(9)

## Rules

### state(?run, 0, ?a, ?b, ?c) if

- start(?run, ?a, ?b, ?c)

For bits, times is *and*, the largest is *or*, and 1 minus a bit is *not*.

### state(?run, ?next, ?x, ?y, ?z) if

- state(?run, ?n, ?a, ?b, ?c)
- clock(?run, ?n, 1)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?x = max(?a * ?c, ?b * (1 - ?c))
- ?y = max(?b * (1 - ?c), (1 - ?a) * ?c)
- ?z = max(?a * ?b, (1 - ?a) * (1 - ?b))

### state(?run, ?next, ?a, ?b, ?c) if

- state(?run, ?n, ?a, ?b, ?c)
- clock(?run, ?n, 0)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last

How many switches moved?

### moved(?run, ?next, ?bits) if

- state(?run, ?n, ?a, ?b, ?c)
- state(?run, ?next, ?x, ?y, ?z)
- ?next = ?n + 1
- ?bits = abs(?a - ?x) + abs(?b - ?y) + abs(?c - ?z)

### irregular(?run) if

- moved(?run, ?n, ?bits)
- ?bits != 1

### smooth(?run) if

- start(?run, ?a, ?b, ?c)
- not irregular(?run)

## Questions

- state(full, ?n, ?a, ?b, ?c)
- state(stutter, ?n, ?a, ?b, ?c)
- smooth(?run)

## Checks

Never more than one switch moves, and all eight positions come before the first returns.

### moved(?run, ?n, ?bits) only if

- clock(?run, ?m, ?signal)
- ?n = ?m + 1
- ?bits = ?signal

### smooth(?run) only if

- count(state(?run, ?n, 0, 0, 0)) = 2
- count(state(?run, ?n, 1, ?b, ?c)) = 4

## Expectations

- [x] state(full, 4, 1, 1, 0)
- [x] state(full, 7, 1, 0, 0)
- [x] state(full, 8, 0, 0, 0)
- [x] state(full, 9, 0, 0, 1)
- [x] state(stutter, 5, 0, 1, 0)
- [x] smooth(full)
- [ ] smooth(stutter)
