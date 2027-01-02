<!-- Two formulas, as lists inside lists, use a sensor reading. Shows recursion over the parts of a formula with a
     counter for the levels, and a check that the shorter formula has the same value. -->

# What can we calculate before the sensor answers?

In `2 * 3 + reading * 4`, the first part does not need the sensor. The second one **has to wait**.

## Facts

- formula(mixed, (plus, (times, 2, 3), (times, reading, 4)))
- formula(constant, (times, (plus, 2, 3), 4))

- asked(mixed, 5)
- asked(mixed, 9)
- asked(constant, 0)

- levels(3)

## Rules

Take the formulas apart.

### part(?formula) if

- formula(?name, ?formula)

### part(?left) if

- part((?what, ?left, ?right))

### part(?right) if

- part((?what, ?left, ?right))

### fork((?what, ?left, ?right)) if

- part((?what, ?left, ?right))

### waits(reading) if

- part(reading)

### waits((?what, ?left, ?right)) if

- part((?what, ?left, ?right))
- waits(?left)

### waits((?what, ?left, ?right)) if

- part((?what, ?left, ?right))
- waits(?right)

Work from the inside out, one level at a time. With a reading, every part gets a value.

### value(0, ?reading, reading, ?reading) if

- asked(?name, ?reading)

### value(0, ?reading, ?part, ?part) if

- asked(?name, ?reading)
- part(?part)
- not fork(?part)
- ?part != reading

What is ready stays ready.

### value(?next, ?reading, ?part, ?value) if

- value(?n, ?reading, ?part, ?value)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### value(?next, ?reading, (plus, ?left, ?right), ?value) if

- value(?n, ?reading, ?left, ?a)
- value(?n, ?reading, ?right, ?b)
- part((plus, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?value = ?a + ?b

### value(?next, ?reading, (times, ?left, ?right), ?value) if

- value(?n, ?reading, ?left, ?a)
- value(?n, ?reading, ?right, ?b)
- part((times, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?value = ?a * ?b

A part that does not wait becomes its value, whatever the reading is. Everything else stays, with shorter parts.

### short(0, ?part, ?value) if

- value(3, ?reading, ?part, ?value)
- not waits(?part)

### short(0, reading, reading) if

- part(reading)

### short(?next, (?what, ?left, ?right), (?what, ?a, ?b)) if

- short(?n, ?left, ?a)
- short(?n, ?right, ?b)
- part((?what, ?left, ?right))
- waits((?what, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### short(?next, ?part, ?shorter) if

- short(?n, ?part, ?shorter)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### folded(?name, ?shorter) if

- formula(?name, ?formula)
- levels(?most)
- short(?most, ?formula, ?shorter)

### result(?name, ?reading, ?value) if

- asked(?name, ?reading)
- formula(?name, ?formula)
- levels(?most)
- value(?most, ?reading, ?formula, ?value)

## Questions

- folded(?name, ?shorter)
- result(?name, ?reading, ?value)

## Checks

Calculate with the shorter formula. It gives the same as the whole one.

### result(mixed, ?reading, ?value) only if

- asked(mixed, ?reading)
- folded(mixed, (plus, ?a, (times, reading, ?b)))
- ?value = ?a + ?reading * ?b

### result(constant, ?reading, ?value) only if

- asked(constant, ?reading)
- folded(constant, ?value)

## Expectations

- [x] folded(mixed, (plus, 6, (times, reading, 4)))
- [ ] folded(mixed, 6)
- [x] folded(constant, 20)
- [x] result(mixed, 5, 26)
- [x] result(mixed, 9, 42)
- [x] result(constant, 0, 20)
