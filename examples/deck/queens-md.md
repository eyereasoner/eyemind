# Eight queens in Logic Markdown

*Place eight queens row by row, with the first one in the corner.*

[queens-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/queens-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/queens-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/queens-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/queens-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=queens-md)

## The question

In chess, a queen attacks along its row, its column and both diagonals. It
is a classic puzzle to place eight queens on an 8×8 board so that no two
attack each other; finding one answer by hand takes patience.

**Can you place eight queens on an 8×8 board so that no two attack each
other?**

## Intuitive answer

Yes. Put them in columns 1, 5, 8, 6, 3, 7, 2 and 4. Place a queen in each row, on a square that no earlier queen attacks.
Some beginnings cannot be finished, and they fall away by themselves. The page keeps all the others, so it finds every
board with the first queen in the corner, and there are four.

## Historical background

Max Bezzel posed the eight-queens puzzle in the German chess journal
Schachzeitung in 1848. The question generalizes to an n-by-n board. The rules
in this example use the board size as an input and place queens one row at a
time.
[Schachzeitung, 1848 volume](https://books.google.com/books?id=Ma1AAAAAcAAJ)

## What we tell eyemind

The rule `board` adds one row. A board on which two queens attack each other never gets a next row.

```markdown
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
```

## What eyemind concludes

```text
### first(?columns)

- first((1, 5, 8, 6, 3, 7, 2, 4))

### solutions(?number)

- solutions(4)
```

The first board has the queens in columns 1, 5, 8, 6, 3, 7, 2 and 4. There are four boards with a queen in this corner.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of boards is complete for each row, so four is not too few.

## Try it

```sh
node bin/eyemind.js examples/queens-md.md
node bin/eyemind.js --prove-and-check --to md examples/queens-md.md
```

Start in column 2: change the first rule to `board(1, (2), (3), (-1))`, and remove the expectations. There are eight boards. (`first` only looks at the corner, so it has no answer then.)
