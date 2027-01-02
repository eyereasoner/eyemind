<!-- Formulas as lists inside lists, such as (times, x, x). Shows recursion over the parts of a formula, in which each kind of formula has
     a rule of its own. -->

# How does a formula change when x does?

A large formula is made of smaller ones. So we need only **one rule for each kind**.

## Facts

- formula(square, (times, x, x))
- formula(line, (plus, x, 3))
- formula(product, (times, (plus, x, 1), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))))
- formula(logarithms, (log, (log, x)))
- formula(quotient, (divide, y, (minus, x, 1)))

- levels(5)

## Rules

Take the formulas apart.

### part(?formula) if

- formula(?name, ?formula)

### part(?u) if

- part((?kind, ?u, ?v))

### part(?v) if

- part((?kind, ?u, ?v))

### part(?u) if

- part((log, ?u))

### fork((?kind, ?u, ?v)) if

- part((?kind, ?u, ?v))

### fork((log, ?u)) if

- part((log, ?u))

When x grows by 1, x grows by 1. Numbers and other letters stay as they are.

### derivative(0, x, 1) if

- part(x)

### derivative(0, ?part, 0) if

- part(?part)
- not fork(?part)
- ?part != x

What is done stays done on the next level.

### derivative(?next, ?part, ?d) if

- derivative(?n, ?part, ?d)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Plus and minus: each part for itself.

### derivative(?next, (plus, ?u, ?v), (plus, ?a, ?b)) if

- part((plus, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### derivative(?next, (minus, ?u, ?v), (minus, ?a, ?b)) if

- part((minus, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Times: first the one changes, then the other.

### derivative(?next, (times, ?u, ?v), (plus, (times, ?a, ?v), (times, ?u, ?b))) if

- part((times, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Divide.

### derivative(?next, (divide, ?u, ?v), (divide, (minus, (times, ?a, ?v), (times, ?u, ?b)), (power, ?v, 2))) if

- part((divide, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

A power: the number comes to the front, and one goes off.

### derivative(?next, (power, ?u, ?k), (times, (times, ?k, (power, ?u, ?less)), ?a)) if

- part((power, ?u, ?k))
- derivative(?n, ?u, ?a)
- ?less = ?k - 1
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

A logarithm.

### derivative(?next, (log, ?u), (divide, ?a, ?u)) if

- part((log, ?u))
- derivative(?n, ?u, ?a)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### answer(?name, ?d) if

- formula(?name, ?formula)
- levels(?most)
- derivative(?most, ?formula, ?d)

## Questions

- answer(?name, ?d)

## Checks

Every formula has one derivative.

### answer(?name, ?d) only if

- formula(?name, ?formula)
- count(answer(?name, ?any)) = 1

Change the order of the product x times x. The two halves of its derivative then change places.

### answer(square, (plus, (times, ?a, ?u), (times, ?v, ?b))) only if

- answer(square, (plus, (times, ?b, ?v), (times, ?u, ?a)))

## Expectations

- [x] answer(square, (plus, (times, 1, x), (times, x, 1)))
- [x] answer(line, (plus, 1, 0))
- [x] answer(logarithms, (divide, (divide, 1, x), (log, x)))
- [x] answer(quotient, (divide, (minus, (times, 0, (minus, x, 1)), (times, y, (minus, 1, 0))), (power, (minus, x, 1), 2)))
- [x] answer(product, (plus, (times, (plus, 1, 0), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))), (times, (plus, x, 1), (plus, (times, (plus, (times, (times, 2, (power, x, 1)), 1), 0), (plus, (power, x, 3), 3)), (times, (plus, (power, x, 2), 2), (plus, (times, (times, 3, (power, x, 2)), 1), 0))))))
