<!-- Two alternatives share green, so the car must be green or eligible for an
     inspection. -->

# Beetle and a shared alternative

If the car is not green, what must the two choices agree on? Read each of
them as an inclusive choice.

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### green(?car) or striped(?car) if

- car(?car)

A blue car with stripes needs an inspection.

### inspect(?car) if

- blue(?car)
- striped(?car)

A green car and an inspected one are both accounted for.

### accounted_for(?car) if

- green(?car)

### accounted_for(?car) if

- inspect(?car)

## Questions

- certain accounted_for(?car)
- open green(?car)
- open inspect(?car)

## Checks

Every car is accounted for, and neither reason is settled.

### car(?car) only if

- certain accounted_for(?car)
- not certain green(?car)
- not certain inspect(?car)

## Expectations

- [x] certain accounted_for(beetle)
- [ ] certain green(beetle)
- [ ] certain inspect(beetle)
- [ ] certain striped(beetle)
