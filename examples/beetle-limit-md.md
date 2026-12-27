<!-- Two independent choices cover all four routes to inspection but binary
     propagation misses the conclusion.
     Run with shared/binary-cases.md. -->

# Beetle and the missing conclusion

All four combinations require inspection. Can the basic rules put the four
rows together?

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

- [ ] holds(beetle, inspect)
- [ ] holds(beetle, green)
- [ ] holds(beetle, matte)
- [x] unresolved(beetle, inspect)
- [ ] denied(beetle, inspect)
