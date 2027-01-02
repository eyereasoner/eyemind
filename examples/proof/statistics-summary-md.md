# Proof in Logic Markdown

## Answers

### mean(?mean)

- mean(5)

### variance(?variance)

- variance(4)

### deviation(?deviation)

- deviation(2)

## Check results

### variance(?variance)

- [x] variance(4)

### deviation(?deviation)

- [x] deviation(2)

## Steps

### question 1(5)

Clause 13, line 42:

?mean = 5

- mean(5)

### mean(5)

Clause 9, line 21:

?points = ?A, ?n = ?B, `List0` = \[2, 4, 4, 4, 5, 5, 7, 9\], `Total0` = 40, ?n_1 = ?C, ?points_1 = ?D, `List1` = \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], `Total1` = 8, ?mean = 5

- every ?A for score(?B, ?A), ?points must be a number: \[2, 4, 4, 4, 5, 5, 7, 9\]
- 40 = sum(\[2, 4, 4, 4, 5, 5, 7, 9\])
- every \[?C, ?D\] for score(?C, ?D): \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\]
- 8 = count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\])
- 5 = 40 / 8

### 40 = sum(\[2, 4, 4, 4, 5, 5, 7, 9\])

Clause 204:

`L` = \[2, 4, 4, 4, 5, 5, 7, 9\], `N` = 40

- md:added(\[2, 4, 4, 4, 5, 5, 7, 9\], 0, none, 40)

### question 2(4)

Clause 15, line 43:

?variance = 4

- variance(4)

### variance(4)

Clause 11, line 31:

?square = ?E, ?n = ?F, `List0` = \[0, 0, 1, 1, 1, 4, 9, 16\], `Total0` = 32, ?n_1 = ?G, ?points = ?H, `List1` = \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], `Total1` = 8, ?variance = 4

- every ?E for square(?F, ?E), ?square must be a number: \[0, 0, 1, 1, 1, 4, 9, 16\]
- 32 = sum(\[0, 0, 1, 1, 1, 4, 9, 16\])
- every \[?G, ?H\] for score(?G, ?H): \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\]
- 8 = count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\])
- 4 = 32 / 8

### 32 = sum(\[0, 0, 1, 1, 1, 4, 9, 16\])

Clause 204:

`L` = \[0, 0, 1, 1, 1, 4, 9, 16\], `N` = 32

- md:added(\[0, 0, 1, 1, 1, 4, 9, 16\], 0, none, 32)

### square(1, 9)

Clause 10, line 25:

?n = 1, ?points = 2, ?mean = 5, ?square = 9

- score(1, 2)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 9 = (2 - 5) ^ 2

### square(2, 1)

Clause 10, line 25:

?n = 2, ?points = 4, ?mean = 5, ?square = 1

- score(2, 4)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 1 = (4 - 5) ^ 2

### square(3, 1)

Clause 10, line 25:

?n = 3, ?points = 4, ?mean = 5, ?square = 1

- score(3, 4)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 1 = (4 - 5) ^ 2

### square(4, 1)

Clause 10, line 25:

?n = 4, ?points = 4, ?mean = 5, ?square = 1

- score(4, 4)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 1 = (4 - 5) ^ 2

### square(5, 0)

Clause 10, line 25:

?n = 5, ?points = 5, ?mean = 5, ?square = 0

- score(5, 5)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 0 = (5 - 5) ^ 2

### square(6, 0)

Clause 10, line 25:

?n = 6, ?points = 5, ?mean = 5, ?square = 0

- score(6, 5)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 0 = (5 - 5) ^ 2

### square(7, 4)

Clause 10, line 25:

?n = 7, ?points = 7, ?mean = 5, ?square = 4

- score(7, 7)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 4 = (7 - 5) ^ 2

### square(8, 16)

Clause 10, line 25:

?n = 8, ?points = 9, ?mean = 5, ?square = 16

- score(8, 9)
- mean(5)
- ?points must be a number
- ?mean must be a number
- 16 = (9 - 5) ^ 2

### question 3(2)

Clause 17, line 44:

?deviation = 2

- deviation(2)

### deviation(2)

Clause 12, line 35:

?variance = 4, ?deviation = 2

- variance(4)
- ?variance must be a number
- 2 = round(1000000 \* sqrt(4)) / 1000000

### check 1 holds(4)

Clause 19, line 50:

