# Proof in Logic Markdown

## Answers

### total(?invoice, ?total, ?lines)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### large(?invoice)

- large([invoice 1])

## Check results

### total(?invoice, ?total, ?lines)

- [x] total([invoice 1], 245, 3)
- [x] total([invoice 2], 25, 3)

## Steps

### question 1([invoice 1], 245, 3)

Clause 16, line 32:

?invoice = [invoice 1], ?total = 245, ?lines = 3

- total([invoice 1], 245, 3)

### total([invoice 1], 245, 3)

Clause 14, line 19:

?invoice = [invoice 1], ?amount = ?A, ?line = ?B, `List0` = \[45, 80, 120\], ?total = 245, ?line_1 = ?C, `List1` = \[`bnode('invoice-totals-md.ttl', 'b1')`, `bnode('invoice-totals-md.ttl', 'b2')`, `bnode('invoice-totals-md.ttl', 'b3')`\], ?lines = 3

- invoice([invoice 1])
- every ?A for line([invoice 1], ?B), amount(?B, ?A), ?amount must be a number: \[45, 80, 120\]
- 245 = sum(\[45, 80, 120\])
- every ?C for line([invoice 1], ?C): \[`bnode('invoice-totals-md.ttl', 'b1')`, `bnode('invoice-totals-md.ttl', 'b2')`, `bnode('invoice-totals-md.ttl', 'b3')`\]
- 3 = count(\[`bnode('invoice-totals-md.ttl', 'b1')`, `bnode('invoice-totals-md.ttl', 'b2')`, `bnode('invoice-totals-md.ttl', 'b3')`\])

### invoice([invoice 1])

Clause 13, line 15:

?invoice = [invoice 1], ?line = `bnode('invoice-totals-md.ttl', 'b1')`

- line([invoice 1], `bnode('invoice-totals-md.ttl', 'b1')`)

### 245 = sum(\[45, 80, 120\])

Clause 202:

`L` = \[45, 80, 120\], `N` = 245

- md:added(\[45, 80, 120\], 0, none, 245)

### question 1([invoice 2], 25, 3)

Clause 16, line 32:

?invoice = [invoice 2], ?total = 25, ?lines = 3

- total([invoice 2], 25, 3)

### total([invoice 2], 25, 3)

Clause 14, line 19:

?invoice = [invoice 2], ?amount = ?A, ?line = ?B, `List0` = \[5, 10, 10\], ?total = 25, ?line_1 = ?C, `List1` = \[`bnode('invoice-totals-md.ttl', 'b4')`, `bnode('invoice-totals-md.ttl', 'b5')`, `bnode('invoice-totals-md.ttl', 'b6')`\], ?lines = 3

- invoice([invoice 2])
- every ?A for line([invoice 2], ?B), amount(?B, ?A), ?amount must be a number: \[5, 10, 10\]
- 25 = sum(\[5, 10, 10\])
- every ?C for line([invoice 2], ?C): \[`bnode('invoice-totals-md.ttl', 'b4')`, `bnode('invoice-totals-md.ttl', 'b5')`, `bnode('invoice-totals-md.ttl', 'b6')`\]
- 3 = count(\[`bnode('invoice-totals-md.ttl', 'b4')`, `bnode('invoice-totals-md.ttl', 'b5')`, `bnode('invoice-totals-md.ttl', 'b6')`\])

### invoice([invoice 2])

Clause 13, line 15:

?invoice = [invoice 2], ?line = `bnode('invoice-totals-md.ttl', 'b4')`

- line([invoice 2], `bnode('invoice-totals-md.ttl', 'b4')`)

### 25 = sum(\[5, 10, 10\])

Clause 202:

`L` = \[5, 10, 10\], `N` = 25

- md:added(\[5, 10, 10\], 0, none, 25)

### question 2([invoice 1])

Clause 18, line 33:

?invoice = [invoice 1]

- large([invoice 1])

### large([invoice 1])

Clause 15, line 25:

?invoice = [invoice 1], ?total = 245, ?lines = 3

- total([invoice 1], 245, 3)
- ?total must be a number or a date
- 245 \> 200

### check 1 holds([invoice 1], 245, 3)

Clause 20, line 39:

