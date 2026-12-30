<!-- Ruling out beautiful cars eliminates blue and pretty in succession, so
     the beetle must be green and nice.
     See https://en.wikipedia.org/wiki/Disjunctive_syllogism -->

# Beetle with impossible alternatives

A car is never beautiful here. Can we use that information twice, first to
settle the colour and then to settle a property of that colour?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### nice(?car) or pretty(?car) if

- green(?car)

Two properties would make a car beautiful, and no car is.

### beautiful(?car) if

- blue(?car)

### beautiful(?car) if

- pretty(?car)

### never beautiful(?car) if

- car(?car)

## Questions

- certain nice(?car)
- certain green(?car)
- certain never pretty(?car)

## Checks

Nothing stays open. Every car has one colour and one property, and the other
two are ruled out.

### car(?car) only if

- certain green(?car)
- certain never blue(?car)
- certain nice(?car)
- certain never pretty(?car)

## Expectations

- [x] certain nice(beetle)
- [x] certain green(beetle)
- [x] certain never pretty(beetle)
- [ ] certain blue(beetle)
- [ ] certain pretty(beetle)
