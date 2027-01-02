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
