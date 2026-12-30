<!-- Three of the four combinations lead to an inspection, and the open case
     names the car that escapes. -->

# Beetle and the missing corner

Three of the four combinations of colour and finish require an inspection.
Is that enough to require one now?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

### matte(?car) or glossy(?car)

- car(?car)

There is no rule for a blue and glossy car.

### inspect(?car)

- green(?car)
- matte(?car)

### inspect(?car)

- green(?car)
- glossy(?car)

### inspect(?car)

- blue(?car)
- matte(?car)

## Questions

- certain inspect(?car)
- open inspect(?car)

## Checks

The inspection can go either way, so it is neither certain nor ruled out.

### car(?car)

- not certain inspect(?car)
- not certain never inspect(?car)

## Expectations

- [x] open inspect(beetle)
- [ ] certain inspect(beetle)
- [ ] certain green(beetle)
- [ ] certain matte(beetle)
