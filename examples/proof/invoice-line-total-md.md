# Proof in Logic Markdown

## Answers

### total(Invoice-A, ?euros)

- total(Invoice-A, 5.8)

### cheapest(Invoice-A, ?line)

- cheapest(Invoice-A, L3)

## Check results

### total(?invoice, ?euros)

- [x] total(Invoice-A, 5.8)

### cheapest(?invoice, ?line)

- [x] cheapest(Invoice-A, L3)

## Steps

### question 1(5.8)

Clause 7, line 33:

?euros = 5.8

- total(Invoice-A, 5.8)

### total(Invoice-A, 5.8)

Clause 5, line 19:

?invoice = Invoice-A, ?amount = ?A, ?line = ?B, `List0` = \[1.1, 2.35, 2.35\], ?euros = 5.8

- issued(Invoice-A)
- every ?A for line(Invoice-A, ?B, ?A), ?amount must be a number: \[1.1, 2.35, 2.35\]
- 5.8 = sum(\[1.1, 2.35, 2.35\])

### 5.8 = sum(\[1.1, 2.35, 2.35\])

Clause 195:

`L` = \[1.1, 2.35, 2.35\], `N` = 5.8

- md:added(\[1.1, 2.35, 2.35\], 0, none, 5.8)

### question 2(L3)

Clause 9, line 34:

?line = L3

- cheapest(Invoice-A, L3)

### cheapest(Invoice-A, L3)

Clause 6, line 26:

?invoice = Invoice-A, ?line = L3, ?amount = 1.1, ?other = ?C, ?any = ?D, `List0` = \[1.1, 2.35, 2.35\], `Total0` = 1.1

- line(Invoice-A, L3, 1.1)
- every ?C for line(Invoice-A, ?D, ?C), ?other must be a number or a date: \[1.1, 2.35, 2.35\]
- 1.1 = min(\[1.1, 2.35, 2.35\])
- ?amount must be a number
- 1.1 = 1.1

### 1.1 = min(\[1.1, 2.35, 2.35\])

Clause 201:

`A` = 1.1, `As` = \[2.35, 2.35\], `V` = 1.1

- md:furthest(min, \[2.35, 2.35\], 1.1, 1.1)

### check 1 holds(Invoice-A, 5.8)

Clause 11, line 40:

?invoice = Invoice-A, ?euros = 5.8, ?line = ?E, ?amount = ?F, `List0` = \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\], `Total0` = 3, ?amount_1 = ?G, ?line_1 = ?H, `List1` = \[1.1, 2.35, 2.35\], `Total1` = 1.1, ?line_2 = ?I, ?amount_2 = ?J, `List2` = \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\], `Total2` = 3, ?amount_3 = ?K, ?line_3 = ?L, `List3` = \[1.1, 2.35, 2.35\], `Total3` = 2.35

- total(Invoice-A, 5.8)
- issued(Invoice-A)
- every \[?E, ?F\] for line(Invoice-A, ?E, ?F): \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\]
- 3 = count(\[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\])
- every ?G for line(Invoice-A, ?H, ?G), ?amount must be a number or a date: \[1.1, 2.35, 2.35\]
- 1.1 = min(\[1.1, 2.35, 2.35\])
- ?euros must be a number
- 5.8 \>= 3 \* 1.1
- every \[?I, ?J\] for line(Invoice-A, ?I, ?J): \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\]
- 3 = count(\[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\])
- every ?K for line(Invoice-A, ?L, ?K), ?amount must be a number or a date: \[1.1, 2.35, 2.35\]
- 2.35 = max(\[1.1, 2.35, 2.35\])
- 5.8 \<= 3 \* 2.35

### 2.35 = max(\[1.1, 2.35, 2.35\])

Clause 202:

`A` = 1.1, `As` = \[2.35, 2.35\], `V` = 2.35

- md:furthest(max, \[2.35, 2.35\], 1.1, 2.35)

