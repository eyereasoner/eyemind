<!-- Catalan numbers count the shapes of binary trees, the ways to put brackets in a product and the
     ways to cut a polygon into triangles. Shows a list that grows and is multiplied by its
     own reverse, with a counter for every round. -->

# In how many ways can you cut a polygon into triangles?

A square has 2 ways, a pentagon 5. What about a polygon with 14 sides?

## Facts

- last(12)

- asked("product of 13 factors", 12)
- asked("polygon with 14 sides", 12)
- asked("polygon with 6 sides", 4)

## Rules

Split a structure in two smaller ones. For each split, multiply the numbers of both sides, and add all products.
Keep the numbers so far in two lists, one from old to new and one from new to old. Then the pairs to multiply stand in the same place.

Work in rounds of one multiplication. A number is ready when both lists are empty.

### work(0, 0, (1), (1), (1), (1), 0) if

- last(?last)

### work(?next, ?n, ?old, ?new, ?restOld, ?restNew, ?sum) if

- work(?round, ?n, ?old, ?new, (?a, ...?restOld), (?b, ...?restNew), ?before)
- ?next = ?round + 1
- ?next <= 200
- ?sum = ?before + ?a * ?b

### work(?next, ?more, (...?old, ?sum), (?sum, ...?new), (...?old, ?sum), (?sum, ...?new), 0) if

- work(?round, ?n, ?old, ?new, (), (), ?sum)
- last(?last)
- ?next = ?round + 1
- ?next <= 200
- ?more = ?n + 1
- ?more <= ?last

### catalan(?n, ?number) if

- work(?round, ?n, ?old, (?number, ...?new), ?restOld, ?restNew, ?sum)

For the check: this number does not fit the one before.

### wrong(?n) if

- catalan(?n, ?number)
- catalan(?m, ?before)
- ?n = ?m + 1
- (?n + 1) * ?number != (4 * ?n - 2) * ?before

### ways(?what, ?number) if

- asked(?what, ?n)
- catalan(?n, ?number)

### early(?n, ?number) if

- catalan(?n, ?number)
- ?n < 10

### together(?sum) if

- ?sum = sum(?number for early(?n, ?number))

## Questions

- catalan(?n, ?number)
- ways(?what, ?number)
- together(?sum)

## Checks

Each number also follows from the one before by a single multiplication and division.

### catalan(?n, ?number) only if

- last(?last)
- ?n <= ?last
- count(wrong(?n)) = 0

## Expectations

- [x] catalan(4, 14)
- [x] ways("polygon with 14 sides", 208012)
- [x] together(6918)
