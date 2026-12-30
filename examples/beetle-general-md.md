<!-- Both colours guarantee beauty and visibility through different chains of
     properties. -->

# Beetle and two guarantees

Does every colour lead to the same two properties, even if one route takes
an extra step?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

Green reaches beauty through nice, and blue reaches it directly.

### nice(?car)

- green(?car)

### beautiful(?car)

- nice(?car)

### beautiful(?car)

- blue(?car)

### visible(?car)

- green(?car)

### visible(?car)

- blue(?car)

## Questions

- certain beautiful(?car)
- certain visible(?car)
- open nice(?car)

## Checks

Every car has both properties, and the step in between stays open.

### car(?car)

- certain beautiful(?car)
- certain visible(?car)
- not certain nice(?car)

## Expectations

- [x] certain beautiful(beetle)
- [x] certain visible(beetle)
- [ ] certain nice(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
