# Proof in Logic Markdown

## Answers

### invoice(?order, ?invoice)

- invoice([order 1], some invoice([order 1]))
- invoice([order 2], some invoice([order 2]))

### billed(?invoice, ?customer, ?total)

- billed(some invoice([order 1]), [Alice], 25)
- billed(some invoice([order 2]), [Alice], 25)

### invoices(?number)

- invoices(2)

## Check results

### billed(?invoice, ?customer, ?total)

- [x] billed(some invoice([order 1]), [Alice], 25)
- [x] billed(some invoice([order 2]), [Alice], 25)

## Steps

### question 1([order 1], some invoice([order 1]))

Clause 9, line 41:

?order = [order 1], ?invoice = some invoice([order 1])

- invoice([order 1], some invoice([order 1]))

### invoice([order 1], some invoice([order 1]))

Clause 5, line 15:

?order = [order 1], ?customer = [Alice], ?invoice = some invoice([order 1])

- customer([order 1], [Alice])

### question 1([order 2], some invoice([order 2]))

Clause 9, line 41:

?order = [order 2], ?invoice = some invoice([order 2])

- invoice([order 2], some invoice([order 2]))

### invoice([order 2], some invoice([order 2]))

Clause 5, line 15:

?order = [order 2], ?customer = [Alice], ?invoice = some invoice([order 2])

- customer([order 2], [Alice])

### question 2(some invoice([order 1]), [Alice], 25)

Clause 11, line 42:

?invoice = some invoice([order 1]), ?customer = [Alice], ?total = 25

- billed(some invoice([order 1]), [Alice], 25)

### billed(some invoice([order 1]), [Alice], 25)

Clause 6, line 22:

?order = [order 1], ?invoice = some invoice([order 1]), ?customer = [Alice], ?total = 25

- invoice([order 1], some invoice([order 1]))
- customer([order 1], [Alice])
- amount([order 1], 25)

### question 2(some invoice([order 2]), [Alice], 25)

Clause 11, line 42:

?invoice = some invoice([order 2]), ?customer = [Alice], ?total = 25

- billed(some invoice([order 2]), [Alice], 25)

### billed(some invoice([order 2]), [Alice], 25)

Clause 6, line 22:

?order = [order 2], ?invoice = some invoice([order 2]), ?customer = [Alice], ?total = 25

- invoice([order 2], some invoice([order 2]))
- customer([order 2], [Alice])
- amount([order 2], 25)

### question 3(2)

Clause 13, line 43:

?number = 2

- invoices(2)

### invoices(2)

Clause 8, line 35:

?order = ?A, ?invoice = ?B, `List0` = \[\[[order 1], some invoice([order 1])\], \[[order 2], some invoice([order 2])\]\], ?number = 2

- every \[?A, ?B\] for invoice(?A, ?B): \[\[[order 1], some invoice([order 1])\], \[[order 2], some invoice([order 2])\]\]
- 2 = count(\[\[[order 1], some invoice([order 1])\], \[[order 2], some invoice([order 2])\]\])

### check 1 holds(some invoice([order 1]), [Alice], 25)

Clause 15, line 49:

?invoice = some invoice([order 1]), ?customer = [Alice], ?total = 25, ?order = [order 1], `List0` = \["\[\]"\], `Total0` = 1, ?any = ?C, ?other = ?D, `List1` = \[\[[Alice], 25\]\], `Total1` = 1

- billed(some invoice([order 1]), [Alice], 25)
- invoice([order 1], some invoice([order 1]))
- amount([order 1], 25)
- every "\[\]" for invoice([order 1], some invoice([order 1])): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1
- every \[?C, ?D\] for billed(some invoice([order 1]), ?C, ?D): \[\[[Alice], 25\]\]
- 1 = count(\[\[[Alice], 25\]\])
- 1 = 1

### check 1 holds(some invoice([order 2]), [Alice], 25)

Clause 15, line 49:

?invoice = some invoice([order 2]), ?customer = [Alice], ?total = 25, ?order = [order 2], `List0` = \["\[\]"\], `Total0` = 1, ?any = ?C, ?other = ?D, `List1` = \[\[[Alice], 25\]\], `Total1` = 1

