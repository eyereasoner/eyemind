<!-- A conclusion that first needs an answer to a question. Shows one rule that uses another one, and the two directions in which you can
     read them. -->

# Is 5 more interesting than 3?

Here, "more interesting" just means larger. The real point is **how you find out**.

## Facts

- asked(5, 3)

- number(3)
- number(5)
- number(8)

## Rules

What the expert knows.

### more_interesting(?x, ?y) if

- number(?x)
- number(?y)
- ?x > ?y

Who wants to draw the conclusion, first asks the expert.

### indeed(?x, ?y) if

- asked(?x, ?y)
- more_interesting(?x, ?y)

## Questions

- indeed(?x, ?y)

## Checks

Whoever is more interesting is not less interesting too.

### indeed(?x, ?y) only if

- asked(?x, ?y)
- count(more_interesting(?y, ?x)) = 0

## Expectations

- [x] indeed(5, 3)
- [ ] indeed(8, 3)
- [ ] more_interesting(3, 5)
