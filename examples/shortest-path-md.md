<!-- Five one-way links with a cost. Shows routes as lists that never visit a place twice, and the cheapest one as the one without a cheaper
     one. -->

# What does the cheapest route cost?

From a to b costs 4. But by way of c it is **only 3**.

## Facts

- link(a, b, 4)
- link(a, c, 2)
- link(c, b, 1)
- link(b, d, 3)
- link(c, d, 8)

- trip(a, d)

## Rules

### route(0, (?from), ?from, 0) if

- trip(?from, ?to)

### route(?next, (...?route, ?place), ?place, ?total) if

- route(?n, ?route, ?here, ?cost)
- link(?here, ?place, ?price)
- ?place not in ?route
- ?next = ?n + 1
- ?next <= 4
- ?total = ?cost + ?price

### arrives(?route, ?cost) if

- route(?n, ?route, ?to, ?cost)
- trip(?from, ?to)

### beaten(?cost) if

- arrives(?route, ?cost)
- arrives(?other, ?less)
- ?less < ?cost

### cheapest(?route, ?cost) if

- arrives(?route, ?cost)
- not beaten(?cost)

## Questions

- arrives(?route, ?cost)
- cheapest(?route, ?cost)

## Checks

All routes cost at least as much as the cheapest one.

### cheapest(?route, ?cost) only if

- count(beaten(?cost)) = 0
- a in ?route
- d in ?route

## Expectations

- [x] cheapest((a, c, b, d), 6)
- [x] arrives((a, b, d), 7)
- [x] arrives((a, c, d), 10)
