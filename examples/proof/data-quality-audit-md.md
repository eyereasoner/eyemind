# Proof in Logic Markdown

## Answers

### finding(?what, ?problem, ?value)

- finding(c2, empty address, 6)
- finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- finding(o3, negative amount, -5)
- finding(o3, order stands there twice, \[9, 10\])
- finding(shipment, no such record, 2)
- finding(c3, no address, none)
- finding(o2, unknown customer, c9)

### problems(?number)

- problems(7)

## Check results

### finding(?what, ?problem, ?value)

- [x] finding(c2, empty address, 6)
- [x] finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- [x] finding(o3, negative amount, -5)
- [x] finding(o3, order stands there twice, \[9, 10\])
- [x] finding(shipment, no such record, 2)
- [x] finding(c3, no address, none)
- [x] finding(o2, unknown customer, c9)

## Steps

### question 1(c2, empty address, 6)

Clause 25, line 83:

?what = c2, ?problem = empty address, ?value = 6

- finding(c2, empty address, 6)

### finding(c2, empty address, 6)

Clause 19, line 48:

?row = 6, ?id = c2

- row(6, \[email, c2, ""\])

### question 1(c1, two addresses, \[ada@example.org, ada.new@example.org\])

Clause 25, line 83:

?what = c1, ?problem = two addresses, ?value = \[ada@example.org, ada.new@example.org\]

- finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])

### finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])

Clause 20, line 54:

?a = 4, ?id = c1, ?one = ada@example.org, ?b = 5, ?other = ada.new@example.org

- row(4, \[email, c1, ada@example.org\])
- row(5, \[email, c1, ada.new@example.org\])
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \< 5
- ada@example.org \!= ada.new@example.org

### question 1(o3, negative amount, -5)

Clause 25, line 83:

?what = o3, ?problem = negative amount, ?value = -5

- finding(o3, negative amount, -5)

### finding(o3, negative amount, -5)

Clause 22, line 66:

?row = 9, ?order = o3, ?id = c2, ?amount = -5

- row(9, \[order, o3, c2, -5\])
- ?amount must be a number or a date
- -5 \< 0

### question 1(o3, order stands there twice, \[9, 10\])

Clause 25, line 83:

?what = o3, ?problem = order stands there twice, ?value = \[9, 10\]

- finding(o3, order stands there twice, \[9, 10\])

### finding(o3, order stands there twice, \[9, 10\])

Clause 23, line 71:

?a = 9, ?order = o3, ?id = c2, ?amount = -5, ?b = 10, ?other = c2, ?price = 9

- row(9, \[order, o3, c2, -5\])
- row(10, \[order, o3, c2, 9\])
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \< 10

### question 1(shipment, no such record, 2)

Clause 25, line 83:

?what = shipment, ?problem = no such record, ?value = 2

- finding(shipment, no such record, 2)

### finding(shipment, no such record, 2)

Clause 17, line 37:

?row = 11, ?kind = shipment, ?values = \[o1\], `Length0` = 1, ?length = 2

- row(11, \[shipment, o1\])
- 1 = length(\[o1\])
- 2 = 1 + 1
- not shape(shipment, 2)

### question 1(c3, no address, none)

Clause 25, line 83:

?what = c3, ?problem = no address, ?value = none

- finding(c3, no address, none)

### finding(c3, no address, none)

Clause 18, line 43:

?id = c3

- customer(c3)
- not reachable(c3)

### customer(c3)

Clause 15, line 29:

?row = 3, ?id = c3, ?name = Mira

- row(3, \[customer, c3, Mira\])

### question 1(o2, unknown customer, c9)

Clause 25, line 83:

?what = o2, ?problem = unknown customer, ?value = c9

- finding(o2, unknown customer, c9)

### finding(o2, unknown customer, c9)

Clause 21, line 61:

?row = 8, ?order = o2, ?id = c9, ?amount = 45

- row(8, \[order, o2, c9, 45\])
- not customer(c9)

### customer(c1)

Clause 15, line 29:

