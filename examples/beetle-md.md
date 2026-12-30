<!-- A car is green or blue, and proof by cases shows that the beetle is
     beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle

Green would make the Beetle beautiful. So would blue. Can we prove beauty
and leave the colour open?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Each colour is enough.

### beautiful(?car) if

- green(?car)

### beautiful(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- open green(?car)

## Checks

Every car is beautiful, and no colour is settled. So the proof needs both cases.

### car(?car) only if

- certain beautiful(?car)
- not certain green(?car)
- not certain blue(?car)

## Expectations

- [x] certain beautiful(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
