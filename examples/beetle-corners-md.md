<!-- Two unknown choices make an inspection certain, and a question shows the
     case that leaves the paint test open. -->

# Four corners of a Beetle

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

### matte(?car) or glossy(?car)

- car(?car)

The four corners each need an inspection. Two of them get there by a paint
test.

### paint_test(?car)

- green(?car)
- matte(?car)

### paint_test(?car)

- blue(?car)
- glossy(?car)

### inspect(?car)

- paint_test(?car)

### inspect(?car)

- green(?car)
- glossy(?car)

### inspect(?car)

- blue(?car)
- matte(?car)

An old car would be rusty, and this one is not.

### never rusty(beetle)

### rusty(?car)

- old(?car)

### old(?car) or new(?car)

- car(?car)

## Questions

- certain inspect(?car)
- certain new(?car)
- certain never old(?car)
- open paint_test(?car)

## Checks

Every car needs an inspection, and the paint test can go either way.

### car(?car)

- certain inspect(?car)
- not certain paint_test(?car)
- not certain never paint_test(?car)

A car that is certainly new is certainly not old.

### certain new(?car)

- certain never old(?car)

## Expectations

- [x] certain inspect(beetle)
- [x] certain new(beetle)
- [x] certain never old(beetle)
- [x] open paint_test(beetle)
- [ ] certain paint_test(beetle)
- [ ] certain green(beetle)
