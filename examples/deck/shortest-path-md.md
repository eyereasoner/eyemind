# The cheapest route in Logic Markdown

*List every route from a to d, and keep the one that nothing beats.*

[shortest-path-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-md)

## The question

A small one-way network has five links, each with a cost. What does the
cheapest route from `a` to `d` cost?

## Intuitive answer

It costs 6, by way of c and then b. The cheapest route is not the one with the fewest stops: going straight through b
costs 7. List all routes, and keep the one for which no cheaper one exists.

## Historical background

Dijkstra's 1959 shortest-path paper showed how to compute distances on a
weighted graph by settling one vertex at a time. This small example lists
every route instead, and expresses minimality as a separate test, so the
proof accounts for the search for cheaper routes.
[Dijkstra's original paper](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## What we tell eyemind

The rule `route` adds one link at the end, if the place is new. There are three routes to d. `beaten` removes each one that is dearer than another.

```markdown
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
```

## What eyemind concludes

```text
### arrives(?route, ?cost)

- arrives((a, b, d), 7)
- arrives((a, c, b, d), 6)
- arrives((a, c, d), 10)

### cheapest(?route, ?cost)

- cheapest((a, c, b, d), 6)
```

The cheapest route costs 6. It has one stop more than the other two.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of three routes is complete, so no cheaper one was forgotten.

## Try it

```sh
node bin/eyemind.js examples/shortest-path-md.md
node bin/eyemind.js --prove-and-check --to md examples/shortest-path-md.md
```

Change `link(c, d, 8)` to `link(c, d, 3)` and remove the expectations. Then the route a, c, d costs 5 and wins.