### check 2 holds(Invoice-A, L3)

Clause 15, line 48:

?invoice = Invoice-A, ?line = L3, ?amount = 1.1, ?any = ?M, ?other = ?N, `List0` = \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\], `Total0` = 3, ?other_1 = ?O, ?any_1 = ?P, `List1` = \[1.1, 2.35, 2.35\], `Total1` = 5.8

- cheapest(Invoice-A, L3)
- line(Invoice-A, L3, 1.1)
- every \[?M, ?N\] for line(Invoice-A, ?M, ?N): \[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\]
- 3 = count(\[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\])
- every ?O for line(Invoice-A, ?P, ?O), ?other must be a number: \[1.1, 2.35, 2.35\]
- 5.8 = sum(\[1.1, 2.35, 2.35\])
- ?amount must be a number
- 3 \* 1.1 \<= 5.8

## Derived facts

### question 1(?Q)

- question 1(5.8)

### total(?Q, ?R)

- total(Invoice-A, 5.8)

### question 2(?Q)

- question 2(L3)

### cheapest(?Q, ?R)

- cheapest(Invoice-A, L3)

### check 1 holds(?Q, ?R)

- check 1 holds(Invoice-A, 5.8)

### check 1 fails(?Q, ?R)

No answers.

### check 2 holds(?Q, ?R)

- check 2 holds(Invoice-A, L3)

### check 2 fails(?Q, ?R)

No answers.

## Calls

### question 1(?A)

- question 1(5.8)

### total(Invoice-A, ?B)

- total(Invoice-A, 5.8)

### md:number(2.35)

Yes.

### md:number(1.1)

Yes.

### md:sum(\[1.1, 2.35, 2.35\], ?C)

- md:sum(\[1.1, 2.35, 2.35\], 5.8)

### md:added(\[1.1, 2.35, 2.35\], 0, none, ?D)

- md:added(\[1.1, 2.35, 2.35\], 0, none, 5.8)

### md:run(sum, \[1.1, 2.35, 2.35\], ?E, ?F)

No answers.

### md:exactly(0, 1.1, ?G)

- md:exactly(0, 1.1, 1.1)

### md:calculate(add, \[0, 1.1\], ?H)

- md:calculate(add, \[0, 1.1\], 1.1)

### md:shortest(11, 1, ?I)

- md:shortest(11, 1, 1.1)

### md:added(\[2.35, 2.35\], 1.1, none, ?J)

- md:added(\[2.35, 2.35\], 1.1, none, 5.8)

### md:run(sum, \[2.35, 2.35\], ?K, ?L)

No answers.

### md:exactly(1.1, 2.35, ?M)

- md:exactly(1.1, 2.35, 3.45)

### md:calculate(add, \[1.1, 2.35\], ?N)

- md:calculate(add, \[1.1, 2.35\], 3.45)

### md:shortest(345, 2, ?O)

- md:shortest(345, 2, 3.45)

### md:added(\[2.35\], 3.45, none, ?P)

- md:added(\[2.35\], 3.45, none, 5.8)

### md:run(sum, \[2.35\], ?Q, ?R)

No answers.

### md:exactly(3.45, 2.35, ?S)

- md:exactly(3.45, 2.35, 5.8)

### md:calculate(add, \[3.45, 2.35\], ?T)

- md:calculate(add, \[3.45, 2.35\], 5.8)

### md:shortest(580, 2, ?U)

- md:shortest(580, 2, 5.8)

### md:shortest(58, 1, ?V)

- md:shortest(58, 1, 5.8)

### md:added("\[\]", 5.8, none, ?W)

- md:added("\[\]", 5.8, none, 5.8)

### question 2(?X)

- question 2(L3)

### cheapest(Invoice-A, ?Y)

- cheapest(Invoice-A, L3)

### md:ordered(2.35)

Yes.

### md:ordered(1.1)

Yes.

### md:min(\[1.1, 2.35, 2.35\], ?Z)

