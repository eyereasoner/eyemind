# Auditing customer and order records in Logic Markdown

*An audit of customers and orders finds seven problems, one of each kind.*

[data-quality-audit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data-quality-audit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/data-quality-audit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/data-quality-audit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/data-quality-audit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=data-quality-audit-md)

## The question

A batch holds three customers, three email records, four orders and one
shipment record. Which customers lack an email, have an empty one, or have
conflicting ones; which orders name an unknown customer, have a negative
amount or share a key; and which records have a shape the batch does not
allow?

## Intuitive answer

Customer c3 lacks an email, c2 has an empty one and c1 has two that differ. Order o2 names a customer nobody knows,
and o3 has a negative amount and occurs twice. And r11 is no customer, email or order at all. Go through the pile with
a list of questions. To say that something is *missing*, you must have seen the whole pile.

## Historical background

Edgar F. Codd first described the relational model in 1969 and published
it in 1970 as "A Relational Model of Data for Large Shared Data Banks". A
relational database can state constraints that every change must keep:
keys that tell tuples apart, and foreign keys that require each referencing
tuple to match a tuple of another relation. Referential integrity is the
property that all such references are valid. This audit checks the same
kinds of condition after the fact, reporting duplicate order keys and
orders that name an unknown customer instead of rejecting them.
[Relational model](https://en.wikipedia.org/wiki/Relational_model) · [Referential integrity](https://en.wikipedia.org/wiki/Referential_integrity)

## What we tell eyemind

A record is a list, so a pattern such as `(order, ?order, ?id, ?amount)` picks the orders. Each kind of problem has one rule.

```markdown
<!-- A batch of customer and order records is audited. Shows records as lists of different lengths,
     `not` for what is missing, and findings that keep the values they are about. An address
     counts as present when it is not empty; its form is not tested. -->

# What is wrong with these records?

Every row has a number and a list: first the kind of record, and then its values.

## Facts

- row(1, (customer, c1, Ada))
- row(2, (customer, c2, Lin))
- row(3, (customer, c3, Mira))
- row(4, (email, c1, "ada@example.org"))
- row(5, (email, c1, "ada.new@example.org"))
- row(6, (email, c2, ""))
- row(7, (order, o1, c1, 120))
- row(8, (order, o2, c9, 45))
- row(9, (order, o3, c2, -5))
- row(10, (order, o3, c2, 9))
- row(11, (shipment, o1))

- shape(customer, 3)
- shape(email, 3)
- shape(order, 4)

## Rules

### customer(?id) if

- row(?row, (customer, ?id, ?name))

### reachable(?id) if

- row(?row, (email, ?id, ?address))

### finding(?kind, "no such record", ?length) if

- row(?row, (?kind, ...?values))
- ?length = length(?values) + 1
- not shape(?kind, ?length)

### finding(?id, "no address", none) if

- customer(?id)
- not reachable(?id)

### finding(?id, "empty address", ?row) if

- row(?row, (email, ?id, ""))

A lower row comes first, so that each pair is found once.

### finding(?id, "two addresses", (?one, ?other)) if

- row(?a, (email, ?id, ?one))
- row(?b, (email, ?id, ?other))
- ?a < ?b
- ?one != ?other

### finding(?order, "unknown customer", ?id) if

- row(?row, (order, ?order, ?id, ?amount))
- not customer(?id)

### finding(?order, "negative amount", ?amount) if

- row(?row, (order, ?order, ?id, ?amount))
- ?amount < 0

### finding(?order, "order stands there twice", (?a, ?b)) if

- row(?a, (order, ?order, ?id, ?amount))
- row(?b, (order, ?order, ?other, ?price))
- ?a < ?b

### problems(?number) if

- ?number = count(finding(?what, ?problem, ?value))

## Questions

- finding(?what, ?problem, ?value)
- problems(?number)

## Checks

Rows 1, 4 and 7 are fine by themselves, so nobody complains about Ada's order.

### finding(?what, ?problem, ?value) only if

- row(?row, ?record)
- ?what in ?record
- count(finding(o1, ?any, ?other)) = 0

## Expectations

- [x] problems(7)
- [x] finding(c3, "no address", none)
- [x] finding(c2, "empty address", 6)
- [x] finding(c1, "two addresses", ("ada@example.org", "ada.new@example.org"))
- [x] finding(o2, "unknown customer", c9)
- [x] finding(o3, "negative amount", -5)
- [x] finding(o3, "order stands there twice", (9, 10))
- [x] finding(shipment, "no such record", 2)
```

## What eyemind concludes

```text
### finding(?what, ?problem, ?value)

- finding(c1, two addresses, (ada@example.org, ada.new@example.org))
- finding(c2, empty address, 6)
- finding(c3, no address, none)
- finding(o2, unknown customer, c9)
- finding(o3, negative amount, -5)
- finding(o3, order stands there twice, (9, 10))
- finding(shipment, no such record, 2)

### problems(?number)

- problems(7)
```

There are seven problems, and each finding says what it is about. A missing address means that this batch has none.

## What the proof establishes

The verdict is **checked**. For what is missing, the checker confirms that the complete list of addresses does not have it.

## Try it

```sh
node bin/eyemind.js examples/data-quality-audit-md.md
node bin/eyemind.js --prove-and-check --to md examples/data-quality-audit-md.md
```

Add `- row(12, (email, c3, "mira@example.org"))` and remove the expectations. One problem goes away.
