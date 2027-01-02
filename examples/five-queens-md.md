<!-- Five queens on a board of five by five, and none may attack another. Each column has
     exactly one queen, so a placement is five rows. Shows a search with comparisons,
     and a count over all solutions. -->

# How can five queens live in peace?

A queen attacks along rows, columns and diagonals. We put one queen in each column and only
have to choose her row.

## Facts

- row(1)
- row(2)
- row(3)
- row(4)
- row(5)

- distance(1)
- distance(2)
- distance(3)
- distance(4)

## Rules

Two queens, some columns apart, leave each other alone when they stand in different rows and on different
diagonals.

### peace(?apart, ?a, ?b) if

- distance(?apart)
- row(?a)
- row(?b)
- ?a != ?b
- abs(?a - ?b) != ?apart

### queens(?a, ?b, ?c, ?d, ?e) if

- peace(1, ?a, ?b)
- peace(1, ?b, ?c)
- peace(2, ?a, ?c)
- peace(1, ?c, ?d)
- peace(2, ?b, ?d)
- peace(3, ?a, ?d)
- peace(1, ?d, ?e)
- peace(2, ?c, ?e)
- peace(3, ?b, ?e)
- peace(4, ?a, ?e)

### placements(?number) if

- ?number = count(queens(?a, ?b, ?c, ?d, ?e))

## Questions

- queens(?a, ?b, ?c, ?d, ?e)
- placements(?number)

## Checks

Look at the board in a mirror. The queens still live in peace, and they fill every row once, so the rows add up to 15.

### queens(?a, ?b, ?c, ?d, ?e) only if

- queens(?e, ?d, ?c, ?b, ?a)
- ?a + ?b + ?c + ?d + ?e = 15

## Expectations

- [x] placements(10)
- [x] queens(1, 3, 5, 2, 4)
- [ ] queens(1, 2, 3, 4, 5)
