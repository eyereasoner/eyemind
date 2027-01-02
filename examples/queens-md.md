<!-- Eight queens on a board of eight by eight. Shows a search that goes forward row by row, and lists that remember which
     columns and diagonals are taken. -->

# Can eight queens live in peace?

A queen attacks along rows, columns and diagonals. Give each row one queen, so the rows take care of **themselves**.

## Facts

- column(1)
- column(2)
- column(3)
- column(4)
- column(5)
- column(6)
- column(7)
- column(8)

## Rules

On one diagonal, row plus column is always the same. On the other one, row minus column is. So remember those too.

The first queen stands in the corner, in column 1.

### board(1, (1), (2), (0)) if

- column(1)

### board(?row, (...?columns, ?column), (?up, ...?ups), (?down, ...?downs)) if

- board(?n, ?columns, ?ups, ?downs)
- column(?column)
- ?column not in ?columns
- ?row = ?n + 1
- ?row <= 8
- ?up = ?row + ?column
- ?up not in ?ups
- ?down = ?row - ?column
- ?down not in ?downs

### solution(?columns) if

- board(8, ?columns, ?ups, ?downs)

### solutions(?number) if

- ?number = count(solution(?columns))

Which one comes first, when you always try the lowest column?

### first((1, ?b, ?c, ?d, ?e, ?f, ?g, ?h)) if

- solution((1, ?b, ?c, ?d, ?e, ?f, ?g, ?h))
- not later(?b)

### later(?b) if

- solution((1, ?b, ...?rest))
- solution((1, ?x, ...?others))
- ?x < ?b

For the check: where each queen of a solution stands.

### rest(?columns, ?columns) if

- solution(?columns)

### rest(?columns, ?others) if

- rest(?columns, (?first, ...?others))

### queen(?columns, ?row, ?column) if

- rest(?columns, (?column, ...?others))
- ?row = 8 - length(?others)

### attack(?columns) if

- queen(?columns, ?row, ?column)
- queen(?columns, ?other, ?place)
- ?row < ?other
- ?other - ?row = ?place - ?column

### attack(?columns) if

- queen(?columns, ?row, ?column)
- queen(?columns, ?other, ?place)
- ?row < ?other
- ?other - ?row = ?column - ?place

### missing(?columns) if

- solution(?columns)
- column(?column)
- ?column not in ?columns

## Questions

- first(?columns)
- solutions(?number)

## Checks

Look at each pair of queens, and count the columns.

### solution(?columns) only if

- count(attack(?columns)) = 0
- length(?columns) = 8
- count(missing(?columns)) = 0

## Expectations

- [x] first((1, 5, 8, 6, 3, 7, 2, 4))
- [x] solutions(4)
- [ ] first((1, 6, 8, 3, 7, 4, 2, 5))
- [ ] solution((1, 2, 3, 4, 5, 6, 7, 8))
