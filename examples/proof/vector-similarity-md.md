# Proof in Logic Markdown

## Answers

### report(?dot, ?first, ?second, ?cosine)

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)

## Check results

### report(?dot, ?first, ?second, ?cosine)

- [x] report(12, 3.741657386774, 8.774964387392, 0.365486942324)

## Steps

### question 1(12, 3.741657386774, 8.774964387392, 0.365486942324)

Clause 7, line 37:

?dot = 12, ?first = 3.741657386774, ?second = 8.774964387392, ?cosine = 0.365486942324

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)

### report(12, 3.741657386774, 8.774964387392, 0.365486942324)

Clause 6, line 27:

?dot = 12, ?a = 3.7416573867739413e0, ?b = 8.774964387392123e0, ?first = 3.741657386774, ?second = 8.774964387392, ?cosine = 0.365486942324

- dot(12)
- lengths(3.7416573867739413e0, 8.774964387392123e0)
- ?a must be a number
- 3.741657386774 = round(1000000000000 \* 3.7416573867739413e0) / 1000000000000
- ?b must be a number
- 8.774964387392 = round(1000000000000 \* 8.774964387392123e0) / 1000000000000
- ?dot must be a number
- 0.365486942324 = round(1000000000000 \* 12 / (3.7416573867739413e0 \* 8.774964387392123e0)) / 1000000000000

### dot(12)

Clause 4, line 18:

`Value0` = ?A, ?n = ?B, ?a = ?C, ?b = ?D, `List0` = \[-10, 4, 18\], ?sum = 12

- every ?A for steps(?B, ?C, ?D), ?a must be a number, ?b must be a number, ?A = ?C \* ?D: \[-10, 4, 18\]
- 12 = sum(\[-10, 4, 18\])

### 12 = sum(\[-10, 4, 18\])

Clause 188:

`L` = \[-10, 4, 18\], `N` = 12

- md:added(\[-10, 4, 18\], 0, none, 12)

### lengths(3.7416573867739413e0, 8.774964387392123e0)

Clause 5, line 22:

`Value0` = ?E, ?n = ?F, ?a = ?G, ?b = ?H, `List0` = \[1, 4, 9\], `Total0` = 14, ?first = 3.7416573867739413e0, `Value1` = ?I, ?n_1 = ?J, ?a_1 = ?K, ?b_1 = ?L, `List1` = \[16, 25, 36\], `Total1` = 77, ?second = 8.774964387392123e0

- every ?E for steps(?F, ?G, ?H), ?a must be a number, ?E = ?G ^ 2: \[1, 4, 9\]
- 14 = sum(\[1, 4, 9\])
- 3.7416573867739413e0 = sqrt(14)
- every ?I for steps(?J, ?K, ?L), ?b must be a number, ?I = ?L ^ 2: \[16, 25, 36\]
- 77 = sum(\[16, 25, 36\])
- 8.774964387392123e0 = sqrt(77)

### 14 = sum(\[1, 4, 9\])

Clause 188:

`L` = \[1, 4, 9\], `N` = 14

- md:added(\[1, 4, 9\], 0, none, 14)

### 77 = sum(\[16, 25, 36\])

Clause 188:

`L` = \[16, 25, 36\], `N` = 77

- md:added(\[16, 25, 36\], 0, none, 77)

### check 1 holds(12, 3.741657386774, 8.774964387392, 0.365486942324)

Clause 9, line 43:

?dot = 12, ?first = 3.741657386774, ?second = 8.774964387392, ?cosine = 0.365486942324, `Value0` = ?M, ?n = ?N, ?a = ?O, ?b = ?P, `List0` = \[9, 9, 49\], `Total0` = 67, `Value1` = ?Q, ?n_1 = ?R, ?a_1 = ?S, ?b_1 = ?T, `List1` = \[9, 25, 81\], `Total1` = 115, `Value2` = ?U, ?n_2 = ?V, ?a_2 = ?W, ?b_2 = ?X, `List2` = \[17, 29, 45\], `Total2` = 91

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)
- every ?M for steps(?N, ?O, ?P), ?a must be a number, ?b must be a number, ?M = (?O - ?P) ^ 2: \[9, 9, 49\]
- 67 = sum(\[9, 9, 49\])
- ?first must be a number
- ?second must be a number
- ?cosine must be a number
- abs(3.741657386774 ^ 2 + 8.774964387392 ^ 2 - 2 \* 3.741657386774 \* 8.774964387392 \* 0.365486942324 - 67) \< 0.0000001
- every ?Q for steps(?R, ?S, ?T), ?a must be a number, ?b must be a number, ?Q = (?S + ?T) ^ 2: \[9, 25, 81\]
- 115 = sum(\[9, 25, 81\])
- every ?U for steps(?V, ?W, ?X), ?a must be a number, ?b must be a number, ?U = ?W ^ 2 + ?X ^ 2: \[17, 29, 45\]
- 91 = sum(\[17, 29, 45\])
- ?dot must be a number
- 2 \* 12 = 115 - 91

### 67 = sum(\[9, 9, 49\])

Clause 188:

`L` = \[9, 9, 49\], `N` = 67

- md:added(\[9, 9, 49\], 0, none, 67)

### 115 = sum(\[9, 25, 81\])

Clause 188:

`L` = \[9, 25, 81\], `N` = 115

- md:added(\[9, 25, 81\], 0, none, 115)

### 91 = sum(\[17, 29, 45\])

Clause 188:

`L` = \[17, 29, 45\], `N` = 91

- md:added(\[17, 29, 45\], 0, none, 91)

## Derived facts

### question 1(?Y, ?Z, ?A1, ?B1)

- question 1(12, 3.741657386774, 8.774964387392, 0.365486942324)

### report(?Y, ?Z, ?A1, ?B1)

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)

### dot(?Y)

- dot(12)

### lengths(?Y, ?Z)

- lengths(3.7416573867739413e0, 8.774964387392123e0)

### check 1 holds(?Y, ?Z, ?A1, ?B1)

- check 1 holds(12, 3.741657386774, 8.774964387392, 0.365486942324)

### check 1 fails(?Y, ?Z, ?A1, ?B1)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(12, 3.741657386774, 8.774964387392, 0.365486942324)

### report(?E, ?F, ?G, ?H)

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)

### dot(?I)

- dot(12)

### lengths(?J, ?K)

- lengths(3.7416573867739413e0, 8.774964387392123e0)

### md:number(3.7416573867739413e0)

Yes.

### md:is(?L, `div(struct('md:native', round(mul(1000000000000, 3.7416573867739413)), [3.7416573867739413]), 1000000000000)`)