?invoice = [invoice 1], ?total = 245, ?lines = 3, ?amount = ?D, ?line = ?E, `List0` = \[45, 80, 120\], `Total0` = 120, ?amount_1 = ?F, ?line_1 = ?G, `List1` = \[45, 80, 120\], `Total1` = 45

- total([invoice 1], 245, 3)
- every ?D for line([invoice 1], ?E), amount(?E, ?D), ?amount must be a number or a date: \[45, 80, 120\]
- 120 = max(\[45, 80, 120\])
- ?total must be a number
- ?lines must be a number
- 245 \<= 3 \* 120
- every ?F for line([invoice 1], ?G), amount(?G, ?F), ?amount must be a number or a date: \[45, 80, 120\]
- 45 = min(\[45, 80, 120\])
- 245 \>= 3 \* 45

### 120 = max(\[45, 80, 120\])

Clause 209:

`A` = 45, `As` = \[80, 120\], `V` = 120

- md:furthest(max, \[80, 120\], 45, 120)

### 45 = min(\[45, 80, 120\])

Clause 208:

`A` = 45, `As` = \[80, 120\], `V` = 45

- md:furthest(min, \[80, 120\], 45, 45)

### check 1 holds([invoice 2], 25, 3)

Clause 20, line 39:

?invoice = [invoice 2], ?total = 25, ?lines = 3, ?amount = ?D, ?line = ?E, `List0` = \[5, 10, 10\], `Total0` = 10, ?amount_1 = ?F, ?line_1 = ?G, `List1` = \[5, 10, 10\], `Total1` = 5

- total([invoice 2], 25, 3)
- every ?D for line([invoice 2], ?E), amount(?E, ?D), ?amount must be a number or a date: \[5, 10, 10\]
- 10 = max(\[5, 10, 10\])
- ?total must be a number
- ?lines must be a number
- 25 \<= 3 \* 10
- every ?F for line([invoice 2], ?G), amount(?G, ?F), ?amount must be a number or a date: \[5, 10, 10\]
- 5 = min(\[5, 10, 10\])
- 25 \>= 3 \* 5

### 10 = max(\[5, 10, 10\])

Clause 209:

`A` = 5, `As` = \[10, 10\], `V` = 10

- md:furthest(max, \[10, 10\], 5, 10)

### 5 = min(\[5, 10, 10\])

Clause 208:

`A` = 5, `As` = \[10, 10\], `V` = 5

- md:furthest(min, \[10, 10\], 5, 5)

## Derived facts

### question 1(?H, ?I, ?J)

- question 1([invoice 1], 245, 3)
- question 1([invoice 2], 25, 3)

### total(?H, ?I, ?J)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### invoice(?H)

- invoice([invoice 1])
- invoice([invoice 2])

### question 2(?H)

- question 2([invoice 1])

### large(?H)

- large([invoice 1])

### check 1 holds(?H, ?I, ?J)

- check 1 holds([invoice 1], 245, 3)
- check 1 holds([invoice 2], 25, 3)

### check 1 fails(?H, ?I, ?J)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([invoice 1], 245, 3)
- question 1([invoice 2], 25, 3)

### total(?D, ?E, ?F)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### invoice(?G)

- invoice([invoice 1])
- invoice([invoice 2])

### md:number(120)

Yes.

### md:number(80)

Yes.

### md:number(45)

Yes.

### md:sum(\[45, 80, 120\], ?H)

- md:sum(\[45, 80, 120\], 245)

### md:count(\[`bnode('invoice-totals-md.ttl', 'b1')`, `bnode('invoice-totals-md.ttl', 'b2')`, `bnode('invoice-totals-md.ttl', 'b3')`\], ?I)

- md:count(\[`bnode('invoice-totals-md.ttl', 'b1')`, `bnode('invoice-totals-md.ttl', 'b2')`, `bnode('invoice-totals-md.ttl', 'b3')`\], 3)

### md:number(10)

Yes.

### md:number(5)

Yes.

### md:sum(\[5, 10, 10\], ?H)

- md:sum(\[5, 10, 10\], 25)

### md:count(\[`bnode('invoice-totals-md.ttl', 'b4')`, `bnode('invoice-totals-md.ttl', 'b5')`, `bnode('invoice-totals-md.ttl', 'b6')`\], ?I)

