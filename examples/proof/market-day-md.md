# Proof in Logic Markdown

## Answers

### takings(?day, ?total)

- takings(Saturday, 19.55)
- takings(Sunday, 27.5)

### difference(?day, ?missing)

- difference(Sunday, 0.5)

### average(?amount)

- average(9.41)

## Check results

### average(?amount)

- [x] average(9.41)

### difference(?day, ?missing)

- [x] difference(Sunday, 0.5)

## Steps

### question 1(Saturday, 19.55)

Clause 14, line 55:

?day = Saturday, ?total = 19.55

- takings(Saturday, 19.55)

### takings(Saturday, 19.55)

Clause 11, line 37:

?day = Saturday, ?counted = 19.55, `Value0` = ?A, ?receipt = ?B, ?product = ?C, ?pieces = ?D, ?price = ?E, `List0` = \[6.4, 6.4, 6.75\], ?total = 19.55

- till(Saturday, 19.55)
- every ?A for sale(?B, Saturday, ?C, ?D), price(?C, ?E), ?pieces must be a number, ?price must be a number, ?A = ?D \* ?E: \[6.4, 6.4, 6.75\]
- 19.55 = sum(\[6.4, 6.4, 6.75\])

### 19.55 = sum(\[6.4, 6.4, 6.75\])

Clause 206:

`L` = \[6.4, 6.4, 6.75\], `N` = 19.55

- md:added(\[6.4, 6.4, 6.75\], 0, none, 19.55)

### question 1(Sunday, 27.5)

Clause 14, line 55:

?day = Sunday, ?total = 27.5

- takings(Sunday, 27.5)

### takings(Sunday, 27.5)

Clause 11, line 37:

?day = Sunday, ?counted = 27, `Value0` = ?A, ?receipt = ?B, ?product = ?C, ?pieces = ?D, ?price = ?E, `List0` = \[3.2, 24.3\], ?total = 27.5

- till(Sunday, 27)
- every ?A for sale(?B, Sunday, ?C, ?D), price(?C, ?E), ?pieces must be a number, ?price must be a number, ?A = ?D \* ?E: \[3.2, 24.3\]
- 27.5 = sum(\[3.2, 24.3\])

### 27.5 = sum(\[3.2, 24.3\])

Clause 206:

`L` = \[3.2, 24.3\], `N` = 27.5

- md:added(\[3.2, 24.3\], 0, none, 27.5)

### question 2(Sunday, 0.5)

Clause 16, line 56:

?day = Sunday, ?missing = 0.5

- difference(Sunday, 0.5)

### difference(Sunday, 0.5)

Clause 12, line 42:

?day = Sunday, ?counted = 27, ?total = 27.5, ?missing = 0.5

- till(Sunday, 27)
- takings(Sunday, 27.5)
- ?total must be a number
- ?counted must be a number
- 0.5 = 27.5 - 27
- 0.5 \!= 0

### question 3(9.41)

Clause 18, line 57:

?amount = 9.41

- average(9.41)

### average(9.41)

Clause 13, line 49:

?total = ?F, ?day = ?G, `List0` = \[27.5, 19.55\], `Total0` = 47.05, ?receipt = ?H, ?day_1 = ?I, ?product = ?J, ?pieces = ?K, `List1` = \[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\], `Total1` = 5, ?amount = 9.41

- every ?F for takings(?G, ?F), ?total must be a number: \[27.5, 19.55\]
- 47.05 = sum(\[27.5, 19.55\])
- every \[?H, ?I, ?J, ?K\] for sale(?H, ?I, ?J, ?K): \[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\]
- 5 = count(\[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\])
- 9.41 = 47.05 / 5

### 47.05 = sum(\[27.5, 19.55\])

Clause 206:

`L` = \[27.5, 19.55\], `N` = 47.05

- md:added(\[27.5, 19.55\], 0, none, 47.05)

### check 1 holds(9.41)

Clause 20, line 64:

