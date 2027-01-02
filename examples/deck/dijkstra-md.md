# Dijkstra in Logic Markdown

*Let water run along the roads, and the first drop shows the shortest way.*

[dijkstra-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/dijkstra-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dijkstra-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dijkstra-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dijkstra-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=dijkstra-md)

## The question

Six places, a to f, joined by nine two-way roads, each with a length (the
lengths are made up for the example).

```text
a --4-- b --5-- d --6-- f
a --2-- c --1-- b
c --8-- d --2-- e --3-- f
c --10- e
```

**What is the shortest way from a to f?** And back from f to a?

Dijkstra's algorithm answers this without listing every route. It keeps a
*queue* of partial routes, cheapest first, and always extends the cheapest
one. The first time a place leaves the queue, its route is the shortest, and
the place is *settled*: with no negative lengths, going further can only
cost more.

## Intuitive answer

The shortest way is a, c, b, d, e, f, with length 13, and the way back is the same one reversed. Think of water that
spreads from a along all roads at the same speed. The first drop that reaches a place came by the shortest way. So you
always look at the nearest place that is still dry, and never have to return to a wet one.

## Historical background

Edsger W. Dijkstra published his shortest-path procedure in 1959, alongside a
procedure for finding a minimum spanning tree. The shortest-path procedure
fixes the distance to one vertex at a time. The places on this page get wet in exactly that order, the nearest one first.
[Dijkstra, A Note on Two Problems in Connexion with Graphs](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## What we tell eyemind

The counter is the clock. `runs` follows the water along a road, and `wet` says when it arrives. The first time is the distance.

```markdown
<!-- Six places and nine roads. Shows time as a counter: water runs along every road at the same speed, and the moment when it arrives is the
     distance. -->

# Which way is the shortest?

Pour water at place a. It runs along **all roads at once**, one unit in every tick of the clock. When does it reach f?

## Facts

- road(a, b, 4)
- road(a, c, 2)
- road(b, c, 1)
- road(b, d, 5)
- road(c, d, 8)
- road(c, e, 10)
- road(d, e, 2)
- road(d, f, 6)
- road(e, f, 3)

- asked(a, f)
- asked(f, a)
- asked(a, a)

- clock(15)

## Rules

Roads go both ways.

### way(?from, ?to, ?length) if

- road(?from, ?to, ?length)

### way(?to, ?from, ?length) if

- road(?from, ?to, ?length)

Water leaves a wet place along every road. Then it has some way to go.

### wet(0, ?start, ?start) if

- asked(?start, ?goal)

### runs(?next, ?start, ?to, ?left) if

- wet(?n, ?start, ?from)
- way(?from, ?to, ?length)
- clock(?end)
- ?next = ?n + 1
- ?next <= ?end
- ?left = ?length - 1

### runs(?next, ?start, ?to, ?less) if

- runs(?n, ?start, ?to, ?left)
- ?left > 0
- clock(?end)
- ?next = ?n + 1
- ?next <= ?end
- ?less = ?left - 1

### wet(?n, ?start, ?to) if

- runs(?n, ?start, ?to, 0)

Only the first drop counts.

### later(?n, ?start, ?place) if

- wet(?n, ?start, ?place)
- wet(?m, ?start, ?place)
- ?m < ?n

### distance(?start, ?place, ?n) if

- wet(?n, ?start, ?place)
- not later(?n, ?start, ?place)

The first drop came from a place that got wet exactly one road earlier. Follow that back to the start.

### from(?start, ?place, ?before) if

- distance(?start, ?before, ?m)
- way(?before, ?place, ?length)
- distance(?start, ?place, ?n)
- ?n = ?m + ?length

### back(0, ?start, ?goal, ?goal, (?goal)) if

- asked(?start, ?goal)

### back(?next, ?start, ?goal, ?before, (?before, ...?route)) if

- back(?n, ?start, ?goal, ?place, ?route)
- from(?start, ?place, ?before)
- ?next = ?n + 1
- ?next <= 6

### route(?start, ?goal, ?route, ?distance) if

- back(?n, ?start, ?goal, ?start, ?route)
- distance(?start, ?goal, ?distance)

For the check: a road that arrives before the first drop.

### shortcut(?start, ?place) if

- distance(?start, ?before, ?m)
- way(?before, ?place, ?length)
- distance(?start, ?place, ?n)
- ?m + ?length < ?n

## Questions

- route(?start, ?goal, ?route, ?distance)
- distance(a, ?place, ?distance)

## Checks

No road is a short cut: it never brings you to a place before its first drop.

### distance(?start, ?place, ?n) only if

- count(shortcut(?start, ?place)) = 0

The way back is as long as the way there.

### route(?start, ?goal, ?route, ?distance) only if

- distance(?goal, ?start, ?distance)

## Expectations

- [x] route(a, f, (a, c, b, d, e, f), 13)
- [x] route(f, a, (f, e, d, b, c, a), 13)
- [x] route(a, a, (a), 0)
- [ ] distance(a, b, 4)
- [ ] route(a, a, (a, b, a), 0)
```

## What eyemind concludes

```text
### route(?start, ?goal, ?route, ?distance)

- route(a, a, (a), 0)
- route(a, f, (a, c, b, d, e, f), 13)
- route(f, a, (f, e, d, b, c, a), 13)

### distance(a, ?place, ?distance)

- distance(a, a, 0)
- distance(a, b, 3)
- distance(a, c, 2)
- distance(a, d, 8)
- distance(a, e, 10)
- distance(a, f, 13)
```

The shortest way from a to f is 13 long and goes through c, b, d and e. The direct road from a to b is not part of it: by way of c you are there one tick earlier.

## What the proof establishes

The verdict is **checked**. The checker follows the clock for 15 ticks, and confirms that no drop was earlier. Nobody compares whole routes.

## Try it

```sh
node bin/eyemind.js examples/dijkstra-md.md
node bin/eyemind.js --prove-and-check --to md examples/dijkstra-md.md
```

Add `- road(a, e, 9)` and remove the expectations. The distance from a to f becomes 12.
