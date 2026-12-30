<!-- A colour choice implies a new choice between two finishes without
     settling either one. -->

# Beetle and two finishes

If the car is green it has a matte finish. If blue, it is glossy. What can
we say about the finish?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Each colour comes with its own finish.

### matte(?car) if

- green(?car)

### glossy(?car) if

- blue(?car)

Either finish makes the car varnished.

### varnished(?car) if

- matte(?car)

### varnished(?car) if

- glossy(?car)

## Questions

- certain varnished(?car)
- open matte(?car)
- open glossy(?car)

## Checks

Every car is varnished, and matte can still go either way.

### car(?car) only if

- certain varnished(?car)
- not certain matte(?car)
- not certain never matte(?car)

## Expectations

- [x] certain varnished(beetle)
- [ ] certain matte(beetle)
- [ ] certain glossy(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