- md:is(3.741657386774, `div(struct('md:native', round(mul(1000000000000, 3.7416573867739413)), [3.7416573867739413]), 1000000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000000, 3.7416573867739413)), [3.7416573867739413]), 1000000000000)`, ?M)

- md:eval(`div(struct('md:native', round(mul(1000000000000, 3.7416573867739413)), [3.7416573867739413]), 1000000000000)`, 3.741657386774)

### md:eval\_args(\[md:native(`round(mul(1000000000000, 3.7416573867739413))`, \[3.7416573867739413e0\]), 1000000000000\], ?N)

- md:eval\_args(\[md:native(`round(mul(1000000000000, 3.7416573867739413))`, \[3.7416573867739413e0\]), 1000000000000\], \[3741657386774, 1000000000000\])

### md:eval(md:native(`round(mul(1000000000000, 3.7416573867739413))`, \[3.7416573867739413e0\]), ?O)

- md:eval(md:native(`round(mul(1000000000000, 3.7416573867739413))`, \[3.7416573867739413e0\]), 3741657386774)

### md:all\_native(\[3.7416573867739413e0\])

Yes.

### md:apply(div, \[3741657386774, 1000000000000\], ?P)

- md:apply(div, \[3741657386774, 1000000000000\], 3.741657386774)

### md:calculate(div, \[3741657386774, 1000000000000\], ?Q)

- md:calculate(div, \[3741657386774, 1000000000000\], 3.741657386774)

### md:srl\_calculate(div, `decimal(3741657386774, 0)`, `decimal(1000000000000, 0)`, `decimal(R, S)`)

- md:srl\_calculate(div, `decimal(3741657386774, 0)`, `decimal(1000000000000, 0)`, 3.741657386774)

### md:srl\_decimal\_places(500000000000, 1870828693387, ?T)

- md:srl\_decimal\_places(500000000000, 1870828693387, 12)

### md:srl\_decimal\_factors(500000000000, 2, 0, ?U, ?V)

- md:srl\_decimal\_factors(500000000000, 2, 0, 244140625, 11)

### md:srl\_decimal\_factors\_(500000000000, 2, 0, ?W, ?X)

- md:srl\_decimal\_factors\_(500000000000, 2, 0, 244140625, 11)

### md:srl\_decimal\_factors\_(250000000000, 2, 1, ?Y, ?Z)

- md:srl\_decimal\_factors\_(250000000000, 2, 1, 244140625, 11)

### md:srl\_decimal\_factors\_(125000000000, 2, 2, ?A1, ?B1)

- md:srl\_decimal\_factors\_(125000000000, 2, 2, 244140625, 11)

### md:srl\_decimal\_factors\_(62500000000, 2, 3, ?C1, ?D1)

- md:srl\_decimal\_factors\_(62500000000, 2, 3, 244140625, 11)

### md:srl\_decimal\_factors\_(31250000000, 2, 4, ?E1, ?F1)

- md:srl\_decimal\_factors\_(31250000000, 2, 4, 244140625, 11)

### md:srl\_decimal\_factors\_(15625000000, 2, 5, ?G1, ?H1)

- md:srl\_decimal\_factors\_(15625000000, 2, 5, 244140625, 11)

### md:srl\_decimal\_factors\_(7812500000, 2, 6, ?I1, ?J1)

- md:srl\_decimal\_factors\_(7812500000, 2, 6, 244140625, 11)

### md:srl\_decimal\_factors\_(3906250000, 2, 7, ?K1, ?L1)

- md:srl\_decimal\_factors\_(3906250000, 2, 7, 244140625, 11)

### md:srl\_decimal\_factors\_(1953125000, 2, 8, ?M1, ?N1)

- md:srl\_decimal\_factors\_(1953125000, 2, 8, 244140625, 11)

### md:srl\_decimal\_factors\_(976562500, 2, 9, ?O1, ?P1)

- md:srl\_decimal\_factors\_(976562500, 2, 9, 244140625, 11)

### md:srl\_decimal\_factors\_(488281250, 2, 10, ?Q1, ?R1)

- md:srl\_decimal\_factors\_(488281250, 2, 10, 244140625, 11)

### md:srl\_decimal\_factors\_(244140625, 2, 11, ?S1, ?T1)

- md:srl\_decimal\_factors\_(244140625, 2, 11, 244140625, 11)

### md:srl\_decimal\_factors(244140625, 5, 0, ?U1, ?V1)

- md:srl\_decimal\_factors(244140625, 5, 0, 1, 12)

### md:srl\_decimal\_factors\_(244140625, 5, 0, ?W1, ?X1)

- md:srl\_decimal\_factors\_(244140625, 5, 0, 1, 12)

### md:srl\_decimal\_factors\_(48828125, 5, 1, ?Y1, ?Z1)

- md:srl\_decimal\_factors\_(48828125, 5, 1, 1, 12)

### md:srl\_decimal\_factors\_(9765625, 5, 2, ?A2, ?B2)

- md:srl\_decimal\_factors\_(9765625, 5, 2, 1, 12)

### md:srl\_decimal\_factors\_(1953125, 5, 3, ?C2, ?D2)

- md:srl\_decimal\_factors\_(1953125, 5, 3, 1, 12)

### md:srl\_decimal\_factors\_(390625, 5, 4, ?E2, ?F2)

- md:srl\_decimal\_factors\_(390625, 5, 4, 1, 12)

### md:srl\_decimal\_factors\_(78125, 5, 5, ?G2, ?H2)

- md:srl\_decimal\_factors\_(78125, 5, 5, 1, 12)

### md:srl\_decimal\_factors\_(15625, 5, 6, ?I2, ?J2)

- md:srl\_decimal\_factors\_(15625, 5, 6, 1, 12)

### md:srl\_decimal\_factors\_(3125, 5, 7, ?K2, ?L2)

- md:srl\_decimal\_factors\_(3125, 5, 7, 1, 12)

### md:srl\_decimal\_factors\_(625, 5, 8, ?M2, ?N2)

- md:srl\_decimal\_factors\_(625, 5, 8, 1, 12)

### md:srl\_decimal\_factors\_(125, 5, 9, ?O2, ?P2)

- md:srl\_decimal\_factors\_(125, 5, 9, 1, 12)

### md:srl\_decimal\_factors\_(25, 5, 10, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(25, 5, 10, 1, 12)

### md:srl\_decimal\_factors\_(5, 5, 11, ?S2, ?T2)

- md:srl\_decimal\_factors\_(5, 5, 11, 1, 12)

