<!-- An explicit exclusion eliminates blue and then pretty, leaving green and
     nice. -->

# Beetle and explicit exclusions

This car is never beautiful. Which other properties does that rule out, and
which does it establish?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### nice(?car) or pretty(?car) if

- green(?car)

Two properties would make the car beautiful, and it is not.

### beautiful(?car) if

- blue(?car)

### beautiful(?car) if

- pretty(?car)

### never beautiful(beetle)

## Questions

- certain green(?car)
- certain nice(?car)
- certain never blue(?car)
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

- [x] certain green(beetle)
- [x] certain nice(beetle)
- [x] certain never blue(beetle)
- [x] certain never pretty(beetle)
- [ ] certain beautiful(beetle)
- [ ] certain pretty(beetle)
- [ ] certain blue(beetle)