- md:min(\[1.1, 2.35, 2.35\], 1.1)

### md:compare(eq, 2.35, 1.1)

No.

### md:order(2.35, 1.1, ?A1)

- md:order(2.35, 1.1, "\>")

### md:srl\_compare(235, 110, ?B1)

- md:srl\_compare(235, 110, "\>")

### md:compare(eq, 1.1, 1.1)

Yes.

### md:order(1.1, 1.1, ?C1)

- md:order(1.1, 1.1, "=")

### md:srl\_compare(11, 11, ?D1)

- md:srl\_compare(11, 11, "=")

### md:furthest(min, \[2.35, 2.35\], 1.1, ?E1)

- md:furthest(min, \[2.35, 2.35\], 1.1, 1.1)

### md:run(min, \[2.35, 2.35\], ?F1, ?G1)

No answers.

### md:further(min, 2.35, 1.1, ?H1)

- md:further(min, 2.35, 1.1, 1.1)

### md:apply(min, \[2.35, 1.1\], ?I1)

- md:apply(min, \[2.35, 1.1\], 1.1)

### md:calculate(min, \[2.35, 1.1\], ?J1)

- md:calculate(min, \[2.35, 1.1\], 1.1)

### md:furthest(min, \[2.35\], 1.1, ?K1)

- md:furthest(min, \[2.35\], 1.1, 1.1)

### md:run(min, \[2.35\], ?L1, ?M1)

No answers.

### md:furthest(min, "\[\]", 1.1, ?N1)

- md:furthest(min, "\[\]", 1.1, 1.1)

### check 1 holds(?O1, ?P1)

- check 1 holds(Invoice-A, 5.8)

### total(?Q1, ?R1)

- total(Invoice-A, 5.8)

### md:count(\[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\], ?S1)

- md:count(\[\[L1, 2.35\], \[L2, 2.35\], \[L3, 1.1\]\], 3)

### md:number(5.8)

Yes.

### md:compare(ge, 5.8, md:native(`mul(3, decimal(11, 1))`, \[3, 1.1\]))

Yes.

### md:eval(md:native(`mul(3, decimal(11, 1))`, \[3, 1.1\]), ?T1)

- md:eval(md:native(`mul(3, decimal(11, 1))`, \[3, 1.1\]), 3.3)

### md:all\_native(\[3, 1.1\])

No.

### md:eval(`mul(3, decimal(11, 1))`, ?U1)

- md:eval(`mul(3, decimal(11, 1))`, 3.3)

### md:eval\_args(\[3, 1.1\], ?V1)

- md:eval\_args(\[3, 1.1\], \[3, 1.1\])

### md:apply(mul, \[3, 1.1\], ?W1)

- md:apply(mul, \[3, 1.1\], 3.3)

### md:calculate(mul, \[3, 1.1\], ?X1)

- md:calculate(mul, \[3, 1.1\], 3.3)

### md:shortest(33, 1, ?Y1)

- md:shortest(33, 1, 3.3)

### md:order(5.8, 3.3, ?Z1)

- md:order(5.8, 3.3, "\>")

### md:srl\_compare(58, 33, ?A2)

- md:srl\_compare(58, 33, "\>")

### md:max(\[1.1, 2.35, 2.35\], ?B2)

- md:max(\[1.1, 2.35, 2.35\], 2.35)

### md:compare(le, 5.8, md:native(`mul(3, decimal(235, 2))`, \[3, 2.35\]))

Yes.

### md:eval(md:native(`mul(3, decimal(235, 2))`, \[3, 2.35\]), ?C2)

- md:eval(md:native(`mul(3, decimal(235, 2))`, \[3, 2.35\]), 7.05)

### md:all\_native(\[3, 2.35\])

No.

### md:eval(`mul(3, decimal(235, 2))`, ?D2)

- md:eval(`mul(3, decimal(235, 2))`, 7.05)

