<!-- A car is green or blue, and proof by cases shows that the beetle is
     beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle

Green would make the Beetle beautiful. So would blue. Can we prove beauty
and leave the colour open?

## Facts

### car

| Vehicle |
| --- |
| beetle |

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

Each colour is enough.

### beautiful(?car)

- green(?car)

### beautiful(?car)

- blue(?car)

## Questions

- certain beautiful(?car)
- open green(?car)

## Expectations

- [x] certain beautiful(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
