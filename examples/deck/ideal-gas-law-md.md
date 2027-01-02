# Pressure from the ideal gas law in Logic Markdown

*Calculate the pressure in a gas cell exactly and compare it with a band around one atmosphere.*

[ideal-gas-law-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/ideal-gas-law-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ideal-gas-law-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ideal-gas-law-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ideal-gas-law-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ideal-gas-law-md)

## The question

A gas cell holds one mole at 300 K in 0.024 m³. With the rounded gas constant
8 J/(mol·K), what is its pressure, and does it lie strictly between 95000 and
105000 Pa?

## Intuitive answer

It is 100,000 pascal, and yes. Imagine little balls in a box that bounce against the walls. More balls or faster
balls, which means warmer, push harder. A larger box gives each wall fewer bumps. So multiply amount and temperature,
and divide by the space. The result is close to the air pressure around us.

## Historical background

Émile Clapeyron combined Boyle's law, Charles's law and Avogadro's law into
the ideal gas law in 1834, in his *Mémoire sur la puissance motrice de la
chaleur*. Here the law is one rule, with the rounded constant as part of an
illustrative calculation.
[Ideal gas law](https://en.wikipedia.org/wiki/Ideal_gas_law)

## What we tell eyemind

The rule solves the law for the pressure. The check puts the result back into it.

```markdown
<!-- A gas cell holds one mole at 300 kelvin in 0.024 cubic meters. Its pressure follows from
     the ideal gas law, P V = n R T, with the gas constant rounded to 8 joules per mole and kelvin.
     Shows an exact calculation with decimals and two comparisons. -->

# What is the pressure in the cell?

The ideal gas law says that pressure times volume is amount times gas constant times temperature.

## Facts

One mole, at 300 kelvin, in 24 liters. The gas constant is rounded to 8.

- cell(cell 1, 1, 300, 0.024)
- gasConstant(8)

The pressure is near that of the atmosphere between these two limits, in pascal.

- band(95000, 105000)

## Rules

### pressure(?cell, ?pascal) if

- cell(?cell, ?moles, ?kelvin, ?volume)
- gasConstant(?r)
- ?volume > 0
- ?pascal = ?moles * ?r * ?kelvin / ?volume

### nearAtmospheric(?cell) if

- pressure(?cell, ?pascal)
- band(?low, ?high)
- ?pascal > ?low
- ?pascal < ?high

## Questions

- pressure(?cell, ?pascal)
- nearAtmospheric(?cell)

## Checks

Put the pressure back into the law. Both sides must be equal.

### pressure(?cell, ?pascal) only if

- cell(?cell, ?moles, ?kelvin, ?volume)
- gasConstant(?r)
- ?pascal * ?volume = ?moles * ?r * ?kelvin

## Expectations

- [x] pressure(cell 1, 100000)
- [x] nearAtmospheric(cell 1)
```

## What eyemind concludes

```text
### pressure(?cell, ?pascal)

- pressure(cell 1, 100000)

### nearAtmospheric(?cell)

- nearAtmospheric(cell 1)
```

The pressure is exactly 100000 pascal, because the numbers of the page are exact decimals. It lies inside the band.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation and both comparisons. The result is only as good as the model and its rounded constant.

## Try it

```sh
node bin/eyemind.js examples/ideal-gas-law-md.md
node bin/eyemind.js --prove-and-check --to md examples/ideal-gas-law-md.md
```

Replace the constant 8 by 8.314462618 and remove the first expectation. The pressure rises to almost 103931 pascal, still inside the band.