?amount = 9.41, ?receipt = ?L, ?day = ?M, ?product = ?N, ?pieces = ?O, `List0` = \[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\], `Total0` = 5, `Value1` = ?P, ?receipt_1 = ?Q, ?day_1 = ?R, ?product_1 = ?S, ?pieces_1 = ?T, ?price = ?U, `List1` = \[3.2, 6.4, 6.4, 24.3, 6.75\], `Total1` = 47.05

- average(9.41)
- every \[?L, ?M, ?N, ?O\] for sale(?L, ?M, ?N, ?O): \[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\]
- 5 = count(\[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\])
- every ?P for sale(?Q, ?R, ?S, ?T), price(?S, ?U), ?pieces must be a number, ?price must be a number, ?P = ?T \* ?U: \[3.2, 6.4, 6.4, 24.3, 6.75\]
- 47.05 = sum(\[3.2, 6.4, 6.4, 24.3, 6.75\])
- ?amount must be a number
- 9.41 \* 5 = 47.05

### 47.05 = sum(\[3.2, 6.4, 6.4, 24.3, 6.75\])

Clause 206:

`L` = \[3.2, 6.4, 6.4, 24.3, 6.75\], `N` = 47.05

- md:added(\[3.2, 6.4, 6.4, 24.3, 6.75\], 0, none, 47.05)

### check 2 holds(Sunday, 0.5)

Clause 24, line 70:

?day = Sunday, ?missing = 0.5, ?counted = 27, `List0` = "\[\]", `Total0` = 0

- difference(Sunday, 0.5)
- till(Sunday, 27)
- every "\[\]" for takings(Sunday, 27): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?V, ?W)

- question 1(Saturday, 19.55)
- question 1(Sunday, 27.5)

### takings(?V, ?W)

- takings(Saturday, 19.55)
- takings(Sunday, 27.5)

### question 2(?V, ?W)

- question 2(Sunday, 0.5)

### difference(?V, ?W)

- difference(Sunday, 0.5)

### question 3(?V)

- question 3(9.41)

### average(?V)

- average(9.41)

### check 1 holds(?V)

- check 1 holds(9.41)

### check 1 fails(?V)

No answers.

### check 2 holds(?V, ?W)

- check 2 holds(Sunday, 0.5)

### check 2 fails(?V, ?W)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Saturday, 19.55)
- question 1(Sunday, 27.5)

### takings(?C, ?D)

- takings(Saturday, 19.55)
- takings(Sunday, 27.5)

### md:number(2)

Yes.

### md:number(3.2)

Yes.

### md:is(?E, md:native(`mul(2, decimal(32, 1))`, \[2, 3.2\]))

- md:is(6.4, md:native(`mul(2, decimal(32, 1))`, \[2, 3.2\]))

### md:eval(md:native(`mul(2, decimal(32, 1))`, \[2, 3.2\]), ?F)

- md:eval(md:native(`mul(2, decimal(32, 1))`, \[2, 3.2\]), 6.4)

### md:all\_native(\[2, 3.2\])

No.

### md:eval(`mul(2, decimal(32, 1))`, ?G)

- md:eval(`mul(2, decimal(32, 1))`, 6.4)

### md:eval\_args(\[2, 3.2\], ?H)

- md:eval\_args(\[2, 3.2\], \[2, 3.2\])

### md:apply(mul, \[2, 3.2\], ?I)

- md:apply(mul, \[2, 3.2\], 6.4)

### md:calculate(mul, \[2, 3.2\], ?J)

- md:calculate(mul, \[2, 3.2\], 6.4)

### md:shortest(64, 1, ?K)

- md:shortest(64, 1, 6.4)

### md:number(1)

Yes.

### md:number(6.75)

Yes.

### md:is(?E, md:native(`mul(1, decimal(675, 2))`, \[1, 6.75\]))

- md:is(6.75, md:native(`mul(1, decimal(675, 2))`, \[1, 6.75\]))

