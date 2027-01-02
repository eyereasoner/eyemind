<!-- Orders in an RDF file, and a rule that ships what is paid and not on hold. Shows what `not` means: the data and the rules do
     not say so. -->

# What may we conclude from silence?

The file says nothing about a hold on order 1. We take that to mean: **there is none**.

## Data

- status(?order, ?status) is [status](https://example.org/orders/status)
- hold(?order, ?reason) is [hold](https://example.org/orders/hold)

## Rules

### held(?order) if

- hold(?order, ?reason)

### ship(?order) if

- status(?order, [paid])
- not held(?order)

### waits(?order, ?reason) if

- status(?order, [paid])
- hold(?order, ?reason)

### waits(?order, payment) if

- status(?order, [open])

## Questions

- ship(?order)
- waits(?order, ?reason)

## Checks

Each order ships or waits, and never both.

### ship(?order) only if

- count(waits(?order, ?reason)) = 0
- count(ship(?a)) + count(waits(?b, ?reason)) = count(status(?c, ?status))

## Expectations

- [x] ship([order 1])
- [x] waits([order 2], [address check])
- [x] waits([order 3], payment)

[order 1]: https://example.org/orders/o1
[order 2]: https://example.org/orders/o2
[order 3]: https://example.org/orders/o3
[paid]: https://example.org/orders/paid
[open]: https://example.org/orders/open
[address check]: https://example.org/orders/addressCheck