### md:srl\_decimal\_factors\_(1, 5, 12, ?U2, ?V2)

- md:srl\_decimal\_factors\_(1, 5, 12, 1, 12)

### md:srl\_decimal\_precision(1, 1870828693387, 500000000000, 11, 12, ?W2)

- md:srl\_decimal\_precision(1, 1870828693387, 500000000000, 11, 12, 12)

### md:srl\_decimal\_round(3741657386774, 0, 500000000000, ?X2)

- md:srl\_decimal\_round(3741657386774, 0, 500000000000, 3741657386774)

### md:srl\_decimal\_round\_(-500000000000, 3741657386774, ?Y2)

- md:srl\_decimal\_round\_(-500000000000, 3741657386774, 3741657386774)

### md:srl\_decimal\_quotient\_sign(3741657386774, 1000000000000, 3741657386774, ?Z2)

- md:srl\_decimal\_quotient\_sign(3741657386774, 1000000000000, 3741657386774, 3741657386774)

### md:srl\_float\_operand(`decimal(3741657386774, 0)`)

No.

### md:shortest(3741657386774, 12, ?A3)

- md:shortest(3741657386774, 12, 3.741657386774)

### md:number(8.774964387392123e0)

Yes.

### md:is(?B3, `div(struct('md:native', round(mul(1000000000000, 8.774964387392123)), [8.774964387392123]), 1000000000000)`)

- md:is(8.774964387392, `div(struct('md:native', round(mul(1000000000000, 8.774964387392123)), [8.774964387392123]), 1000000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000000, 8.774964387392123)), [8.774964387392123]), 1000000000000)`, ?C3)

- md:eval(`div(struct('md:native', round(mul(1000000000000, 8.774964387392123)), [8.774964387392123]), 1000000000000)`, 8.774964387392)

### md:eval\_args(\[md:native(`round(mul(1000000000000, 8.774964387392123))`, \[8.774964387392123e0\]), 1000000000000\], ?D3)

- md:eval\_args(\[md:native(`round(mul(1000000000000, 8.774964387392123))`, \[8.774964387392123e0\]), 1000000000000\], \[8774964387392, 1000000000000\])

### md:eval(md:native(`round(mul(1000000000000, 8.774964387392123))`, \[8.774964387392123e0\]), ?E3)

- md:eval(md:native(`round(mul(1000000000000, 8.774964387392123))`, \[8.774964387392123e0\]), 8774964387392)

### md:all\_native(\[8.774964387392123e0\])

Yes.

### md:apply(div, \[8774964387392, 1000000000000\], ?F3)

- md:apply(div, \[8774964387392, 1000000000000\], 8.774964387392)

### md:calculate(div, \[8774964387392, 1000000000000\], ?G3)

- md:calculate(div, \[8774964387392, 1000000000000\], 8.774964387392)

### md:srl\_calculate(div, `decimal(8774964387392, 0)`, `decimal(1000000000000, 0)`, `decimal(H3, I3)`)

- md:srl\_calculate(div, `decimal(8774964387392, 0)`, `decimal(1000000000000, 0)`, 8.774964387392)

### md:srl\_decimal\_places(15625000000, 137108818553, ?J3)

- md:srl\_decimal\_places(15625000000, 137108818553, 12)

### md:srl\_decimal\_factors(15625000000, 2, 0, ?K3, ?L3)

- md:srl\_decimal\_factors(15625000000, 2, 0, 244140625, 6)

### md:srl\_decimal\_factors\_(15625000000, 2, 0, ?M3, ?N3)

- md:srl\_decimal\_factors\_(15625000000, 2, 0, 244140625, 6)

### md:srl\_decimal\_factors\_(7812500000, 2, 1, ?O3, ?P3)

- md:srl\_decimal\_factors\_(7812500000, 2, 1, 244140625, 6)

### md:srl\_decimal\_factors\_(3906250000, 2, 2, ?Q3, ?R3)

- md:srl\_decimal\_factors\_(3906250000, 2, 2, 244140625, 6)

### md:srl\_decimal\_factors\_(1953125000, 2, 3, ?S3, ?T3)

- md:srl\_decimal\_factors\_(1953125000, 2, 3, 244140625, 6)

### md:srl\_decimal\_factors\_(976562500, 2, 4, ?U3, ?V3)

- md:srl\_decimal\_factors\_(976562500, 2, 4, 244140625, 6)

### md:srl\_decimal\_factors\_(488281250, 2, 5, ?W3, ?X3)

- md:srl\_decimal\_factors\_(488281250, 2, 5, 244140625, 6)

### md:srl\_decimal\_factors\_(244140625, 2, 6, ?Y3, ?Z3)

- md:srl\_decimal\_factors\_(244140625, 2, 6, 244140625, 6)

### md:srl\_decimal\_precision(1, 137108818553, 15625000000, 6, 12, ?A4)

- md:srl\_decimal\_precision(1, 137108818553, 15625000000, 6, 12, 12)

### md:srl\_decimal\_round(8774964387392, 0, 15625000000, ?B4)

- md:srl\_decimal\_round(8774964387392, 0, 15625000000, 8774964387392)

### md:srl\_decimal\_round\_(-15625000000, 8774964387392, ?C4)

- md:srl\_decimal\_round\_(-15625000000, 8774964387392, 8774964387392)

### md:srl\_decimal\_quotient\_sign(8774964387392, 1000000000000, 8774964387392, ?D4)

- md:srl\_decimal\_quotient\_sign(8774964387392, 1000000000000, 8774964387392, 8774964387392)

### md:srl\_float\_operand(`decimal(8774964387392, 0)`)

No.

### md:shortest(8774964387392, 12, ?E4)

- md:shortest(8774964387392, 12, 8.774964387392)

### md:number(12)

Yes.

### md:is(?F4, `div(round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))), 1000000000000)`)

- md:is(0.365486942324, `div(round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))), 1000000000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))), 1000000000000)`, ?G4)

- md:eval(`div(round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))), 1000000000000)`, 0.365486942324)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123])))`, 1000000000000\], ?H4)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123])))`, 1000000000000\], \[365486942324, 1000000000000\])

### md:eval(`round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123])))`, ?I4)

- md:eval(`round(div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123])))`, 365486942324)

### md:eval\_args(\[`div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))`\], ?J4)

- md:eval\_args(\[`div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))`\], \[365486942323.9036e0\])

### md:eval(`div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))`, ?K4)

- md:eval(`div(struct('md:native', mul(1000000000000, 12), [12]), struct('md:native', mul(3.7416573867739413, 8.774964387392123), [3.7416573867739413, 8.774964387392123]))`, 365486942323.9036e0)

