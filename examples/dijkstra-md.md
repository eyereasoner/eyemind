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