### md:eval(md:native(`mul(1, decimal(675, 2))`, \[1, 6.75\]), ?L)

- md:eval(md:native(`mul(1, decimal(675, 2))`, \[1, 6.75\]), 6.75)

### md:all\_native(\[1, 6.75\])

No.

### md:eval(`mul(1, decimal(675, 2))`, ?M)

- md:eval(`mul(1, decimal(675, 2))`, 6.75)

### md:eval\_args(\[1, 6.75\], ?N)

- md:eval\_args(\[1, 6.75\], \[1, 6.75\])

### md:apply(mul, \[1, 6.75\], ?O)

- md:apply(mul, \[1, 6.75\], 6.75)

### md:calculate(mul, \[1, 6.75\], ?P)

- md:calculate(mul, \[1, 6.75\], 6.75)

### md:shortest(675, 2, ?Q)

- md:shortest(675, 2, 6.75)

### md:sum(\[6.4, 6.4, 6.75\], ?R)

- md:sum(\[6.4, 6.4, 6.75\], 19.55)

### md:number(3)

Yes.

### md:number(8.1)

Yes.

### md:is(?E, md:native(`mul(3, decimal(81, 1))`, \[3, 8.1\]))

- md:is(24.3, md:native(`mul(3, decimal(81, 1))`, \[3, 8.1\]))

### md:eval(md:native(`mul(3, decimal(81, 1))`, \[3, 8.1\]), ?S)

- md:eval(md:native(`mul(3, decimal(81, 1))`, \[3, 8.1\]), 24.3)

### md:all\_native(\[3, 8.1\])

No.

### md:eval(`mul(3, decimal(81, 1))`, ?T)

- md:eval(`mul(3, decimal(81, 1))`, 24.3)

### md:eval\_args(\[3, 8.1\], ?U)

- md:eval\_args(\[3, 8.1\], \[3, 8.1\])

### md:apply(mul, \[3, 8.1\], ?V)

- md:apply(mul, \[3, 8.1\], 24.3)

### md:calculate(mul, \[3, 8.1\], ?W)

- md:calculate(mul, \[3, 8.1\], 24.3)

### md:shortest(243, 1, ?X)

- md:shortest(243, 1, 24.3)

### md:is(?E, md:native(`mul(1, decimal(32, 1))`, \[1, 3.2\]))

- md:is(3.2, md:native(`mul(1, decimal(32, 1))`, \[1, 3.2\]))

### md:eval(md:native(`mul(1, decimal(32, 1))`, \[1, 3.2\]), ?Y)

- md:eval(md:native(`mul(1, decimal(32, 1))`, \[1, 3.2\]), 3.2)

### md:all\_native(\[1, 3.2\])

No.

### md:eval(`mul(1, decimal(32, 1))`, ?Z)

- md:eval(`mul(1, decimal(32, 1))`, 3.2)

### md:eval\_args(\[1, 3.2\], ?A1)

- md:eval\_args(\[1, 3.2\], \[1, 3.2\])

### md:apply(mul, \[1, 3.2\], ?B1)

- md:apply(mul, \[1, 3.2\], 3.2)

### md:calculate(mul, \[1, 3.2\], ?C1)

- md:calculate(mul, \[1, 3.2\], 3.2)

### md:shortest(32, 1, ?D1)

- md:shortest(32, 1, 3.2)

### md:sum(\[3.2, 24.3\], ?R)

- md:sum(\[3.2, 24.3\], 27.5)

### md:added(\[3.2, 24.3\], 0, none, ?E1)

- md:added(\[3.2, 24.3\], 0, none, 27.5)

### md:run(sum, \[3.2, 24.3\], ?F1, ?G1)

No answers.

### md:exactly(0, 3.2, ?H1)

- md:exactly(0, 3.2, 3.2)

### md:calculate(add, \[0, 3.2\], ?I1)

