<!-- Three orders, one of them with a wrong address. Nobody wrote down that it is on hold: a rule finds that out. Shows that `not`
     waits until all holds are known. -->

# Which order may leave?

Nothing in the facts says "hold". Yet one order is on hold. **Who looks too early will miss it.**

## Facts

- status(order 1, paid)
- status(order 2, paid)
- status(order 3, open)

- address(order 1, verified)
- address(order 2, unverified)
- address(order 3, verified)

## Rules

### hold(?order, address check) if

- address(?order, unverified)

### held(?order) if

- hold(?order, ?reason)

### ship(?order) if

- status(?order, paid)
- not held(?order)

## Questions

- hold(?order, ?reason)
- ship(?order)

## Checks

An order that leaves is paid, and its address is right.

### ship(?order) only if

- address(?order, verified)
- status(?order, paid)

### hold(?order, ?reason) only if

- count(ship(?order)) = 0

## Expectations

- [x] hold(order 2, address check)
- [x] ship(order 1)
- [ ] ship(order 2)
- [ ] ship(order 3)
