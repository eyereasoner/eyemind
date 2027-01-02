<!-- A made-up team studies whether white roofs keep a house cool. Shows facts with a date, `not` for the latest report of a study, and a
     count that decides the judgment at each review. -->

# What did we know in March?

A report can be corrected. Then the newest one counts, but only **from its own day on**.

## Facts

- review(2026-01-31)
- review(2026-02-10)
- review(2026-03-10)
- review(2026-04-10)

Report, study, what it found, and when.

- report("first report", pilot, cooler, 2026-02-10)
- report("second report", replication, unclear, 2026-03-10)
- report("corrected report", replication, cooler, 2026-04-10)

- finding(cooler)
- finding(unclear)

## Rules

### newer(?report, ?day) if

- report(?report, ?study, ?finding, ?date)
- report(?other, ?study, ?result, ?later)
- ?later > ?date
- review(?day)
- ?later <= ?day

### used(?day, ?report, ?study, ?finding) if

- review(?day)
- report(?report, ?study, ?finding, ?date)
- ?date <= ?day
- not newer(?report, ?day)

### studies(?day, ?finding, ?number) if

- review(?day)
- finding(?finding)
- ?number = count(used(?day, ?report, ?study, ?finding))

### judgment(?day, "no findings") if

- studies(?day, cooler, 0)
- studies(?day, unclear, 0)

### judgment(?day, "nothing clear yet") if

- studies(?day, cooler, 0)
- studies(?day, unclear, ?number)
- ?number > 0

### judgment(?day, "first support") if

- studies(?day, cooler, 1)
- studies(?day, unclear, 0)

### judgment(?day, mixed) if

- studies(?day, cooler, ?yes)
- studies(?day, unclear, ?number)
- ?yes > 0
- ?number > 0

### judgment(?day, "support that was repeated") if

- studies(?day, cooler, ?yes)
- studies(?day, unclear, 0)
- ?yes >= 2

## Questions

- judgment(?day, ?judgment)
- used(?day, ?report, ?study, ?finding)

## Checks

Each review has one judgment.

### review(?day) only if

- count(judgment(?day, ?any)) = 1

A study has one report in a review, and never one from the future.

### used(?day, ?report, ?study, ?finding) only if

- report(?report, ?study, ?finding, ?date)
- ?date <= ?day
- count(used(?day, ?any, ?study, ?some)) = 1

## Expectations

- [x] judgment(2026-01-31, "no findings")
- [x] judgment(2026-02-10, "first support")
- [x] judgment(2026-03-10, mixed)
- [x] judgment(2026-04-10, "support that was repeated")
- [x] used(2026-04-10, "corrected report", replication, cooler)
- [x] used(2026-03-10, "second report", replication, unclear)
- [x] studies(2026-03-10, cooler, 1)
