# QUDT quantities in Logic Markdown

*Bring a speed, a temperature, a gain and a length to units in which you can compare them.*

[quantities-qudt-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/quantities-qudt-md.md) · [data/quantities-qudt-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quantities-qudt-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quantities-qudt-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quantities-qudt-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quantities-qudt-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quantities-qudt-md)

## The question

Can measurements in different units be compared in a common unit?

## Intuitive answer

Yes, as you can compare prices once they are all in euros. Turn each measurement into the same kind of unit first. The
car turns out to go 10 metres per second, and the table is 2 metres long. For a temperature you must also shift the
zero, since 0 °F is not the same as no temperature at all.

## Historical background

The International System of Units was adopted in 1960 to make measurements
comparable across existing unit systems. QUDT makes units, quantities, and
conversion data available as linked data. The examples show how measurements
recorded in several conventions can be put on a common basis.
[BIPM, the International System of Units](https://www.bipm.org/en/measurement-units/) · [QUDT overview](https://www.qudt.org/pages/QUDToverviewPage.html)

## What we tell eyemind

With `--qudt` every measurement gets a normalized quantity: a number and an SI unit. The page reads those, and goes on calculating with them.

```markdown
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
```

## What eyemind concludes

```text
### si(?thing, ?value, ?unit)

- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- si([room], 293.15000000000003e0, [kelvin])
- si([table], 2.0e0, [metre])

### celsius(?thing, ?degrees)

- celsius([room], 20)

### tables(?number)

- tables(2)
```

The car goes 10 metres per second and the table is 2 metres long. The room has 293.15 kelvin, which is 20 degrees Celsius, and 20 decibels are a factor of 100.

## What the proof establishes

The verdict is **checked**. The checker repeats the conversions, with the factor and the zero point of each unit. The cubit comes from the data, which says that it is half a metre.

## Try it

```sh
node bin/eyemind.js --qudt examples/quantities-qudt-md.md examples/data/quantities-qudt-md.ttl
node bin/eyemind.js --prove-and-check --to md --qudt examples/quantities-qudt-md.md examples/data/quantities-qudt-md.ttl
```

Change 36 km/h to 72 km/h in the data, and remove the expectations. The car now goes 20 metres per second.