?variance = 4, ?mean = 5, `Value0` = ?I, ?n = ?J, ?points = ?K, `List0` = \[4, 16, 16, 16, 25, 25, 49, 81\], `Total0` = 232, ?n_1 = ?L, ?points_1 = ?M, `List1` = \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], `Total1` = 8, ?n_2 = ?N, ?points_2 = ?O, `List2` = \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], `Total2` = 8

- variance(4)
- mean(5)
- every ?I for score(?J, ?K), ?points must be a number, ?I = ?K ^ 2: \[4, 16, 16, 16, 25, 25, 49, 81\]
- 232 = sum(\[4, 16, 16, 16, 25, 25, 49, 81\])
- every \[?L, ?M\] for score(?L, ?M): \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\]
- 8 = count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\])
- every \[?N, ?O\] for score(?N, ?O): \[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\]
- 8 = count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\])
- ?mean must be a number
- ?variance must be a number
- 232 - 8 \* 5 ^ 2 = 8 \* 4

### 232 = sum(\[4, 16, 16, 16, 25, 25, 49, 81\])

Clause 204:

`L` = \[4, 16, 16, 16, 25, 25, 49, 81\], `N` = 232

- md:added(\[4, 16, 16, 16, 25, 25, 49, 81\], 0, none, 232)

### check 2 holds(2)

Clause 23, line 57:

?deviation = 2, ?mean = 5, ?points = ?P, ?n = ?Q, `List0` = \[2, 4, 4, 4, 5, 5, 7, 9\], `Total0` = 9

- deviation(2)
- mean(5)
- ?deviation must be a number or a date
- 2 \>= 0
- every ?P for score(?Q, ?P), ?points must be a number or a date: \[2, 4, 4, 4, 5, 5, 7, 9\]
- 9 = max(\[2, 4, 4, 4, 5, 5, 7, 9\])
- ?deviation must be a number
- ?mean must be a number
- 2 \<= 9 - 5

### 9 = max(\[2, 4, 4, 4, 5, 5, 7, 9\])

Clause 211:

`A` = 2, `As` = \[4, 4, 4, 5, 5, 7, 9\], `V` = 9

- md:furthest(max, \[4, 4, 4, 5, 5, 7, 9\], 2, 9)

## Derived facts

### question 1(?R)

- question 1(5)

### mean(?R)

- mean(5)

### question 2(?R)

- question 2(4)

### variance(?R)

- variance(4)

### square(?R, ?S)

- square(1, 9)
- square(2, 1)
- square(3, 1)
- square(4, 1)
- square(5, 0)
- square(6, 0)
- square(7, 4)
- square(8, 16)

### question 3(?R)

- question 3(2)

### deviation(?R)

- deviation(2)

### check 1 holds(?R)

- check 1 holds(4)

### check 1 fails(?R)

No answers.

### check 2 holds(?R)

- check 2 holds(2)

### check 2 fails(?R)

No answers.

## Calls

### question 1(?A)

- question 1(5)

### mean(?B)

- mean(5)

### md:number(2)

Yes.

### md:number(4)

Yes.

### md:number(5)

Yes.

### md:number(7)

Yes.

### md:number(9)

Yes.

### md:sum(\[2, 4, 4, 4, 5, 5, 7, 9\], ?C)

- md:sum(\[2, 4, 4, 4, 5, 5, 7, 9\], 40)

### md:count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], ?D)

- md:count(\[\[1, 2\], \[2, 4\], \[3, 4\], \[4, 4\], \[5, 5\], \[6, 5\], \[7, 7\], \[8, 9\]\], 8)

### md:is(?E, `div(40, 8)`)

- md:is(5, `div(40, 8)`)

### md:eval(`div(40, 8)`, ?F)

- md:eval(`div(40, 8)`, 5)

### md:eval\_args(\[40, 8\], ?G)

- md:eval\_args(\[40, 8\], \[40, 8\])

### md:apply(div, \[40, 8\], ?H)

- md:apply(div, \[40, 8\], 5)

### md:calculate(div, \[40, 8\], ?I)

- md:calculate(div, \[40, 8\], 5)

### md:srl\_calculate(div, `decimal(40, 0)`, `decimal(8, 0)`, `decimal(J, K)`)

