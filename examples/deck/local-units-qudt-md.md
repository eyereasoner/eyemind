# Local units with QUDT in Logic Markdown

*Units with an explanation become kelvin, and a gas mark without one is reported.*

[local-units-qudt-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/local-units-qudt-md.md) · [data/local-units-qudt-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/local-units-qudt-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/local-units-qudt-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/local-units-qudt-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/local-units-qudt-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=local-units-qudt-md)

## The question

A lab digitizes old instrument logs. They write Fahrenheit with a local symbol,
`local-degF`, use the Réaumur scale, which QUDT does not define, and mention a
gas mark that nobody described. When a unit is not in QUDT, or not under the
name the data uses, can eyemind still normalize the readings with the unit
descriptions the data itself gives?

## Intuitive answer

Yes, as long as the data explains its own words. "local-degF is just Fahrenheit" is enough. For Réaumur the data says
how large a degree is and where the scale begins. Nobody explained the gas mark, and eyemind does not guess: it says
that it does not know that unit.

## Historical background

Before the modern SI, thermometer makers used several scales. Daniel Gabriel
Fahrenheit reported experiments on boiling liquids to the Royal Society in
1724, and René-Antoine Ferchault de Réaumur presented his thermometer in 1730.
A conversion has to preserve each scale's own step size and zero, which is why
the unit descriptions carry both a multiplier and an offset.
[Fahrenheit's paper, Royal Society archive](https://makingscience.royalsociety.org/items/clp_6_68/paper-experimenta-circa-gradum-caloris-liquorum-nonnullorum-ebullientium-instituta-experiments-on-boiling-liquids-by-daniel-gabriel-fahrenheit) · [Réaumur's memoir, Mercure de France](https://bureaudumercure.org/mercure/element/text/2548538)

## What we tell eyemind

The data says that the local Fahrenheit is the usual one, and how to get from Réaumur to kelvin. With `--qudt` that is enough. The page reads the results, and also the units that nobody explained.

```markdown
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
```

## What eyemind concludes

```text
### kelvin(?thing, ?value, ?unit)

- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### celsius(?thing, ?degrees)

- celsius([freezer], -40)
- celsius([kettle], 100)
- celsius([patient], 37)

### unresolved(?thing, ?unit)

- unresolved([oven], [gas mark])
```

The patient has 37 degrees Celsius, the kettle 100 and the freezer 40 below zero. What gas mark 6 means, nobody said.

## What the proof establishes

The verdict is **checked**. The checker repeats each conversion with the numbers that the data gives for the unit.

## Try it

```sh
node bin/eyemind.js --qudt examples/local-units-qudt-md.md examples/data/local-units-qudt-md.ttl
node bin/eyemind.js --prove-and-check --to md --qudt examples/local-units-qudt-md.md examples/data/local-units-qudt-md.ttl
```

Remove the expectations, and change 98.6 to 104 in the data. The patient has a fever of 40 degrees.
