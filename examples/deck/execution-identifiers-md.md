# A time and identifiers for each order in Logic Markdown

*Read the clock once for all orders, and give each order a record of its own.*

[execution-identifiers-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/execution-identifiers-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/execution-identifiers-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/execution-identifiers-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/execution-identifiers-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=execution-identifiers-md)

## The question

Two orders are recorded in one run. Do they share a recording time while
keeping separate records?

## Intuitive answer

Yes. The clock is read once, before the start, so both orders get the same time. But each order gets a record of its own.
A page cannot look at a clock or roll dice. So the time is written down as a fact, and the records have no name: we
know only that they are two.

## Historical background

RFC 4122 documented UUID formats in 2005. Such an identifier is a number so
large and so random that nobody else has it. A page works without chance, as
its answer must be the same each time. Its unnamed things do a part of that
job: every order has one, and no two orders share it.
[IETF, RFC 4122](https://www.rfc-editor.org/rfc/rfc4122)

## What we tell eyemind

The day is a fact, so it is the same everywhere. `some ?record` makes a record for each order.

```markdown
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
```

## What eyemind concludes

```text
### record(?order, ?record)

- record(first, *record 1*)
- record(second, *record 2*)

### recorded(?record, ?who, ?day)

- recorded(*record 1*, Alice, 2026-11-12)
- recorded(*record 2*, Alice, 2026-11-12)
```

Both orders are recorded on 12 November 2026, in two records. Ask again, and you get the same answer.

## What the proof establishes

The verdict is **checked**. The checker makes the same two records from the same two orders. That would not work with a real clock or with dice.

## Try it

```sh
node bin/eyemind.js examples/execution-identifiers-md.md
node bin/eyemind.js --prove-and-check --to md examples/execution-identifiers-md.md
```

Change the head of the first rule to `record(?who, ?record)` and remove the expectations and the check. Now there is one record for Alice, and no order finds it.
