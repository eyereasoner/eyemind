<!-- Invoices add decimal prices without rounding, while the readings of a sensor are floating-point numbers. Shows that a
     page keeps the kind of each number in the data, and that a third is rounded late. -->

# Is 0.1 + 0.2 equal to 0.3?

With money it is. With a sensor it is **almost** so.

## Data

- price(?invoice, ?price) is [price](https://example.org/numbers/price)
- reading(?sensor, ?value) is [reading](https://example.org/numbers/reading)
- top(?ratio, ?n) is [numerator](https://example.org/numbers/numerator)
- bottom(?ratio, ?n) is [denominator](https://example.org/numbers/denominator)

## Rules

### invoice(?invoice) if

- price(?invoice, ?price)

### total(?invoice, ?total) if

- invoice(?invoice)
- ?total = sum(?price for price(?invoice, ?price))

### sensor(?sensor) if

- reading(?sensor, ?value)

### measured(?sensor, ?sum) if

- sensor(?sensor)
- ?sum = sum(?value for reading(?sensor, ?value))

### ratio(?ratio, ?value) if

- top(?ratio, ?n)
- bottom(?ratio, ?d)
- ?value = ?n / ?d

## Questions

- total(?invoice, ?total)
- measured(?sensor, ?sum)
- ratio(?ratio, ?value)

## Checks

Take one price off a total, and the other one is left. Exactly.

### total(?invoice, ?total) only if

- price(?invoice, ?price)
- price(?invoice, ?other)
- ?price < ?other
- ?total - ?other = ?price

The sum of the sensor is not 0.3, but close to it.

### measured(?sensor, ?sum) only if

- ?sum > 0.3
- ?sum < 0.3000001

### ratio(?ratio, ?value) only if

- top(?ratio, ?n)
- bottom(?ratio, ?d)
- abs(?value * ?d - ?n) < 0.000000000000000000000000000001

## Expectations

- [x] total([the invoice], 0.3)
- [x] total([the large invoice], 9007199254740993.3)
- [x] ratio([an eighth], 0.125)

[the invoice]: https://example.org/numbers/invoice
[the large invoice]: https://example.org/numbers/largeInvoice
[an eighth]: https://example.org/numbers/eighth
