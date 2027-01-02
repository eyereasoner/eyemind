<!-- A formula as a tree: numbers at the bottom, and operations above them. Shows how a value waits for the values below it, with a
     counter for the levels. -->

# What is the value of this tree?

`(2 * 3) + (10 - 4)` has a plus at the top. But you cannot **start** there.

## Facts

The numbers at the bottom.

- leaf(a, 2)
- leaf(b, 3)
- leaf(c, 10)
- leaf(d, 4)

Above them, a name, an operation, and its left and right part.

- node(product, times, a, b)
- node(difference, minus, c, d)
- node(total, plus, product, difference)

- top(total)

## Rules

### value(0, ?name, ?number) if

- leaf(?name, ?number)

What is known stays known one level higher.

### value(?next, ?name, ?value) if

- value(?n, ?name, ?value)
- ?next = ?n + 1
- ?next <= 2

### value(?next, ?name, ?value) if

- node(?name, plus, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l + ?r

### value(?next, ?name, ?value) if

- node(?name, minus, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l - ?r

### value(?next, ?name, ?value) if

- node(?name, times, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l * ?r

### result(?value) if

- top(?name)
- value(2, ?name, ?value)

## Questions

- result(?value)
- value(1, ?name, ?value)

## Checks

The tree written out as one sum.

### result(?value) only if

- leaf(a, ?a)
- leaf(b, ?b)
- leaf(c, ?c)
- leaf(d, ?d)
- ?value = ?a * ?b + ?c - ?d

## Expectations

- [x] result(12)
- [x] value(1, product, 6)
- [x] value(1, difference, 6)
- [x] value(1, a, 2)