- md:srl\_calculate(div, `decimal(40, 0)`, `decimal(8, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?L)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?M, ?N)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?O, ?P)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?Q, ?R)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?S, ?T)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?U)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?V)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?W)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(40, 8, 5, ?X)

- md:srl\_decimal\_quotient\_sign(40, 8, 5, 5)

### md:srl\_float\_operand(`decimal(40, 0)`)

No.

### md:shortest(5, 0, ?Y)

- md:shortest(5, 0, 5)

### md:added(\[2, 4, 4, 4, 5, 5, 7, 9\], 0, none, ?Z)

- md:added(\[2, 4, 4, 4, 5, 5, 7, 9\], 0, none, 40)

### md:run(sum, \[2, 4, 4, 4, 5, 5, 7, 9\], ?A1, ?B1)

No answers.

### md:exactly(0, 2, ?C1)

- md:exactly(0, 2, 2)

### md:added(\[4, 4, 4, 5, 5, 7, 9\], 2, none, ?D1)

- md:added(\[4, 4, 4, 5, 5, 7, 9\], 2, none, 40)

### md:run(sum, \[4, 4, 4, 5, 5, 7, 9\], ?E1, ?F1)

No answers.

### md:exactly(2, 4, ?G1)

- md:exactly(2, 4, 6)

### md:added(\[4, 4, 5, 5, 7, 9\], 6, none, ?H1)

- md:added(\[4, 4, 5, 5, 7, 9\], 6, none, 40)

### md:run(sum, \[4, 4, 5, 5, 7, 9\], ?I1, ?J1)

No answers.

### md:exactly(6, 4, ?K1)

- md:exactly(6, 4, 10)

### md:added(\[4, 5, 5, 7, 9\], 10, none, ?L1)

- md:added(\[4, 5, 5, 7, 9\], 10, none, 40)

### md:run(sum, \[4, 5, 5, 7, 9\], ?M1, ?N1)

No answers.

### md:exactly(10, 4, ?O1)

- md:exactly(10, 4, 14)

### md:added(\[5, 5, 7, 9\], 14, none, ?P1)

- md:added(\[5, 5, 7, 9\], 14, none, 40)

### md:run(sum, \[5, 5, 7, 9\], ?Q1, ?R1)

No answers.

### md:exactly(14, 5, ?S1)

- md:exactly(14, 5, 19)

### md:added(\[5, 7, 9\], 19, none, ?T1)

- md:added(\[5, 7, 9\], 19, none, 40)

### md:run(sum, \[5, 7, 9\], ?U1, ?V1)

No answers.

### md:exactly(19, 5, ?W1)

- md:exactly(19, 5, 24)

### md:added(\[7, 9\], 24, none, ?X1)

- md:added(\[7, 9\], 24, none, 40)

### md:run(sum, \[7, 9\], ?Y1, ?Z1)

No answers.

### md:exactly(24, 7, ?A2)

- md:exactly(24, 7, 31)

### md:added(\[9\], 31, none, ?B2)

- md:added(\[9\], 31, none, 40)

### md:run(sum, \[9\], ?C2, ?D2)

No answers.

### md:exactly(31, 9, ?E2)

- md:exactly(31, 9, 40)

### md:added("\[\]", 40, none, ?F2)

- md:added("\[\]", 40, none, 40)

### question 2(?G2)

- question 2(4)

### variance(?H2)

- variance(4)

### square(?I2, ?J2)

- square(1, 9)
- square(2, 1)
- square(3, 1)
- square(4, 1)
- square(5, 0)
- square(6, 0)
- square(7, 4)
- square(8, 16)

### md:number(1)

Yes.

### md:number(0)

Yes.

### md:number(16)

Yes.

### md:sum(\[0, 0, 1, 1, 1, 4, 9, 16\], ?K2)

- md:sum(\[0, 0, 1, 1, 1, 4, 9, 16\], 32)

### md:is(?L2, `div(32, 8)`)

- md:is(4, `div(32, 8)`)

### md:eval(`div(32, 8)`, ?M2)

- md:eval(`div(32, 8)`, 4)

### md:eval\_args(\[32, 8\], ?N2)

- md:eval\_args(\[32, 8\], \[32, 8\])

### md:apply(div, \[32, 8\], ?O2)

- md:apply(div, \[32, 8\], 4)

### md:calculate(div, \[32, 8\], ?P2)

- md:calculate(div, \[32, 8\], 4)

### md:srl\_calculate(div, `decimal(32, 0)`, `decimal(8, 0)`, `decimal(Q2, R2)`)

- md:srl\_calculate(div, `decimal(32, 0)`, `decimal(8, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?S2)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?T2)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?U2)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?V2)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(32, 8, 4, ?W2)

