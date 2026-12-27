<!-- A colour choice implies a new choice between two finishes without settling
     either one.
     Run with shared/binary-cases.md. -->

# Beetle and two finishes

If the car is green it has a matte finish. If blue, it is glossy. What can
we say about the finish?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | matte |
| beetle | blue | glossy |

## Questions

- either(beetle, matte, glossy)
- holds(?vehicle, ?property)

## Expectations

- [ ] holds(beetle, matte)
- [ ] holds(beetle, glossy)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
- [x] either(beetle, matte, glossy)
