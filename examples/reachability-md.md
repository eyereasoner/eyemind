<!-- Which places can you reach along one-way roads? Three of the four roads form a loop.
     Shows recursion over a graph with a cycle, which ends when no new pair appears. -->

# Where can you get?

The roads go one way: from a to b, from b to c, from c back to a, and from c to d.

## Facts

- road(a, b)
- road(b, c)
- road(c, a)
- road(c, d)

## Rules

### reach(?from, ?to) if

- road(?from, ?to)

### reach(?from, ?to) if

- reach(?from, ?middle)
- road(?middle, ?to)

### pairs(?number) if

- ?number = count(reach(?from, ?to))

## Questions

- reach(?from, ?to)
- pairs(?number)

## Checks

Who leaves must take a road, and who arrives must have come by one.

### reach(?from, ?to) only if

- road(?from, ?next)
- road(?last, ?to)

## Expectations

- [x] pairs(12)
- [x] reach(a, a)
- [ ] reach(d, a)
