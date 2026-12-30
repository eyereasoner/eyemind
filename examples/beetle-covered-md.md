<!-- Every combination of colour and finish leads to an inspection, which is
     certain although both stay open. -->

# Beetle and all four corners

The fourth combination now requires an inspection too. Can we settle the
question without looking at the car?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### matte(?car) or glossy(?car) if

- car(?car)

Every colour and every finish.

### inspect(?car) if

- green(?car)
- matte(?car)

### inspect(?car) if

- green(?car)
- glossy(?car)

### inspect(?car) if

- blue(?car)
- matte(?car)

### inspect(?car) if

- blue(?car)
- glossy(?car)

## Questions

- certain inspect(?car)
- open inspect(?car)
- open green(?car)

## Checks

Every car needs an inspection, and neither choice is settled.

### car(?car) only if

- certain inspect(?car)
- not certain green(?car)
- not certain matte(?car)

## Expectations

- [x] certain inspect(beetle)
- [ ] certain green(beetle)
- [ ] certain matte(beetle)
