# Composed QUDT units in Logic Markdown

*Put a unit together from known pieces, and a reading in it can be converted.*

[composed-units-qudt-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/composed-units-qudt-md.md) · [data/composed-units-qudt-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/composed-units-qudt-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/composed-units-qudt-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/composed-units-qudt-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/composed-units-qudt-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=composed-units-qudt-md)

## The question

Not every unit is in QUDT, let alone in eyemind's offline catalog, but most
can be composed from units that are. Can readings in such units still be
normalized to SI?

## Intuitive answer

Yes. A unit is put together like a word from syllables. Micrograms per cubic metre: you know "micro", you know "gram"
and you know "cubic metre", so you can work it out without a table. A price in dollars is different. No fixed number
turns dollars into a unit of physics, so eyemind only reports it.

## Historical background

The International System of Units was published in 1960. One reason for
making it was that the older centimetre–gram–second units had split into
several systems that did not agree on electricity. The new system kept a few
base units and composed all others from them. The same recipe helps here. A
unit missing from the catalog can still be built from units that are in it.
[International System of Units](https://en.wikipedia.org/wiki/International_System_of_Units) · [QUDT](https://www.qudt.org/pages/QUDToverviewPage.html)

## What we tell eyemind

The data describes a new unit by its pieces, such as vehicles and hours. With `--qudt` eyemind works out the factor. The page reads the results and adds the pump's time in days.

```markdown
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
```

## What eyemind concludes

```text
### reading(?thing, ?text)

- reading([benzene], 5e-12 kg/m3)
- reading([bridge], 0.5 s-1)
- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- reading([pump], 7200000.0 s)
- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)
- reading([screen], 500.0 cd.m-2)
- reading(<https://example.org/readings#sensor>, 0.00025 s)

### composed(?thing, ?unit)

- composed([benzene], <https://example.org/readings#ng-per-m3>)
- composed([bridge], [vehicles per hour])
- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

### days(?thing, ?number)

- days([pump], 83)

### price(?thing, ?unit)

- price([repair], [US dollar])
```

All physical readings are in SI units, such as 0.5 per second for the traffic on the bridge. The pump ran for 83 days. The repair in dollars has no conversion.

## What the proof establishes

The verdict is **checked**. The checker puts each unit together again from its pieces and repeats the conversion.

## Try it

```sh
node bin/eyemind.js --qudt examples/composed-units-qudt-md.md examples/data/composed-units-qudt-md.ttl
node bin/eyemind.js --prove-and-check --to md --qudt examples/composed-units-qudt-md.md examples/data/composed-units-qudt-md.ttl
```

Change `floor` to `round` in the rule for the days. The answer stays 83, as 2000 hours are 83 days and 8 hours.
