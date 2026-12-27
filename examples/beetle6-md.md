<!-- Ruling out beautiful cars eliminates blue and pretty in succession, so the
     beetle must be green and nice.
     See https://en.wikipedia.org/wiki/Disjunctive_syllogism
     Run with shared/binary-cases.md. -->

# Beetle with impossible alternatives

A car cannot be beautiful here. Can we use that information twice, first
to settle the colour and then to settle a property of that colour?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | blue | beautiful |
| beetle | pretty | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

### denied(?car, beautiful)

- car(?car)

## Questions

- holds(beetle, nice)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, nice)
- [x] holds(beetle, green)
- [ ] holds(beetle, blue)
- [ ] holds(beetle, pretty)
