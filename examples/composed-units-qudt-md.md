<!-- Readings in nanograms per cubic metre, vehicles per hour, kilohours and other units that the data puts together from known ones. The QUDT profile converts them,
     and this page lists the results, and what has no conversion. -->

# How do you convert a unit that nobody has heard of?

A kilohour is a thousand hours. You did not look that up: you **put it together**.

## Data

- text(?thing, ?text) is [normalized literal]
- converted(?thing, ?quantity) is [normalized quantity]
- number(?quantity, ?value) is [numeric value]
- from(?quantity, ?unit) is [source unit]
- cost(?thing, ?quantity) is [cost]
- unknown(?quantity, ?unit) is [unresolved unit]
- pieces(?unit, ?factor) is [factor unit]

## Rules

### reading(?thing, ?text) if

- text(?thing, ?text)

### price(?thing, ?unit) if

- cost(?thing, ?quantity)
- unknown(?quantity, ?unit)

### compound(?unit) if

- pieces(?unit, ?factor)

A unit made of two pieces, and what was measured in it.

### composed(?thing, ?unit) if

- converted(?thing, ?quantity)
- from(?quantity, ?unit)
- compound(?unit)

The running time in days.

### days(?thing, ?number) if

- converted([pump], ?quantity)
- number(?quantity, ?seconds)
- converted(?thing, ?quantity)
- ?number = floor(?seconds / 86400)

## Questions

- reading(?thing, ?text)
- composed(?thing, ?unit)
- days(?thing, ?number)
- price(?thing, ?unit)

## Checks

What has a price has no physical reading.

### price(?thing, ?unit) only if

- count(reading(?thing, ?text)) = 0

### composed(?thing, ?unit) only if

- count(reading(?thing, ?text)) = 1
- count(pieces(?unit, ?factor)) = 2

Two thousand hours are 83 days and a bit.

### days(?thing, ?number) only if

- ?number = floor(2000 / 24)

## Expectations

- [x] days([pump], 83)
- [ ] composed([benzene], [vehicles per hour])
- [x] reading([benzene], 5e-12 kg/m3)
- [x] reading([bridge], 0.5 s-1)
- [x] reading([pump], 7200000.0 s)
- [x] reading([screen], 500.0 cd.m-2)
- [x] composed([bridge], [vehicles per hour])
- [x] price([repair], [US dollar])

[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[source unit]: https://eyereasoner.github.io/eyemind/qudt#sourceUnit
[unresolved unit]: https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit
[numeric value]: http://qudt.org/schema/qudt/numericValue
[factor unit]: http://qudt.org/schema/qudt/hasFactorUnit
[cost]: https://example.org/readings#cost
[benzene]: https://example.org/readings#benzene
[bridge]: https://example.org/readings#bridge
[pump]: https://example.org/readings#pump
[screen]: https://example.org/readings#screen
[repair]: https://example.org/readings#repair
[vehicles per hour]: https://example.org/readings#vehicles-per-hour
[US dollar]: http://qudt.org/vocab/unit/CCY_USD
