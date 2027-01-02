# Delivery records in Logic Markdown

*Each paid order gets one delivery record, and both facts about it mean the same record.*

[witnesses-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/witnesses-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/witnesses-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/witnesses-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/witnesses-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=witnesses-md)

## The question

Two paid orders each need a delivery record, which has no name yet. How can two facts be about one record, while different orders get
different records?

## Intuitive answer

By making the record out of the order itself. Each paid order gets a record of its own, as if you put a label on it with the order
on the back. Whatever the page says later about the record of order 1 is about that same record. Another order gives another
record. Nobody has to hand out numbers.

## Historical background

About 1750 BC a customer in Mesopotamia sent a clay tablet to the copper
merchant Ea-nāṣir to complain about a delivery. Someone named Arbituram
wrote that the copper had not come at all. A record per delivery settles
such a dispute, provided everyone means the same delivery. Here each paid
order gets one record, and both statements about it use the same name.
[Complaint tablet to Ea-nāṣir](https://en.wikipedia.org/wiki/Complaint_tablet_to_Ea-n%C4%81%E1%B9%A3ir) · [RDF 1.1, replacing blank nodes with IRIs](https://www.w3.org/TR/2014/REC-rdf11-concepts-20140225/#section-skolemization)

## What we tell eyemind

The line `some ?record` says that there is a record for the order, without giving it a name.

```markdown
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
```

## What eyemind concludes

```text
### delivery(?order, ?record)

- delivery(order1, *record 1*)
- delivery(order2, *record 2*)

### ready(?record)

- ready(*record 1*)
- ready(*record 2*)

### records(?number)

- records(2)
```

There are two records, one for each paid order. Both are ready. The third order is not paid and has none.

## What the proof establishes

The verdict is **checked**. The checker sees that each record comes from one order, and that nothing else is ready.

## Try it

```sh
node bin/eyemind.js examples/witnesses-md.md
node bin/eyemind.js --prove-and-check --to md examples/witnesses-md.md
```

Change the third order to `status(order3, paid)` and remove the expectation. Now there are three records.
