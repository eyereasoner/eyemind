<!-- Two paid orders each need a delivery record that nobody has named yet. Shows `some ?record`: the rule introduces
     one record for each order, and everything about it uses that same one. -->

# Which delivery belongs to which order?

Every paid order gets a delivery record. Nobody gave these records a number, but each order has **its own**.

## Facts

- status(order1, paid)
- status(order2, paid)
- status(order3, open)

## Rules

### delivery(?order, ?record) if

- status(?order, paid)
- some ?record

### ready(?record) if

- delivery(?order, ?record)

### records(?number) if

- ?number = count(ready(?record))

## Questions

- delivery(?order, ?record)
- ready(?record)
- records(?number)

## Checks

Each record belongs to one paid order, and is ready.

### delivery(?order, ?record) only if

- status(?order, paid)
- ready(?record)
- count(delivery(?other, ?record)) = 1

## Expectations

- [x] records(2)