### md:eval\_args(\[md:native(`mul(1000000000000, 12)`, \[12\]), md:native(`mul(3.7416573867739413, 8.774964387392123)`, \[3.7416573867739413e0, 8.774964387392123e0\])\], ?L4)

- md:eval\_args(\[md:native(`mul(1000000000000, 12)`, \[12\]), md:native(`mul(3.7416573867739413, 8.774964387392123)`, \[3.7416573867739413e0, 8.774964387392123e0\])\], \[12000000000000, 32.83291031876401e0\])

### md:eval(md:native(`mul(1000000000000, 12)`, \[12\]), ?M4)

- md:eval(md:native(`mul(1000000000000, 12)`, \[12\]), 12000000000000)

### md:all\_native(\[12\])

Yes.

### md:eval(md:native(`mul(3.7416573867739413, 8.774964387392123)`, \[3.7416573867739413e0, 8.774964387392123e0\]), ?N4)

- md:eval(md:native(`mul(3.7416573867739413, 8.774964387392123)`, \[3.7416573867739413e0, 8.774964387392123e0\]), 32.83291031876401e0)

### md:all\_native(\[3.7416573867739413e0, 8.774964387392123e0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(div, \[12000000000000, 32.83291031876401e0\], ?O4)

- md:apply(div, \[12000000000000, 32.83291031876401e0\], 365486942323.9036e0)

### md:floats(\[12000000000000, 32.83291031876401e0\], \[?P4, ?Q4\])

- md:floats(\[12000000000000, 32.83291031876401e0\], \[12000000000000.0e0, 32.83291031876401e0\])

### md:float(12000000000000, ?R4)

- md:float(12000000000000, 12000000000000.0e0)

### md:floats(\[32.83291031876401e0\], \[?S4\])

- md:floats(\[32.83291031876401e0\], \[32.83291031876401e0\])

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(round, \[365486942323.9036e0\], ?T4)

- md:apply(round, \[365486942323.9036e0\], 365486942324)

### md:apply(div, \[365486942324, 1000000000000\], ?U4)

- md:apply(div, \[365486942324, 1000000000000\], 0.365486942324)

### md:calculate(div, \[365486942324, 1000000000000\], ?V4)

- md:calculate(div, \[365486942324, 1000000000000\], 0.365486942324)

### md:srl\_calculate(div, `decimal(365486942324, 0)`, `decimal(1000000000000, 0)`, `decimal(W4, X4)`)

- md:srl\_calculate(div, `decimal(365486942324, 0)`, `decimal(1000000000000, 0)`, 0.365486942324)

### md:srl\_decimal\_places(250000000000, 91371735581, ?Y4)

- md:srl\_decimal\_places(250000000000, 91371735581, 12)

### md:srl\_decimal\_factors(250000000000, 2, 0, ?Z4, ?A5)

- md:srl\_decimal\_factors(250000000000, 2, 0, 244140625, 10)

### md:srl\_decimal\_factors\_(250000000000, 2, 0, ?B5, ?C5)

- md:srl\_decimal\_factors\_(250000000000, 2, 0, 244140625, 10)

### md:srl\_decimal\_factors\_(125000000000, 2, 1, ?D5, ?E5)

- md:srl\_decimal\_factors\_(125000000000, 2, 1, 244140625, 10)

### md:srl\_decimal\_factors\_(62500000000, 2, 2, ?F5, ?G5)

- md:srl\_decimal\_factors\_(62500000000, 2, 2, 244140625, 10)

### md:srl\_decimal\_factors\_(31250000000, 2, 3, ?H5, ?I5)

- md:srl\_decimal\_factors\_(31250000000, 2, 3, 244140625, 10)

### md:srl\_decimal\_factors\_(15625000000, 2, 4, ?J5, ?K5)

- md:srl\_decimal\_factors\_(15625000000, 2, 4, 244140625, 10)

### md:srl\_decimal\_factors\_(7812500000, 2, 5, ?L5, ?M5)

- md:srl\_decimal\_factors\_(7812500000, 2, 5, 244140625, 10)

### md:srl\_decimal\_factors\_(3906250000, 2, 6, ?N5, ?O5)

- md:srl\_decimal\_factors\_(3906250000, 2, 6, 244140625, 10)

### md:srl\_decimal\_factors\_(1953125000, 2, 7, ?P5, ?Q5)

- md:srl\_decimal\_factors\_(1953125000, 2, 7, 244140625, 10)

### md:srl\_decimal\_factors\_(976562500, 2, 8, ?R5, ?S5)

- md:srl\_decimal\_factors\_(976562500, 2, 8, 244140625, 10)

### md:srl\_decimal\_factors\_(488281250, 2, 9, ?T5, ?U5)

- md:srl\_decimal\_factors\_(488281250, 2, 9, 244140625, 10)

### md:srl\_decimal\_factors\_(244140625, 2, 10, ?V5, ?W5)

- md:srl\_decimal\_factors\_(244140625, 2, 10, 244140625, 10)

### md:srl\_decimal\_precision(1, 91371735581, 250000000000, 10, 12, ?X5)

- md:srl\_decimal\_precision(1, 91371735581, 250000000000, 10, 12, 12)

### md:srl\_decimal\_round(365486942324, 0, 250000000000, ?Y5)

- md:srl\_decimal\_round(365486942324, 0, 250000000000, 365486942324)

### md:srl\_decimal\_round\_(-250000000000, 365486942324, ?Z5)

- md:srl\_decimal\_round\_(-250000000000, 365486942324, 365486942324)

### md:srl\_decimal\_quotient\_sign(365486942324, 1000000000000, 365486942324, ?A6)

- md:srl\_decimal\_quotient\_sign(365486942324, 1000000000000, 365486942324, 365486942324)

### md:srl\_float\_operand(`decimal(365486942324, 0)`)

No.

### md:shortest(365486942324, 12, ?B6)

- md:shortest(365486942324, 12, 0.365486942324)

### md:number(1)

Yes.

### md:number(4)

Yes.

### md:is(?C6, md:native(`mul(1, 4)`, \[1, 4\]))

- md:is(4, md:native(`mul(1, 4)`, \[1, 4\]))

### md:eval(md:native(`mul(1, 4)`, \[1, 4\]), ?D6)

- md:eval(md:native(`mul(1, 4)`, \[1, 4\]), 4)

### md:all\_native(\[1, 4\])

Yes.

### md:number(2)

Yes.

### md:number(-5)

Yes.

### md:is(?C6, md:native(`mul(2, -5)`, \[2, -5\]))

