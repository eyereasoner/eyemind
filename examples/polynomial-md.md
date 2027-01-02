<!-- Two equations of the fourth degree, one with complex numbers. Shows complex numbers as pairs, a counted rule that puts a number
     into an equation step by step, and a bound that says when the search is complete. -->

# Where is the equation zero?

For which x is `x^4 - 10x^3 + 35x^2 - 50x + 24` zero? Try x = 1: it gives **1 - 10 + 35 - 50 + 24 = 0**.

## Facts

A complex number is a pair: (3, 2) is 3 + 2i. An equation is the list of its coefficients, from the highest power down. The last one is there on its own too.

- equation(real, ((1, 0), (-10, 0), (35, 0), (-50, 0), (24, 0)))
- equation(complex, ((1, 0), (-9, -5), (14, 33), (24, -44), (-26, 0)))

- last(real, 24)
- last(complex, 26)

- number(-5)
- number(-4)
- number(-3)
- number(-2)
- number(-1)
- number(0)
- number(1)
- number(2)
- number(3)
- number(4)
- number(5)

## Rules

A whole root divides the last coefficient. For a pair (x, y) this means that x * x + y * y divides its square.

### candidate(?name, ?x, ?y) if

- last(?name, ?last)
- number(?x)
- number(?y)
- ?size = ?x * ?x + ?y * ?y
- ?size > 0
- mod(?last * ?last, ?size) = 0

Put the candidate into the equation. Begin with the first coefficient. Then, again and again: times x, plus the next coefficient.

### value(0, ?name, ?x, ?y, ?rest, ?a, ?b) if

- candidate(?name, ?x, ?y)
- equation(?name, ((?a, ?b), ...?rest))

### value(?next, ?name, ?x, ?y, ?rest, ?c, ?d) if

- value(?n, ?name, ?x, ?y, ((?p, ?q), ...?rest), ?a, ?b)
- ?next = ?n + 1
- ?next <= 4
- ?c = ?a * ?x - ?b * ?y + ?p
- ?d = ?a * ?y + ?b * ?x + ?q

### root(?name, ?x, ?y) if

- value(4, ?name, ?x, ?y, (), 0, 0)

An equation of the fourth degree has at most four roots. So with four we can stop.

### complete(?name) if

- equation(?name, ?coefficients)
- count(root(?name, ?x, ?y)) = 4

## Questions

- root(?name, ?x, ?y)
- complete(?name)

## Checks

Put each root of the first equation in, written out as a sum.

### root(real, ?x, ?y) only if

- ?y = 0
- ?x ^ 4 - 10 * ?x ^ 3 + 35 * ?x ^ 2 - 50 * ?x + 24 = 0

The four roots of each equation multiply to the last coefficient. In sizes: no root is larger than 26.

### root(complex, ?x, ?y) only if

- mod(26 * 26, ?x * ?x + ?y * ?y) = 0
- ?x >= 0
- ?y >= 1

## Expectations

- [x] root(real, 1, 0)
- [x] root(real, 2, 0)
- [x] root(real, 3, 0)
- [x] root(real, 4, 0)
- [x] root(complex, 3, 2)
- [x] root(complex, 5, 1)
- [x] root(complex, 0, 1)
- [x] root(complex, 1, 1)
- [x] complete(real)
- [x] complete(complex)
- [ ] root(real, 5, 0)
