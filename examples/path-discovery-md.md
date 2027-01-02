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
