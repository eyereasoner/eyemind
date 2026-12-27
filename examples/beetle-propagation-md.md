<!-- A colour choice implies a new choice between two finishes without
     settling either one. -->

# Beetle and two finishes

If the car is green it has a matte finish. If blue, it is glossy. What can
we say about the finish?

## Facts

### car

| Vehicle |
| --- |
| beetle |

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

Each colour comes with its own finish.

### matte(?car)

- green(?car)

### glossy(?car)

- blue(?car)

Either finish makes the car varnished.

### varnished(?car)

- matte(?car)

### varnished(?car)

- glossy(?car)

## Questions

- certain varnished(?car)
- open matte(?car)
- open glossy(?car)

## Expectations

- [x] certain varnished(beetle)
- [ ] certain matte(beetle)
- [ ] certain glossy(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
