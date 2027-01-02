<!-- The formula of Heron of Alexandria needs only the three sides. Shows exact decimals up to the root, and a float after it. Source: Heron,
     Metrica, book I, proposition 8. -->

# How large is this triangle?

Take three sticks. First see whether they **meet**. Then the lengths alone give the area.

## Facts

- sides("right angle", 3, 4, 5)
- sides("all the same", 1, 1, 1)
- sides("two the same", 5, 5, 6)
- sides("all different", 7, 8, 9)
- sides(flat, 1, 2, 3)
- sides(decimals, 2.5, 4.7, 5.1)
- sides("too long", 1, 2, 4)
- sides("no side", 0, 2, 2)

## Rules

This is 16 times the area, times the area.

### product(?name, ?product) if

- sides(?name, ?a, ?b, ?c)
- ?a > 0
- ?b > 0
- ?c > 0
- ?product = (?a + ?b + ?c) * (?b + ?c - ?a) * (?c + ?a - ?b) * (?a + ?b - ?c)

### status(?name, triangle) if

- product(?name, ?product)
- ?product > 0

### status(?name, line) if

- product(?name, ?product)
- ?product = 0

### status(?name, impossible) if

- product(?name, ?product)
- ?product < 0

### status(?name, impossible) if

- sides(?name, ?a, ?b, ?c)
- min(?a, min(?b, ?c)) <= 0

### area(?name, ?area) if

- product(?name, ?product)
- ?product >= 0
- ?area = round(sqrt(?product) / 4 * 1000000) / 1000000

## Questions

- status(?name, ?status)
- area(?name, ?area)

## Checks

Another formula, with the squares of the sides, gives the same product.

### product(?name, ?product) only if

- sides(?name, ?a, ?b, ?c)
- ?product = 4 * ?a ^ 2 * ?b ^ 2 - (?a ^ 2 + ?b ^ 2 - ?c ^ 2) ^ 2

### area(?name, ?area) only if

- product(?name, ?product)
- abs(16 * ?area ^ 2 - ?product) < 0.01

Every three lengths have one status.

### sides(?name, ?a, ?b, ?c) only if

- count(status(?name, ?any)) = 1

## Expectations

- [x] status("right angle", triangle)
- [x] status(flat, line)
- [x] status("too long", impossible)
- [x] status("no side", impossible)
- [x] area("right angle", 6)
- [x] area(flat, 0)
