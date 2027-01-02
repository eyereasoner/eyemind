# Exact decimals and doubles in Logic Markdown

*Money adds up exactly, and the numbers of a sensor do as well as they can.*

[exact-decimals-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/exact-decimals-md.md) · [data/exact-decimals-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/exact-decimals-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/exact-decimals-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/exact-decimals-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/exact-decimals-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=exact-decimals-md)

## The question

An invoice of 0.1 and 0.2 should total 0.3, also beyond the range where a
double holds every integer, while two sensor readings of 0.1 and 0.2 are
doubles. How does a page over RDF data keep the two kinds of number apart?

## Intuitive answer

By leaving each number as it was meant. An amount of money is a decimal: 0.1 and 0.2 make exactly 0.3, as on paper. A
sensor reading is a double, which cannot hold 0.1 exactly, just as you cannot write one third with a few digits. There
the sum is 0.30000000000000004. The rules never mix the two.

## Historical background

In 1585 Simon Stevin from Bruges published *De Thiende*, twenty-nine pages
on calculating with decimal fractions. Stevin wrote it for stargazers,
surveyors, carpet-makers, wine-gaugers, mint-masters and "all kind of
merchants", and expected that money, measures and weights would become
decimal too. The invoice in this example is for those merchants. Its tenths
stay tenths, while the sensors may use doubles.
[Simon Stevin](https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/) · [XML Schema Part 2](https://www.w3.org/TR/xmlschema-2/)

## What we tell eyemind

The page never says which numbers are exact. The data does: `0.1` is a decimal and `0.1e0` a floating-point number, and each keeps its kind.

```markdown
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
```

## What eyemind concludes

```text
### total(?invoice, ?total)

- total([the invoice], 0.3)
- total([the large invoice], 9007199254740993.3)

### measured(?sensor, ?sum)

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### ratio(?ratio, ?value)

- ratio([an eighth], 0.125)
- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)
```

The invoices are exact, even with 17 digits. The readings add to 0.30000000000000004. An eighth is exact, and a third is rounded after 34 digits.

## What the proof establishes

The verdict is **checked**. The checker repeats the sums with the same kinds of number, so it finds the same last digit.

## Try it

```sh
node bin/eyemind.js examples/exact-decimals-md.md examples/data/exact-decimals-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/exact-decimals-md.md examples/data/exact-decimals-md.ttl
```

Write the two readings in the data as `0.1, 0.2`. They are decimals now, the sum is 0.3, and the check about the sensor fails.