- md:calculate(add, \[0, 3.2\], 3.2)

### md:added(\[24.3\], 3.2, none, ?J1)

- md:added(\[24.3\], 3.2, none, 27.5)

### md:run(sum, \[24.3\], ?K1, ?L1)

No answers.

### md:number(24.3)

Yes.

### md:exactly(3.2, 24.3, ?M1)

- md:exactly(3.2, 24.3, 27.5)

### md:calculate(add, \[3.2, 24.3\], ?N1)

- md:calculate(add, \[3.2, 24.3\], 27.5)

### md:shortest(275, 1, ?O1)

- md:shortest(275, 1, 27.5)

### md:added("\[\]", 27.5, none, ?P1)

- md:added("\[\]", 27.5, none, 27.5)

### md:added(\[6.4, 6.4, 6.75\], 0, none, ?Q1)

- md:added(\[6.4, 6.4, 6.75\], 0, none, 19.55)

### md:run(sum, \[6.4, 6.4, 6.75\], ?R1, ?S1)

No answers.

### md:number(6.4)

Yes.

### md:exactly(0, 6.4, ?T1)

- md:exactly(0, 6.4, 6.4)

### md:calculate(add, \[0, 6.4\], ?U1)

- md:calculate(add, \[0, 6.4\], 6.4)

### md:added(\[6.4, 6.75\], 6.4, none, ?V1)

- md:added(\[6.4, 6.75\], 6.4, none, 19.55)

### md:run(sum, \[6.4, 6.75\], ?W1, ?X1)

No answers.

### md:exactly(6.4, 6.4, ?Y1)

- md:exactly(6.4, 6.4, 12.8)

### md:calculate(add, \[6.4, 6.4\], ?Z1)

- md:calculate(add, \[6.4, 6.4\], 12.8)

### md:shortest(128, 1, ?A2)

- md:shortest(128, 1, 12.8)

### md:added(\[6.75\], 12.8, none, ?B2)

- md:added(\[6.75\], 12.8, none, 19.55)

### md:run(sum, \[6.75\], ?C2, ?D2)

No answers.

### md:exactly(12.8, 6.75, ?E2)

- md:exactly(12.8, 6.75, 19.55)

### md:calculate(add, \[12.8, 6.75\], ?F2)

- md:calculate(add, \[12.8, 6.75\], 19.55)

### md:shortest(1955, 2, ?G2)

- md:shortest(1955, 2, 19.55)

### md:added("\[\]", 19.55, none, ?H2)

- md:added("\[\]", 19.55, none, 19.55)

### question 2(?I2, ?J2)

- question 2(Sunday, 0.5)

### difference(?K2, ?L2)

- difference(Sunday, 0.5)

### takings(Saturday, ?M2)

- takings(Saturday, 19.55)

### md:number(19.55)

Yes.

### md:is(?N2, md:native(`sub(decimal(1955, 2), decimal(1955, 2))`, \[19.55, 19.55\]))

- md:is(0, md:native(`sub(decimal(1955, 2), decimal(1955, 2))`, \[19.55, 19.55\]))

### md:eval(md:native(`sub(decimal(1955, 2), decimal(1955, 2))`, \[19.55, 19.55\]), ?O2)

- md:eval(md:native(`sub(decimal(1955, 2), decimal(1955, 2))`, \[19.55, 19.55\]), 0)

### md:all\_native(\[19.55, 19.55\])

No.

### md:eval(`sub(decimal(1955, 2), decimal(1955, 2))`, ?P2)

- md:eval(`sub(decimal(1955, 2), decimal(1955, 2))`, 0)

### md:eval\_args(\[19.55, 19.55\], ?Q2)

- md:eval\_args(\[19.55, 19.55\], \[19.55, 19.55\])

### md:apply(sub, \[19.55, 19.55\], ?R2)

- md:apply(sub, \[19.55, 19.55\], 0)

### md:calculate(sub, \[19.55, 19.55\], ?S2)

