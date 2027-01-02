<!-- A train goes to Brussels and a bus to Lille. Shows two rules for one relation, and three kinds of question: every
     way, whether there is one, and just one of them. -->

# How do you get out of Paris?

Three people ask. One wants **all** ways, one wants to know **whether** there is a way, and one says: just tell me **one**.

## Facts

- train(Paris, Brussels, 82)
- bus(Paris, Lille, 180)

## Rules

Two rules for one relation: either is enough.

### route(?from, ?to, ?minutes) if

- train(?from, ?to, ?minutes)

### route(?from, ?to, ?minutes) if

- bus(?from, ?to, ?minutes)

### possible(?from) if

- route(?from, ?to, ?minutes)

Which one do we name? A page needs a reason to choose, so take the fastest.

### suggestion(?from, ?to) if

- route(?from, ?to, ?minutes)
- ?minutes = min(?time for route(?from, ?any, ?time))

## Questions

- route(Paris, ?to, ?minutes)
- possible(Paris)
- suggestion(Paris, ?to)

## Checks

Nothing is faster than the suggestion.

### suggestion(?from, ?to) only if

- route(?from, ?to, ?minutes)
- count(route(?from, ?to, ?minutes)) = 1
- count(suggestion(?from, ?any)) = 1

## Expectations

- [x] route(Paris, Brussels, 82)
- [x] route(Paris, Lille, 180)
- [x] possible(Paris)
- [x] suggestion(Paris, Brussels)
