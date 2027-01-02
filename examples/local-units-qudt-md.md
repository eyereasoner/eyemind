<!-- Old instrument logs use a local Fahrenheit, the Réaumur scale and a gas mark. The QUDT profile converts what the data explains, and this page reads the results
     and the units that stay unknown. -->

# What did the old thermometer say?

A reading is worth something only when you know its unit. **The data has to explain its own words.**

## Data

- converted(?thing, ?quantity) is [normalized quantity]
- number(?quantity, ?value) is [numeric value]
- from(?quantity, ?unit) is [source unit]
- setting(?thing, ?quantity) is [setting]
- unknown(?quantity, ?unit) is [unresolved unit]
- text(?thing, ?text) is [normalized literal]

## Rules

### kelvin(?thing, ?value, ?unit) if

- converted(?thing, ?quantity)
- number(?quantity, ?value)
- from(?quantity, ?unit)

### celsius(?thing, ?degrees) if

- kelvin(?thing, ?value, ?unit)
- ?degrees = round(?value - 273.15)

### unresolved(?thing, ?unit) if

- setting(?thing, ?quantity)
- unknown(?quantity, ?unit)

## Questions

- kelvin(?thing, ?value, ?unit)
- celsius(?thing, ?degrees)
- unresolved(?thing, ?unit)

## Checks

Nothing is colder than zero kelvin, and a converted reading has a known unit.

### celsius(?thing, ?degrees) only if

- ?degrees > -273
- count(unresolved(?thing, ?unit)) = 0

### kelvin(?thing, ?value, ?unit) only if

- ?value > 0
- count(text(?thing, ?text)) = 1

## Expectations

- [x] text([patient], 310.15 K)
- [x] celsius([patient], 37)
- [x] celsius([kettle], 100)
- [x] celsius([freezer], -40)
- [x] unresolved([oven], [gas mark])
- [ ] unresolved([patient], [gas mark])

[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[numeric value]: http://qudt.org/schema/qudt/numericValue
[source unit]: https://eyereasoner.github.io/eyemind/qudt#sourceUnit
[unresolved unit]: https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit
[setting]: https://example.org/instrument-logs#setting
[gas mark]: https://example.org/instrument-logs#GasMark
[patient]: https://example.org/instrument-logs#patient
[kettle]: https://example.org/instrument-logs#kettle
[freezer]: https://example.org/instrument-logs#freezer
[oven]: https://example.org/instrument-logs#oven
