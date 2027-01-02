<!-- Two tables combine the symbols e, a and b, and differ in one cell. Shows laws that hold when no counterexample is found,
     and the counterexamples of the law that fails. -->

# Do the brackets matter?

With numbers, (2 + 3) + 4 is 2 + (3 + 4). Does that also hold for **these tables**?

## Facts

Table, first, second, and what they make together.

- makes(cyclic, e, e, e)
- makes(cyclic, e, a, a)
- makes(cyclic, e, b, b)
- makes(cyclic, a, e, a)
- makes(cyclic, a, a, b)
- makes(cyclic, a, b, e)
- makes(cyclic, b, e, b)
- makes(cyclic, b, a, e)
- makes(cyclic, b, b, a)

Only the middle cell is other here: a with a makes a.

- makes(changed, e, e, e)
- makes(changed, e, a, a)
- makes(changed, e, b, b)
- makes(changed, a, e, a)
- makes(changed, a, a, a)
- makes(changed, a, b, e)
- makes(changed, b, e, b)
- makes(changed, b, a, e)
- makes(changed, b, b, a)

- table(cyclic)
- table(changed)

- symbol(e)
- symbol(a)
- symbol(b)

## Rules

### complete(?table) if

- table(?table)
- count(makes(?table, ?x, ?y, ?z)) = 9

### changes(?table, ?x) if

- makes(?table, ?x, ?y, ?z)
- ?z != ?y

### changes(?table, ?x) if

- makes(?table, ?y, ?x, ?z)
- ?z != ?y

### identity(?table, ?x) if

- complete(?table)
- symbol(?x)
- not changes(?table, ?x)

### turns(?table) if

- makes(?table, ?x, ?y, ?z)
- makes(?table, ?y, ?x, ?other)
- ?z != ?other

### commutative(?table) if

- complete(?table)
- not turns(?table)

Left first, or right first.

### differs(?table, (?x, ?y, ?z), ?left, ?right) if

- makes(?table, ?x, ?y, ?xy)
- makes(?table, ?xy, ?z, ?left)
- makes(?table, ?y, ?z, ?yz)
- makes(?table, ?x, ?yz, ?right)
- ?left != ?right

### breaks(?table) if

- differs(?table, ?triple, ?left, ?right)

### associative(?table) if

- complete(?table)
- not breaks(?table)

## Questions

- complete(?table)
- identity(?table, ?x)
- commutative(?table)
- associative(?table)
- differs(?table, ?triple, ?left, ?right)

## Checks

An identity does nothing to itself, and there is only one.

### identity(?table, ?x) only if

- makes(?table, ?x, ?x, ?x)
- count(identity(?table, ?any)) = 1

Turn a triple around. In a table where the order does not matter, the two results then change places.

### differs(?table, (?x, ?y, ?z), ?left, ?right) only if

- differs(?table, (?z, ?y, ?x), ?right, ?left)
- commutative(?table)

## Expectations

- [x] complete(cyclic)
- [x] complete(changed)
- [x] identity(cyclic, e)
- [x] identity(changed, e)
- [x] commutative(cyclic)
- [x] commutative(changed)
- [x] associative(cyclic)
- [ ] associative(changed)
- [x] differs(changed, (b, a, a), a, e)
- [x] differs(changed, (a, b, b), b, a)