- md:srl\_decimal\_quotient\_sign(32, 8, 4, 4)

### md:srl\_float\_operand(`decimal(32, 0)`)

No.

### md:shortest(4, 0, ?X2)

- md:shortest(4, 0, 4)

### md:added(\[0, 0, 1, 1, 1, 4, 9, 16\], 0, none, ?Y2)

- md:added(\[0, 0, 1, 1, 1, 4, 9, 16\], 0, none, 32)

### md:run(sum, \[0, 0, 1, 1, 1, 4, 9, 16\], ?Z2, ?A3)

No answers.

### md:exactly(0, 0, ?B3)

- md:exactly(0, 0, 0)

### md:added(\[0, 1, 1, 1, 4, 9, 16\], 0, none, ?C3)

- md:added(\[0, 1, 1, 1, 4, 9, 16\], 0, none, 32)

### md:run(sum, \[0, 1, 1, 1, 4, 9, 16\], ?D3, ?E3)

No answers.

### md:added(\[1, 1, 1, 4, 9, 16\], 0, none, ?F3)

- md:added(\[1, 1, 1, 4, 9, 16\], 0, none, 32)

### md:run(sum, \[1, 1, 1, 4, 9, 16\], ?G3, ?H3)

No answers.

### md:exactly(0, 1, ?I3)

- md:exactly(0, 1, 1)

### md:added(\[1, 1, 4, 9, 16\], 1, none, ?J3)

- md:added(\[1, 1, 4, 9, 16\], 1, none, 32)

### md:run(sum, \[1, 1, 4, 9, 16\], ?K3, ?L3)

No answers.

### md:exactly(1, 1, ?M3)

- md:exactly(1, 1, 2)

### md:added(\[1, 4, 9, 16\], 2, none, ?N3)

- md:added(\[1, 4, 9, 16\], 2, none, 32)

### md:run(sum, \[1, 4, 9, 16\], ?O3, ?P3)

No answers.

### md:exactly(2, 1, ?Q3)

- md:exactly(2, 1, 3)

### md:added(\[4, 9, 16\], 3, none, ?R3)

- md:added(\[4, 9, 16\], 3, none, 32)

### md:run(sum, \[4, 9, 16\], ?S3, ?T3)

No answers.

### md:exactly(3, 4, ?U3)

- md:exactly(3, 4, 7)

### md:added(\[9, 16\], 7, none, ?V3)

- md:added(\[9, 16\], 7, none, 32)

### md:run(sum, \[9, 16\], ?W3, ?X3)

No answers.

### md:exactly(7, 9, ?Y3)

- md:exactly(7, 9, 16)

### md:added(\[16\], 16, none, ?Z3)

- md:added(\[16\], 16, none, 32)

### md:run(sum, \[16\], ?A4, ?B4)

No answers.

### md:exactly(16, 16, ?C4)

- md:exactly(16, 16, 32)

### md:added("\[\]", 32, none, ?D4)

- md:added("\[\]", 32, none, 32)

### md:is(?E4, md:native(`pow(sub(2, 5), 2)`, \[2, 5\]))

- md:is(9, md:native(`pow(sub(2, 5), 2)`, \[2, 5\]))

### md:eval(md:native(`pow(sub(2, 5), 2)`, \[2, 5\]), ?F4)

- md:eval(md:native(`pow(sub(2, 5), 2)`, \[2, 5\]), 9)

### md:all\_native(\[2, 5\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?E4, md:native(`pow(sub(4, 5), 2)`, \[4, 5\]))

- md:is(1, md:native(`pow(sub(4, 5), 2)`, \[4, 5\]))

### md:eval(md:native(`pow(sub(4, 5), 2)`, \[4, 5\]), ?G4)

- md:eval(md:native(`pow(sub(4, 5), 2)`, \[4, 5\]), 1)

### md:all\_native(\[4, 5\])

Yes.

### md:is(?E4, md:native(`pow(sub(5, 5), 2)`, \[5, 5\]))

- md:is(0, md:native(`pow(sub(5, 5), 2)`, \[5, 5\]))

