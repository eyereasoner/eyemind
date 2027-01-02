<!-- A small swing takes 2 pi sqrt(L / g) seconds. Shows a unit that is converted with a table, floats, and a result held against two
     tolerances. Historical background: Christiaan Huygens, Horologium Oscillatorium (1673). -->

# Does it swing in two seconds?

The string is 100 centimeters long. The formula wants **meters**.

## Facts

- length(bench, 100, cm)
- length(clock, 0.25, m)

- meters(m, 1)
- meters(cm, 0.01)

- gravity(9.81)

What we hope for, in seconds, and how far off it may be.

- target(bench, 2, 0.01)
- target(bench, 2, 0.001)

## Rules

### long(?what, ?meters) if

- length(?what, ?number, ?unit)
- meters(?unit, ?factor)
- ?meters = ?number * ?factor

### period(?what, ?seconds) if

- long(?what, ?meters)
- gravity(?g)
- ?meters > 0
- ?seconds = 2 * pi * sqrt(?meters / ?g)

### off(?what, ?target, ?error) if

- target(?what, ?target, ?most)
- period(?what, ?seconds)
- ?error = abs(?seconds - ?target)

### test(?what, ?target, ?most, passed) if

- target(?what, ?target, ?most)
- off(?what, ?target, ?error)
- ?error < ?most

### test(?what, ?target, ?most, failed) if

- target(?what, ?target, ?most)
- off(?what, ?target, ?error)
- ?error >= ?most

## Questions

- period(?what, ?seconds)
- off(?what, ?target, ?error)
- test(?what, ?target, ?most, ?result)

## Checks

From the period you can find the length again.

### period(?what, ?seconds) only if

- long(?what, ?meters)
- abs(9.81 * (?seconds / (2 * pi)) ^ 2 - ?meters) < 0.000001

### test(?what, ?target, ?most, ?result) only if

- count(test(?what, ?target, ?most, ?any)) = 1

### off(?what, ?target, ?error) only if

- ?error > 0

## Expectations

- [x] long(bench, 1.00)
- [x] test(bench, 2, 0.01, passed)
- [x] test(bench, 2, 0.001, failed)