- md:calculate(sub, \[19.55, 19.55\], 0)

### md:shortest(0, 2, ?T2)

- md:shortest(0, 2, 0)

### md:shortest(0, 1, ?U2)

- md:shortest(0, 1, 0)

### md:shortest(0, 0, ?V2)

- md:shortest(0, 0, 0)

### takings(Sunday, ?M2)

- takings(Sunday, 27.5)

### md:number(27.5)

Yes.

### md:number(27)

Yes.

### md:is(?N2, md:native(`sub(decimal(275, 1), 27)`, \[27.5, 27\]))

- md:is(0.5, md:native(`sub(decimal(275, 1), 27)`, \[27.5, 27\]))

### md:eval(md:native(`sub(decimal(275, 1), 27)`, \[27.5, 27\]), ?W2)

- md:eval(md:native(`sub(decimal(275, 1), 27)`, \[27.5, 27\]), 0.5)

### md:all\_native(\[27.5, 27\])

No.

### md:eval(`sub(decimal(275, 1), 27)`, ?X2)

- md:eval(`sub(decimal(275, 1), 27)`, 0.5)

### md:eval\_args(\[27.5, 27\], ?Y2)

- md:eval\_args(\[27.5, 27\], \[27.5, 27\])

### md:apply(sub, \[27.5, 27\], ?Z2)

- md:apply(sub, \[27.5, 27\], 0.5)

### md:calculate(sub, \[27.5, 27\], ?A3)

- md:calculate(sub, \[27.5, 27\], 0.5)

### md:shortest(5, 1, ?B3)

- md:shortest(5, 1, 0.5)

### question 3(?C3)

- question 3(9.41)

### average(?D3)

- average(9.41)

### md:sum(\[27.5, 19.55\], ?E3)

- md:sum(\[27.5, 19.55\], 47.05)

### md:count(\[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\], ?F3)

- md:count(\[\[1, Saturday, bread, 2\], \[2, Saturday, cheese, 1\], \[3, Saturday, bread, 2\], \[4, Sunday, honey, 3\], \[5, Sunday, bread, 1\]\], 5)

### md:is(?G3, `div(decimal(4705, 2), 5)`)

- md:is(9.41, `div(decimal(4705, 2), 5)`)

### md:eval(`div(decimal(4705, 2), 5)`, ?H3)

- md:eval(`div(decimal(4705, 2), 5)`, 9.41)

### md:eval\_args(\[47.05, 5\], ?I3)

- md:eval\_args(\[47.05, 5\], \[47.05, 5\])

### md:apply(div, \[47.05, 5\], ?J3)

- md:apply(div, \[47.05, 5\], 9.41)

### md:calculate(div, \[47.05, 5\], ?K3)

- md:calculate(div, \[47.05, 5\], 9.41)

### md:srl\_calculate(div, 47.05, `decimal(5, 0)`, `decimal(L3, M3)`)

- md:srl\_calculate(div, 47.05, `decimal(5, 0)`, 9.41)

### md:srl\_decimal\_places(100, 941, ?N3)

- md:srl\_decimal\_places(100, 941, 2)

### md:srl\_decimal\_factors(100, 2, 0, ?O3, ?P3)

- md:srl\_decimal\_factors(100, 2, 0, 25, 2)

### md:srl\_decimal\_factors\_(100, 2, 0, ?Q3, ?R3)

- md:srl\_decimal\_factors\_(100, 2, 0, 25, 2)

### md:srl\_decimal\_factors\_(50, 2, 1, ?S3, ?T3)

- md:srl\_decimal\_factors\_(50, 2, 1, 25, 2)

### md:srl\_decimal\_factors\_(25, 2, 2, ?U3, ?V3)

- md:srl\_decimal\_factors\_(25, 2, 2, 25, 2)

### md:srl\_decimal\_factors(25, 5, 0, ?W3, ?X3)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?Y3, ?Z3)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?A4, ?B4)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?C4, ?D4)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 941, 100, 2, 2, ?E4)

