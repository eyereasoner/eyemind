<!-- A class compares three outings. Each costs a coach plus a ticket per
     child. Exact integer arithmetic finds the total and what is left of
     the budget, or how much is missing. The prices are illustrative. -->

# Which school trip can we afford?

We have **28 children** and **500 euros**. A cheap coach can go with expensive
tickets, so the total decides.

## Facts

All prices are in euros.

### outing

| Outing | Coach | Ticket per child |
| --- | ---: | ---: |
| Science museum | 240 | 9 |
| City farm | 310 | 4 |
| Planetarium | 180 | 14 |

### group

| Children | Budget |
| ---: | ---: |
| 28 | 500 |

## Rules

The coach is one price for everybody. Each child needs a ticket.

### cost(?outing, ?total)

- outing(?outing, ?coach, ?ticket)
- group(?children, ?budget)
- ?total = ?coach + ?ticket * ?children

### affordable(?outing, ?total, ?left)

- cost(?outing, ?total)
- group(?children, ?budget)
- ?left = ?budget - ?total
- ?left >= 0

### tooExpensive(?outing, ?missing)

- cost(?outing, ?total)
- group(?children, ?budget)
- ?missing = ?total - ?budget
- ?missing > 0

## Questions

- affordable(?outing, ?total, ?left)
- tooExpensive(?outing, ?missing)

## Expectations

- [x] affordable(City farm, 422, 78)
- [x] affordable(Science museum, 492, 8)
- [x] tooExpensive(Planetarium, 72)
