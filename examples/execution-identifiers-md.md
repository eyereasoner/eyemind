<!-- Two orders are recorded. Shows one time for the whole run, given as a fact, and an unnamed record for each order, made with `some`. -->

# One time, two records?

Look at the clock **once**, and write it down. Then make a record for each order.

## Facts

- now(2026-11-12)

- order(Alice, first)
- order(Alice, second)

## Rules

### record(?order, ?record) if

- order(?who, ?order)
- some ?record

### recorded(?record, ?who, ?day) if

- record(?order, ?record)
- order(?who, ?order)
- now(?day)

### times(?number) if

- recorded(?some, ?who, ?today)
- ?number = count(recorded(?record, ?any, ?day))

## Questions

- record(?order, ?record)
- recorded(?record, ?who, ?day)

## Checks

A record belongs to one order, and there is one time for all.

### recorded(?record, ?who, ?day) only if

- count(record(?order, ?record)) = 1
- now(?day)
- count(recorded(?any, ?who, ?day)) = count(order(?who, ?order))

## Expectations

- [x] times(2)
