<!-- Shared Beetle rules. A pair records an inclusive choice for one
     vehicle. Resolution passes on consequences without picking a side.
     See https://plato.stanford.edu/entries/reasoning-automated/ -->

# What follows either way?

## Facts

A program can supply rows for either table. A fork gives two possible
consequences of a condition. A joint rule needs both conditions.

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |

## Rules

When both alternatives lead to the same property, it holds.

### holds(?car, ?result)

- either(?car, ?a, ?b)
- leads(?car, ?a, ?result)
- leads(?car, ?b, ?result)

The order of the alternatives does not matter. We can replace either
one by a consequence, and two copies of the same property settle it.

### either(?car, ?b, ?a)

- either(?car, ?a, ?b)

### either(?car, ?result, ?b)

- either(?car, ?a, ?b)
- leads(?car, ?a, ?result)

### holds(?car, ?a)

- either(?car, ?a, ?a)

Follow implications forward from a fact and backward from an explicit
denial. A missing fact alone never supplies a denial.

### leads(?car, ?a, ?c)

- leads(?car, ?a, ?b)
- leads(?car, ?b, ?c)

### holds(?car, ?b)

- holds(?car, ?a)
- leads(?car, ?a, ?b)

### denied(?car, ?a)

- denied(?car, ?b)
- leads(?car, ?a, ?b)

### holds(?car, ?b)

- denied(?car, ?a)
- either(?car, ?a, ?b)

### conflict(?car, ?a)

- holds(?car, ?a)
- denied(?car, ?a)

An established condition opens its fork. We can also reason up a tree
of forks before we know which conditions hold.

### either(?car, ?b, ?c)

- fork(?car, ?a, ?b, ?c)
- holds(?car, ?a)

### leads(?car, ?a, ?result)

- fork(?car, ?a, ?b, ?c)
- leads(?car, ?b, ?result)
- leads(?car, ?c, ?result)

If two choices share A, then either A holds or both remaining
alternatives hold. A known fact can also supply one of the conditions.

### holds(?car, ?result)

- joint(?car, ?b, ?c, ?result)
- holds(?car, ?b)
- holds(?car, ?c)

### either(?car, ?a, ?result)

- joint(?car, ?b, ?c, ?result)
- either(?car, ?a, ?b)
- either(?car, ?a, ?c)

### either(?car, ?a, ?result)

- joint(?car, ?b, ?c, ?result)
- holds(?car, ?b)
- either(?car, ?a, ?c)

### either(?car, ?a, ?result)

- joint(?car, ?b, ?c, ?result)
- either(?car, ?a, ?b)
- holds(?car, ?c)