- md:srl\_decimal\_precision(1, 941, 100, 2, 2, 2)

### md:srl\_decimal\_round(941, 0, 100, ?F4)

- md:srl\_decimal\_round(941, 0, 100, 941)

### md:srl\_decimal\_round\_(-100, 941, ?G4)

- md:srl\_decimal\_round\_(-100, 941, 941)

### md:srl\_decimal\_quotient\_sign(4705, 500, 941, ?H4)

- md:srl\_decimal\_quotient\_sign(4705, 500, 941, 941)

### md:srl\_float\_operand(47.05)

No.

### md:shortest(941, 2, ?I4)

- md:shortest(941, 2, 9.41)

### md:added(\[27.5, 19.55\], 0, none, ?J4)

- md:added(\[27.5, 19.55\], 0, none, 47.05)

### md:run(sum, \[27.5, 19.55\], ?K4, ?L4)

No answers.

### md:exactly(0, 27.5, ?M4)

- md:exactly(0, 27.5, 27.5)

### md:calculate(add, \[0, 27.5\], ?N4)

- md:calculate(add, \[0, 27.5\], 27.5)

### md:added(\[19.55\], 27.5, none, ?O4)

- md:added(\[19.55\], 27.5, none, 47.05)

### md:run(sum, \[19.55\], ?P4, ?Q4)

No answers.

### md:exactly(27.5, 19.55, ?R4)

- md:exactly(27.5, 19.55, 47.05)

### md:calculate(add, \[27.5, 19.55\], ?S4)

- md:calculate(add, \[27.5, 19.55\], 47.05)

### md:shortest(4705, 2, ?T4)

- md:shortest(4705, 2, 47.05)

### md:added("\[\]", 47.05, none, ?U4)

- md:added("\[\]", 47.05, none, 47.05)

### check 1 holds(?V4)

- check 1 holds(9.41)

### md:sum(\[3.2, 6.4, 6.4, 24.3, 6.75\], ?W4)

- md:sum(\[3.2, 6.4, 6.4, 24.3, 6.75\], 47.05)

### md:number(9.41)

Yes.

### md:compare(eq, md:native(`mul(decimal(941, 2), 5)`, \[9.41, 5\]), 47.05)

Yes.

### md:eval(md:native(`mul(decimal(941, 2), 5)`, \[9.41, 5\]), ?X4)

- md:eval(md:native(`mul(decimal(941, 2), 5)`, \[9.41, 5\]), 47.05)

### md:all\_native(\[9.41, 5\])

No.

### md:eval(`mul(decimal(941, 2), 5)`, ?Y4)

- md:eval(`mul(decimal(941, 2), 5)`, 47.05)

### md:eval\_args(\[9.41, 5\], ?Z4)

- md:eval\_args(\[9.41, 5\], \[9.41, 5\])

### md:apply(mul, \[9.41, 5\], ?A5)

- md:apply(mul, \[9.41, 5\], 47.05)

### md:calculate(mul, \[9.41, 5\], ?B5)

- md:calculate(mul, \[9.41, 5\], 47.05)

### md:order(47.05, 47.05, ?C5)

- md:order(47.05, 47.05, "=")

### md:srl\_compare(4705, 4705, ?D5)

- md:srl\_compare(4705, 4705, "=")

### md:added(\[3.2, 6.4, 6.4, 24.3, 6.75\], 0, none, ?E5)

- md:added(\[3.2, 6.4, 6.4, 24.3, 6.75\], 0, none, 47.05)

### md:run(sum, \[3.2, 6.4, 6.4, 24.3, 6.75\], ?F5, ?G5)

No answers.

### md:added(\[6.4, 6.4, 24.3, 6.75\], 3.2, none, ?H5)

- md:added(\[6.4, 6.4, 24.3, 6.75\], 3.2, none, 47.05)

