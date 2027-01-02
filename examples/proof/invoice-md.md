# Proof in Logic Markdown

## Answers

### total(?invoice, ?total)

- total(1, 245)
- total(2, 25)
- total(3, 0)

### large(?invoice)

- large(1)

### all(?sum)

- all(270)

## Check results

### all(?sum)

- [x] all(270)

### large(?invoice)

- [x] large(1)

## Steps

### question 1(1, 245)

Clause 12, line 40:

?invoice = 1, ?total = 245

- total(1, 245)

### total(1, 245)

Clause 9, line 24:

?invoice = 1, ?amount = ?A, ?line = ?B, `List0` = \[45, 80, 120\], ?total = 245

- invoice(1)
- every ?A for line(?B, 1, ?A), ?amount must be a number: \[45, 80, 120\]
- 245 = sum(\[45, 80, 120\])

### 245 = sum(\[45, 80, 120\])

Clause 204:

`L` = \[45, 80, 120\], `N` = 245

- md:added(\[45, 80, 120\], 0, none, 245)

### question 1(2, 25)

Clause 12, line 40:

?invoice = 2, ?total = 25

- total(2, 25)

### total(2, 25)

Clause 9, line 24:

?invoice = 2, ?amount = ?A, ?line = ?B, `List0` = \[10, 15\], ?total = 25

- invoice(2)
- every ?A for line(?B, 2, ?A), ?amount must be a number: \[10, 15\]
- 25 = sum(\[10, 15\])

### 25 = sum(\[10, 15\])

Clause 204:

`L` = \[10, 15\], `N` = 25

- md:added(\[10, 15\], 0, none, 25)

### question 1(3, 0)

Clause 12, line 40:

?invoice = 3, ?total = 0

- total(3, 0)

### total(3, 0)

Clause 9, line 24:

?invoice = 3, ?amount = ?A, ?line = ?B, `List0` = "\[\]", ?total = 0

- invoice(3)
- every ?A for line(?B, 3, ?A), ?amount must be a number: \[\]
- 0 = sum(\[\])

### 0 = sum(\[\])

Clause 204:

`L` = "\[\]", `N` = 0

- md:added("\[\]", 0, none, 0)

### question 2(1)

Clause 14, line 41:

?invoice = 1

- large(1)

### large(1)

Clause 10, line 29:

?invoice = 1, ?total = 245

- total(1, 245)
- ?total must be a number or a date
- 245 \> 200

### question 3(270)

Clause 16, line 42:

?sum = 270

- all(270)

### all(270)

Clause 11, line 34:

?total = ?C, ?invoice = ?D, `List0` = \[0, 25, 245\], ?sum = 270

- every ?C for total(?D, ?C), ?total must be a number: \[0, 25, 245\]
- 270 = sum(\[0, 25, 245\])

### 270 = sum(\[0, 25, 245\])

Clause 204:

`L` = \[0, 25, 245\], `N` = 270

- md:added(\[0, 25, 245\], 0, none, 270)

### check 1 holds(270)

Clause 18, line 48:

?sum = 270, ?amount = ?E, ?line = ?F, ?invoice = ?G, `List0` = \[10, 15, 45, 80, 120\], `Total0` = 270

- all(270)
- every ?E for line(?F, ?G, ?E), ?amount must be a number: \[10, 15, 45, 80, 120\]
- 270 = sum(\[10, 15, 45, 80, 120\])
- ?sum must be a number
- 270 = 270

### 270 = sum(\[10, 15, 45, 80, 120\])

Clause 204:

`L` = \[10, 15, 45, 80, 120\], `N` = 270

- md:added(\[10, 15, 45, 80, 120\], 0, none, 270)

### check 2 holds(1)

Clause 22, line 52:

?invoice = 1, ?total = 245

- large(1)
- total(1, 245)
- ?total must be a number or a date
- 245 \>= 201

## Derived facts

### question 1(?H, ?I)

