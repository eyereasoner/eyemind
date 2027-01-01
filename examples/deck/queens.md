# Eight queens

*Place eight queens on a chessboard so that none can attack another.*

[queens.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/queens.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/queens.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/queens.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/queens.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=queens)

---

## The question

In chess, a queen attacks along its row, its column and both diagonals. It
is a classic puzzle to place eight queens on an 8×8 board so that no two
attack each other; finding one answer by hand takes patience.

**Can you place eight queens on an 8×8 board so that no two attack each
other?**

---

## Intuitive answer

Yes. Put them in columns 1, 5, 8, 6, 3, 7, 2 and 4. Place a queen in each row, on the first square that no earlier
queen attacks. Stuck? Then go back one row and move that queen. You may have to go back often, but once all eight
stand, a glance is enough to see that it is right.

---

## Historical background

Max Bezzel posed the eight-queens puzzle in the German chess journal
Schachzeitung in 1848. The question generalizes to an n-by-n board. The rules
in this example use the board size as an input and place queens one row at a
time.
[Schachzeitung, 1848 volume](https://books.google.com/books?id=Ma1AAAAAcAAJ)

---

## How the board is written

One queen per row, so a placement is just a list of eight column numbers.
The first number is the column of the queen in row 1, the second that of the
queen in row 2, and so on, both counted from 1.

Because each column is used exactly once, rows and columns are safe
automatically. Only the **diagonals** still need checking: two queens that
are `d` rows apart are on the same diagonal when their columns differ by
exactly `d`.

---

## What we tell eyemind

The Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. Leaving out the rules for
`columns` and `select` (the `…`), it reads:

```json
{
  "@type": "BackwardRule",
  "and": [
    { "call": "is_int", "args": [{ "@id": "var:N" }] },
    { "call": "ge", "args": [{ "@id": "var:N" }, 0] },
    { "call": "columns", "args": [1, { "@id": "var:N" }, { "@id": "var:Available" }] },
    { "call": "place", "args": [{ "@id": "var:Available" }, "[]", { "@id": "var:Columns" }] }
  ],
  "then": { "call": "queens", "args": [{ "@id": "var:N" }, { "@id": "var:Columns" }] }
},
…
{
  "@type": "Fact",
  "comment": "Each row takes a column not used yet, so columns never repeat; safe checks the diagonals against the queens placed so far, nearest row first.",
  "then": { "call": "place", "args": ["[]", { "@id": "var:_0" }, "[]"] }
},
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "select",
      "args": [{ "@id": "var:Column" }, { "@id": "var:Available" }, { "@id": "var:Remaining" }]
    },
    { "call": "safe", "args": [{ "@id": "var:Column" }, { "@id": "var:Placed" }, 1] },
    {
      "call": "place",
      "args": [
        { "@id": "var:Remaining" },
        { "list": [{ "@id": "var:Column" }], "tail": { "@id": "var:Placed" } },
        { "@id": "var:Rest" }
      ]
    }
  ],
  "then": {
    "call": "place",
    "args": [
      { "@id": "var:Available" },
      { "@id": "var:Placed" },
      { "list": [{ "@id": "var:Column" }], "tail": { "@id": "var:Rest" } }
    ]
  }
},
{
  "@type": "Fact",
  "comment": "A queen Distance rows away attacks along a diagonal when the columns differ by exactly Distance.",
  "then": { "call": "safe", "args": [{ "@id": "var:_0" }, "[]", { "@id": "var:_1" }] }
},
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "ne",
      "args": [
        { "@id": "var:Column" },
        { "call": "add", "args": [{ "@id": "var:Other" }, { "@id": "var:Distance" }] }
      ]
    },
    {
      "call": "ne",
      "args": [
        { "@id": "var:Column" },
        { "call": "sub", "args": [{ "@id": "var:Other" }, { "@id": "var:Distance" }] }
      ]
    },
    {
      "call": "is",
      "args": [{ "@id": "var:Next" }, { "call": "add", "args": [{ "@id": "var:Distance" }, 1] }]
    },
    {
      "call": "safe",
      "args": [{ "@id": "var:Column" }, { "@id": "var:Rest" }, { "@id": "var:Next" }]
    }
  ],
  "then": {
    "call": "safe",
    "args": [
      { "@id": "var:Column" },
      { "list": [{ "@id": "var:Other" }], "tail": { "@id": "var:Rest" } },
      { "@id": "var:Distance" }
    ]
  }
},
{
  "@type": "Query",
  "and": [
    { "call": "once", "args": [{ "call": "queens", "args": [8, { "@id": "var:Columns" }] }] }
  ],
  "then": {
    "call": "once",
    "args": [{ "call": "queens", "args": [8, { "@id": "var:Columns" }] }]
  }
}
```

- `{ "@id": "var:N" }`, `var:Column` and `var:Rest` are variables,
  placeholders for any value; one that occurs only once, such as `var:_0`,
  means "anything, we don't care what". A `list` with a `tail` is a list
  whose first item is the one listed, followed by the items of the `tail`;
  `"[]"` is the empty list.
- A `BackwardRule` is used on demand: its `then` holds if all the goals of
  its `and` hold, tried in order. A `Fact` states its `then` as true.
- `queens` with `N` and `Columns`: `N` must be a whole number, 0 or more;
  list the columns 1 to `N` (`columns`); then place a queen in each row.
- `select` picks one column from those still available.
- `place` gives each row a column not used yet, checks it is `safe` against
  the queens already placed, and continues with the next row.
- `safe` compares the new column with each earlier queen, the nearest row
  first (distance 1, then 2, …): it must differ from that queen's column
  plus the distance and minus the distance. `ne` ("not equal"), `le`, `gt`,
  `ge` and `is_int` are **built-in tests**, and `is` with an `add` term a
  built-in calculation.
- If no column works for a row, eyemind backs up and tries another column
  for an earlier row: a *backtracking search*.
- `once` is a **control**: it stops at the first answer of the goal inside
  it, so the `Query` asks for the first solution only.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD answers, whose term is this:

```js
once(queens(8, [1, 5, 8, 6, 3, 7, 2, 4]))
```

```text
Q . . . . . . .
. . . . Q . . .
. . . . . . . Q
. . . . . Q . .
. . Q . . . . .
. . . . . . Q .
. Q . . . . . .
. . . Q . . . .
```

The queen of row 1 is in column 1, that of row 2 in column 5, and so on. No
two share a row, a column or a diagonal.

---

## The proof, line by line

`eyemind --proof` writes down how it reached the answer. The proof records
the search of the question one call at a time: it holds the claim and 13,886
call tables; see the [full proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/queens.jsonld).
Here are its claim and a few of its tables:

```js
// Answers: each instance of a query() that holds.
once(queens(8, [1, 5, 8, 6, 3, 7, 2, 4]))

// Certificate: the derived facts and every answer of each call the questions make.
// … the table of the question, called(queens(8, A), [...]), with all 92 solutions
called(columns(1, 8, B), [columns(1, 8, [1, 2, 3, 4, 5, 6, 7, 8])])
called(columns(2, 8, C), [columns(2, 8, [2, 3, 4, 5, 6, 7, 8])])
called(columns(3, 8, D), [columns(3, 8, [3, 4, 5, 6, 7, 8])])
called(columns(4, 8, E), [columns(4, 8, [4, 5, 6, 7, 8])])
called(columns(5, 8, F), [columns(5, 8, [5, 6, 7, 8])])
called(columns(6, 8, G), [columns(6, 8, [6, 7, 8])])
called(columns(7, 8, H), [columns(7, 8, [7, 8])])
called(columns(8, 8, I), [columns(8, 8, [8])])
called(columns(9, 8, J), [columns(9, 8, [])])
// … the tables of place and select
called(safe(1, [], 1), [safe(1, [], 1)])
called(safe(2, [1], 1), [])
called(safe(3, [1], 1), [safe(3, [1], 1)])
called(safe(3, [], 2), [safe(3, [], 2)])
// … and the rest of the 13,886 tables
```

It has two parts:

- **The claim**: the answer, the first placement found.
- **The certificate**: one *call table* per call the search makes, written
  `called(call, answers)` with every answer it gives, in order. Variables
  are renamed `A`, `B`, ... in each table.

There are no steps: steps record the firings of *forward* rules, and this
program has only backward rules and facts, so everything the answer rests
on is a search, which the tables show.

The tables shown say:

- *Asking `queens(8, A)` gives 92 answers*, starting with
  `[1, 5, 8, 6, 3, 7, 2, 4]`. The question asks for `once(...)`, the first
  of them, which is the claim.
- *The columns from 1 to 8 are `[1, 2, …, 8]`*, from 2 they are
  `[2, …, 8]`, and so on, until from 9 there are none (rule 2: 9 > 8).
- *Column 1 is safe against no earlier queens* (fact 8).
- *Column 2 is not safe against a queen in column 1 one row up*: the table
  has no answers, because 2 = 1 + 1 puts them on a diagonal (rule 9).
- *Column 3 is safe against it*, since 3 ≠ 2 and 3 ≠ 0, with no queens left
  after that.

The `place` and `select` tables record, for each partial placement, every
column that can be chosen and every way the rest can be completed, dead
ends included: a table with no answers says that branch fails.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself: it reads the clauses from
the program and confirms the proof against them in one procedure:

- **It answers the question.** It expands `once(queens(8, Columns))`: the
  `queens` call is answered from its table, and `once` takes its first
  answer, `[1, 5, 8, 6, 3, 7, 2, 4]`.
- **It checks every table it consults.** Each table must equal its own
  expansion one level against the program, with its inner calls answered
  from their own tables, and the checker computes every test and
  calculation, such as `ne(2, add(1, 1))`, itself. The `queens` table is
  checked against rule 1, the `place` tables against rule 7, and so on down
  to `safe` and `columns`. Tables cannot vouch for themselves through a
  cycle, so the first answer really is the first placement the search finds.
- **It compares the claim with the answer.** The claim is the answer, and
  every table was used.

This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
once(queens(8, [1, 5, 8, 6, 3, 7, 2, 4]))

verdict('checked')
```

The verdict is **checked**: the placement really is a solution, and it is
the answer the question asks for, the first solution in the program's
search order. Checking it confirms the whole search, one call at a time,
which is why the proof records every branch, not just the winning one.

---

## Try it

```sh
eyemind examples/queens.jsonld
eyemind --goal "queens(4, Columns)" examples/queens.jsonld
```

The 4×4 board has two solutions, `[2, 4, 1, 3]` and `[3, 1, 4, 2]`. Without
`once`, `--goal "queens(8, C)"` lists all 92 solutions for the 8×8 board,
and `queens(6, C)` finds 4.

Or open it in the [playground](https://eyereasoner.github.io/eyemind/playground/#example=queens).

---

## Takeaway

Search can be long and messy, but its result need not be. eyemind hands back
a certificate for the answer it found, every call of the search with all
its answers, and anyone can check it one call at a time without a solver.
