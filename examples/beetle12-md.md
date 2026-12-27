<!-- Recursive proof by cases covers blue and all eight leaves of the green
     branch to show that the beetle is beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination
     Run with shared/binary-cases.md. -->

# Beetle with nested alternatives

Blue leads straight to beauty. Green opens a tree of choices. Does every
path lead to beauty?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |
| beetle | pretty | pretty1 | pretty2 |
| beetle | nice | nice1 | nice2 |
| beetle | pretty1 | pretty11 | pretty12 |
| beetle | pretty2 | pretty21 | pretty22 |
| beetle | nice1 | nice11 | nice12 |
| beetle | nice2 | nice21 | nice22 |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | pretty11 | beautiful |
| beetle | pretty12 | beautiful |
| beetle | pretty21 | beautiful |
| beetle | pretty22 | beautiful |
| beetle | nice11 | beautiful |
| beetle | nice12 | beautiful |
| beetle | nice21 | beautiful |
| beetle | nice22 | beautiful |
| beetle | blue | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [ ] holds(beetle, green)
- [ ] holds(beetle, nice)
- [ ] holds(beetle, pretty)