- question 1(1, 245)
- question 1(2, 25)
- question 1(3, 0)

### total(?H, ?I)

- total(1, 245)
- total(2, 25)
- total(3, 0)

### question 2(?H)

- question 2(1)

### large(?H)

- large(1)

### question 3(?H)

- question 3(270)

### all(?H)

- all(270)

### check 1 holds(?H)

- check 1 holds(270)

### check 1 fails(?H)

No answers.

### check 2 holds(?H)

- check 2 holds(1)

### check 2 fails(?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(1, 245)
- question 1(2, 25)
- question 1(3, 0)

### total(?C, ?D)

- total(1, 245)
- total(2, 25)
- total(3, 0)

### md:number(120)

Yes.

### md:number(80)

Yes.

### md:number(45)

Yes.

### md:sum(\[45, 80, 120\], ?E)

- md:sum(\[45, 80, 120\], 245)

### md:number(10)

Yes.

### md:number(15)

Yes.

### md:sum(\[10, 15\], ?E)

- md:sum(\[10, 15\], 25)

### md:sum("\[\]", ?E)

- md:sum("\[\]", 0)

### md:added("\[\]", 0, none, ?F)

- md:added("\[\]", 0, none, 0)

### md:added(\[10, 15\], 0, none, ?G)

- md:added(\[10, 15\], 0, none, 25)

### md:run(sum, \[10, 15\], ?H, ?I)

No answers.

### md:exactly(0, 10, ?J)

- md:exactly(0, 10, 10)

### md:added(\[15\], 10, none, ?K)

- md:added(\[15\], 10, none, 25)

### md:run(sum, \[15\], ?L, ?M)

No answers.

### md:exactly(10, 15, ?N)

- md:exactly(10, 15, 25)

### md:added("\[\]", 25, none, ?O)

- md:added("\[\]", 25, none, 25)

### md:added(\[45, 80, 120\], 0, none, ?P)

- md:added(\[45, 80, 120\], 0, none, 245)

### md:run(sum, \[45, 80, 120\], ?Q, ?R)

No answers.

### md:exactly(0, 45, ?S)

- md:exactly(0, 45, 45)

### md:added(\[80, 120\], 45, none, ?T)

- md:added(\[80, 120\], 45, none, 245)

### md:run(sum, \[80, 120\], ?U, ?V)

No answers.

### md:exactly(45, 80, ?W)

- md:exactly(45, 80, 125)

### md:added(\[120\], 125, none, ?X)

- md:added(\[120\], 125, none, 245)

### md:run(sum, \[120\], ?Y, ?Z)

No answers.

### md:exactly(125, 120, ?A1)

- md:exactly(125, 120, 245)

### md:added("\[\]", 245, none, ?B1)

- md:added("\[\]", 245, none, 245)

### question 2(?C1)

- question 2(1)

### large(?D1)

- large(1)

### md:ordered(245)

Yes.

### md:number(245)

Yes.

### md:compare(gt, 245, 200)

Yes.

### md:order(245, 200, ?E1)

- md:order(245, 200, "\>")

### md:srl\_compare(245, 200, ?F1)

- md:srl\_compare(245, 200, "\>")

### md:ordered(25)

Yes.

### md:number(25)

Yes.

### md:compare(gt, 25, 200)

No.

### md:order(25, 200, ?G1)

- md:order(25, 200, "\<")

### md:srl\_compare(25, 200, ?H1)

- md:srl\_compare(25, 200, "\<")

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:compare(gt, 0, 200)

No.

### md:order(0, 200, ?I1)

- md:order(0, 200, "\<")

### md:srl\_compare(0, 200, ?J1)

- md:srl\_compare(0, 200, "\<")

### question 3(?K1)

- question 3(270)

### all(?L1)

- all(270)

### md:sum(\[0, 25, 245\], ?M1)

- md:sum(\[0, 25, 245\], 270)

### md:added(\[0, 25, 245\], 0, none, ?N1)