- md:is(-10, md:native(`mul(2, -5)`, \[2, -5\]))

### md:eval(md:native(`mul(2, -5)`, \[2, -5\]), ?E6)

- md:eval(md:native(`mul(2, -5)`, \[2, -5\]), -10)

### md:all\_native(\[2, -5\])

Yes.

### md:number(3)

Yes.

### md:number(6)

Yes.

### md:is(?C6, md:native(`mul(3, 6)`, \[3, 6\]))

- md:is(18, md:native(`mul(3, 6)`, \[3, 6\]))

### md:eval(md:native(`mul(3, 6)`, \[3, 6\]), ?F6)

- md:eval(md:native(`mul(3, 6)`, \[3, 6\]), 18)

### md:all\_native(\[3, 6\])

Yes.

### md:sum(\[-10, 4, 18\], ?G6)

- md:sum(\[-10, 4, 18\], 12)

### md:added(\[-10, 4, 18\], 0, none, ?H6)

- md:added(\[-10, 4, 18\], 0, none, 12)

### md:run(sum, \[-10, 4, 18\], ?I6, ?J6)

No answers.

### md:number(-10)

Yes.

### md:exactly(0, -10, ?K6)

- md:exactly(0, -10, -10)

### md:added(\[4, 18\], -10, none, ?L6)

- md:added(\[4, 18\], -10, none, 12)

### md:run(sum, \[4, 18\], ?M6, ?N6)

No answers.

### md:exactly(-10, 4, ?O6)

- md:exactly(-10, 4, -6)

### md:added(\[18\], -6, none, ?P6)

- md:added(\[18\], -6, none, 12)

### md:run(sum, \[18\], ?Q6, ?R6)

No answers.

### md:number(18)

Yes.

### md:exactly(-6, 18, ?S6)

- md:exactly(-6, 18, 12)

### md:added("\[\]", 12, none, ?T6)

- md:added("\[\]", 12, none, 12)

### md:is(?U6, md:native(`pow(1, 2)`, \[1\]))

- md:is(1, md:native(`pow(1, 2)`, \[1\]))

### md:eval(md:native(`pow(1, 2)`, \[1\]), ?V6)

- md:eval(md:native(`pow(1, 2)`, \[1\]), 1)

### md:all\_native(\[1\])

Yes.

### md:is(?U6, md:native(`pow(2, 2)`, \[2\]))

- md:is(4, md:native(`pow(2, 2)`, \[2\]))

### md:eval(md:native(`pow(2, 2)`, \[2\]), ?W6)

- md:eval(md:native(`pow(2, 2)`, \[2\]), 4)

### md:all\_native(\[2\])

Yes.

### md:is(?U6, md:native(`pow(3, 2)`, \[3\]))

- md:is(9, md:native(`pow(3, 2)`, \[3\]))

### md:eval(md:native(`pow(3, 2)`, \[3\]), ?X6)

- md:eval(md:native(`pow(3, 2)`, \[3\]), 9)

### md:all\_native(\[3\])

Yes.

### md:sum(\[1, 4, 9\], ?Y6)

- md:sum(\[1, 4, 9\], 14)

### md:is(?Z6, md:native(`sqrt(14)`, \[14\]))

- md:is(3.7416573867739413e0, md:native(`sqrt(14)`, \[14\]))

### md:eval(md:native(`sqrt(14)`, \[14\]), ?A7)

- md:eval(md:native(`sqrt(14)`, \[14\]), 3.7416573867739413e0)

### md:all\_native(\[14\])

Yes.

### md:is(?B7, md:native(`pow(4, 2)`, \[4\]))

- md:is(16, md:native(`pow(4, 2)`, \[4\]))

### md:eval(md:native(`pow(4, 2)`, \[4\]), ?C7)

- md:eval(md:native(`pow(4, 2)`, \[4\]), 16)

### md:all\_native(\[4\])

Yes.

### md:is(?B7, md:native(`pow(-5, 2)`, \[-5\]))

- md:is(25, md:native(`pow(-5, 2)`, \[-5\]))

### md:eval(md:native(`pow(-5, 2)`, \[-5\]), ?D7)

- md:eval(md:native(`pow(-5, 2)`, \[-5\]), 25)

### md:all\_native(\[-5\])

Yes.

### md:is(?B7, md:native(`pow(6, 2)`, \[6\]))

- md:is(36, md:native(`pow(6, 2)`, \[6\]))

### md:eval(md:native(`pow(6, 2)`, \[6\]), ?E7)

- md:eval(md:native(`pow(6, 2)`, \[6\]), 36)

### md:all\_native(\[6\])

Yes.

### md:sum(\[16, 25, 36\], ?F7)

- md:sum(\[16, 25, 36\], 77)

### md:is(?G7, md:native(`sqrt(77)`, \[77\]))

- md:is(8.774964387392123e0, md:native(`sqrt(77)`, \[77\]))

### md:eval(md:native(`sqrt(77)`, \[77\]), ?H7)

- md:eval(md:native(`sqrt(77)`, \[77\]), 8.774964387392123e0)

### md:all\_native(\[77\])

Yes.

### md:added(\[16, 25, 36\], 0, none, ?I7)

- md:added(\[16, 25, 36\], 0, none, 77)

### md:run(sum, \[16, 25, 36\], ?J7, ?K7)

No answers.

### md:number(16)

Yes.

### md:exactly(0, 16, ?L7)

- md:exactly(0, 16, 16)

### md:added(\[25, 36\], 16, none, ?M7)

- md:added(\[25, 36\], 16, none, 77)

### md:run(sum, \[25, 36\], ?N7, ?O7)

No answers.

### md:number(25)

Yes.

### md:exactly(16, 25, ?P7)

- md:exactly(16, 25, 41)

### md:added(\[36\], 41, none, ?Q7)

- md:added(\[36\], 41, none, 77)

### md:run(sum, \[36\], ?R7, ?S7)

No answers.

### md:number(36)

Yes.

### md:exactly(41, 36, ?T7)

- md:exactly(41, 36, 77)

### md:added("\[\]", 77, none, ?U7)

- md:added("\[\]", 77, none, 77)

### md:added(\[1, 4, 9\], 0, none, ?V7)

- md:added(\[1, 4, 9\], 0, none, 14)

### md:run(sum, \[1, 4, 9\], ?W7, ?X7)

No answers.

### md:exactly(0, 1, ?Y7)

- md:exactly(0, 1, 1)

### md:added(\[4, 9\], 1, none, ?Z7)

- md:added(\[4, 9\], 1, none, 14)

### md:run(sum, \[4, 9\], ?A8, ?B8)

