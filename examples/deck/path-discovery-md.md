# Path discovery in Logic Markdown

*Fly from Ostend to Prague with at most two stops, on a small piece of a large map.*

[path-discovery-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/path-discovery-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/path-discovery-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/path-discovery-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/path-discovery-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=path-discovery-md)

## The question

You want to fly from **Ostend-Bruges** to **Prague**, changing planes at
most twice.

**Which routes are there?** No airport may be visited twice.

The data is a small piece of a historical snapshot of airport connections, not today's
timetable. The whole snapshot has 7,698 airports.

## Intuitive answer

Three, and all of them start by way of Liège. From Ostend-Bruges, look one flight ahead, then two, then three, and
keep what lands in Prague. Never go back to an airport you have been to, and stop after the second change. Of a very
large map, only this small corner then matters.

## Historical background

A version of depth-first search was investigated in the 19th century by
the French mathematician Charles Pierre Trémaux as a strategy for solving
mazes. On graphs too large to visit entirely, search is often limited in
depth, and a search that remembers the nodes on its path does not repeat
them. This example combines both: a stop limit and a visited list keep each
route finite.
[Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search)

## What we tell eyemind

The rule `route` adds one flight at a time and stops after three. The list of airports keeps it from going in circles.

```markdown
<!-- Direct flights between airports, a small piece of a historical map. Shows routes as lists that never visit an airport twice, with a counter
     for the flights. -->

# How do you fly from Ostend to Prague?

There is no direct flight. You may change planes **at most twice**.

## Facts

All flights from Ostend and from Liège.

- flight(Ostend, Liège)
- flight(Liège, Agadir)
- flight(Liège, Bastia)
- flight(Liège, Ajaccio)
- flight(Liège, Lille)
- flight(Liège, Heraklion)
- flight(Liège, Rhodes)
- flight(Liège, Palma)

From the next airports there are 330 flights. Only three of them go to Prague, and the page leaves out the rest: with a third change
they come too late.

- flight(Heraklion, Prague)
- flight(Rhodes, Prague)
- flight(Palma, Prague)

- trip(Ostend, Prague)
- flights(3)

## Rules

### route(0, ?from, (?from)) if

- trip(?from, ?to)

Add a flight to an airport where we have not been.

### route(?next, ?there, (...?route, ?there)) if

- route(?n, ?here, ?route)
- flight(?here, ?there)
- ?there not in ?route
- flights(?most)
- ?next = ?n + 1
- ?next <= ?most

### travel(?route, ?stops) if

- route(?n, ?to, ?route)
- trip(?from, ?to)
- ?stops = ?n - 1

## Questions

- travel(?route, ?stops)

## Checks

A route starts in Ostend, ends in Prague, and passes through Liège.

### travel((Ostend, Liège, ?stop, Prague), ?stops) only if

- flight(Liège, ?stop)
- flight(?stop, Prague)
- ?stops = 2

### travel(?route, ?stops) only if

- length(?route) = ?stops + 2
- ?stops <= 2

## Expectations

- [ ] travel((Ostend), -1)
- [x] travel((Ostend, Liège, Heraklion, Prague), 2)
- [x] travel((Ostend, Liège, Rhodes, Prague), 2)
- [x] travel((Ostend, Liège, Palma, Prague), 2)
```

## What eyemind concludes

```text
### travel(?route, ?stops)

- travel((Ostend, Liège, Heraklion, Prague), 2)
- travel((Ostend, Liège, Palma, Prague), 2)
- travel((Ostend, Liège, Rhodes, Prague), 2)
```

There are three routes, by way of Heraklion, Rhodes or Palma. All of them start with a flight to Liège.

## What the proof establishes

The verdict is **checked**. The checker confirms that these are all the routes on this map. It cannot know what is not on the page.

## Try it

```sh
node bin/eyemind.js examples/path-discovery-md.md
node bin/eyemind.js --prove-and-check --to md examples/path-discovery-md.md
```

Change `flights(3)` to `flights(2)` and remove the expectations. With one stop there is no route.
