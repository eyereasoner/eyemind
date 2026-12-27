<!-- Each colour guarantees inspection across both finishes, resolving the
     original open question.
     Run with shared/binary-cases.md shared/covered-cases.md. -->

# Beetle and a recovered conclusion

Keep one colour fixed while checking both finishes. Repeat for the other
colour. Can we now settle the inspection question?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| beetle | matte | glossy |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | green | matte | inspect |
| beetle | green | glossy | inspect |
| beetle | blue | matte | inspect |
| beetle | blue | glossy | inspect |

## Rules

### unresolved(?car, inspect)

- either(?car, green, blue)
- not holds(?car, inspect)
- not denied(?car, inspect)

## Questions

- unresolved(beetle, inspect)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, inspect)
- [ ] holds(beetle, green)
- [ ] holds(beetle, matte)
- [ ] unresolved(beetle, inspect)
- [ ] denied(beetle, inspect)
