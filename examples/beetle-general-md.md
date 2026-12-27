<!-- Both colours guarantee beauty and visibility through different chains of
     properties.
     Run with shared/binary-cases.md. -->

# Beetle and two guarantees

Does every colour lead to the same two properties, even if one route takes
an extra step?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | nice |
| beetle | nice | beautiful |
| beetle | blue | beautiful |
| beetle | green | visible |
| beetle | blue | visible |

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [x] holds(beetle, visible)
- [ ] holds(beetle, nice)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