### md:eval\_args(\[3, 2.35\], ?E2)

- md:eval\_args(\[3, 2.35\], \[3, 2.35\])

### md:apply(mul, \[3, 2.35\], ?F2)

- md:apply(mul, \[3, 2.35\], 7.05)

### md:calculate(mul, \[3, 2.35\], ?G2)

- md:calculate(mul, \[3, 2.35\], 7.05)

### md:shortest(705, 2, ?H2)

- md:shortest(705, 2, 7.05)

### md:order(5.8, 7.05, ?I2)

- md:order(5.8, 7.05, "\<")

### md:srl\_compare(580, 705, ?J2)

- md:srl\_compare(580, 705, "\<")

### md:furthest(max, \[2.35, 2.35\], 1.1, ?K2)

- md:furthest(max, \[2.35, 2.35\], 1.1, 2.35)

### md:run(max, \[2.35, 2.35\], ?L2, ?M2)

No answers.

### md:further(max, 2.35, 1.1, ?N2)

- md:further(max, 2.35, 1.1, 2.35)

### md:apply(max, \[2.35, 1.1\], ?O2)

- md:apply(max, \[2.35, 1.1\], 2.35)

### md:calculate(max, \[2.35, 1.1\], ?P2)

- md:calculate(max, \[2.35, 1.1\], 2.35)

### md:furthest(max, \[2.35\], 2.35, ?Q2)

- md:furthest(max, \[2.35\], 2.35, 2.35)

### md:run(max, \[2.35\], ?R2, ?S2)

No answers.

### md:further(max, 2.35, 2.35, ?T2)

- md:further(max, 2.35, 2.35, 2.35)

### md:apply(max, \[2.35, 2.35\], ?U2)

- md:apply(max, \[2.35, 2.35\], 2.35)

### md:calculate(max, \[2.35, 2.35\], ?V2)

- md:calculate(max, \[2.35, 2.35\], 2.35)

### md:order(2.35, 2.35, ?W2)

- md:order(2.35, 2.35, "=")

### md:srl\_compare(235, 235, ?X2)

- md:srl\_compare(235, 235, "=")

### md:furthest(max, "\[\]", 2.35, ?Y2)

- md:furthest(max, "\[\]", 2.35, 2.35)

### check 1 fails(?Z2, ?A3)

No answers.

### check 1 holds(Invoice-A, 5.8)

Yes.

### check 2 holds(?B3, ?C3)

- check 2 holds(Invoice-A, L3)

### cheapest(?D3, ?E3)

- cheapest(Invoice-A, L3)

### md:compare(le, md:native(`mul(3, decimal(11, 1))`, \[3, 1.1\]), 5.8)

Yes.

### md:order(3.3, 5.8, ?F3)

- md:order(3.3, 5.8, "\<")

### md:srl\_compare(33, 58, ?G3)

- md:srl\_compare(33, 58, "\<")

### check 2 fails(?H3, ?I3)

No answers.

### check 2 holds(Invoice-A, L3)

Yes.

### total(Invoice-A, 5.8)

Yes.

### cheapest(Invoice-A, L3)

Yes.

### md:added(\[1.1, 2.35, 2.35\], 0, none, 5.8)

Yes.

### md:added(\[2.35, 2.35\], 1.1, none, 5.8)

Yes.

### md:added(\[2.35\], 3.45, none, 5.8)

Yes.

### md:added("\[\]", 5.8, none, 5.8)

Yes.

### md:furthest(min, \[2.35, 2.35\], 1.1, 1.1)

Yes.

### md:furthest(min, \[2.35\], 1.1, 1.1)

Yes.

### md:furthest(min, "\[\]", 1.1, 1.1)

Yes.

### md:furthest(max, \[2.35, 2.35\], 1.1, 2.35)

Yes.

### md:furthest(max, \[2.35\], 2.35, 2.35)

Yes.

### md:furthest(max, "\[\]", 2.35, 2.35)

Yes.
