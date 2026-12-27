# Which school trip can we afford? in Logic Markdown

*The cost of each school trip is calculated from a coach and tickets, and compared with the budget.*

[school-trip-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/school-trip-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/school-trip-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/school-trip-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/school-trip-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=school-trip-md)

## The question

The planetarium has the cheapest coach. Does it also make the cheapest
trip for 28 children?

## Historical background

Dan Bricklin conceived of [VisiCalc](https://en.wikipedia.org/wiki/VisiCalc)
while watching a professor write a financial model on a ruled blackboard.
When one number changed, others had to be corrected by hand. The program
appeared in 1979 and recalculated them. A Logic Markdown page also computes
its results from a table, and the formula stays readable beside the prices.

## What we tell eyemind

The first rule calculates the total. The condition
`?total = ?coach + ?ticket * ?children` gives a value to `?total`, which
occurs nowhere earlier in the rule. Multiplication comes before addition.
The other rules subtract, then compare.

```markdown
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
```

## What eyemind concludes

```text
### affordable(?outing, ?total, ?left)

| outing | total | left |
| --- | --- | --- |
| City farm | 422 | 78 |
| Science museum | 492 | 8 |

### tooExpensive(?outing, ?missing)

| outing | missing |
| --- | --- |
| Planetarium | 72 |
```

## What the proof establishes

The verdict is **checked**. The checker calculates each total again. The
museum costs 240 + 9 × 28 = 492 euros and leaves 8. The planetarium needs
72 euros more than the budget, in spite of its cheap coach.

## Try it

```sh
node bin/eyemind.js examples/school-trip-md.md
node bin/eyemind.js --explain examples/school-trip-md.md
node bin/eyemind.js --prove-and-check examples/school-trip-md.md
```

Two more children join. Change 28 to 30 and remove the Expectations section.
The museum is now 10 euros over budget and only the farm remains.