- md:count(\[`bnode('invoice-totals-md.ttl', 'b4')`, `bnode('invoice-totals-md.ttl', 'b5')`, `bnode('invoice-totals-md.ttl', 'b6')`\], 3)

### md:added(\[5, 10, 10\], 0, none, ?J)

- md:added(\[5, 10, 10\], 0, none, 25)

### md:run(sum, \[5, 10, 10\], ?K, ?L)

No answers.

### md:exactly(0, 5, ?M)

- md:exactly(0, 5, 5)

### md:added(\[10, 10\], 5, none, ?N)

- md:added(\[10, 10\], 5, none, 25)

### md:run(sum, \[10, 10\], ?O, ?P)

No answers.

### md:exactly(5, 10, ?Q)

- md:exactly(5, 10, 15)

### md:added(\[10\], 15, none, ?R)

- md:added(\[10\], 15, none, 25)

### md:run(sum, \[10\], ?S, ?T)

No answers.

### md:exactly(15, 10, ?U)

- md:exactly(15, 10, 25)

### md:added("\[\]", 25, none, ?V)

- md:added("\[\]", 25, none, 25)

### md:added(\[45, 80, 120\], 0, none, ?W)

- md:added(\[45, 80, 120\], 0, none, 245)

### md:run(sum, \[45, 80, 120\], ?X, ?Y)

No answers.

### md:exactly(0, 45, ?Z)

- md:exactly(0, 45, 45)

### md:added(\[80, 120\], 45, none, ?A1)

- md:added(\[80, 120\], 45, none, 245)

### md:run(sum, \[80, 120\], ?B1, ?C1)

No answers.

### md:exactly(45, 80, ?D1)

- md:exactly(45, 80, 125)

### md:added(\[120\], 125, none, ?E1)

- md:added(\[120\], 125, none, 245)

### md:run(sum, \[120\], ?F1, ?G1)

No answers.

### md:exactly(125, 120, ?H1)

- md:exactly(125, 120, 245)

### md:added("\[\]", 245, none, ?I1)

- md:added("\[\]", 245, none, 245)

### question 2(?J1)

- question 2([invoice 1])

### large(?K1)

- large([invoice 1])

### md:ordered(245)

Yes.

### md:number(245)

Yes.

### md:compare(gt, 245, 200)

Yes.

### md:order(245, 200, ?L1)

- md:order(245, 200, "\>")

### md:srl\_compare(245, 200, ?M1)

- md:srl\_compare(245, 200, "\>")

### md:ordered(25)

Yes.

### md:number(25)

Yes.

### md:compare(gt, 25, 200)

No.

### md:order(25, 200, ?N1)

- md:order(25, 200, "\<")

### md:srl\_compare(25, 200, ?O1)

- md:srl\_compare(25, 200, "\<")

### check 1 holds(?P1, ?Q1, ?R1)

- check 1 holds([invoice 1], 245, 3)
- check 1 holds([invoice 2], 25, 3)

### md:ordered(120)

Yes.

### md:ordered(80)

Yes.

### md:ordered(45)

Yes.

### md:max(\[45, 80, 120\], ?S1)

- md:max(\[45, 80, 120\], 120)

### md:number(3)

Yes.

### md:compare(le, 245, md:native(`mul(3, 120)`, \[3, 120\]))

Yes.

### md:eval(md:native(`mul(3, 120)`, \[3, 120\]), ?T1)

- md:eval(md:native(`mul(3, 120)`, \[3, 120\]), 360)

### md:all\_native(\[3, 120\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(245, 360, ?U1)

- md:order(245, 360, "\<")

### md:srl\_compare(245, 360, ?V1)

- md:srl\_compare(245, 360, "\<")

### md:min(\[45, 80, 120\], ?W1)

- md:min(\[45, 80, 120\], 45)

### md:compare(ge, 245, md:native(`mul(3, 45)`, \[3, 45\]))

Yes.

### md:eval(md:native(`mul(3, 45)`, \[3, 45\]), ?X1)

- md:eval(md:native(`mul(3, 45)`, \[3, 45\]), 135)