### md:run(sum, \[6.4, 6.4, 24.3, 6.75\], ?I5, ?J5)

No answers.

### md:exactly(3.2, 6.4, ?K5)

- md:exactly(3.2, 6.4, 9.6)

### md:calculate(add, \[3.2, 6.4\], ?L5)

- md:calculate(add, \[3.2, 6.4\], 9.6)

### md:shortest(96, 1, ?M5)

- md:shortest(96, 1, 9.6)

### md:added(\[6.4, 24.3, 6.75\], 9.6, none, ?N5)

- md:added(\[6.4, 24.3, 6.75\], 9.6, none, 47.05)

### md:run(sum, \[6.4, 24.3, 6.75\], ?O5, ?P5)

No answers.

### md:exactly(9.6, 6.4, ?Q5)

- md:exactly(9.6, 6.4, 16)

### md:calculate(add, \[9.6, 6.4\], ?R5)

- md:calculate(add, \[9.6, 6.4\], 16)

### md:shortest(160, 1, ?S5)

- md:shortest(160, 1, 16)

### md:shortest(16, 0, ?T5)

- md:shortest(16, 0, 16)

### md:added(\[24.3, 6.75\], 16, none, ?U5)

- md:added(\[24.3, 6.75\], 16, none, 47.05)

### md:run(sum, \[24.3, 6.75\], ?V5, ?W5)

No answers.

### md:exactly(16, 24.3, ?X5)

- md:exactly(16, 24.3, 40.3)

### md:calculate(add, \[16, 24.3\], ?Y5)

- md:calculate(add, \[16, 24.3\], 40.3)

### md:shortest(403, 1, ?Z5)

- md:shortest(403, 1, 40.3)

### md:added(\[6.75\], 40.3, none, ?A6)

- md:added(\[6.75\], 40.3, none, 47.05)

### md:exactly(40.3, 6.75, ?B6)

- md:exactly(40.3, 6.75, 47.05)

### md:calculate(add, \[40.3, 6.75\], ?C6)

- md:calculate(add, \[40.3, 6.75\], 47.05)

### check 1 fails(?D6)

No answers.

### check 1 holds(9.41)

Yes.

### check 2 holds(?E6, ?F6)

- check 2 holds(Sunday, 0.5)

### takings(Sunday, 27)

No.

### md:count("\[\]", ?G6)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?H6)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?I6)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?J6, ?K6)

No answers.

### check 2 holds(Sunday, 0.5)

Yes.

### takings(Saturday, 19.55)

Yes.

### takings(Sunday, 27.5)

Yes.

### difference(Sunday, 0.5)

Yes.

### average(9.41)

Yes.

### md:added(\[3.2, 24.3\], 0, none, 27.5)

Yes.

### md:added(\[24.3\], 3.2, none, 27.5)

Yes.

### md:added("\[\]", 27.5, none, 27.5)

Yes.

### md:added(\[6.4, 6.4, 6.75\], 0, none, 19.55)

Yes.

### md:added(\[6.4, 6.75\], 6.4, none, 19.55)

Yes.

### md:added(\[6.75\], 12.8, none, 19.55)

Yes.

### md:added("\[\]", 19.55, none, 19.55)

Yes.

### md:added(\[27.5, 19.55\], 0, none, 47.05)

Yes.

### md:added(\[19.55\], 27.5, none, 47.05)

Yes.

### md:added("\[\]", 47.05, none, 47.05)

Yes.

### md:added(\[3.2, 6.4, 6.4, 24.3, 6.75\], 0, none, 47.05)

Yes.

### md:added(\[6.4, 6.4, 24.3, 6.75\], 3.2, none, 47.05)

Yes.

### md:added(\[6.4, 24.3, 6.75\], 9.6, none, 47.05)

Yes.

### md:added(\[24.3, 6.75\], 16, none, 47.05)

Yes.

### md:added(\[6.75\], 40.3, none, 47.05)

Yes.
