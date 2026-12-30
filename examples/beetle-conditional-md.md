<!-- Three vehicles need inspection, even when two checks must be combined
     within a single case. -->

# Beetle and conditional choices

The compact Beetle needs one test per colour. The van needs different tests
in adjacent cells of its colour and finish table. The truck needs two
checks together. Which vehicles must we inspect?

## Facts

- kind(beetle, compact)
- kind(van, van)
- kind(truck, truck)

## Rules

One of the two holds, and nobody says which.

### green(?vehicle) or blue(?vehicle)

- kind(?vehicle, ?kind)

### matte(?vehicle) or glossy(?vehicle)

- kind(?vehicle, van)

The finishes of a compact car depend on its colour, and so does the test.

### matte(?vehicle) or glossy(?vehicle)

- kind(?vehicle, compact)
- green(?vehicle)

### metallic(?vehicle) or pearl(?vehicle)

- kind(?vehicle, compact)
- blue(?vehicle)

### paint_test(?vehicle)

- kind(?vehicle, compact)
- green(?vehicle)
- matte(?vehicle)

### paint_test(?vehicle)

- kind(?vehicle, compact)
- green(?vehicle)
- glossy(?vehicle)

### coating_test(?vehicle)

- kind(?vehicle, compact)
- blue(?vehicle)
- metallic(?vehicle)

### coating_test(?vehicle)

- kind(?vehicle, compact)
- blue(?vehicle)
- pearl(?vehicle)

For a van the two tests alternate.

### paint_test(?vehicle)

- kind(?vehicle, van)
- green(?vehicle)
- matte(?vehicle)

### coating_test(?vehicle)

- kind(?vehicle, van)
- green(?vehicle)
- glossy(?vehicle)

### coating_test(?vehicle)

- kind(?vehicle, van)
- blue(?vehicle)
- matte(?vehicle)

### paint_test(?vehicle)

- kind(?vehicle, van)
- blue(?vehicle)
- glossy(?vehicle)

Each of these tests calls for an inspection.

### inspect(?vehicle)

- paint_test(?vehicle)

### inspect(?vehicle)

- coating_test(?vehicle)

A truck needs two checks at once, unless it is blue.

### inspect(?vehicle)

- kind(?vehicle, truck)
- blue(?vehicle)

### matte(?vehicle) or glossy(?vehicle)

- kind(?vehicle, truck)
- green(?vehicle)

### texture(?vehicle)

- kind(?vehicle, truck)
- green(?vehicle)
- matte(?vehicle)

### thickness(?vehicle)

- kind(?vehicle, truck)
- green(?vehicle)
- matte(?vehicle)

### inspect(?vehicle)

- texture(?vehicle)
- thickness(?vehicle)

### shine(?vehicle)

- kind(?vehicle, truck)
- green(?vehicle)
- glossy(?vehicle)

### adhesion(?vehicle)

- kind(?vehicle, truck)
- green(?vehicle)
- glossy(?vehicle)

### inspect(?vehicle)

- shine(?vehicle)
- adhesion(?vehicle)

## Questions

- certain inspect(?vehicle)
- open coating_test(?vehicle)

## Checks

No vehicle of any kind is forgotten, and no colour is settled.

### kind(?vehicle, ?kind)

- certain inspect(?vehicle)
- not certain green(?vehicle)
- not certain blue(?vehicle)

## Expectations

- [x] certain inspect(beetle)
- [x] certain inspect(van)
- [x] certain inspect(truck)
- [ ] certain paint_test(beetle)
- [ ] certain coating_test(beetle)
- [ ] certain texture(truck)
- [ ] certain coating_test(van)
- [ ] open coating_test(truck)