### md:all\_native(\[3, 45\])

Yes.

### md:order(245, 135, ?Y1)

- md:order(245, 135, "\>")

### md:srl\_compare(245, 135, ?Z1)

- md:srl\_compare(245, 135, "\>")

### md:ordered(10)

Yes.

### md:ordered(5)

Yes.

### md:max(\[5, 10, 10\], ?S1)

- md:max(\[5, 10, 10\], 10)

### md:compare(le, 25, md:native(`mul(3, 10)`, \[3, 10\]))

Yes.

### md:eval(md:native(`mul(3, 10)`, \[3, 10\]), ?A2)

- md:eval(md:native(`mul(3, 10)`, \[3, 10\]), 30)

### md:all\_native(\[3, 10\])

Yes.

### md:order(25, 30, ?B2)

- md:order(25, 30, "\<")

### md:srl\_compare(25, 30, ?C2)

- md:srl\_compare(25, 30, "\<")

### md:min(\[5, 10, 10\], ?W1)

- md:min(\[5, 10, 10\], 5)

### md:compare(ge, 25, md:native(`mul(3, 5)`, \[3, 5\]))

Yes.

### md:eval(md:native(`mul(3, 5)`, \[3, 5\]), ?D2)

- md:eval(md:native(`mul(3, 5)`, \[3, 5\]), 15)

### md:all\_native(\[3, 5\])

Yes.

### md:order(25, 15, ?E2)

- md:order(25, 15, "\>")

### md:srl\_compare(25, 15, ?F2)

- md:srl\_compare(25, 15, "\>")

### md:furthest(min, \[10, 10\], 5, ?G2)

- md:furthest(min, \[10, 10\], 5, 5)

### md:run(min, \[10, 10\], ?H2, ?I2)

No answers.

### md:further(min, 10, 5, ?J2)

- md:further(min, 10, 5, 5)

### md:apply(min, \[10, 5\], ?K2)

- md:apply(min, \[10, 5\], 5)

### md:calculate(min, \[10, 5\], ?L2)

- md:calculate(min, \[10, 5\], 5)

### md:order(10, 5, ?M2)

- md:order(10, 5, "\>")

### md:srl\_compare(10, 5, ?N2)

- md:srl\_compare(10, 5, "\>")

### md:furthest(min, \[10\], 5, ?O2)

- md:furthest(min, \[10\], 5, 5)

### md:run(min, \[10\], ?P2, ?Q2)

No answers.

### md:furthest(min, "\[\]", 5, ?R2)

- md:furthest(min, "\[\]", 5, 5)

### md:furthest(max, \[10, 10\], 5, ?S2)

- md:furthest(max, \[10, 10\], 5, 10)

### md:run(max, \[10, 10\], ?T2, ?U2)

No answers.

### md:further(max, 10, 5, ?V2)

- md:further(max, 10, 5, 10)

### md:apply(max, \[10, 5\], ?W2)

- md:apply(max, \[10, 5\], 10)

### md:calculate(max, \[10, 5\], ?X2)

- md:calculate(max, \[10, 5\], 10)

### md:furthest(max, \[10\], 10, ?Y2)

- md:furthest(max, \[10\], 10, 10)

### md:run(max, \[10\], ?Z2, ?A3)

No answers.

### md:further(max, 10, 10, ?B3)

- md:further(max, 10, 10, 10)

### md:apply(max, \[10, 10\], ?C3)

- md:apply(max, \[10, 10\], 10)

### md:calculate(max, \[10, 10\], ?D3)

- md:calculate(max, \[10, 10\], 10)

### md:order(10, 10, ?E3)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?F3)

- md:srl\_compare(10, 10, "=")

### md:furthest(max, "\[\]", 10, ?G3)

- md:furthest(max, "\[\]", 10, 10)

### md:furthest(min, \[80, 120\], 45, ?H3)

- md:furthest(min, \[80, 120\], 45, 45)

### md:run(min, \[80, 120\], ?I3, ?J3)

No answers.

### md:further(min, 80, 45, ?K3)

- md:further(min, 80, 45, 45)

### md:apply(min, \[80, 45\], ?L3)

- md:apply(min, \[80, 45\], 45)

### md:calculate(min, \[80, 45\], ?M3)

