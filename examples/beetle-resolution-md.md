<!-- An explicit exclusion eliminates blue and then pretty, leaving green and
     nice.
     Run with shared/binary-cases.md. -->

# Beetle and explicit exclusions

The last table explicitly rules out beauty. Which other properties does
that rule out, and which does it establish?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | blue | beautiful |
| beetle | pretty | beautiful |

### denied

| Vehicle | Ruled out |
| --- | --- |
| beetle | beautiful |

## Questions

- holds(?vehicle, ?property)
- denied(?vehicle, ?property)

## Expectations

- [x] holds(beetle, green)
- [x] holds(beetle, nice)
- [ ] holds(beetle, beautiful)
- [ ] holds(beetle, pretty)
- [ ] holds(beetle, blue)
- [x] denied(beetle, blue)
- [x] denied(beetle, pretty)