?row = 1, ?id = c1, ?name = Ada

- row(1, \[customer, c1, Ada\])

### customer(c2)

Clause 15, line 29:

?row = 2, ?id = c2, ?name = Lin

- row(2, \[customer, c2, Lin\])

### reachable(c1)

Clause 16, line 33:

?row = 4, ?id = c1, ?address = ada@example.org

- row(4, \[email, c1, ada@example.org\])

### reachable(c2)

Clause 16, line 33:

?row = 6, ?id = c2, ?address = ""

- row(6, \[email, c2, ""\])

### question 2(7)

Clause 27, line 84:

?number = 7

- problems(7)

### problems(7)

Clause 24, line 77:

?what = ?A, ?problem = ?B, ?value = ?C, `List0` = \[\[c1, two addresses, \[ada@example.org, ada.new@example.org\]\], \[c2, empty address, 6\], \[c3, no address, none\], \[o2, unknown customer, c9\], \[o3, negative amount, -5\], \[o3, order stands there twice, \[9, 10\]\], \[shipment, no such record, 2\]\], ?number = 7

- every \[?A, ?B, ?C\] for finding(?A, ?B, ?C): \[\[c1, two addresses, \[ada@example.org, ada.new@example.org\]\], \[c2, empty address, 6\], \[c3, no address, none\], \[o2, unknown customer, c9\], \[o3, negative amount, -5\], \[o3, order stands there twice, \[9, 10\]\], \[shipment, no such record, 2\]\]
- 7 = count(\[\[c1, two addresses, \[ada@example.org, ada.new@example.org\]\], \[c2, empty address, 6\], \[c3, no address, none\], \[o2, unknown customer, c9\], \[o3, negative amount, -5\], \[o3, order stands there twice, \[9, 10\]\], \[shipment, no such record, 2\]\])

### check 1 holds(c2, empty address, 6)

Clause 29, line 90:

?what = c2, ?problem = empty address, ?value = 6, ?row = 2, ?record = \[customer, c2, Lin\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(c2, empty address, 6)
- row(2, \[customer, c2, Lin\])
- c2 in \[customer, c2, Lin\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(c1, two addresses, \[ada@example.org, ada.new@example.org\])

Clause 29, line 90:

?what = c1, ?problem = two addresses, ?value = \[ada@example.org, ada.new@example.org\], ?row = 1, ?record = \[customer, c1, Ada\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- row(1, \[customer, c1, Ada\])
- c1 in \[customer, c1, Ada\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(o3, negative amount, -5)

Clause 29, line 90:

?what = o3, ?problem = negative amount, ?value = -5, ?row = 9, ?record = \[order, o3, c2, -5\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(o3, negative amount, -5)
- row(9, \[order, o3, c2, -5\])
- o3 in \[order, o3, c2, -5\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(o3, order stands there twice, \[9, 10\])

Clause 29, line 90:

?what = o3, ?problem = order stands there twice, ?value = \[9, 10\], ?row = 9, ?record = \[order, o3, c2, -5\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(o3, order stands there twice, \[9, 10\])
- row(9, \[order, o3, c2, -5\])
- o3 in \[order, o3, c2, -5\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(shipment, no such record, 2)

Clause 29, line 90:

?what = shipment, ?problem = no such record, ?value = 2, ?row = 11, ?record = \[shipment, o1\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(shipment, no such record, 2)
- row(11, \[shipment, o1\])
- shipment in \[shipment, o1\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(c3, no address, none)

Clause 29, line 90:

?what = c3, ?problem = no address, ?value = none, ?row = 3, ?record = \[customer, c3, Mira\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(c3, no address, none)
- row(3, \[customer, c3, Mira\])
- c3 in \[customer, c3, Mira\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(o2, unknown customer, c9)

Clause 29, line 90:

?what = o2, ?problem = unknown customer, ?value = c9, ?row = 8, ?record = \[order, o2, c9, 45\], ?any = ?D, ?other = ?E, `List0` = "\[\]", `Total0` = 0

- finding(o2, unknown customer, c9)
- row(8, \[order, o2, c9, 45\])
- o2 in \[order, o2, c9, 45\]
- every \[?D, ?E\] for finding(o1, ?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?F, ?G, ?H)

- question 1(c2, empty address, 6)
- question 1(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- question 1(o3, negative amount, -5)
- question 1(o3, order stands there twice, \[9, 10\])
- question 1(shipment, no such record, 2)
- question 1(c3, no address, none)
- question 1(o2, unknown customer, c9)

### finding(?F, ?G, ?H)

- finding(c2, empty address, 6)
- finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- finding(o3, negative amount, -5)
- finding(o3, order stands there twice, \[9, 10\])
- finding(shipment, no such record, 2)
- finding(c3, no address, none)
- finding(o2, unknown customer, c9)

### customer(?F)

- customer(c1)
- customer(c2)
- customer(c3)

### reachable(?F)

- reachable(c1)
- reachable(c2)

### question 2(?F)

- question 2(7)

### problems(?F)

- problems(7)

### check 1 holds(?F, ?G, ?H)

- check 1 holds(c2, empty address, 6)
- check 1 holds(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- check 1 holds(o3, negative amount, -5)
- check 1 holds(o3, order stands there twice, \[9, 10\])
- check 1 holds(shipment, no such record, 2)
- check 1 holds(c3, no address, none)
- check 1 holds(o2, unknown customer, c9)

### check 1 fails(?F, ?G, ?H)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(c2, empty address, 6)
- question 1(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- question 1(o3, negative amount, -5)
- question 1(o3, order stands there twice, \[9, 10\])
- question 1(shipment, no such record, 2)
- question 1(c3, no address, none)
- question 1(o2, unknown customer, c9)

### finding(?D, ?E, ?F)

- finding(c2, empty address, 6)
- finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- finding(o3, negative amount, -5)
- finding(o3, order stands there twice, \[9, 10\])
- finding(shipment, no such record, 2)
- finding(c3, no address, none)
- finding(o2, unknown customer, c9)

### md:length(\[c1, Ada\], ?G)

- md:length(\[c1, Ada\], 2)

### md:list(\[c1, Ada\])

Yes.

### md:length(\[c2, Lin\], ?G)

- md:length(\[c2, Lin\], 2)

### md:list(\[c2, Lin\])

Yes.

### md:length(\[c3, Mira\], ?G)

- md:length(\[c3, Mira\], 2)

### md:list(\[c3, Mira\])

Yes.

### md:length(\[c1, ada@example.org\], ?G)

- md:length(\[c1, ada@example.org\], 2)

### md:list(\[c1, ada@example.org\])

Yes.

### md:length(\[c1, ada.new@example.org\], ?G)

- md:length(\[c1, ada.new@example.org\], 2)

### md:list(\[c1, ada.new@example.org\])

Yes.

### md:length(\[c2, ""\], ?G)

- md:length(\[c2, ""\], 2)

### md:list(\[c2, ""\])

Yes.

### md:length(\[o1, c1, 120\], ?G)

- md:length(\[o1, c1, 120\], 3)

### md:list(\[o1, c1, 120\])

Yes.

### md:length(\[o2, c9, 45\], ?G)

- md:length(\[o2, c9, 45\], 3)

### md:list(\[o2, c9, 45\])

Yes.

### md:length(\[o3, c2, -5\], ?G)

- md:length(\[o3, c2, -5\], 3)

### md:list(\[o3, c2, -5\])

Yes.

### md:length(\[o3, c2, 9\], ?G)

- md:length(\[o3, c2, 9\], 3)

### md:list(\[o3, c2, 9\])

Yes.

### md:length(\[o1\], ?G)

- md:length(\[o1\], 1)

### md:list(\[o1\])

Yes.

### customer(?H)

- customer(c1)
- customer(c2)
- customer(c3)

### reachable(c1)

Yes.

### reachable(c2)

Yes.

### reachable(c3)

No.

### customer(c1)

Yes.

### customer(c9)

No.

### customer(c2)

Yes.

### question 2(?I)

- question 2(7)

### problems(?J)

- problems(7)

### md:count(\[\[c1, two addresses, \[ada@example.org, ada.new@example.org\]\], \[c2, empty address, 6\], \[c3, no address, none\], \[o2, unknown customer, c9\], \[o3, negative amount, -5\], \[o3, order stands there twice, \[9, 10\]\], \[shipment, no such record, 2\]\], ?K)

- md:count(\[\[c1, two addresses, \[ada@example.org, ada.new@example.org\]\], \[c2, empty address, 6\], \[c3, no address, none\], \[o2, unknown customer, c9\], \[o3, negative amount, -5\], \[o3, order stands there twice, \[9, 10\]\], \[shipment, no such record, 2\]\], 7)

### check 1 holds(?L, ?M, ?N)

- check 1 holds(c2, empty address, 6)
- check 1 holds(c1, two addresses, \[ada@example.org, ada.new@example.org\])
- check 1 holds(o3, negative amount, -5)
- check 1 holds(o3, order stands there twice, \[9, 10\])
- check 1 holds(shipment, no such record, 2)
- check 1 holds(c3, no address, none)
- check 1 holds(o2, unknown customer, c9)

### md:in(c2, \[customer, c1, Ada\])

No.

### md:list(\[customer, c1, Ada\])

Yes.

### md:member(c2, \[customer, c1, Ada\])

No.

### md:member(c2, \[c1, Ada\])

No.

### md:member(c2, \[Ada\])

No.

### md:member(c2, "\[\]")

No.

### md:in(c2, \[customer, c2, Lin\])

Yes.

### md:list(\[customer, c2, Lin\])

Yes.

### md:member(c2, \[customer, c2, Lin\])

Yes.

### md:member(c2, \[c2, Lin\])

Yes.

### md:member(c2, \[Lin\])

No.

### finding(o1, ?O, ?P)

No answers.

### md:count("\[\]", ?Q)

- md:count("\[\]", 0)

### md:in(c2, \[customer, c3, Mira\])

No.

### md:list(\[customer, c3, Mira\])

Yes.

### md:member(c2, \[customer, c3, Mira\])

No.

### md:member(c2, \[c3, Mira\])

No.

### md:member(c2, \[Mira\])

No.

### md:in(c2, \[email, c1, ada@example.org\])

No.

### md:list(\[email, c1, ada@example.org\])

Yes.

### md:member(c2, \[email, c1, ada@example.org\])

No.

### md:member(c2, \[c1, ada@example.org\])

No.

### md:member(c2, \[ada@example.org\])

No.

### md:in(c2, \[email, c1, ada.new@example.org\])

No.

### md:list(\[email, c1, ada.new@example.org\])

Yes.

### md:member(c2, \[email, c1, ada.new@example.org\])

No.

### md:member(c2, \[c1, ada.new@example.org\])

No.

### md:member(c2, \[ada.new@example.org\])

No.

### md:in(c2, \[email, c2, ""\])

Yes.

### md:list(\[email, c2, ""\])

Yes.

### md:member(c2, \[email, c2, ""\])

Yes.

### md:member(c2, \[c2, ""\])

Yes.

### md:member(c2, \[""\])

No.

### md:in(c2, \[order, o1, c1, 120\])

No.

### md:list(\[order, o1, c1, 120\])

Yes.

### md:member(c2, \[order, o1, c1, 120\])

No.

### md:member(c2, \[o1, c1, 120\])

No.

### md:member(c2, \[c1, 120\])

No.

### md:member(c2, \[120\])

No.

### md:in(c2, \[order, o2, c9, 45\])

No.

### md:list(\[order, o2, c9, 45\])

Yes.

### md:member(c2, \[order, o2, c9, 45\])

No.

### md:member(c2, \[o2, c9, 45\])

No.

### md:member(c2, \[c9, 45\])

No.

### md:member(c2, \[45\])

No.

### md:in(c2, \[order, o3, c2, -5\])

Yes.

### md:list(\[order, o3, c2, -5\])

Yes.

### md:member(c2, \[order, o3, c2, -5\])

Yes.

### md:member(c2, \[o3, c2, -5\])

Yes.

### md:member(c2, \[c2, -5\])

Yes.

### md:member(c2, \[-5\])

No.

### md:in(c2, \[order, o3, c2, 9\])

Yes.

### md:list(\[order, o3, c2, 9\])

Yes.

### md:member(c2, \[order, o3, c2, 9\])

Yes.

### md:member(c2, \[o3, c2, 9\])

Yes.

### md:member(c2, \[c2, 9\])

Yes.

### md:member(c2, \[9\])

No.

### md:in(c2, \[shipment, o1\])

No.

### md:list(\[shipment, o1\])

Yes.

### md:member(c2, \[shipment, o1\])

No.

### md:member(c2, \[o1\])

No.

### md:in(c1, \[customer, c1, Ada\])

Yes.

### md:member(c1, \[customer, c1, Ada\])

Yes.

### md:member(c1, \[c1, Ada\])

Yes.

### md:member(c1, \[Ada\])

No.

### md:member(c1, "\[\]")

No.

### md:in(c1, \[customer, c2, Lin\])

No.

### md:member(c1, \[customer, c2, Lin\])

No.

### md:member(c1, \[c2, Lin\])

No.

### md:member(c1, \[Lin\])

No.

### md:in(c1, \[customer, c3, Mira\])

No.

### md:member(c1, \[customer, c3, Mira\])

No.

### md:member(c1, \[c3, Mira\])

No.

### md:member(c1, \[Mira\])

No.

### md:in(c1, \[email, c1, ada@example.org\])

Yes.

### md:member(c1, \[email, c1, ada@example.org\])

Yes.

### md:member(c1, \[c1, ada@example.org\])

Yes.

### md:member(c1, \[ada@example.org\])

No.

### md:in(c1, \[email, c1, ada.new@example.org\])

Yes.

### md:member(c1, \[email, c1, ada.new@example.org\])

Yes.

### md:member(c1, \[c1, ada.new@example.org\])

Yes.

### md:member(c1, \[ada.new@example.org\])

No.

### md:in(c1, \[email, c2, ""\])

No.

### md:member(c1, \[email, c2, ""\])

No.

### md:member(c1, \[c2, ""\])

No.

### md:member(c1, \[""\])

No.

### md:in(c1, \[order, o1, c1, 120\])

Yes.

### md:member(c1, \[order, o1, c1, 120\])

Yes.

### md:member(c1, \[o1, c1, 120\])

Yes.

### md:member(c1, \[c1, 120\])

Yes.

### md:member(c1, \[120\])

No.

### md:in(c1, \[order, o2, c9, 45\])

No.

### md:member(c1, \[order, o2, c9, 45\])

No.

### md:member(c1, \[o2, c9, 45\])

No.

### md:member(c1, \[c9, 45\])

No.

### md:member(c1, \[45\])

No.

### md:in(c1, \[order, o3, c2, -5\])

No.

### md:member(c1, \[order, o3, c2, -5\])

No.

### md:member(c1, \[o3, c2, -5\])

No.

### md:member(c1, \[c2, -5\])

No.

### md:member(c1, \[-5\])

No.

### md:in(c1, \[order, o3, c2, 9\])

No.

### md:member(c1, \[order, o3, c2, 9\])

No.

### md:member(c1, \[o3, c2, 9\])

No.

### md:member(c1, \[c2, 9\])

No.

### md:member(c1, \[9\])

No.

### md:in(c1, \[shipment, o1\])

No.

### md:member(c1, \[shipment, o1\])

No.

### md:member(c1, \[o1\])

No.

### md:in(o3, \[customer, c1, Ada\])

No.

### md:member(o3, \[customer, c1, Ada\])

No.

### md:member(o3, \[c1, Ada\])

No.

### md:member(o3, \[Ada\])

No.

### md:member(o3, "\[\]")

No.

### md:in(o3, \[customer, c2, Lin\])

No.

### md:member(o3, \[customer, c2, Lin\])

No.

### md:member(o3, \[c2, Lin\])

No.

### md:member(o3, \[Lin\])

No.

### md:in(o3, \[customer, c3, Mira\])

No.

### md:member(o3, \[customer, c3, Mira\])

No.

### md:member(o3, \[c3, Mira\])

No.

### md:member(o3, \[Mira\])

No.

### md:in(o3, \[email, c1, ada@example.org\])

No.

### md:member(o3, \[email, c1, ada@example.org\])

No.

### md:member(o3, \[c1, ada@example.org\])

No.

### md:member(o3, \[ada@example.org\])

No.

### md:in(o3, \[email, c1, ada.new@example.org\])

No.

### md:member(o3, \[email, c1, ada.new@example.org\])

No.

### md:member(o3, \[c1, ada.new@example.org\])

No.

### md:member(o3, \[ada.new@example.org\])

No.

### md:in(o3, \[email, c2, ""\])

No.

### md:member(o3, \[email, c2, ""\])

No.

### md:member(o3, \[c2, ""\])

No.

### md:member(o3, \[""\])

No.

### md:in(o3, \[order, o1, c1, 120\])

No.

### md:member(o3, \[order, o1, c1, 120\])

No.

### md:member(o3, \[o1, c1, 120\])

No.

### md:member(o3, \[c1, 120\])

No.

### md:member(o3, \[120\])

No.

### md:in(o3, \[order, o2, c9, 45\])

No.

### md:member(o3, \[order, o2, c9, 45\])

No.

### md:member(o3, \[o2, c9, 45\])

No.

### md:member(o3, \[c9, 45\])

No.

### md:member(o3, \[45\])

No.

### md:in(o3, \[order, o3, c2, -5\])

Yes.

### md:member(o3, \[order, o3, c2, -5\])

Yes.

### md:member(o3, \[o3, c2, -5\])

Yes.

### md:member(o3, \[c2, -5\])

No.

### md:member(o3, \[-5\])

No.

### md:in(o3, \[order, o3, c2, 9\])

Yes.

### md:member(o3, \[order, o3, c2, 9\])

Yes.

### md:member(o3, \[o3, c2, 9\])

Yes.

### md:member(o3, \[c2, 9\])

No.

### md:member(o3, \[9\])

No.

### md:in(o3, \[shipment, o1\])

No.

### md:member(o3, \[shipment, o1\])

No.

### md:member(o3, \[o1\])

No.

### md:in(shipment, \[customer, c1, Ada\])

No.

### md:member(shipment, \[customer, c1, Ada\])

No.

### md:member(shipment, \[c1, Ada\])

No.

### md:member(shipment, \[Ada\])

No.

### md:member(shipment, "\[\]")

No.

### md:in(shipment, \[customer, c2, Lin\])

No.

### md:member(shipment, \[customer, c2, Lin\])

No.

### md:member(shipment, \[c2, Lin\])

No.

### md:member(shipment, \[Lin\])

No.

### md:in(shipment, \[customer, c3, Mira\])

No.

### md:member(shipment, \[customer, c3, Mira\])

No.

### md:member(shipment, \[c3, Mira\])

No.

### md:member(shipment, \[Mira\])

No.

### md:in(shipment, \[email, c1, ada@example.org\])

No.

### md:member(shipment, \[email, c1, ada@example.org\])

No.

### md:member(shipment, \[c1, ada@example.org\])

No.

### md:member(shipment, \[ada@example.org\])

No.

### md:in(shipment, \[email, c1, ada.new@example.org\])

No.

### md:member(shipment, \[email, c1, ada.new@example.org\])

No.

### md:member(shipment, \[c1, ada.new@example.org\])

No.

### md:member(shipment, \[ada.new@example.org\])

No.

### md:in(shipment, \[email, c2, ""\])

No.

### md:member(shipment, \[email, c2, ""\])

No.

### md:member(shipment, \[c2, ""\])

No.

### md:member(shipment, \[""\])

No.

### md:in(shipment, \[order, o1, c1, 120\])

No.

### md:member(shipment, \[order, o1, c1, 120\])

No.

### md:member(shipment, \[o1, c1, 120\])

No.

### md:member(shipment, \[c1, 120\])

No.

### md:member(shipment, \[120\])

No.

### md:in(shipment, \[order, o2, c9, 45\])

No.

### md:member(shipment, \[order, o2, c9, 45\])

No.

### md:member(shipment, \[o2, c9, 45\])

No.

### md:member(shipment, \[c9, 45\])

No.

### md:member(shipment, \[45\])

No.

### md:in(shipment, \[order, o3, c2, -5\])

No.

### md:member(shipment, \[order, o3, c2, -5\])

No.

### md:member(shipment, \[o3, c2, -5\])

No.

### md:member(shipment, \[c2, -5\])

No.

### md:member(shipment, \[-5\])

No.

### md:in(shipment, \[order, o3, c2, 9\])

No.

### md:member(shipment, \[order, o3, c2, 9\])

No.

### md:member(shipment, \[o3, c2, 9\])

No.

### md:member(shipment, \[c2, 9\])

No.

### md:member(shipment, \[9\])

No.

### md:in(shipment, \[shipment, o1\])

Yes.

### md:member(shipment, \[shipment, o1\])

Yes.

### md:member(shipment, \[o1\])

No.

### md:in(c3, \[customer, c1, Ada\])

No.

### md:member(c3, \[customer, c1, Ada\])

No.

### md:member(c3, \[c1, Ada\])

No.

### md:member(c3, \[Ada\])

No.

### md:member(c3, "\[\]")

No.

### md:in(c3, \[customer, c2, Lin\])

No.

### md:member(c3, \[customer, c2, Lin\])

No.

### md:member(c3, \[c2, Lin\])

No.

### md:member(c3, \[Lin\])

No.

### md:in(c3, \[customer, c3, Mira\])

Yes.

### md:member(c3, \[customer, c3, Mira\])

Yes.

### md:member(c3, \[c3, Mira\])

Yes.

### md:member(c3, \[Mira\])

No.

### md:in(c3, \[email, c1, ada@example.org\])

No.

### md:member(c3, \[email, c1, ada@example.org\])

No.

### md:member(c3, \[c1, ada@example.org\])

No.

### md:member(c3, \[ada@example.org\])

No.

### md:in(c3, \[email, c1, ada.new@example.org\])

No.

### md:member(c3, \[email, c1, ada.new@example.org\])

No.

### md:member(c3, \[c1, ada.new@example.org\])

No.

### md:member(c3, \[ada.new@example.org\])

No.

### md:in(c3, \[email, c2, ""\])

No.

### md:member(c3, \[email, c2, ""\])

No.

### md:member(c3, \[c2, ""\])

No.

### md:member(c3, \[""\])

No.

### md:in(c3, \[order, o1, c1, 120\])

No.

### md:member(c3, \[order, o1, c1, 120\])

No.

### md:member(c3, \[o1, c1, 120\])

No.

### md:member(c3, \[c1, 120\])

No.

### md:member(c3, \[120\])

No.

### md:in(c3, \[order, o2, c9, 45\])

No.

### md:member(c3, \[order, o2, c9, 45\])

No.

### md:member(c3, \[o2, c9, 45\])

No.

### md:member(c3, \[c9, 45\])

No.

### md:member(c3, \[45\])

No.

### md:in(c3, \[order, o3, c2, -5\])

No.

### md:member(c3, \[order, o3, c2, -5\])

No.

### md:member(c3, \[o3, c2, -5\])

No.

### md:member(c3, \[c2, -5\])

No.

### md:member(c3, \[-5\])

No.

### md:in(c3, \[order, o3, c2, 9\])

No.

### md:member(c3, \[order, o3, c2, 9\])

No.

### md:member(c3, \[o3, c2, 9\])

No.

### md:member(c3, \[c2, 9\])

No.

### md:member(c3, \[9\])

No.

### md:in(c3, \[shipment, o1\])

No.

### md:member(c3, \[shipment, o1\])

No.

### md:member(c3, \[o1\])

No.

### md:in(o2, \[customer, c1, Ada\])

No.

### md:member(o2, \[customer, c1, Ada\])

No.

### md:member(o2, \[c1, Ada\])

No.

### md:member(o2, \[Ada\])

No.

### md:member(o2, "\[\]")

No.

### md:in(o2, \[customer, c2, Lin\])

No.

### md:member(o2, \[customer, c2, Lin\])

No.

### md:member(o2, \[c2, Lin\])

No.

### md:member(o2, \[Lin\])

No.

### md:in(o2, \[customer, c3, Mira\])

No.

### md:member(o2, \[customer, c3, Mira\])

No.

### md:member(o2, \[c3, Mira\])

No.

### md:member(o2, \[Mira\])

No.

### md:in(o2, \[email, c1, ada@example.org\])

No.

### md:member(o2, \[email, c1, ada@example.org\])

No.

### md:member(o2, \[c1, ada@example.org\])

No.

### md:member(o2, \[ada@example.org\])

No.

### md:in(o2, \[email, c1, ada.new@example.org\])

No.

### md:member(o2, \[email, c1, ada.new@example.org\])

No.

### md:member(o2, \[c1, ada.new@example.org\])

No.

### md:member(o2, \[ada.new@example.org\])

No.

### md:in(o2, \[email, c2, ""\])

No.

### md:member(o2, \[email, c2, ""\])

No.

### md:member(o2, \[c2, ""\])

No.

### md:member(o2, \[""\])

No.

### md:in(o2, \[order, o1, c1, 120\])

No.

### md:member(o2, \[order, o1, c1, 120\])

No.

### md:member(o2, \[o1, c1, 120\])

No.

### md:member(o2, \[c1, 120\])

No.

### md:member(o2, \[120\])

No.

### md:in(o2, \[order, o2, c9, 45\])

Yes.

### md:member(o2, \[order, o2, c9, 45\])

Yes.

### md:member(o2, \[o2, c9, 45\])

Yes.

### md:member(o2, \[c9, 45\])

No.

### md:member(o2, \[45\])

No.

### md:in(o2, \[order, o3, c2, -5\])

No.

### md:member(o2, \[order, o3, c2, -5\])

No.

### md:member(o2, \[o3, c2, -5\])

No.

### md:member(o2, \[c2, -5\])

No.

### md:member(o2, \[-5\])

No.

### md:in(o2, \[order, o3, c2, 9\])

No.

### md:member(o2, \[order, o3, c2, 9\])

No.

### md:member(o2, \[o3, c2, 9\])

No.

### md:member(o2, \[c2, 9\])

No.

### md:member(o2, \[9\])

No.

### md:in(o2, \[shipment, o1\])

No.

### md:member(o2, \[shipment, o1\])

No.

### md:member(o2, \[o1\])

No.

### check 1 fails(?R, ?S, ?T)

No answers.

### check 1 holds(c2, empty address, 6)

Yes.

### check 1 holds(c1, two addresses, \[ada@example.org, ada.new@example.org\])

Yes.

### check 1 holds(o3, negative amount, -5)

Yes.

### check 1 holds(o3, order stands there twice, \[9, 10\])

Yes.

### check 1 holds(shipment, no such record, 2)

Yes.

### check 1 holds(c3, no address, none)

Yes.

### check 1 holds(o2, unknown customer, c9)

Yes.

### problems(7)

Yes.

### finding(c3, no address, none)

Yes.

### finding(c2, empty address, 6)

Yes.

### finding(c1, two addresses, \[ada@example.org, ada.new@example.org\])

Yes.

### finding(o2, unknown customer, c9)

Yes.

### finding(o3, negative amount, -5)

Yes.

### finding(o3, order stands there twice, \[9, 10\])

Yes.

### finding(shipment, no such record, 2)

Yes.