- md:calculate(min, \[80, 45\], 45)

### md:order(80, 45, ?N3)

- md:order(80, 45, "\>")

### md:srl\_compare(80, 45, ?O3)

- md:srl\_compare(80, 45, "\>")

### md:furthest(min, \[120\], 45, ?P3)

- md:furthest(min, \[120\], 45, 45)

### md:run(min, \[120\], ?Q3, ?R3)

No answers.

### md:further(min, 120, 45, ?S3)

- md:further(min, 120, 45, 45)

### md:apply(min, \[120, 45\], ?T3)

- md:apply(min, \[120, 45\], 45)

### md:calculate(min, \[120, 45\], ?U3)

- md:calculate(min, \[120, 45\], 45)

### md:order(120, 45, ?V3)

- md:order(120, 45, "\>")

### md:srl\_compare(120, 45, ?W3)

- md:srl\_compare(120, 45, "\>")

### md:furthest(min, "\[\]", 45, ?X3)

- md:furthest(min, "\[\]", 45, 45)

### md:furthest(max, \[80, 120\], 45, ?Y3)

- md:furthest(max, \[80, 120\], 45, 120)

### md:run(max, \[80, 120\], ?Z3, ?A4)

No answers.

### md:further(max, 80, 45, ?B4)

- md:further(max, 80, 45, 80)

### md:apply(max, \[80, 45\], ?C4)

- md:apply(max, \[80, 45\], 80)

### md:calculate(max, \[80, 45\], ?D4)

- md:calculate(max, \[80, 45\], 80)

### md:furthest(max, \[120\], 80, ?E4)

- md:furthest(max, \[120\], 80, 120)

### md:run(max, \[120\], ?F4, ?G4)

No answers.

### md:further(max, 120, 80, ?H4)

- md:further(max, 120, 80, 120)

### md:apply(max, \[120, 80\], ?I4)

- md:apply(max, \[120, 80\], 120)

### md:calculate(max, \[120, 80\], ?J4)

- md:calculate(max, \[120, 80\], 120)

### md:order(120, 80, ?K4)

- md:order(120, 80, "\>")

### md:srl\_compare(120, 80, ?L4)

- md:srl\_compare(120, 80, "\>")

### md:furthest(max, "\[\]", 120, ?M4)

- md:furthest(max, "\[\]", 120, 120)

### check 1 fails(?N4, ?O4, ?P4)

No answers.

### check 1 holds([invoice 1], 245, 3)

Yes.

### check 1 holds([invoice 2], 25, 3)

Yes.

### total([invoice 1], 245, 3)

Yes.

### total([invoice 2], 25, 3)

Yes.

### large([invoice 1])

Yes.

### large([invoice 2])

No.

### md:added(\[5, 10, 10\], 0, none, 25)

Yes.

### md:added(\[10, 10\], 5, none, 25)

Yes.

### md:added(\[10\], 15, none, 25)

Yes.

### md:added("\[\]", 25, none, 25)

Yes.

### md:added(\[45, 80, 120\], 0, none, 245)

Yes.

### md:added(\[80, 120\], 45, none, 245)

Yes.

### md:added(\[120\], 125, none, 245)

Yes.

### md:added("\[\]", 245, none, 245)

Yes.

### md:furthest(min, \[10, 10\], 5, 5)

Yes.

### md:furthest(min, \[10\], 5, 5)

Yes.

### md:furthest(min, "\[\]", 5, 5)

Yes.

### md:furthest(max, \[10, 10\], 5, 10)

Yes.

### md:furthest(max, \[10\], 10, 10)

Yes.

### md:furthest(max, "\[\]", 10, 10)

Yes.

### md:furthest(min, \[80, 120\], 45, 45)

Yes.

### md:furthest(min, \[120\], 45, 45)

Yes.

### md:furthest(min, "\[\]", 45, 45)

Yes.

### md:furthest(max, \[80, 120\], 45, 120)

Yes.

### md:furthest(max, \[120\], 80, 120)

Yes.

### md:furthest(max, "\[\]", 120, 120)

Yes.

[invoice 1]: http://example.org/invoices#inv1
[invoice 2]: http://example.org/invoices#inv2