No answers.

### md:exactly(1, 4, ?C8)

- md:exactly(1, 4, 5)

### md:added(\[9\], 5, none, ?D8)

- md:added(\[9\], 5, none, 14)

### md:run(sum, \[9\], ?E8, ?F8)

No answers.

### md:number(9)

Yes.

### md:exactly(5, 9, ?G8)

- md:exactly(5, 9, 14)

### md:added("\[\]", 14, none, ?H8)

- md:added("\[\]", 14, none, 14)

### check 1 holds(?I8, ?J8, ?K8, ?L8)

- check 1 holds(12, 3.741657386774, 8.774964387392, 0.365486942324)

### md:is(?M8, md:native(`pow(sub(1, 4), 2)`, \[1, 4\]))

- md:is(9, md:native(`pow(sub(1, 4), 2)`, \[1, 4\]))

### md:eval(md:native(`pow(sub(1, 4), 2)`, \[1, 4\]), ?N8)

- md:eval(md:native(`pow(sub(1, 4), 2)`, \[1, 4\]), 9)

### md:is(?M8, md:native(`pow(sub(2, -5), 2)`, \[2, -5\]))

- md:is(49, md:native(`pow(sub(2, -5), 2)`, \[2, -5\]))

### md:eval(md:native(`pow(sub(2, -5), 2)`, \[2, -5\]), ?O8)

- md:eval(md:native(`pow(sub(2, -5), 2)`, \[2, -5\]), 49)

### md:is(?M8, md:native(`pow(sub(3, 6), 2)`, \[3, 6\]))

- md:is(9, md:native(`pow(sub(3, 6), 2)`, \[3, 6\]))

### md:eval(md:native(`pow(sub(3, 6), 2)`, \[3, 6\]), ?P8)

- md:eval(md:native(`pow(sub(3, 6), 2)`, \[3, 6\]), 9)

### md:sum(\[9, 9, 49\], ?Q8)

- md:sum(\[9, 9, 49\], 67)

### md:number(3.741657386774)

Yes.

### md:number(8.774964387392)

Yes.

### md:number(0.365486942324)

Yes.

### md:compare(lt, md:native(`abs(sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67))`, \[3.741657386774, 8.774964387392, 0.365486942324, 67\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67))`, \[3.741657386774, 8.774964387392, 0.365486942324, 67\]), ?R8)

- md:eval(md:native(`abs(sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67))`, \[3.741657386774, 8.774964387392, 0.365486942324, 67\]), 0.000000000008075724676689538120080384)

### md:all\_native(\[3.741657386774, 8.774964387392, 0.365486942324, 67\])

No.

### md:eval(`abs(sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67))`, ?S8)

- md:eval(`abs(sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67))`, 0.000000000008075724676689538120080384)

### md:eval\_args(\[`sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67)`\], ?T8)

- md:eval\_args(\[`sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67)`\], \[-0.000000000008075724676689538120080384\])

### md:eval(`sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67)`, ?U8)

- md:eval(`sub(sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))), 67)`, -0.000000000008075724676689538120080384)

### md:eval\_args(\[`sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12)))`, 67\], ?V8)

- md:eval\_args(\[`sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12)))`, 67\], \[66.999999999991924275323310461879919616, 67\])

### md:eval(`sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12)))`, ?W8)

- md:eval(`sub(add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2)), mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12)))`, 66.999999999991924275323310461879919616)

### md:eval\_args(\[`add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2))`, `mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))`\], ?X8)

- md:eval\_args(\[`add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2))`, `mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))`\], \[90.99999999999829647868874, 24.000000000006372203365429538120080384\])

### md:eval(`add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2))`, ?Y8)

- md:eval(`add(pow(decimal(3741657386774, 12), 2), pow(decimal(8774964387392, 12), 2))`, 90.99999999999829647868874)

### md:eval\_args(\[`pow(decimal(3741657386774, 12), 2)`, `pow(decimal(8774964387392, 12), 2)`\], ?Z8)

- md:eval\_args(\[`pow(decimal(3741657386774, 12), 2)`, `pow(decimal(8774964387392, 12), 2)`\], \[14.000000000000438630127076, 76.999999999997857848561664\])

### md:eval(`pow(decimal(3741657386774, 12), 2)`, ?A9)

- md:eval(`pow(decimal(3741657386774, 12), 2)`, 14.000000000000438630127076)

### md:eval\_args(\[3.741657386774, 2\], ?B9)

- md:eval\_args(\[3.741657386774, 2\], \[3.741657386774, 2\])

### md:apply(pow, \[3.741657386774, 2\], ?C9)

- md:apply(pow, \[3.741657386774, 2\], 14.000000000000438630127076)

### md:calculate(pow, \[3.741657386774, 2\], ?D9)

- md:calculate(pow, \[3.741657386774, 2\], 14.000000000000438630127076)

### md:shortest(14000000000000438630127076, 24, ?E9)

- md:shortest(14000000000000438630127076, 24, 14.000000000000438630127076)

### md:eval(`pow(decimal(8774964387392, 12), 2)`, ?F9)

- md:eval(`pow(decimal(8774964387392, 12), 2)`, 76.999999999997857848561664)

### md:eval\_args(\[8.774964387392, 2\], ?G9)

- md:eval\_args(\[8.774964387392, 2\], \[8.774964387392, 2\])

### md:apply(pow, \[8.774964387392, 2\], ?H9)

- md:apply(pow, \[8.774964387392, 2\], 76.999999999997857848561664)

### md:calculate(pow, \[8.774964387392, 2\], ?I9)

- md:calculate(pow, \[8.774964387392, 2\], 76.999999999997857848561664)

### md:shortest(76999999999997857848561664, 24, ?J9)

- md:shortest(76999999999997857848561664, 24, 76.999999999997857848561664)

### md:apply(add, \[14.000000000000438630127076, 76.999999999997857848561664\], ?K9)

- md:apply(add, \[14.000000000000438630127076, 76.999999999997857848561664\], 90.99999999999829647868874)

### md:calculate(add, \[14.000000000000438630127076, 76.999999999997857848561664\], ?L9)

- md:calculate(add, \[14.000000000000438630127076, 76.999999999997857848561664\], 90.99999999999829647868874)

### md:shortest(90999999999998296478688740, 24, ?M9)

- md:shortest(90999999999998296478688740, 24, 90.99999999999829647868874)

### md:shortest(9099999999999829647868874, 23, ?N9)

- md:shortest(9099999999999829647868874, 23, 90.99999999999829647868874)

### md:eval(`mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))`, ?O9)