- md:added(\[0, 25, 245\], 0, none, 270)

### md:run(sum, \[0, 25, 245\], ?O1, ?P1)

No answers.

### md:exactly(0, 0, ?Q1)

- md:exactly(0, 0, 0)

### md:added(\[25, 245\], 0, none, ?R1)

- md:added(\[25, 245\], 0, none, 270)

### md:run(sum, \[25, 245\], ?S1, ?T1)

No answers.

### md:exactly(0, 25, ?U1)

- md:exactly(0, 25, 25)

### md:added(\[245\], 25, none, ?V1)

- md:added(\[245\], 25, none, 270)

### md:run(sum, \[245\], ?W1, ?X1)

No answers.

### md:exactly(25, 245, ?Y1)

- md:exactly(25, 245, 270)

### md:added("\[\]", 270, none, ?Z1)

- md:added("\[\]", 270, none, 270)

### check 1 holds(?A2)

- check 1 holds(270)

### md:sum(\[10, 15, 45, 80, 120\], ?B2)

- md:sum(\[10, 15, 45, 80, 120\], 270)

### md:number(270)

Yes.

### md:compare(eq, 270, 270)

Yes.

### md:order(270, 270, ?C2)

- md:order(270, 270, "=")

### md:srl\_compare(270, 270, ?D2)

- md:srl\_compare(270, 270, "=")

### md:added(\[10, 15, 45, 80, 120\], 0, none, ?E2)

- md:added(\[10, 15, 45, 80, 120\], 0, none, 270)

### md:run(sum, \[10, 15, 45, 80, 120\], ?F2, ?G2)

No answers.

### md:added(\[15, 45, 80, 120\], 10, none, ?H2)

- md:added(\[15, 45, 80, 120\], 10, none, 270)

### md:run(sum, \[15, 45, 80, 120\], ?I2, ?J2)

No answers.

### md:added(\[45, 80, 120\], 25, none, ?K2)

- md:added(\[45, 80, 120\], 25, none, 270)

### md:exactly(25, 45, ?L2)

- md:exactly(25, 45, 70)

### md:added(\[80, 120\], 70, none, ?M2)

- md:added(\[80, 120\], 70, none, 270)

### md:exactly(70, 80, ?N2)

- md:exactly(70, 80, 150)

### md:added(\[120\], 150, none, ?O2)

- md:added(\[120\], 150, none, 270)

### md:exactly(150, 120, ?P2)

- md:exactly(150, 120, 270)

### check 1 fails(?Q2)

No answers.

### check 1 holds(270)

Yes.

### check 2 holds(?R2)

- check 2 holds(1)

### total(1, ?S2)

- total(1, 245)

### md:compare(ge, 245, 201)

Yes.

### md:order(245, 201, ?T2)

- md:order(245, 201, "\>")

### md:srl\_compare(245, 201, ?U2)

- md:srl\_compare(245, 201, "\>")

### check 2 fails(?V2)

No answers.

### check 2 holds(1)

Yes.

### large(1)

Yes.

### total(1, 245)

Yes.

### total(2, 25)

Yes.

### total(3, 0)

Yes.

### large(2)

No.

### md:added("\[\]", 0, none, 0)

Yes.

### md:added(\[10, 15\], 0, none, 25)

Yes.

### md:added(\[15\], 10, none, 25)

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

### md:added(\[0, 25, 245\], 0, none, 270)

Yes.

### md:added(\[25, 245\], 0, none, 270)

Yes.

### md:added(\[245\], 25, none, 270)

Yes.

### md:added("\[\]", 270, none, 270)

Yes.

### md:added(\[10, 15, 45, 80, 120\], 0, none, 270)

Yes.

### md:added(\[15, 45, 80, 120\], 10, none, 270)

Yes.

### md:added(\[45, 80, 120\], 25, none, 270)

Yes.

### md:added(\[80, 120\], 70, none, 270)

Yes.

### md:added(\[120\], 150, none, 270)

Yes.