### md:eval(md:native(`pow(sub(5, 5), 2)`, \[5, 5\]), ?H4)

- md:eval(md:native(`pow(sub(5, 5), 2)`, \[5, 5\]), 0)

### md:all\_native(\[5, 5\])

Yes.

### md:is(?E4, md:native(`pow(sub(7, 5), 2)`, \[7, 5\]))

- md:is(4, md:native(`pow(sub(7, 5), 2)`, \[7, 5\]))

### md:eval(md:native(`pow(sub(7, 5), 2)`, \[7, 5\]), ?I4)

- md:eval(md:native(`pow(sub(7, 5), 2)`, \[7, 5\]), 4)

### md:all\_native(\[7, 5\])

Yes.

### md:is(?E4, md:native(`pow(sub(9, 5), 2)`, \[9, 5\]))

- md:is(16, md:native(`pow(sub(9, 5), 2)`, \[9, 5\]))

### md:eval(md:native(`pow(sub(9, 5), 2)`, \[9, 5\]), ?J4)

- md:eval(md:native(`pow(sub(9, 5), 2)`, \[9, 5\]), 16)

### md:all\_native(\[9, 5\])

Yes.

### question 3(?K4)

- question 3(2)

### deviation(?L4)

- deviation(2)

### md:is(?M4, `div(struct('md:native', round(mul(1000000, sqrt(4))), [4]), 1000000)`)

- md:is(2, `div(struct('md:native', round(mul(1000000, sqrt(4))), [4]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000, sqrt(4))), [4]), 1000000)`, ?N4)

- md:eval(`div(struct('md:native', round(mul(1000000, sqrt(4))), [4]), 1000000)`, 2)

### md:eval\_args(\[md:native(`round(mul(1000000, sqrt(4)))`, \[4\]), 1000000\], ?O4)

- md:eval\_args(\[md:native(`round(mul(1000000, sqrt(4)))`, \[4\]), 1000000\], \[2000000, 1000000\])

### md:eval(md:native(`round(mul(1000000, sqrt(4)))`, \[4\]), ?P4)

- md:eval(md:native(`round(mul(1000000, sqrt(4)))`, \[4\]), 2000000)

### md:all\_native(\[4\])

Yes.

### md:apply(div, \[2000000, 1000000\], ?Q4)

- md:apply(div, \[2000000, 1000000\], 2)

### md:calculate(div, \[2000000, 1000000\], ?R4)

- md:calculate(div, \[2000000, 1000000\], 2)

### md:srl\_calculate(div, `decimal(2000000, 0)`, `decimal(1000000, 0)`, `decimal(S4, T4)`)