- md:eval(`mul(mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12)), decimal(365486942324, 12))`, 24.000000000006372203365429538120080384)

### md:eval\_args(\[`mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12))`, 0.365486942324\], ?P9)

- md:eval\_args(\[`mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12))`, 0.365486942324\], \[65.665820637528129026306816, 0.365486942324\])

### md:eval(`mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12))`, ?Q9)

- md:eval(`mul(mul(2, decimal(3741657386774, 12)), decimal(8774964387392, 12))`, 65.665820637528129026306816)

### md:eval\_args(\[`mul(2, decimal(3741657386774, 12))`, 8.774964387392\], ?R9)

- md:eval\_args(\[`mul(2, decimal(3741657386774, 12))`, 8.774964387392\], \[7.483314773548, 8.774964387392\])

### md:eval(`mul(2, decimal(3741657386774, 12))`, ?S9)

- md:eval(`mul(2, decimal(3741657386774, 12))`, 7.483314773548)

### md:eval\_args(\[2, 3.741657386774\], ?T9)

- md:eval\_args(\[2, 3.741657386774\], \[2, 3.741657386774\])

### md:apply(mul, \[2, 3.741657386774\], ?U9)

- md:apply(mul, \[2, 3.741657386774\], 7.483314773548)

### md:calculate(mul, \[2, 3.741657386774\], ?V9)

- md:calculate(mul, \[2, 3.741657386774\], 7.483314773548)

### md:shortest(7483314773548, 12, ?W9)

- md:shortest(7483314773548, 12, 7.483314773548)

### md:apply(mul, \[7.483314773548, 8.774964387392\], ?X9)

- md:apply(mul, \[7.483314773548, 8.774964387392\], 65.665820637528129026306816)

### md:calculate(mul, \[7.483314773548, 8.774964387392\], ?Y9)

- md:calculate(mul, \[7.483314773548, 8.774964387392\], 65.665820637528129026306816)

### md:shortest(65665820637528129026306816, 24, ?Z9)

- md:shortest(65665820637528129026306816, 24, 65.665820637528129026306816)

### md:apply(mul, \[65.665820637528129026306816, 0.365486942324\], ?A10)

- md:apply(mul, \[65.665820637528129026306816, 0.365486942324\], 24.000000000006372203365429538120080384)

### md:calculate(mul, \[65.665820637528129026306816, 0.365486942324\], ?B10)

- md:calculate(mul, \[65.665820637528129026306816, 0.365486942324\], 24.000000000006372203365429538120080384)

### md:shortest(24000000000006372203365429538120080384, 36, ?C10)

- md:shortest(24000000000006372203365429538120080384, 36, 24.000000000006372203365429538120080384)

### md:apply(sub, \[90.99999999999829647868874, 24.000000000006372203365429538120080384\], ?D10)

- md:apply(sub, \[90.99999999999829647868874, 24.000000000006372203365429538120080384\], 66.999999999991924275323310461879919616)

### md:calculate(sub, \[90.99999999999829647868874, 24.000000000006372203365429538120080384\], ?E10)

- md:calculate(sub, \[90.99999999999829647868874, 24.000000000006372203365429538120080384\], 66.999999999991924275323310461879919616)

### md:shortest(66999999999991924275323310461879919616, 36, ?F10)

- md:shortest(66999999999991924275323310461879919616, 36, 66.999999999991924275323310461879919616)

### md:apply(sub, \[66.999999999991924275323310461879919616, 67\], ?G10)

- md:apply(sub, \[66.999999999991924275323310461879919616, 67\], -0.000000000008075724676689538120080384)

### md:calculate(sub, \[66.999999999991924275323310461879919616, 67\], ?H10)

- md:calculate(sub, \[66.999999999991924275323310461879919616, 67\], -0.000000000008075724676689538120080384)

### md:shortest(-8075724676689538120080384, 36, ?I10)

- md:shortest(-8075724676689538120080384, 36, -0.000000000008075724676689538120080384)

### md:apply(abs, \[-0.000000000008075724676689538120080384\], ?J10)

- md:apply(abs, \[-0.000000000008075724676689538120080384\], 0.000000000008075724676689538120080384)

### md:calculate(abs, \[-0.000000000008075724676689538120080384\], ?K10)

- md:calculate(abs, \[-0.000000000008075724676689538120080384\], 0.000000000008075724676689538120080384)

### md:srl\_unary(abs, -0.000000000008075724676689538120080384, ?L10)

- md:srl\_unary(abs, -0.000000000008075724676689538120080384, 0.000000000008075724676689538120080384)

### md:srl\_float\_operand(-0.000000000008075724676689538120080384)

No.

### md:order(0.000000000008075724676689538120080384, 0.0000001, ?M10)

- md:order(0.000000000008075724676689538120080384, 0.0000001, "\<")

### md:srl\_compare(8075724676689538120080384, 100000000000000000000000000000, ?N10)

- md:srl\_compare(8075724676689538120080384, 100000000000000000000000000000, "\<")

### md:is(?O10, md:native(`pow(add(1, 4), 2)`, \[1, 4\]))

- md:is(25, md:native(`pow(add(1, 4), 2)`, \[1, 4\]))

### md:eval(md:native(`pow(add(1, 4), 2)`, \[1, 4\]), ?P10)

- md:eval(md:native(`pow(add(1, 4), 2)`, \[1, 4\]), 25)

### md:is(?O10, md:native(`pow(add(2, -5), 2)`, \[2, -5\]))

- md:is(9, md:native(`pow(add(2, -5), 2)`, \[2, -5\]))

### md:eval(md:native(`pow(add(2, -5), 2)`, \[2, -5\]), ?Q10)

- md:eval(md:native(`pow(add(2, -5), 2)`, \[2, -5\]), 9)

### md:is(?O10, md:native(`pow(add(3, 6), 2)`, \[3, 6\]))

- md:is(81, md:native(`pow(add(3, 6), 2)`, \[3, 6\]))

### md:eval(md:native(`pow(add(3, 6), 2)`, \[3, 6\]), ?R10)

- md:eval(md:native(`pow(add(3, 6), 2)`, \[3, 6\]), 81)

### md:sum(\[9, 25, 81\], ?S10)

- md:sum(\[9, 25, 81\], 115)

### md:is(?T10, md:native(`add(pow(1, 2), pow(4, 2))`, \[1, 4\]))

- md:is(17, md:native(`add(pow(1, 2), pow(4, 2))`, \[1, 4\]))

### md:eval(md:native(`add(pow(1, 2), pow(4, 2))`, \[1, 4\]), ?U10)

