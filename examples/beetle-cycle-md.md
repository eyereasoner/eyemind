<!-- A loop passes on a guarantee while an unrelated loop establishes no
     property. -->

# Beetle and a loop

Green leads back to itself through bright. Large and heavy also imply each
other. Which loop has evidence behind it?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

This loop is reached from a colour.

### bright(?car) if

- green(?car)

### green(?car) if

- bright(?car)

### visible(?car) if

- bright(?car)

### visible(?car) if

- blue(?car)

Nothing leads into this loop.

### heavy(?car) if

- large(?car)

### large(?car) if

- heavy(?car)

## Questions

- certain visible(?car)
- certain heavy(?car)
- open bright(?car)

## Checks

Every car is visible, and the loop without evidence settles nothing.

### car(?car) only if

- certain visible(?car)
- not certain large(?car)
- not certain heavy(?car)

## Expectations

- [x] certain visible(beetle)
- [ ] certain bright(beetle)
- [ ] certain green(beetle)
- [ ] certain large(beetle)
- [ ] certain heavy(beetle)
