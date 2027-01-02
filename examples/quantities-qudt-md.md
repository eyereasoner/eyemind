<!-- Four measurements in kilometres per hour, Fahrenheit, decibels and cubits. The QUDT profile converts them to SI units, and this page reads the numbers and
     compares them. -->

# How fast, how warm, how long?

36 kilometres per hour, 68 degrees Fahrenheit, 20 decibels, 4 cubits. **Convert first**, and then talk about it.

## Data

- converted(?thing, ?quantity) is [normalized quantity]
- number(?quantity, ?value) is [numeric value]
- unit(?quantity, ?unit) is [unit]
- text(?thing, ?text) is [normalized literal]

## Rules

### si(?thing, ?value, ?unit) if

- converted(?thing, ?quantity)
- number(?quantity, ?value)
- unit(?quantity, ?unit)

Zero degrees Celsius is 273.15 kelvin.

### celsius(?thing, ?degrees) if

- si(?thing, ?value, [kelvin])
- ?degrees = round(?value - 273.15)

A wall is four metres long. How many tables fit along it?

### tables(?number) if

- si([table], ?length, [metre])
- ?number = round(4 / ?length)

## Questions

- si(?thing, ?value, ?unit)
- celsius(?thing, ?degrees)
- tables(?number)

## Checks

The room is as warm as the original says: 68 in Fahrenheit.

### celsius(?thing, ?degrees) only if

- round(?degrees * 9 / 5 + 32) = 68

Each thing has one value.

### si(?thing, ?value, ?unit) only if

- count(si(?thing, ?any, ?other)) = 1
- count(text(?thing, ?text)) = 1

## Expectations

- [x] text([car], 10.0 m/s)
- [x] celsius([room], 20)
- [x] text([amplifier], 100.0 1)
- [x] text([table], 2.0 m)
- [x] tables(2)

[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[numeric value]: http://qudt.org/schema/qudt/numericValue
[unit]: http://qudt.org/schema/qudt/unit
[kelvin]: http://qudt.org/vocab/unit/K
[metre]: http://qudt.org/vocab/unit/M
[car]: https://example.org/measurements#car
[room]: https://example.org/measurements#room
[amplifier]: https://example.org/measurements#amplifier
[table]: https://example.org/measurements#table