- md:eval(md:native(`add(pow(1, 2), pow(4, 2))`, \[1, 4\]), 17)

### md:is(?T10, md:native(`add(pow(2, 2), pow(-5, 2))`, \[2, -5\]))

- md:is(29, md:native(`add(pow(2, 2), pow(-5, 2))`, \[2, -5\]))

### md:eval(md:native(`add(pow(2, 2), pow(-5, 2))`, \[2, -5\]), ?V10)

- md:eval(md:native(`add(pow(2, 2), pow(-5, 2))`, \[2, -5\]), 29)

### md:is(?T10, md:native(`add(pow(3, 2), pow(6, 2))`, \[3, 6\]))

- md:is(45, md:native(`add(pow(3, 2), pow(6, 2))`, \[3, 6\]))

### md:eval(md:native(`add(pow(3, 2), pow(6, 2))`, \[3, 6\]), ?W10)

- md:eval(md:native(`add(pow(3, 2), pow(6, 2))`, \[3, 6\]), 45)

### md:sum(\[17, 29, 45\], ?X10)

- md:sum(\[17, 29, 45\], 91)

### md:compare(eq, md:native(`mul(2, 12)`, \[12\]), md:native(`sub(115, 91)`, \[115, 91\]))

Yes.

### md:eval(md:native(`mul(2, 12)`, \[12\]), ?Y10)

- md:eval(md:native(`mul(2, 12)`, \[12\]), 24)

### md:eval(md:native(`sub(115, 91)`, \[115, 91\]), ?Z10)

- md:eval(md:native(`sub(115, 91)`, \[115, 91\]), 24)

### md:all\_native(\[115, 91\])

Yes.

### md:order(24, 24, ?A11)

- md:order(24, 24, "=")

### md:srl\_compare(24, 24, ?B11)

- md:srl\_compare(24, 24, "=")

### md:added(\[17, 29, 45\], 0, none, ?C11)

- md:added(\[17, 29, 45\], 0, none, 91)

### md:run(sum, \[17, 29, 45\], ?D11, ?E11)

No answers.

### md:number(17)

Yes.

### md:exactly(0, 17, ?F11)

- md:exactly(0, 17, 17)

### md:added(\[29, 45\], 17, none, ?G11)

- md:added(\[29, 45\], 17, none, 91)

### md:run(sum, \[29, 45\], ?H11, ?I11)

No answers.

### md:number(29)

Yes.

### md:exactly(17, 29, ?J11)

- md:exactly(17, 29, 46)

### md:added(\[45\], 46, none, ?K11)

- md:added(\[45\], 46, none, 91)

### md:run(sum, \[45\], ?L11, ?M11)

No answers.

### md:number(45)

Yes.

### md:exactly(46, 45, ?N11)

- md:exactly(46, 45, 91)

### md:added("\[\]", 91, none, ?O11)

- md:added("\[\]", 91, none, 91)

### md:added(\[9, 25, 81\], 0, none, ?P11)

- md:added(\[9, 25, 81\], 0, none, 115)

### md:run(sum, \[9, 25, 81\], ?Q11, ?R11)

No answers.

### md:exactly(0, 9, ?S11)

- md:exactly(0, 9, 9)

### md:added(\[25, 81\], 9, none, ?T11)

- md:added(\[25, 81\], 9, none, 115)

### md:run(sum, \[25, 81\], ?U11, ?V11)

No answers.

### md:exactly(9, 25, ?W11)

- md:exactly(9, 25, 34)

### md:added(\[81\], 34, none, ?X11)

- md:added(\[81\], 34, none, 115)

### md:run(sum, \[81\], ?Y11, ?Z11)

No answers.

### md:number(81)

Yes.

### md:exactly(34, 81, ?A12)

- md:exactly(34, 81, 115)

### md:added("\[\]", 115, none, ?B12)

- md:added("\[\]", 115, none, 115)

### md:added(\[9, 9, 49\], 0, none, ?C12)

- md:added(\[9, 9, 49\], 0, none, 67)

### md:run(sum, \[9, 9, 49\], ?D12, ?E12)

No answers.

### md:added(\[9, 49\], 9, none, ?F12)

- md:added(\[9, 49\], 9, none, 67)

### md:run(sum, \[9, 49\], ?G12, ?H12)

No answers.

### md:exactly(9, 9, ?I12)

- md:exactly(9, 9, 18)

### md:added(\[49\], 18, none, ?J12)

- md:added(\[49\], 18, none, 67)

### md:run(sum, \[49\], ?K12, ?L12)

No answers.

### md:number(49)

Yes.

### md:exactly(18, 49, ?M12)

- md:exactly(18, 49, 67)

### md:added("\[\]", 67, none, ?N12)

- md:added("\[\]", 67, none, 67)

### check 1 fails(?O12, ?P12, ?Q12, ?R12)

No answers.

### check 1 holds(12, 3.741657386774, 8.774964387392, 0.365486942324)

Yes.

### dot(12)

Yes.

### report(12, 3.741657386774, 8.774964387392, 0.365486942324)

Yes.

### md:added(\[16, 25, 36\], 0, none, 77)

Yes.

### md:added(\[25, 36\], 16, none, 77)

Yes.

### md:added(\[36\], 41, none, 77)

Yes.

### md:added("\[\]", 77, none, 77)

Yes.

### md:added(\[1, 4, 9\], 0, none, 14)

Yes.

### md:added(\[4, 9\], 1, none, 14)

Yes.

### md:added(\[9\], 5, none, 14)

Yes.

### md:added("\[\]", 14, none, 14)

Yes.

### md:added(\[-10, 4, 18\], 0, none, 12)

Yes.

### md:added(\[4, 18\], -10, none, 12)

Yes.

### md:added(\[18\], -6, none, 12)

Yes.

### md:added("\[\]", 12, none, 12)

Yes.

### md:added(\[17, 29, 45\], 0, none, 91)

Yes.

### md:added(\[29, 45\], 17, none, 91)

Yes.

### md:added(\[45\], 46, none, 91)

Yes.

### md:added("\[\]", 91, none, 91)

Yes.

### md:added(\[9, 25, 81\], 0, none, 115)

Yes.

### md:added(\[25, 81\], 9, none, 115)

Yes.

### md:added(\[81\], 34, none, 115)

Yes.

### md:added("\[\]", 115, none, 115)

Yes.

### md:added(\[9, 9, 49\], 0, none, 67)

Yes.

### md:added(\[9, 49\], 9, none, 67)

Yes.

### md:added(\[49\], 18, none, 67)

Yes.

### md:added("\[\]", 67, none, 67)

Yes.
