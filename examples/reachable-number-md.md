<!-- Zero can be reached, and from each number the next one. Shows the shortest recursion with a counter, and why it needs a limit. -->

# Can you get to 3?

You stand on rung 0. From **every rung** you get to the next one.

## Facts

- start(0)
- top(10)

## Rules

### reachable(?n) if

- start(?n)

### reachable(?next) if

- reachable(?n)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

## Questions

- reachable(3)
- reachable(11)

## Checks

No rung is skipped.

### reachable(?n) only if

- ?n >= 0
- ?n <= 10
- count(reachable(?any)) = 11

## Expectations

- [x] reachable(0)
- [x] reachable(3)
- [ ] reachable(11)
