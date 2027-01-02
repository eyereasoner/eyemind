<!-- A sensor sends its reading as single characters. Shows a list of digits that becomes a number, while the name
     keeps its zeros, and readings that are refused because one character is no digit. -->

# What does 0042 mean?

In a name the zeros matter. In a number they do not.

## Facts

- reading(first, (0, 0, 4, 2))
- reading(second, (7))
- reading(signed, ("-", 4, 2))
- reading(letters, (4, x))
- reading(empty, ())

- digit(0)
- digit(1)
- digit(2)
- digit(3)
- digit(4)
- digit(5)
- digit(6)
- digit(7)
- digit(8)
- digit(9)

## Rules

Each next digit makes the number ten times as large, and adds itself.

### read(?sensor, 1, ?rest, ?digit) if

- reading(?sensor, (?digit, ...?rest))
- digit(?digit)

### read(?sensor, ?next, ?rest, ?number) if

- read(?sensor, ?n, (?digit, ...?rest), ?before)
- digit(?digit)
- ?next = ?n + 1
- ?next <= 20
- ?number = 10 * ?before + ?digit

### number(?sensor, ?number) if

- read(?sensor, ?n, (), ?number)

The name keeps every digit.

### name(?sensor, (sensor, ...?digits)) if

- number(?sensor, ?number)
- reading(?sensor, ?digits)

### good(?sensor) if

- number(?sensor, ?number)

### refused(?sensor) if

- reading(?sensor, ?characters)
- not good(?sensor)

## Questions

- name(?sensor, ?name)
- number(?sensor, ?number)
- refused(?sensor)

## Checks

A number is smaller than 1 with as many zeros as there are digits.

### number(?sensor, ?number) only if

- reading(?sensor, ?digits)
- ?number >= 0
- ?number < 10 ^ length(?digits)

### name(?sensor, (sensor, ...?digits)) only if

- reading(?sensor, ?digits)

## Expectations

- [x] name(first, (sensor, 0, 0, 4, 2))
- [x] number(first, 42)
- [x] number(second, 7)
- [x] refused(signed)
- [x] refused(letters)
- [x] refused(empty)
- [ ] refused(first)
- [ ] name(empty, (sensor))