- md:srl\_calculate(div, `decimal(2000000, 0)`, `decimal(1000000, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?U4)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?V4)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?W4)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?X4)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(2000000, 1000000, 2, ?Y4)

- md:srl\_decimal\_quotient\_sign(2000000, 1000000, 2, 2)

### md:srl\_float\_operand(`decimal(2000000, 0)`)

No.

### md:shortest(2, 0, ?Z4)

- md:shortest(2, 0, 2)

### check 1 holds(?A5)

- check 1 holds(4)

### md:is(?B5, md:native(`pow(2, 2)`, \[2\]))

- md:is(4, md:native(`pow(2, 2)`, \[2\]))

### md:eval(md:native(`pow(2, 2)`, \[2\]), ?C5)

- md:eval(md:native(`pow(2, 2)`, \[2\]), 4)

### md:all\_native(\[2\])

Yes.

### md:is(?B5, md:native(`pow(4, 2)`, \[4\]))

- md:is(16, md:native(`pow(4, 2)`, \[4\]))

### md:eval(md:native(`pow(4, 2)`, \[4\]), ?D5)

- md:eval(md:native(`pow(4, 2)`, \[4\]), 16)

### md:is(?B5, md:native(`pow(5, 2)`, \[5\]))

- md:is(25, md:native(`pow(5, 2)`, \[5\]))

### md:eval(md:native(`pow(5, 2)`, \[5\]), ?E5)

- md:eval(md:native(`pow(5, 2)`, \[5\]), 25)

### md:all\_native(\[5\])

Yes.

### md:is(?B5, md:native(`pow(7, 2)`, \[7\]))

- md:is(49, md:native(`pow(7, 2)`, \[7\]))

### md:eval(md:native(`pow(7, 2)`, \[7\]), ?F5)

- md:eval(md:native(`pow(7, 2)`, \[7\]), 49)

### md:all\_native(\[7\])

Yes.

### md:is(?B5, md:native(`pow(9, 2)`, \[9\]))

- md:is(81, md:native(`pow(9, 2)`, \[9\]))

### md:eval(md:native(`pow(9, 2)`, \[9\]), ?G5)

- md:eval(md:native(`pow(9, 2)`, \[9\]), 81)

### md:all\_native(\[9\])

Yes.

### md:sum(\[4, 16, 16, 16, 25, 25, 49, 81\], ?H5)

- md:sum(\[4, 16, 16, 16, 25, 25, 49, 81\], 232)

### md:compare(eq, md:native(`sub(232, mul(8, pow(5, 2)))`, \[232, 8, 5\]), md:native(`mul(8, 4)`, \[8, 4\]))

Yes.

### md:eval(md:native(`sub(232, mul(8, pow(5, 2)))`, \[232, 8, 5\]), ?I5)

- md:eval(md:native(`sub(232, mul(8, pow(5, 2)))`, \[232, 8, 5\]), 32)

### md:all\_native(\[232, 8, 5\])

Yes.

### md:eval(md:native(`mul(8, 4)`, \[8, 4\]), ?J5)

- md:eval(md:native(`mul(8, 4)`, \[8, 4\]), 32)

### md:all\_native(\[8, 4\])

Yes.

### md:order(32, 32, ?K5)

- md:order(32, 32, "=")

### md:srl\_compare(32, 32, ?L5)

- md:srl\_compare(32, 32, "=")

### md:added(\[4, 16, 16, 16, 25, 25, 49, 81\], 0, none, ?M5)

- md:added(\[4, 16, 16, 16, 25, 25, 49, 81\], 0, none, 232)

### md:run(sum, \[4, 16, 16, 16, 25, 25, 49, 81\], ?N5, ?O5)

No answers.

### md:exactly(0, 4, ?P5)

- md:exactly(0, 4, 4)

### md:added(\[16, 16, 16, 25, 25, 49, 81\], 4, none, ?Q5)

- md:added(\[16, 16, 16, 25, 25, 49, 81\], 4, none, 232)

### md:run(sum, \[16, 16, 16, 25, 25, 49, 81\], ?R5, ?S5)

No answers.

### md:exactly(4, 16, ?T5)

- md:exactly(4, 16, 20)

### md:added(\[16, 16, 25, 25, 49, 81\], 20, none, ?U5)

- md:added(\[16, 16, 25, 25, 49, 81\], 20, none, 232)

### md:run(sum, \[16, 16, 25, 25, 49, 81\], ?V5, ?W5)

No answers.

### md:exactly(20, 16, ?X5)

- md:exactly(20, 16, 36)

### md:added(\[16, 25, 25, 49, 81\], 36, none, ?Y5)

- md:added(\[16, 25, 25, 49, 81\], 36, none, 232)

### md:run(sum, \[16, 25, 25, 49, 81\], ?Z5, ?A6)

No answers.

### md:exactly(36, 16, ?B6)

- md:exactly(36, 16, 52)

### md:added(\[25, 25, 49, 81\], 52, none, ?C6)

- md:added(\[25, 25, 49, 81\], 52, none, 232)

### md:run(sum, \[25, 25, 49, 81\], ?D6, ?E6)

No answers.

### md:number(25)

Yes.

### md:exactly(52, 25, ?F6)

- md:exactly(52, 25, 77)

### md:added(\[25, 49, 81\], 77, none, ?G6)

- md:added(\[25, 49, 81\], 77, none, 232)

### md:run(sum, \[25, 49, 81\], ?H6, ?I6)

No answers.

### md:exactly(77, 25, ?J6)

- md:exactly(77, 25, 102)

### md:added(\[49, 81\], 102, none, ?K6)

- md:added(\[49, 81\], 102, none, 232)

### md:run(sum, \[49, 81\], ?L6, ?M6)

No answers.

### md:number(49)

Yes.

### md:exactly(102, 49, ?N6)

- md:exactly(102, 49, 151)

### md:added(\[81\], 151, none, ?O6)

- md:added(\[81\], 151, none, 232)

### md:run(sum, \[81\], ?P6, ?Q6)

No answers.

### md:number(81)

Yes.

### md:exactly(151, 81, ?R6)

- md:exactly(151, 81, 232)

### md:added("\[\]", 232, none, ?S6)

- md:added("\[\]", 232, none, 232)

### check 1 fails(?T6)

No answers.

### check 1 holds(4)

Yes.

### check 2 holds(?U6)

- check 2 holds(2)

### md:ordered(2)

Yes.

### md:compare(ge, 2, 0)

Yes.

### md:order(2, 0, ?V6)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?W6)

- md:srl\_compare(2, 0, "\>")

### md:ordered(4)

Yes.

### md:ordered(5)

Yes.

### md:ordered(7)

Yes.

### md:ordered(9)

Yes.

### md:max(\[2, 4, 4, 4, 5, 5, 7, 9\], ?X6)

- md:max(\[2, 4, 4, 4, 5, 5, 7, 9\], 9)

### md:compare(le, 2, md:native(`sub(9, 5)`, \[9, 5\]))

Yes.

### md:eval(md:native(`sub(9, 5)`, \[9, 5\]), ?Y6)

- md:eval(md:native(`sub(9, 5)`, \[9, 5\]), 4)

### md:order(2, 4, ?Z6)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?A7)

- md:srl\_compare(2, 4, "\<")

### md:furthest(max, \[4, 4, 4, 5, 5, 7, 9\], 2, ?B7)

- md:furthest(max, \[4, 4, 4, 5, 5, 7, 9\], 2, 9)

### md:run(max, \[4, 4, 4, 5, 5, 7, 9\], ?C7, ?D7)

No answers.

### md:further(max, 4, 2, ?E7)

- md:further(max, 4, 2, 4)

### md:apply(max, \[4, 2\], ?F7)

- md:apply(max, \[4, 2\], 4)

### md:calculate(max, \[4, 2\], ?G7)

- md:calculate(max, \[4, 2\], 4)

### md:order(4, 2, ?H7)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?I7)

- md:srl\_compare(4, 2, "\>")

### md:furthest(max, \[4, 4, 5, 5, 7, 9\], 4, ?J7)

- md:furthest(max, \[4, 4, 5, 5, 7, 9\], 4, 9)

### md:run(max, \[4, 4, 5, 5, 7, 9\], ?K7, ?L7)

No answers.

### md:further(max, 4, 4, ?M7)

- md:further(max, 4, 4, 4)

### md:apply(max, \[4, 4\], ?N7)

- md:apply(max, \[4, 4\], 4)

### md:calculate(max, \[4, 4\], ?O7)

- md:calculate(max, \[4, 4\], 4)

### md:order(4, 4, ?P7)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?Q7)

- md:srl\_compare(4, 4, "=")

### md:furthest(max, \[4, 5, 5, 7, 9\], 4, ?R7)

- md:furthest(max, \[4, 5, 5, 7, 9\], 4, 9)

### md:run(max, \[4, 5, 5, 7, 9\], ?S7, ?T7)

No answers.

### md:furthest(max, \[5, 5, 7, 9\], 4, ?U7)

- md:furthest(max, \[5, 5, 7, 9\], 4, 9)

### md:run(max, \[5, 5, 7, 9\], ?V7, ?W7)

No answers.

### md:further(max, 5, 4, ?X7)

- md:further(max, 5, 4, 5)

### md:apply(max, \[5, 4\], ?Y7)

- md:apply(max, \[5, 4\], 5)

### md:calculate(max, \[5, 4\], ?Z7)

- md:calculate(max, \[5, 4\], 5)

### md:order(5, 4, ?A8)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?B8)

- md:srl\_compare(5, 4, "\>")

### md:furthest(max, \[5, 7, 9\], 5, ?C8)

- md:furthest(max, \[5, 7, 9\], 5, 9)

### md:run(max, \[5, 7, 9\], ?D8, ?E8)

No answers.

### md:further(max, 5, 5, ?F8)

- md:further(max, 5, 5, 5)

### md:apply(max, \[5, 5\], ?G8)

- md:apply(max, \[5, 5\], 5)

### md:calculate(max, \[5, 5\], ?H8)

- md:calculate(max, \[5, 5\], 5)

### md:order(5, 5, ?I8)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?J8)

- md:srl\_compare(5, 5, "=")

### md:furthest(max, \[7, 9\], 5, ?K8)

- md:furthest(max, \[7, 9\], 5, 9)

### md:run(max, \[7, 9\], ?L8, ?M8)

No answers.

### md:further(max, 7, 5, ?N8)

- md:further(max, 7, 5, 7)

### md:apply(max, \[7, 5\], ?O8)

- md:apply(max, \[7, 5\], 7)

### md:calculate(max, \[7, 5\], ?P8)

- md:calculate(max, \[7, 5\], 7)

### md:order(7, 5, ?Q8)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?R8)

- md:srl\_compare(7, 5, "\>")

### md:furthest(max, \[9\], 7, ?S8)

- md:furthest(max, \[9\], 7, 9)

### md:run(max, \[9\], ?T8, ?U8)

No answers.

### md:further(max, 9, 7, ?V8)

- md:further(max, 9, 7, 9)

### md:apply(max, \[9, 7\], ?W8)

- md:apply(max, \[9, 7\], 9)

### md:calculate(max, \[9, 7\], ?X8)

- md:calculate(max, \[9, 7\], 9)

### md:order(9, 7, ?Y8)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?Z8)

- md:srl\_compare(9, 7, "\>")

### md:furthest(max, "\[\]", 9, ?A9)

- md:furthest(max, "\[\]", 9, 9)

### check 2 fails(?B9)

No answers.

### check 2 holds(2)

Yes.

### mean(5)

Yes.

### variance(4)

Yes.

### deviation(2)

Yes.

### md:added(\[2, 4, 4, 4, 5, 5, 7, 9\], 0, none, 40)

Yes.

### md:added(\[4, 4, 4, 5, 5, 7, 9\], 2, none, 40)

Yes.

### md:added(\[4, 4, 5, 5, 7, 9\], 6, none, 40)

Yes.

### md:added(\[4, 5, 5, 7, 9\], 10, none, 40)

Yes.

### md:added(\[5, 5, 7, 9\], 14, none, 40)

Yes.

### md:added(\[5, 7, 9\], 19, none, 40)

Yes.

### md:added(\[7, 9\], 24, none, 40)

Yes.

### md:added(\[9\], 31, none, 40)

Yes.

### md:added("\[\]", 40, none, 40)

Yes.

### md:added(\[0, 0, 1, 1, 1, 4, 9, 16\], 0, none, 32)

Yes.

### md:added(\[0, 1, 1, 1, 4, 9, 16\], 0, none, 32)

Yes.

### md:added(\[1, 1, 1, 4, 9, 16\], 0, none, 32)

Yes.

### md:added(\[1, 1, 4, 9, 16\], 1, none, 32)

Yes.

### md:added(\[1, 4, 9, 16\], 2, none, 32)

Yes.

### md:added(\[4, 9, 16\], 3, none, 32)

Yes.

### md:added(\[9, 16\], 7, none, 32)

Yes.

### md:added(\[16\], 16, none, 32)

Yes.

### md:added("\[\]", 32, none, 32)

Yes.

### md:added(\[4, 16, 16, 16, 25, 25, 49, 81\], 0, none, 232)

Yes.

### md:added(\[16, 16, 16, 25, 25, 49, 81\], 4, none, 232)

Yes.

### md:added(\[16, 16, 25, 25, 49, 81\], 20, none, 232)

Yes.

### md:added(\[16, 25, 25, 49, 81\], 36, none, 232)

Yes.

### md:added(\[25, 25, 49, 81\], 52, none, 232)

Yes.

### md:added(\[25, 49, 81\], 77, none, 232)

Yes.

### md:added(\[49, 81\], 102, none, 232)

Yes.

### md:added(\[81\], 151, none, 232)

Yes.

### md:added("\[\]", 232, none, 232)

Yes.

### md:furthest(max, \[4, 4, 4, 5, 5, 7, 9\], 2, 9)

Yes.

### md:furthest(max, \[4, 4, 5, 5, 7, 9\], 4, 9)

Yes.

### md:furthest(max, \[4, 5, 5, 7, 9\], 4, 9)

Yes.

### md:furthest(max, \[5, 5, 7, 9\], 4, 9)

Yes.

### md:furthest(max, \[5, 7, 9\], 5, 9)

Yes.

### md:furthest(max, \[7, 9\], 5, 9)

Yes.

### md:furthest(max, \[9\], 7, 9)

Yes.

### md:furthest(max, "\[\]", 9, 9)

Yes.
