<!-- Three vehicles need inspection, even when two checks must be combined
     within a single case.
     Run with shared/binary-cases.md shared/covered-cases.md shared/joint-effects.md. -->

# Beetle and conditional choices

The Beetle needs one test per colour. The van needs different tests in
adjacent cells of its colour and finish table. The truck needs two checks
together. Which vehicles must we inspect?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| van | green | blue |
| van | matte | glossy |
| truck | green | blue |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | matte | glossy |
| beetle | blue | metallic | pearl |
| truck | green | matte | glossy |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | green | matte | paint test |
| beetle | glossy | green | paint test |
| beetle | blue | metallic | coating test |
| beetle | blue | pearl | coating test |
| van | green | matte | paint test |
| van | green | glossy | coating test |
| van | blue | matte | coating test |
| van | blue | glossy | paint test |
| truck | green | matte | texture |
| truck | matte | green | thickness |
| truck | texture | thickness | inspect |
| truck | green | glossy | shine |
| truck | glossy | green | adhesion |
| truck | shine | adhesion | inspect |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | paint test | inspect |
| beetle | coating test | inspect |
| van | paint test | inspect |
| van | coating test | inspect |
| truck | blue | inspect |

### caseTarget

| Vehicle | Target |
| --- | --- |
| van | inspect |
| truck | inspect |

## Questions

- leads(beetle, green, paint test)
- leads(beetle, blue, coating test)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, inspect)
- [ ] holds(beetle, paint test)
- [ ] holds(beetle, coating test)
- [x] holds(van, inspect)
- [x] holds(truck, inspect)
- [ ] holds(truck, texture)
- [ ] holds(van, coating test)
