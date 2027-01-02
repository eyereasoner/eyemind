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