- billed(some invoice([order 2]), [Alice], 25)
- invoice([order 2], some invoice([order 2]))
- amount([order 2], 25)
- every "\[\]" for invoice([order 2], some invoice([order 2])): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1
- every \[?C, ?D\] for billed(some invoice([order 2]), ?C, ?D): \[\[[Alice], 25\]\]
- 1 = count(\[\[[Alice], 25\]\])
- 1 = 1

### bill([order 1], [Alice], 25)

Clause 7, line 30:

?order = [order 1], ?invoice = some invoice([order 1]), ?customer = [Alice], ?total = 25

- invoice([order 1], some invoice([order 1]))
- billed(some invoice([order 1]), [Alice], 25)

### bill([order 2], [Alice], 25)

Clause 7, line 30:

?order = [order 2], ?invoice = some invoice([order 2]), ?customer = [Alice], ?total = 25

- invoice([order 2], some invoice([order 2]))
- billed(some invoice([order 2]), [Alice], 25)

## Derived facts

### question 1(?E, ?F)

- question 1([order 1], some invoice([order 1]))
- question 1([order 2], some invoice([order 2]))

### invoice(?E, ?F)

- invoice([order 1], some invoice([order 1]))
- invoice([order 2], some invoice([order 2]))

### question 2(?E, ?F, ?G)

- question 2(some invoice([order 1]), [Alice], 25)
- question 2(some invoice([order 2]), [Alice], 25)

### billed(?E, ?F, ?G)

- billed(some invoice([order 1]), [Alice], 25)
- billed(some invoice([order 2]), [Alice], 25)

### question 3(?E)

- question 3(2)

### invoices(?E)

- invoices(2)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(some invoice([order 1]), [Alice], 25)
- check 1 holds(some invoice([order 2]), [Alice], 25)

### check 1 fails(?E, ?F, ?G)

No answers.

### bill(?E, ?F, ?G)

- bill([order 1], [Alice], 25)
- bill([order 2], [Alice], 25)

## Calls

### question 1(?A, ?B)

- question 1([order 1], some invoice([order 1]))
- question 1([order 2], some invoice([order 2]))

### invoice(?C, ?D)

- invoice([order 1], some invoice([order 1]))
- invoice([order 2], some invoice([order 2]))

### question 2(?E, ?F, ?G)

- question 2(some invoice([order 1]), [Alice], 25)
- question 2(some invoice([order 2]), [Alice], 25)

### billed(?H, ?I, ?J)

- billed(some invoice([order 1]), [Alice], 25)
- billed(some invoice([order 2]), [Alice], 25)

### question 3(?K)

- question 3(2)

### invoices(?L)

- invoices(2)

### md:count(\[\[[order 1], some invoice([order 1])\], \[[order 2], some invoice([order 2])\]\], ?M)

- md:count(\[\[[order 1], some invoice([order 1])\], \[[order 2], some invoice([order 2])\]\], 2)

### check 1 holds(?N, ?O, ?P)

- check 1 holds(some invoice([order 1]), [Alice], 25)
- check 1 holds(some invoice([order 2]), [Alice], 25)

### invoice(?Q, some invoice([order 1]))

- invoice([order 1], some invoice([order 1]))

### invoice([order 1], some invoice([order 1]))

Yes.

### md:count(\["\[\]"\], ?R)

- md:count(\["\[\]"\], 1)

### billed(some invoice([order 1]), ?S, ?T)

- billed(some invoice([order 1]), [Alice], 25)

### md:count(\[\[[Alice], 25\]\], ?U)

- md:count(\[\[[Alice], 25\]\], 1)

### invoice(?Q, some invoice([order 2]))

- invoice([order 2], some invoice([order 2]))

### invoice([order 2], some invoice([order 2]))

Yes.

### billed(some invoice([order 2]), ?S, ?T)

- billed(some invoice([order 2]), [Alice], 25)

### check 1 fails(?V, ?W, ?X)

No answers.

### check 1 holds(some invoice([order 1]), [Alice], 25)

Yes.

### check 1 holds(some invoice([order 2]), [Alice], 25)

Yes.

### invoices(2)

Yes.

### bill([order 1], [Alice], 25)

Yes.

### bill([order 2], [Alice], 25)

Yes.

[order 1]: http://example.org/orders#o1
[order 2]: http://example.org/orders#o2
[Alice]: http://example.org/orders#alice
