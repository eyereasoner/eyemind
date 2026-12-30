<!-- A class compares three outings. Each costs a coach plus a ticket per
     child. Exact integer arithmetic finds the total and what is left of
     the budget, or how much is missing. The prices are illustrative. -->

# Which school trip can we afford?

We have **28 children** and **500 euros**. A cheap coach can go with expensive
tickets, so the total decides.

## Facts

An outing has the price of the coach and of one ticket. All prices are in euros.

- outing(Science museum, 240, 9)
- outing(City farm, 310, 4)
- outing(Planetarium, 180, 14)

The group has 28 children and a budget.

- group(28, 500)

## Rules

The coach is one price for everybody. Each child needs a ticket.

### cost(?outing, ?total) if

- outing(?outing, ?coach, ?ticket)
- group(?children, ?budget)
- ?total = ?coach + ?ticket * ?children

### affordable(?outing, ?total, ?left) if

- cost(?outing, ?total)
- group(?children, ?budget)
- ?left = ?budget - ?total
- ?left >= 0

### tooExpensive(?outing, ?missing) if

- cost(?outing, ?total)
- group(?children, ?budget)
- ?missing = ?total - ?budget
- ?missing > 0

## Questions

- affordable(?outing, ?total, ?left)
- tooExpensive(?outing, ?missing)

## Checks

Spend the money again. The coach, the tickets and what is left make up the
budget, and a trip that is too expensive costs the budget and what is missing.
No trip is in both lists.

### affordable(?outing, ?total, ?left) only if

- outing(?outing, ?coach, ?ticket)
- group(?children, ?budget)
- ?coach + ?ticket * ?children + ?left = ?budget

### tooExpensive(?outing, ?missing) only if

- outing(?outing, ?coach, ?ticket)
- group(?children, ?budget)
- ?coach + ?ticket * ?children = ?budget + ?missing
- 0 = count(affordable(?outing, ?total, ?left))

## Expectations

- [x] affordable(City farm, 422, 78)
- [x] affordable(Science museum, 492, 8)
- [x] tooExpensive(Planetarium, 72)
