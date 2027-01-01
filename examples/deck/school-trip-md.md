# Which school trip can we afford? in Logic Markdown

*The cost of each school trip is calculated from a coach and tickets, and compared with the budget.*

[school-trip-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/school-trip-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/school-trip-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/school-trip-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/school-trip-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=school-trip-md)

## The question

The planetarium has the cheapest coach. Does it also make the cheapest
trip for 28 children?

## Intuitive answer

No, it is the most expensive one. The coach is only half of the price. There are 28 children, so each euro on a ticket
counts 28 times. The museum, with a dearer coach and cheaper tickets, stays 8 euros below the budget. The planetarium
goes 72 euros over it.

## Historical background

Dan Bricklin conceived of [VisiCalc](https://en.wikipedia.org/wiki/VisiCalc)
while watching a professor write a financial model on a ruled blackboard.
When one number changed, others had to be corrected by hand. The program
appeared in 1979 and recalculated them. A Logic Markdown page also computes
its results from the facts, and the formula stays readable beside the prices.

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
```

## What eyemind concludes

```text
### affordable(?outing, ?total, ?left)

- affordable(City farm, 422, 78)
- affordable(Science museum, 492, 8)

### tooExpensive(?outing, ?missing)

- tooExpensive(Planetarium, 72)
```

The page also has checks, which look at the results in a second way:

```text
- [x] affordable(?outing, ?total, ?left): holds for 2 answers, shares only outing and group
- [x] tooExpensive(?outing, ?missing): holds for 1 answer, shares the rules of cost
```

## What the proof establishes

The verdict is **checked**. The checker calculates each total again. The
museum costs 240 + 9 × 28 = 492 euros and leaves 8. The planetarium needs
72 euros more than the budget, in spite of its cheap coach.

## Try it

```sh
node bin/eyemind.js examples/school-trip-md.md
node bin/eyemind.js --explain examples/school-trip-md.md
node bin/eyemind.js --prove-and-check --to md examples/school-trip-md.md
```

Two more children join. Change 28 to 30 and remove the Expectations section.
The museum is now 10 euros over budget and only the farm remains.
