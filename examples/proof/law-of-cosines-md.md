# Proof in Logic Markdown

## Answers

### side(?name, ?third)

- side(t1, 5)
- side(t2, 6.244997998)
- side(t3, 5.567764363)
- side(t4, 1.614835953)
- side(t5, 15.062650138)
- side(t6, 13)

## Check results

### side(?name, ?third)

- [x] side(t1, 5)
- [x] side(t2, 6.244997998)
- [x] side(t3, 5.567764363)
- [x] side(t4, 1.614835953)
- [x] side(t5, 15.062650138)
- [x] side(t6, 13)

## Steps

### question 1(t1, 5)

Clause 8, line 30:

?name = t1, ?third = 5

- side(t1, 5)

### side(t1, 5)

Clause 7, line 21:

?name = t1, ?a = 3, ?b = 4, ?degrees = 90, ?third = 5

- triangle(t1, 3, 4, 90)
- ?degrees must be a number or a date
- 90 \> 0
- ?degrees must be a number or a date
- 90 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 5 = round(1000000000 \* sqrt(3 ^ 2 + 4 ^ 2 - 2 \* 3 \* 4 \* cos(radians(90)))) / 1000000000

### question 1(t2, 6.244997998)

Clause 8, line 30:

?name = t2, ?third = 6.244997998

- side(t2, 6.244997998)

### side(t2, 6.244997998)

Clause 7, line 21:

?name = t2, ?a = 5, ?b = 7, ?degrees = 60, ?third = 6.244997998

- triangle(t2, 5, 7, 60)
- ?degrees must be a number or a date
- 60 \> 0
- ?degrees must be a number or a date
- 60 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 6.244997998 = round(1000000000 \* sqrt(5 ^ 2 + 7 ^ 2 - 2 \* 5 \* 7 \* cos(radians(60)))) / 1000000000

### question 1(t3, 5.567764363)

Clause 8, line 30:

?name = t3, ?third = 5.567764363

- side(t3, 5.567764363)

### side(t3, 5.567764363)

Clause 7, line 21:

?name = t3, ?a = 5, ?b = 6, ?degrees = 60, ?third = 5.567764363

- triangle(t3, 5, 6, 60)
- ?degrees must be a number or a date
- 60 \> 0
- ?degrees must be a number or a date
- 60 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 5.567764363 = round(1000000000 \* sqrt(5 ^ 2 + 6 ^ 2 - 2 \* 5 \* 6 \* cos(radians(60)))) / 1000000000

### question 1(t4, 1.614835953)

Clause 8, line 30:

?name = t4, ?third = 1.614835953

- side(t4, 1.614835953)

### side(t4, 1.614835953)

Clause 7, line 21:

?name = t4, ?a = 3, ?b = 2, ?degrees = 30, ?third = 1.614835953

- triangle(t4, 3, 2, 30)
- ?degrees must be a number or a date
- 30 \> 0
- ?degrees must be a number or a date
- 30 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 1.614835953 = round(1000000000 \* sqrt(3 ^ 2 + 2 ^ 2 - 2 \* 3 \* 2 \* cos(radians(30)))) / 1000000000

### question 1(t5, 15.062650138)

Clause 8, line 30:

?name = t5, ?third = 15.062650138

- side(t5, 15.062650138)

### side(t5, 15.062650138)

Clause 7, line 21:

?name = t5, ?a = 8, ?b = 15, ?degrees = 75, ?third = 15.062650138

- triangle(t5, 8, 15, 75)
- ?degrees must be a number or a date
- 75 \> 0
- ?degrees must be a number or a date
- 75 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 15.062650138 = round(1000000000 \* sqrt(8 ^ 2 + 15 ^ 2 - 2 \* 8 \* 15 \* cos(radians(75)))) / 1000000000

### question 1(t6, 13)

Clause 8, line 30:

?name = t6, ?third = 13

- side(t6, 13)

### side(t6, 13)

Clause 7, line 21:

?name = t6, ?a = 5, ?b = 12, ?degrees = 90, ?third = 13

- triangle(t6, 5, 12, 90)
- ?degrees must be a number or a date
- 90 \> 0
- ?degrees must be a number or a date
- 90 \< 180
- ?a must be a number
- ?b must be a number
- ?degrees must be a number
- 13 = round(1000000000 \* sqrt(5 ^ 2 + 12 ^ 2 - 2 \* 5 \* 12 \* cos(radians(90)))) / 1000000000

### check 1 holds(t1, 5)

Clause 10, line 36:

?name = t1, ?third = 5, ?a = 3, ?b = 4, ?degrees = 90, ?height = 3.0e0, ?rest = 4.0e0

- side(t1, 5)
- triangle(t1, 3, 4, 90)
- ?a must be a number
- ?degrees must be a number
- 3.0e0 = 3 \* sin(radians(90))
- ?b must be a number
- 4.0e0 = 4 - 3 \* cos(radians(90))
- ?third must be a number
- abs(3.0e0 ^ 2 + 4.0e0 ^ 2 - 5 ^ 2) \< 0.00000001

### check 1 holds(t2, 6.244997998)

Clause 10, line 36:

?name = t2, ?third = 6.244997998, ?a = 5, ?b = 7, ?degrees = 60, ?height = 4.330127018922193e0, ?rest = 4.5e0

- side(t2, 6.244997998)
- triangle(t2, 5, 7, 60)
- ?a must be a number
- ?degrees must be a number
- 4.330127018922193e0 = 5 \* sin(radians(60))
- ?b must be a number
- 4.5e0 = 7 - 5 \* cos(radians(60))
- ?third must be a number
- abs(4.330127018922193e0 ^ 2 + 4.5e0 ^ 2 - 6.244997998 ^ 2) \< 0.00000001

### check 1 holds(t3, 5.567764363)

Clause 10, line 36:

?name = t3, ?third = 5.567764363, ?a = 5, ?b = 6, ?degrees = 60, ?height = 4.330127018922193e0, ?rest = 3.4999999999999996e0

- side(t3, 5.567764363)
- triangle(t3, 5, 6, 60)
- ?a must be a number
- ?degrees must be a number
- 4.330127018922193e0 = 5 \* sin(radians(60))
- ?b must be a number
- 3.4999999999999996e0 = 6 - 5 \* cos(radians(60))
- ?third must be a number
- abs(4.330127018922193e0 ^ 2 + 3.4999999999999996e0 ^ 2 - 5.567764363 ^ 2) \< 0.00000001

### check 1 holds(t4, 1.614835953)

Clause 10, line 36:

?name = t4, ?third = 1.614835953, ?a = 3, ?b = 2, ?degrees = 30, ?height = 1.4999999999999998e0, ?rest = -0.598076211353316e0

- side(t4, 1.614835953)
- triangle(t4, 3, 2, 30)
- ?a must be a number
- ?degrees must be a number
- 1.4999999999999998e0 = 3 \* sin(radians(30))
- ?b must be a number
- -0.598076211353316e0 = 2 - 3 \* cos(radians(30))
- ?third must be a number
- abs(1.4999999999999998e0 ^ 2 + (-0.598076211353316e0) ^ 2 - 1.614835953 ^ 2) \< 0.00000001

### check 1 holds(t5, 15.062650138)

Clause 10, line 36:

?name = t5, ?third = 15.062650138, ?a = 8, ?b = 15, ?degrees = 75, ?height = 7.7274066103125465e0, ?rest = 12.929447639179834e0

- side(t5, 15.062650138)
- triangle(t5, 8, 15, 75)
- ?a must be a number
- ?degrees must be a number
- 7.7274066103125465e0 = 8 \* sin(radians(75))
- ?b must be a number
- 12.929447639179834e0 = 15 - 8 \* cos(radians(75))
- ?third must be a number
- abs(7.7274066103125465e0 ^ 2 + 12.929447639179834e0 ^ 2 - 15.062650138 ^ 2) \< 0.00000001

### check 1 holds(t6, 13)

Clause 10, line 36:

?name = t6, ?third = 13, ?a = 5, ?b = 12, ?degrees = 90, ?height = 5.0e0, ?rest = 12.0e0

- side(t6, 13)
- triangle(t6, 5, 12, 90)
- ?a must be a number
- ?degrees must be a number
- 5.0e0 = 5 \* sin(radians(90))
- ?b must be a number
- 12.0e0 = 12 - 5 \* cos(radians(90))
- ?third must be a number
- abs(5.0e0 ^ 2 + 12.0e0 ^ 2 - 13 ^ 2) \< 0.00000001

## Derived facts

### question 1(?A, ?B)

- question 1(t1, 5)
- question 1(t2, 6.244997998)
- question 1(t3, 5.567764363)
- question 1(t4, 1.614835953)
- question 1(t5, 15.062650138)
- question 1(t6, 13)

### side(?A, ?B)

- side(t1, 5)
- side(t2, 6.244997998)
- side(t3, 5.567764363)
- side(t4, 1.614835953)
- side(t5, 15.062650138)
- side(t6, 13)

### check 1 holds(?A, ?B)

- check 1 holds(t1, 5)
- check 1 holds(t2, 6.244997998)
- check 1 holds(t3, 5.567764363)
- check 1 holds(t4, 1.614835953)
- check 1 holds(t5, 15.062650138)
- check 1 holds(t6, 13)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(t1, 5)
- question 1(t2, 6.244997998)
- question 1(t3, 5.567764363)
- question 1(t4, 1.614835953)
- question 1(t5, 15.062650138)
- question 1(t6, 13)

### side(?C, ?D)

- side(t1, 5)
- side(t2, 6.244997998)
- side(t3, 5.567764363)
- side(t4, 1.614835953)
- side(t5, 15.062650138)
- side(t6, 13)

### md:ordered(90)

Yes.

### md:number(90)

Yes.

### md:compare(gt, 90, 0)

Yes.

### md:order(90, 0, ?E)

- md:order(90, 0, "\>")

### md:srl\_compare(90, 0, ?F)

- md:srl\_compare(90, 0, "\>")

### md:compare(lt, 90, 180)

Yes.

### md:order(90, 180, ?G)

- md:order(90, 180, "\<")

### md:srl\_compare(90, 180, ?H)

- md:srl\_compare(90, 180, "\<")

### md:number(3)

Yes.

### md:number(4)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90))))))), [3, 4, 90]), 1000000000)`)

- md:is(5, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90))))))), [3, 4, 90]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90))))))), [3, 4, 90]), 1000000000)`, ?J)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90))))))), [3, 4, 90]), 1000000000)`, 5)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90)))))))`, \[3, 4, 90\]), 1000000000\], ?K)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90)))))))`, \[3, 4, 90\]), 1000000000\], \[5000000000, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90)))))))`, \[3, 4, 90\]), ?L)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(4, 2)), mul(mul(mul(2, 3), 4), cos(radians(90)))))))`, \[3, 4, 90\]), 5000000000)

### md:all\_native(\[3, 4, 90\])

Yes.

### md:all\_native(\[90\])

Yes.

### md:apply(div, \[5000000000, 1000000000\], ?M)

- md:apply(div, \[5000000000, 1000000000\], 5)

### md:calculate(div, \[5000000000, 1000000000\], ?N)

- md:calculate(div, \[5000000000, 1000000000\], 5)

### md:srl\_calculate(div, `decimal(5000000000, 0)`, `decimal(1000000000, 0)`, `decimal(O, P)`)

- md:srl\_calculate(div, `decimal(5000000000, 0)`, `decimal(1000000000, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?Q)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?R, ?S)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?T, ?U)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?V, ?W)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?X, ?Y)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?Z)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?A1)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?B1)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(5000000000, 1000000000, 5, ?C1)

- md:srl\_decimal\_quotient\_sign(5000000000, 1000000000, 5, 5)

### md:srl\_float\_operand(`decimal(5000000000, 0)`)

No.

### md:shortest(5, 0, ?D1)

- md:shortest(5, 0, 5)

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(gt, 60, 0)

Yes.

### md:order(60, 0, ?E1)

- md:order(60, 0, "\>")

### md:srl\_compare(60, 0, ?F1)

- md:srl\_compare(60, 0, "\>")

### md:compare(lt, 60, 180)

Yes.

### md:order(60, 180, ?G1)

- md:order(60, 180, "\<")

### md:srl\_compare(60, 180, ?H1)

- md:srl\_compare(60, 180, "\<")

### md:number(5)

Yes.

### md:number(7)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60))))))), [5, 7, 60]), 1000000000)`)

- md:is(6.244997998, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60))))))), [5, 7, 60]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60))))))), [5, 7, 60]), 1000000000)`, ?I1)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60))))))), [5, 7, 60]), 1000000000)`, 6.244997998)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60)))))))`, \[5, 7, 60\]), 1000000000\], ?J1)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60)))))))`, \[5, 7, 60\]), 1000000000\], \[6244997998, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60)))))))`, \[5, 7, 60\]), ?K1)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(7, 2)), mul(mul(mul(2, 5), 7), cos(radians(60)))))))`, \[5, 7, 60\]), 6244997998)

### md:all\_native(\[5, 7, 60\])

Yes.

### md:all\_native(\[60\])

Yes.

### md:apply(div, \[6244997998, 1000000000\], ?L1)

- md:apply(div, \[6244997998, 1000000000\], 6.244997998)

### md:calculate(div, \[6244997998, 1000000000\], ?M1)

- md:calculate(div, \[6244997998, 1000000000\], 6.244997998)

### md:srl\_calculate(div, `decimal(6244997998, 0)`, `decimal(1000000000, 0)`, `decimal(N1, O1)`)

- md:srl\_calculate(div, `decimal(6244997998, 0)`, `decimal(1000000000, 0)`, 6.244997998)

### md:srl\_decimal\_places(500000000, 3122498999, ?P1)

- md:srl\_decimal\_places(500000000, 3122498999, 9)

### md:srl\_decimal\_factors(500000000, 2, 0, ?Q1, ?R1)

- md:srl\_decimal\_factors(500000000, 2, 0, 1953125, 8)

### md:srl\_decimal\_factors\_(500000000, 2, 0, ?S1, ?T1)

- md:srl\_decimal\_factors\_(500000000, 2, 0, 1953125, 8)

### md:srl\_decimal\_factors\_(250000000, 2, 1, ?U1, ?V1)

- md:srl\_decimal\_factors\_(250000000, 2, 1, 1953125, 8)

### md:srl\_decimal\_factors\_(125000000, 2, 2, ?W1, ?X1)

- md:srl\_decimal\_factors\_(125000000, 2, 2, 1953125, 8)

### md:srl\_decimal\_factors\_(62500000, 2, 3, ?Y1, ?Z1)

- md:srl\_decimal\_factors\_(62500000, 2, 3, 1953125, 8)

### md:srl\_decimal\_factors\_(31250000, 2, 4, ?A2, ?B2)

- md:srl\_decimal\_factors\_(31250000, 2, 4, 1953125, 8)

### md:srl\_decimal\_factors\_(15625000, 2, 5, ?C2, ?D2)

- md:srl\_decimal\_factors\_(15625000, 2, 5, 1953125, 8)

### md:srl\_decimal\_factors\_(7812500, 2, 6, ?E2, ?F2)

- md:srl\_decimal\_factors\_(7812500, 2, 6, 1953125, 8)

### md:srl\_decimal\_factors\_(3906250, 2, 7, ?G2, ?H2)

- md:srl\_decimal\_factors\_(3906250, 2, 7, 1953125, 8)

### md:srl\_decimal\_factors\_(1953125, 2, 8, ?I2, ?J2)

- md:srl\_decimal\_factors\_(1953125, 2, 8, 1953125, 8)

### md:srl\_decimal\_factors(1953125, 5, 0, ?K2, ?L2)

- md:srl\_decimal\_factors(1953125, 5, 0, 1, 9)

### md:srl\_decimal\_factors\_(1953125, 5, 0, ?M2, ?N2)

- md:srl\_decimal\_factors\_(1953125, 5, 0, 1, 9)

### md:srl\_decimal\_factors\_(390625, 5, 1, ?O2, ?P2)

- md:srl\_decimal\_factors\_(390625, 5, 1, 1, 9)

### md:srl\_decimal\_factors\_(78125, 5, 2, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(78125, 5, 2, 1, 9)

### md:srl\_decimal\_factors\_(15625, 5, 3, ?S2, ?T2)

- md:srl\_decimal\_factors\_(15625, 5, 3, 1, 9)

### md:srl\_decimal\_factors\_(3125, 5, 4, ?U2, ?V2)

- md:srl\_decimal\_factors\_(3125, 5, 4, 1, 9)

### md:srl\_decimal\_factors\_(625, 5, 5, ?W2, ?X2)

- md:srl\_decimal\_factors\_(625, 5, 5, 1, 9)

### md:srl\_decimal\_factors\_(125, 5, 6, ?Y2, ?Z2)

- md:srl\_decimal\_factors\_(125, 5, 6, 1, 9)

### md:srl\_decimal\_factors\_(25, 5, 7, ?A3, ?B3)

- md:srl\_decimal\_factors\_(25, 5, 7, 1, 9)

### md:srl\_decimal\_factors\_(5, 5, 8, ?C3, ?D3)

- md:srl\_decimal\_factors\_(5, 5, 8, 1, 9)

### md:srl\_decimal\_factors\_(1, 5, 9, ?E3, ?F3)

- md:srl\_decimal\_factors\_(1, 5, 9, 1, 9)

### md:srl\_decimal\_precision(1, 3122498999, 500000000, 8, 9, ?G3)

- md:srl\_decimal\_precision(1, 3122498999, 500000000, 8, 9, 9)

### md:srl\_decimal\_round(6244997998, 0, 500000000, ?H3)

- md:srl\_decimal\_round(6244997998, 0, 500000000, 6244997998)

### md:srl\_decimal\_round\_(-500000000, 6244997998, ?I3)

- md:srl\_decimal\_round\_(-500000000, 6244997998, 6244997998)

### md:srl\_decimal\_quotient\_sign(6244997998, 1000000000, 6244997998, ?J3)

- md:srl\_decimal\_quotient\_sign(6244997998, 1000000000, 6244997998, 6244997998)

### md:srl\_float\_operand(`decimal(6244997998, 0)`)

No.

### md:shortest(6244997998, 9, ?K3)

- md:shortest(6244997998, 9, 6.244997998)

### md:number(6)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60))))))), [5, 6, 60]), 1000000000)`)

- md:is(5.567764363, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60))))))), [5, 6, 60]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60))))))), [5, 6, 60]), 1000000000)`, ?L3)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60))))))), [5, 6, 60]), 1000000000)`, 5.567764363)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60)))))))`, \[5, 6, 60\]), 1000000000\], ?M3)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60)))))))`, \[5, 6, 60\]), 1000000000\], \[5567764363, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60)))))))`, \[5, 6, 60\]), ?N3)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(6, 2)), mul(mul(mul(2, 5), 6), cos(radians(60)))))))`, \[5, 6, 60\]), 5567764363)

### md:all\_native(\[5, 6, 60\])

Yes.

### md:apply(div, \[5567764363, 1000000000\], ?O3)

- md:apply(div, \[5567764363, 1000000000\], 5.567764363)

### md:calculate(div, \[5567764363, 1000000000\], ?P3)

- md:calculate(div, \[5567764363, 1000000000\], 5.567764363)

### md:srl\_calculate(div, `decimal(5567764363, 0)`, `decimal(1000000000, 0)`, `decimal(Q3, R3)`)

- md:srl\_calculate(div, `decimal(5567764363, 0)`, `decimal(1000000000, 0)`, 5.567764363)

### md:srl\_decimal\_places(1000000000, 5567764363, ?S3)

- md:srl\_decimal\_places(1000000000, 5567764363, 9)

### md:srl\_decimal\_factors(1000000000, 2, 0, ?T3, ?U3)

- md:srl\_decimal\_factors(1000000000, 2, 0, 1953125, 9)

### md:srl\_decimal\_factors\_(1000000000, 2, 0, ?V3, ?W3)

- md:srl\_decimal\_factors\_(1000000000, 2, 0, 1953125, 9)

### md:srl\_decimal\_factors\_(500000000, 2, 1, ?X3, ?Y3)

- md:srl\_decimal\_factors\_(500000000, 2, 1, 1953125, 9)

### md:srl\_decimal\_factors\_(250000000, 2, 2, ?Z3, ?A4)

- md:srl\_decimal\_factors\_(250000000, 2, 2, 1953125, 9)

### md:srl\_decimal\_factors\_(125000000, 2, 3, ?B4, ?C4)

- md:srl\_decimal\_factors\_(125000000, 2, 3, 1953125, 9)

### md:srl\_decimal\_factors\_(62500000, 2, 4, ?D4, ?E4)

- md:srl\_decimal\_factors\_(62500000, 2, 4, 1953125, 9)

### md:srl\_decimal\_factors\_(31250000, 2, 5, ?F4, ?G4)

- md:srl\_decimal\_factors\_(31250000, 2, 5, 1953125, 9)

### md:srl\_decimal\_factors\_(15625000, 2, 6, ?H4, ?I4)

- md:srl\_decimal\_factors\_(15625000, 2, 6, 1953125, 9)

### md:srl\_decimal\_factors\_(7812500, 2, 7, ?J4, ?K4)

- md:srl\_decimal\_factors\_(7812500, 2, 7, 1953125, 9)

### md:srl\_decimal\_factors\_(3906250, 2, 8, ?L4, ?M4)

- md:srl\_decimal\_factors\_(3906250, 2, 8, 1953125, 9)

### md:srl\_decimal\_factors\_(1953125, 2, 9, ?N4, ?O4)

- md:srl\_decimal\_factors\_(1953125, 2, 9, 1953125, 9)

### md:srl\_decimal\_precision(1, 5567764363, 1000000000, 9, 9, ?P4)

- md:srl\_decimal\_precision(1, 5567764363, 1000000000, 9, 9, 9)

### md:srl\_decimal\_round(5567764363, 0, 1000000000, ?Q4)

- md:srl\_decimal\_round(5567764363, 0, 1000000000, 5567764363)

### md:srl\_decimal\_round\_(-1000000000, 5567764363, ?R4)

- md:srl\_decimal\_round\_(-1000000000, 5567764363, 5567764363)

### md:srl\_decimal\_quotient\_sign(5567764363, 1000000000, 5567764363, ?S4)

- md:srl\_decimal\_quotient\_sign(5567764363, 1000000000, 5567764363, 5567764363)

### md:srl\_float\_operand(`decimal(5567764363, 0)`)

No.

### md:shortest(5567764363, 9, ?T4)

- md:shortest(5567764363, 9, 5.567764363)

### md:ordered(30)

Yes.

### md:number(30)

Yes.

### md:compare(gt, 30, 0)

Yes.

### md:order(30, 0, ?U4)

- md:order(30, 0, "\>")

### md:srl\_compare(30, 0, ?V4)

- md:srl\_compare(30, 0, "\>")

### md:compare(lt, 30, 180)

Yes.

### md:order(30, 180, ?W4)

- md:order(30, 180, "\<")

### md:srl\_compare(30, 180, ?X4)

- md:srl\_compare(30, 180, "\<")

### md:number(2)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30))))))), [3, 2, 30]), 1000000000)`)

- md:is(1.614835953, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30))))))), [3, 2, 30]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30))))))), [3, 2, 30]), 1000000000)`, ?Y4)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30))))))), [3, 2, 30]), 1000000000)`, 1.614835953)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30)))))))`, \[3, 2, 30\]), 1000000000\], ?Z4)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30)))))))`, \[3, 2, 30\]), 1000000000\], \[1614835953, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30)))))))`, \[3, 2, 30\]), ?A5)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(3, 2), pow(2, 2)), mul(mul(mul(2, 3), 2), cos(radians(30)))))))`, \[3, 2, 30\]), 1614835953)

### md:all\_native(\[3, 2, 30\])

Yes.

### md:all\_native(\[30\])

Yes.

### md:apply(div, \[1614835953, 1000000000\], ?B5)

- md:apply(div, \[1614835953, 1000000000\], 1.614835953)

### md:calculate(div, \[1614835953, 1000000000\], ?C5)

- md:calculate(div, \[1614835953, 1000000000\], 1.614835953)

### md:srl\_calculate(div, `decimal(1614835953, 0)`, `decimal(1000000000, 0)`, `decimal(D5, E5)`)

- md:srl\_calculate(div, `decimal(1614835953, 0)`, `decimal(1000000000, 0)`, 1.614835953)

### md:srl\_decimal\_places(1000000000, 1614835953, ?F5)

- md:srl\_decimal\_places(1000000000, 1614835953, 9)

### md:srl\_decimal\_precision(1, 1614835953, 1000000000, 9, 9, ?G5)

- md:srl\_decimal\_precision(1, 1614835953, 1000000000, 9, 9, 9)

### md:srl\_decimal\_round(1614835953, 0, 1000000000, ?H5)

- md:srl\_decimal\_round(1614835953, 0, 1000000000, 1614835953)

### md:srl\_decimal\_round\_(-1000000000, 1614835953, ?I5)

- md:srl\_decimal\_round\_(-1000000000, 1614835953, 1614835953)

### md:srl\_decimal\_quotient\_sign(1614835953, 1000000000, 1614835953, ?J5)

- md:srl\_decimal\_quotient\_sign(1614835953, 1000000000, 1614835953, 1614835953)

### md:srl\_float\_operand(`decimal(1614835953, 0)`)

No.

### md:shortest(1614835953, 9, ?K5)

- md:shortest(1614835953, 9, 1.614835953)

### md:ordered(75)

Yes.

### md:number(75)

Yes.

### md:compare(gt, 75, 0)

Yes.

### md:order(75, 0, ?L5)

- md:order(75, 0, "\>")

### md:srl\_compare(75, 0, ?M5)

- md:srl\_compare(75, 0, "\>")

### md:compare(lt, 75, 180)

Yes.

### md:order(75, 180, ?N5)

- md:order(75, 180, "\<")

### md:srl\_compare(75, 180, ?O5)

- md:srl\_compare(75, 180, "\<")

### md:number(8)

Yes.

### md:number(15)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75))))))), [8, 15, 75]), 1000000000)`)

- md:is(15.062650138, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75))))))), [8, 15, 75]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75))))))), [8, 15, 75]), 1000000000)`, ?P5)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75))))))), [8, 15, 75]), 1000000000)`, 15.062650138)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75)))))))`, \[8, 15, 75\]), 1000000000\], ?Q5)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75)))))))`, \[8, 15, 75\]), 1000000000\], \[15062650138, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75)))))))`, \[8, 15, 75\]), ?R5)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(8, 2), pow(15, 2)), mul(mul(mul(2, 8), 15), cos(radians(75)))))))`, \[8, 15, 75\]), 15062650138)

### md:all\_native(\[8, 15, 75\])

Yes.

### md:all\_native(\[75\])

Yes.

### md:apply(div, \[15062650138, 1000000000\], ?S5)

- md:apply(div, \[15062650138, 1000000000\], 15.062650138)

### md:calculate(div, \[15062650138, 1000000000\], ?T5)

- md:calculate(div, \[15062650138, 1000000000\], 15.062650138)

### md:srl\_calculate(div, `decimal(15062650138, 0)`, `decimal(1000000000, 0)`, `decimal(U5, V5)`)

- md:srl\_calculate(div, `decimal(15062650138, 0)`, `decimal(1000000000, 0)`, 15.062650138)

### md:srl\_decimal\_places(500000000, 7531325069, ?W5)

- md:srl\_decimal\_places(500000000, 7531325069, 9)

### md:srl\_decimal\_precision(1, 7531325069, 500000000, 8, 9, ?X5)

- md:srl\_decimal\_precision(1, 7531325069, 500000000, 8, 9, 9)

### md:srl\_decimal\_round(15062650138, 0, 500000000, ?Y5)

- md:srl\_decimal\_round(15062650138, 0, 500000000, 15062650138)

### md:srl\_decimal\_round\_(-500000000, 15062650138, ?Z5)

- md:srl\_decimal\_round\_(-500000000, 15062650138, 15062650138)

### md:srl\_decimal\_quotient\_sign(15062650138, 1000000000, 15062650138, ?A6)

- md:srl\_decimal\_quotient\_sign(15062650138, 1000000000, 15062650138, 15062650138)

### md:srl\_float\_operand(`decimal(15062650138, 0)`)

No.

### md:shortest(15062650138, 9, ?B6)

- md:shortest(15062650138, 9, 15.062650138)

### md:number(12)

Yes.

### md:is(?I, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90))))))), [5, 12, 90]), 1000000000)`)

- md:is(13, `div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90))))))), [5, 12, 90]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90))))))), [5, 12, 90]), 1000000000)`, ?C6)

- md:eval(`div(struct('md:native', round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90))))))), [5, 12, 90]), 1000000000)`, 13)

### md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90)))))))`, \[5, 12, 90\]), 1000000000\], ?D6)

- md:eval\_args(\[md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90)))))))`, \[5, 12, 90\]), 1000000000\], \[13000000000, 1000000000\])

### md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90)))))))`, \[5, 12, 90\]), ?E6)

- md:eval(md:native(`round(mul(1000000000, sqrt(sub(add(pow(5, 2), pow(12, 2)), mul(mul(mul(2, 5), 12), cos(radians(90)))))))`, \[5, 12, 90\]), 13000000000)

### md:all\_native(\[5, 12, 90\])

Yes.

### md:apply(div, \[13000000000, 1000000000\], ?F6)

- md:apply(div, \[13000000000, 1000000000\], 13)

### md:calculate(div, \[13000000000, 1000000000\], ?G6)

- md:calculate(div, \[13000000000, 1000000000\], 13)

### md:srl\_calculate(div, `decimal(13000000000, 0)`, `decimal(1000000000, 0)`, `decimal(H6, I6)`)

- md:srl\_calculate(div, `decimal(13000000000, 0)`, `decimal(1000000000, 0)`, `decimal(13, 0)`)

### md:srl\_decimal\_places(1, 13, ?J6)

- md:srl\_decimal\_places(1, 13, 0)

### md:srl\_decimal\_precision(1, 13, 1, 0, 0, ?K6)

- md:srl\_decimal\_precision(1, 13, 1, 0, 0, 0)

### md:srl\_decimal\_round(13, 0, 1, ?L6)

- md:srl\_decimal\_round(13, 0, 1, 13)

### md:srl\_decimal\_round\_(-1, 13, ?M6)

- md:srl\_decimal\_round\_(-1, 13, 13)

### md:srl\_decimal\_quotient\_sign(13000000000, 1000000000, 13, ?N6)

- md:srl\_decimal\_quotient\_sign(13000000000, 1000000000, 13, 13)

### md:srl\_float\_operand(`decimal(13000000000, 0)`)

No.

### md:shortest(13, 0, ?O6)

- md:shortest(13, 0, 13)

### check 1 holds(?P6, ?Q6)

- check 1 holds(t1, 5)
- check 1 holds(t2, 6.244997998)
- check 1 holds(t3, 5.567764363)
- check 1 holds(t4, 1.614835953)
- check 1 holds(t5, 15.062650138)
- check 1 holds(t6, 13)

### md:is(?R6, md:native(`mul(3, sin(radians(90)))`, \[3, 90\]))

- md:is(3.0e0, md:native(`mul(3, sin(radians(90)))`, \[3, 90\]))

### md:eval(md:native(`mul(3, sin(radians(90)))`, \[3, 90\]), ?S6)

- md:eval(md:native(`mul(3, sin(radians(90)))`, \[3, 90\]), 3.0e0)

### md:all\_native(\[3, 90\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?T6, md:native(`sub(4, mul(3, cos(radians(90))))`, \[4, 3, 90\]))

- md:is(4.0e0, md:native(`sub(4, mul(3, cos(radians(90))))`, \[4, 3, 90\]))

### md:eval(md:native(`sub(4, mul(3, cos(radians(90))))`, \[4, 3, 90\]), ?U6)

- md:eval(md:native(`sub(4, mul(3, cos(radians(90))))`, \[4, 3, 90\]), 4.0e0)

### md:all\_native(\[4, 3, 90\])

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(3.0, 2), pow(4.0, 2)), pow(5, 2)))`, \[3.0e0, 4.0e0, 5\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(3.0, 2), pow(4.0, 2)), pow(5, 2)))`, \[3.0e0, 4.0e0, 5\]), ?V6)

- md:eval(md:native(`abs(sub(add(pow(3.0, 2), pow(4.0, 2)), pow(5, 2)))`, \[3.0e0, 4.0e0, 5\]), 0.0e0)

### md:all\_native(\[3.0e0, 4.0e0, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### md:order(0.0e0, 0.00000001, ?W6)

- md:order(0.0e0, 0.00000001, "\<")

### md:floats(\[0.0e0, 0.00000001\], \[?X6, ?Y6\])

- md:floats(\[0.0e0, 0.00000001\], \[0.0e0, 1e-08\])

### md:floats(\[0.00000001\], \[?Z6\])

- md:floats(\[0.00000001\], \[1e-08\])

### md:float(0.00000001, ?A7)

- md:float(0.00000001, 1e-08)

### md:srl\_float\_value(0.00000001, ?B7)

- md:srl\_float\_value(0.00000001, 1e-08)

### md:srl\_float\_operand(0.00000001)

No.

### md:srl\_decimal\_lexical(0.00000001, ?C7)

- md:srl\_decimal\_lexical(0.00000001, "0.00000001")

### md:srl\_decimal\_normal(0.00000001, `decimal(D7, E7)`)

- md:srl\_decimal\_normal(0.00000001, 0.00000001)

### md:srl\_decimal\_normal\_(1, 8, ?F7, ?G7)

- md:srl\_decimal\_normal\_(1, 8, 1, 8)

### md:srl\_point("1", 1, -7, ?H7)

- md:srl\_point("1", 1, -7, "0.00000001")

### md:srl\_zeros(7, ?I7)

- md:srl\_zeros(7, "0000000")

### md:srl\_zeros(6, ?J7)

- md:srl\_zeros(6, "000000")

### md:srl\_zeros(5, ?K7)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?L7)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?M7)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?N7)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?O7)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?P7)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?Q7)

- md:srl\_decimal\_prefix(1, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:srl\_compare(0.0e0, 1e-08, ?R7)

- md:srl\_compare(0.0e0, 1e-08, "\<")

### md:is(?R6, md:native(`mul(5, sin(radians(60)))`, \[5, 60\]))

- md:is(4.330127018922193e0, md:native(`mul(5, sin(radians(60)))`, \[5, 60\]))

### md:eval(md:native(`mul(5, sin(radians(60)))`, \[5, 60\]), ?S7)

- md:eval(md:native(`mul(5, sin(radians(60)))`, \[5, 60\]), 4.330127018922193e0)

### md:all\_native(\[5, 60\])

Yes.

### md:is(?T6, md:native(`sub(7, mul(5, cos(radians(60))))`, \[7, 5, 60\]))

- md:is(4.5e0, md:native(`sub(7, mul(5, cos(radians(60))))`, \[7, 5, 60\]))

### md:eval(md:native(`sub(7, mul(5, cos(radians(60))))`, \[7, 5, 60\]), ?T7)

- md:eval(md:native(`sub(7, mul(5, cos(radians(60))))`, \[7, 5, 60\]), 4.5e0)

### md:all\_native(\[7, 5, 60\])

Yes.

### md:number(6.244997998)

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2)))`, \[4.330127018922193e0, 4.5e0, 6.244997998\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2)))`, \[4.330127018922193e0, 4.5e0, 6.244997998\]), ?U7)

- md:eval(md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2)))`, \[4.330127018922193e0, 4.5e0, 6.244997998\]), 4.9759947273742e-09)

### md:all\_native(\[4.330127018922193e0, 4.5e0, 6.244997998\])

No.

### md:all\_native(\[6.244997998\])

No.

### md:eval(`abs(sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2)))`, ?V7)

- md:eval(`abs(sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2)))`, 4.9759947273742e-09)

### md:eval\_args(\[`sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2))`\], ?W7)

- md:eval\_args(\[`sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2))`\], \[4.9759947273742e-09\])

### md:eval(`sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2))`, ?X7)

- md:eval(`sub(add(pow(4.330127018922193, 2), pow(4.5, 2)), pow(decimal(6244997998, 9), 2))`, 4.9759947273742e-09)

### md:eval\_args(\[`add(pow(4.330127018922193, 2), pow(4.5, 2))`, `pow(decimal(6244997998, 9), 2)`\], ?Y7)

- md:eval\_args(\[`add(pow(4.330127018922193, 2), pow(4.5, 2))`, `pow(decimal(6244997998, 9), 2)`\], \[39.0e0, 38.999999995024008004\])

### md:eval(`add(pow(4.330127018922193, 2), pow(4.5, 2))`, ?Z7)

- md:eval(`add(pow(4.330127018922193, 2), pow(4.5, 2))`, 39.0e0)

### md:eval\_args(\[`pow(4.330127018922193, 2)`, `pow(4.5, 2)`\], ?A8)

- md:eval\_args(\[`pow(4.330127018922193, 2)`, `pow(4.5, 2)`\], \[18.749999999999996e0, 20.25e0\])

### md:eval(`pow(4.330127018922193, 2)`, ?B8)

- md:eval(`pow(4.330127018922193, 2)`, 18.749999999999996e0)

### md:eval\_args(\[4.330127018922193e0, 2\], ?C8)

- md:eval\_args(\[4.330127018922193e0, 2\], \[4.330127018922193e0, 2\])

### md:apply(pow, \[4.330127018922193e0, 2\], ?D8)

- md:apply(pow, \[4.330127018922193e0, 2\], 18.749999999999996e0)

### md:floats(\[4.330127018922193e0, 2\], \[?E8, ?F8\])

- md:floats(\[4.330127018922193e0, 2\], \[4.330127018922193e0, 2.0e0\])

### md:floats(\[2\], \[?G8\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?H8)

- md:float(2, 2.0e0)

### md:eval(`pow(4.5, 2)`, ?I8)

- md:eval(`pow(4.5, 2)`, 20.25e0)

### md:eval\_args(\[4.5e0, 2\], ?J8)

- md:eval\_args(\[4.5e0, 2\], \[4.5e0, 2\])

### md:apply(pow, \[4.5e0, 2\], ?K8)

- md:apply(pow, \[4.5e0, 2\], 20.25e0)

### md:floats(\[4.5e0, 2\], \[?L8, ?M8\])

- md:floats(\[4.5e0, 2\], \[4.5e0, 2.0e0\])

### md:apply(add, \[18.749999999999996e0, 20.25e0\], ?N8)

- md:apply(add, \[18.749999999999996e0, 20.25e0\], 39.0e0)

### md:floats(\[18.749999999999996e0, 20.25e0\], \[?O8, ?P8\])

- md:floats(\[18.749999999999996e0, 20.25e0\], \[18.749999999999996e0, 20.25e0\])

### md:floats(\[20.25e0\], \[?Q8\])

- md:floats(\[20.25e0\], \[20.25e0\])

### md:eval(`pow(decimal(6244997998, 9), 2)`, ?R8)

- md:eval(`pow(decimal(6244997998, 9), 2)`, 38.999999995024008004)

### md:eval\_args(\[6.244997998, 2\], ?S8)

- md:eval\_args(\[6.244997998, 2\], \[6.244997998, 2\])

### md:apply(pow, \[6.244997998, 2\], ?T8)

- md:apply(pow, \[6.244997998, 2\], 38.999999995024008004)

### md:calculate(pow, \[6.244997998, 2\], ?U8)

- md:calculate(pow, \[6.244997998, 2\], 38.999999995024008004)

### md:shortest(38999999995024008004, 18, ?V8)

- md:shortest(38999999995024008004, 18, 38.999999995024008004)

### md:apply(sub, \[39.0e0, 38.999999995024008004\], ?W8)

- md:apply(sub, \[39.0e0, 38.999999995024008004\], 4.9759947273742e-09)

### md:floats(\[39.0e0, 38.999999995024008004\], \[?X8, ?Y8\])

- md:floats(\[39.0e0, 38.999999995024008004\], \[39.0e0, 38.999999995024005e0\])

### md:floats(\[38.999999995024008004\], \[?Z8\])

- md:floats(\[38.999999995024008004\], \[38.999999995024005e0\])

### md:float(38.999999995024008004, ?A9)

- md:float(38.999999995024008004, 38.999999995024005e0)

### md:srl\_float\_value(38.999999995024008004, ?B9)

- md:srl\_float\_value(38.999999995024008004, 38.999999995024005e0)

### md:srl\_float\_operand(38.999999995024008004)

No.

### md:srl\_decimal\_lexical(38.999999995024008004, ?C9)

- md:srl\_decimal\_lexical(38.999999995024008004, "38.999999995024008004")

### md:srl\_decimal\_normal(38.999999995024008004, `decimal(D9, E9)`)

- md:srl\_decimal\_normal(38.999999995024008004, 38.999999995024008004)

### md:srl\_decimal\_normal\_(38999999995024008004, 18, ?F9, ?G9)

- md:srl\_decimal\_normal\_(38999999995024008004, 18, 38999999995024008004, 18)

### md:srl\_point("38999999995024008004", 20, 2, ?H9)

- md:srl\_point("38999999995024008004", 20, 2, "38.999999995024008004")

### md:srl\_decimal\_prefix(38999999995024008004, ?I9)

- md:srl\_decimal\_prefix(38999999995024008004, "")

### md:apply(abs, \[4.9759947273742e-09\], ?J9)

- md:apply(abs, \[4.9759947273742e-09\], 4.9759947273742e-09)

### md:order(4.9759947273742e-09, 0.00000001, ?K9)

- md:order(4.9759947273742e-09, 0.00000001, "\<")

### md:floats(\[4.9759947273742e-09, 0.00000001\], \[?L9, ?M9\])

- md:floats(\[4.9759947273742e-09, 0.00000001\], \[4.9759947273742e-09, 1e-08\])

### md:srl\_compare(4.9759947273742e-09, 1e-08, ?N9)

- md:srl\_compare(4.9759947273742e-09, 1e-08, "\<")

### md:is(?T6, md:native(`sub(6, mul(5, cos(radians(60))))`, \[6, 5, 60\]))

- md:is(3.4999999999999996e0, md:native(`sub(6, mul(5, cos(radians(60))))`, \[6, 5, 60\]))

### md:eval(md:native(`sub(6, mul(5, cos(radians(60))))`, \[6, 5, 60\]), ?O9)

- md:eval(md:native(`sub(6, mul(5, cos(radians(60))))`, \[6, 5, 60\]), 3.4999999999999996e0)

### md:all\_native(\[6, 5, 60\])

Yes.

### md:number(5.567764363)

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2)))`, \[4.330127018922193e0, 3.4999999999999996e0, 5.567764363\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2)))`, \[4.330127018922193e0, 3.4999999999999996e0, 5.567764363\]), ?P9)

- md:eval(md:native(`abs(sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2)))`, \[4.330127018922193e0, 3.4999999999999996e0, 5.567764363\]), 1.8928041356502945e-09)

### md:all\_native(\[4.330127018922193e0, 3.4999999999999996e0, 5.567764363\])

No.

### md:all\_native(\[5.567764363\])

No.

### md:eval(`abs(sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2)))`, ?Q9)

- md:eval(`abs(sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2)))`, 1.8928041356502945e-09)

### md:eval\_args(\[`sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2))`\], ?R9)

- md:eval\_args(\[`sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2))`\], \[-1.8928041356502945e-09\])

### md:eval(`sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2))`, ?S9)

- md:eval(`sub(add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2)), pow(decimal(5567764363, 9), 2))`, -1.8928041356502945e-09)

### md:eval\_args(\[`add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2))`, `pow(decimal(5567764363, 9), 2)`\], ?T9)

- md:eval\_args(\[`add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2))`, `pow(decimal(5567764363, 9), 2)`\], \[30.999999999999993e0, 31.000000001892795769\])

### md:eval(`add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2))`, ?U9)

- md:eval(`add(pow(4.330127018922193, 2), pow(3.4999999999999996, 2))`, 30.999999999999993e0)

### md:eval\_args(\[`pow(4.330127018922193, 2)`, `pow(3.4999999999999996, 2)`\], ?V9)

- md:eval\_args(\[`pow(4.330127018922193, 2)`, `pow(3.4999999999999996, 2)`\], \[18.749999999999996e0, 12.249999999999996e0\])

### md:eval(`pow(3.4999999999999996, 2)`, ?W9)

- md:eval(`pow(3.4999999999999996, 2)`, 12.249999999999996e0)

### md:eval\_args(\[3.4999999999999996e0, 2\], ?X9)

- md:eval\_args(\[3.4999999999999996e0, 2\], \[3.4999999999999996e0, 2\])

### md:apply(pow, \[3.4999999999999996e0, 2\], ?Y9)

- md:apply(pow, \[3.4999999999999996e0, 2\], 12.249999999999996e0)

### md:floats(\[3.4999999999999996e0, 2\], \[?Z9, ?A10\])

- md:floats(\[3.4999999999999996e0, 2\], \[3.4999999999999996e0, 2.0e0\])

### md:apply(add, \[18.749999999999996e0, 12.249999999999996e0\], ?B10)

- md:apply(add, \[18.749999999999996e0, 12.249999999999996e0\], 30.999999999999993e0)

### md:floats(\[18.749999999999996e0, 12.249999999999996e0\], \[?C10, ?D10\])

- md:floats(\[18.749999999999996e0, 12.249999999999996e0\], \[18.749999999999996e0, 12.249999999999996e0\])

### md:floats(\[12.249999999999996e0\], \[?E10\])

- md:floats(\[12.249999999999996e0\], \[12.249999999999996e0\])

### md:eval(`pow(decimal(5567764363, 9), 2)`, ?F10)

- md:eval(`pow(decimal(5567764363, 9), 2)`, 31.000000001892795769)

### md:eval\_args(\[5.567764363, 2\], ?G10)

- md:eval\_args(\[5.567764363, 2\], \[5.567764363, 2\])

### md:apply(pow, \[5.567764363, 2\], ?H10)

- md:apply(pow, \[5.567764363, 2\], 31.000000001892795769)

### md:calculate(pow, \[5.567764363, 2\], ?I10)

- md:calculate(pow, \[5.567764363, 2\], 31.000000001892795769)

### md:shortest(31000000001892795769, 18, ?J10)

- md:shortest(31000000001892795769, 18, 31.000000001892795769)

### md:apply(sub, \[30.999999999999993e0, 31.000000001892795769\], ?K10)

- md:apply(sub, \[30.999999999999993e0, 31.000000001892795769\], -1.8928041356502945e-09)

### md:floats(\[30.999999999999993e0, 31.000000001892795769\], \[?L10, ?M10\])

- md:floats(\[30.999999999999993e0, 31.000000001892795769\], \[30.999999999999993e0, 31.000000001892797e0\])

### md:floats(\[31.000000001892795769\], \[?N10\])

- md:floats(\[31.000000001892795769\], \[31.000000001892797e0\])

### md:float(31.000000001892795769, ?O10)

- md:float(31.000000001892795769, 31.000000001892797e0)

### md:srl\_float\_value(31.000000001892795769, ?P10)

- md:srl\_float\_value(31.000000001892795769, 31.000000001892797e0)

### md:srl\_float\_operand(31.000000001892795769)

No.

### md:srl\_decimal\_lexical(31.000000001892795769, ?Q10)

- md:srl\_decimal\_lexical(31.000000001892795769, "31.000000001892795769")

### md:srl\_decimal\_normal(31.000000001892795769, `decimal(R10, S10)`)

- md:srl\_decimal\_normal(31.000000001892795769, 31.000000001892795769)

### md:srl\_decimal\_normal\_(31000000001892795769, 18, ?T10, ?U10)

- md:srl\_decimal\_normal\_(31000000001892795769, 18, 31000000001892795769, 18)

### md:srl\_point("31000000001892795769", 20, 2, ?V10)

- md:srl\_point("31000000001892795769", 20, 2, "31.000000001892795769")

### md:srl\_decimal\_prefix(31000000001892795769, ?W10)

- md:srl\_decimal\_prefix(31000000001892795769, "")

### md:apply(abs, \[-1.8928041356502945e-09\], ?X10)

- md:apply(abs, \[-1.8928041356502945e-09\], 1.8928041356502945e-09)

### md:order(1.8928041356502945e-09, 0.00000001, ?Y10)

- md:order(1.8928041356502945e-09, 0.00000001, "\<")

### md:floats(\[1.8928041356502945e-09, 0.00000001\], \[?Z10, ?A11\])

- md:floats(\[1.8928041356502945e-09, 0.00000001\], \[1.8928041356502945e-09, 1e-08\])

### md:srl\_compare(1.8928041356502945e-09, 1e-08, ?B11)

- md:srl\_compare(1.8928041356502945e-09, 1e-08, "\<")

### md:is(?R6, md:native(`mul(3, sin(radians(30)))`, \[3, 30\]))

- md:is(1.4999999999999998e0, md:native(`mul(3, sin(radians(30)))`, \[3, 30\]))

### md:eval(md:native(`mul(3, sin(radians(30)))`, \[3, 30\]), ?C11)

- md:eval(md:native(`mul(3, sin(radians(30)))`, \[3, 30\]), 1.4999999999999998e0)

### md:all\_native(\[3, 30\])

Yes.

### md:is(?T6, md:native(`sub(2, mul(3, cos(radians(30))))`, \[2, 3, 30\]))

- md:is(-0.598076211353316e0, md:native(`sub(2, mul(3, cos(radians(30))))`, \[2, 3, 30\]))

### md:eval(md:native(`sub(2, mul(3, cos(radians(30))))`, \[2, 3, 30\]), ?D11)

- md:eval(md:native(`sub(2, mul(3, cos(radians(30))))`, \[2, 3, 30\]), -0.598076211353316e0)

### md:all\_native(\[2, 3, 30\])

Yes.

### md:number(1.614835953)

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2)))`, \[1.4999999999999998e0, -0.598076211353316e0, 1.614835953\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2)))`, \[1.4999999999999998e0, -0.598076211353316e0, 1.614835953\]), ?E11)

- md:eval(md:native(`abs(sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2)))`, \[1.4999999999999998e0, -0.598076211353316e0, 1.614835953\]), 5.146820747370384e-10)

### md:all\_native(\[1.4999999999999998e0, -0.598076211353316e0, 1.614835953\])

No.

### md:all\_native(\[1.614835953\])

No.

### md:eval(`abs(sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2)))`, ?F11)

- md:eval(`abs(sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2)))`, 5.146820747370384e-10)

### md:eval\_args(\[`sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2))`\], ?G11)

- md:eval\_args(\[`sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2))`\], \[-5.146820747370384e-10\])

### md:eval(`sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2))`, ?H11)

- md:eval(`sub(add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2)), pow(decimal(1614835953, 9), 2))`, -5.146820747370384e-10)

### md:eval\_args(\[`add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2))`, `pow(decimal(1614835953, 9), 2)`\], ?I11)

- md:eval\_args(\[`add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2))`, `pow(decimal(1614835953, 9), 2)`\], \[2.607695154586736e0, 2.607695155101418209\])

### md:eval(`add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2))`, ?J11)

- md:eval(`add(pow(1.4999999999999998, 2), pow(-0.598076211353316, 2))`, 2.607695154586736e0)

### md:eval\_args(\[`pow(1.4999999999999998, 2)`, `pow(-0.598076211353316, 2)`\], ?K11)

- md:eval\_args(\[`pow(1.4999999999999998, 2)`, `pow(-0.598076211353316, 2)`\], \[2.2499999999999996e0, 0.35769515458673634e0\])

### md:eval(`pow(1.4999999999999998, 2)`, ?L11)

- md:eval(`pow(1.4999999999999998, 2)`, 2.2499999999999996e0)

### md:eval\_args(\[1.4999999999999998e0, 2\], ?M11)

- md:eval\_args(\[1.4999999999999998e0, 2\], \[1.4999999999999998e0, 2\])

### md:apply(pow, \[1.4999999999999998e0, 2\], ?N11)

- md:apply(pow, \[1.4999999999999998e0, 2\], 2.2499999999999996e0)

### md:floats(\[1.4999999999999998e0, 2\], \[?O11, ?P11\])

- md:floats(\[1.4999999999999998e0, 2\], \[1.4999999999999998e0, 2.0e0\])

### md:eval(`pow(-0.598076211353316, 2)`, ?Q11)

- md:eval(`pow(-0.598076211353316, 2)`, 0.35769515458673634e0)

### md:eval\_args(\[-0.598076211353316e0, 2\], ?R11)

- md:eval\_args(\[-0.598076211353316e0, 2\], \[-0.598076211353316e0, 2\])

### md:apply(pow, \[-0.598076211353316e0, 2\], ?S11)

- md:apply(pow, \[-0.598076211353316e0, 2\], 0.35769515458673634e0)

### md:floats(\[-0.598076211353316e0, 2\], \[?T11, ?U11\])

- md:floats(\[-0.598076211353316e0, 2\], \[-0.598076211353316e0, 2.0e0\])

### md:apply(add, \[2.2499999999999996e0, 0.35769515458673634e0\], ?V11)

- md:apply(add, \[2.2499999999999996e0, 0.35769515458673634e0\], 2.607695154586736e0)

### md:floats(\[2.2499999999999996e0, 0.35769515458673634e0\], \[?W11, ?X11\])

- md:floats(\[2.2499999999999996e0, 0.35769515458673634e0\], \[2.2499999999999996e0, 0.35769515458673634e0\])

### md:floats(\[0.35769515458673634e0\], \[?Y11\])

- md:floats(\[0.35769515458673634e0\], \[0.35769515458673634e0\])

### md:eval(`pow(decimal(1614835953, 9), 2)`, ?Z11)

- md:eval(`pow(decimal(1614835953, 9), 2)`, 2.607695155101418209)

### md:eval\_args(\[1.614835953, 2\], ?A12)

- md:eval\_args(\[1.614835953, 2\], \[1.614835953, 2\])

### md:apply(pow, \[1.614835953, 2\], ?B12)

- md:apply(pow, \[1.614835953, 2\], 2.607695155101418209)

### md:calculate(pow, \[1.614835953, 2\], ?C12)

- md:calculate(pow, \[1.614835953, 2\], 2.607695155101418209)

### md:shortest(2607695155101418209, 18, ?D12)

- md:shortest(2607695155101418209, 18, 2.607695155101418209)

### md:apply(sub, \[2.607695154586736e0, 2.607695155101418209\], ?E12)

- md:apply(sub, \[2.607695154586736e0, 2.607695155101418209\], -5.146820747370384e-10)

### md:floats(\[2.607695154586736e0, 2.607695155101418209\], \[?F12, ?G12\])

- md:floats(\[2.607695154586736e0, 2.607695155101418209\], \[2.607695154586736e0, 2.607695155101418e0\])

### md:floats(\[2.607695155101418209\], \[?H12\])

- md:floats(\[2.607695155101418209\], \[2.607695155101418e0\])

### md:float(2.607695155101418209, ?I12)

- md:float(2.607695155101418209, 2.607695155101418e0)

### md:srl\_float\_value(2.607695155101418209, ?J12)

- md:srl\_float\_value(2.607695155101418209, 2.607695155101418e0)

### md:srl\_float\_operand(2.607695155101418209)

No.

### md:srl\_decimal\_lexical(2.607695155101418209, ?K12)

- md:srl\_decimal\_lexical(2.607695155101418209, "2.607695155101418209")

### md:srl\_decimal\_normal(2.607695155101418209, `decimal(L12, M12)`)

- md:srl\_decimal\_normal(2.607695155101418209, 2.607695155101418209)

### md:srl\_decimal\_normal\_(2607695155101418209, 18, ?N12, ?O12)

- md:srl\_decimal\_normal\_(2607695155101418209, 18, 2607695155101418209, 18)

### md:srl\_point("2607695155101418209", 19, 1, ?P12)

- md:srl\_point("2607695155101418209", 19, 1, "2.607695155101418209")

### md:srl\_decimal\_prefix(2607695155101418209, ?Q12)

- md:srl\_decimal\_prefix(2607695155101418209, "")

### md:apply(abs, \[-5.146820747370384e-10\], ?R12)

- md:apply(abs, \[-5.146820747370384e-10\], 5.146820747370384e-10)

### md:order(5.146820747370384e-10, 0.00000001, ?S12)

- md:order(5.146820747370384e-10, 0.00000001, "\<")

### md:floats(\[5.146820747370384e-10, 0.00000001\], \[?T12, ?U12\])

- md:floats(\[5.146820747370384e-10, 0.00000001\], \[5.146820747370384e-10, 1e-08\])

### md:srl\_compare(5.146820747370384e-10, 1e-08, ?V12)

- md:srl\_compare(5.146820747370384e-10, 1e-08, "\<")

### md:is(?R6, md:native(`mul(8, sin(radians(75)))`, \[8, 75\]))

- md:is(7.7274066103125465e0, md:native(`mul(8, sin(radians(75)))`, \[8, 75\]))

### md:eval(md:native(`mul(8, sin(radians(75)))`, \[8, 75\]), ?W12)

- md:eval(md:native(`mul(8, sin(radians(75)))`, \[8, 75\]), 7.7274066103125465e0)

### md:all\_native(\[8, 75\])

Yes.

### md:is(?T6, md:native(`sub(15, mul(8, cos(radians(75))))`, \[15, 8, 75\]))

- md:is(12.929447639179834e0, md:native(`sub(15, mul(8, cos(radians(75))))`, \[15, 8, 75\]))

### md:eval(md:native(`sub(15, mul(8, cos(radians(75))))`, \[15, 8, 75\]), ?X12)

- md:eval(md:native(`sub(15, mul(8, cos(radians(75))))`, \[15, 8, 75\]), 12.929447639179834e0)

### md:all\_native(\[15, 8, 75\])

Yes.

### md:number(15.062650138)

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2)))`, \[7.7274066103125465e0, 12.929447639179834e0, 15.062650138\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2)))`, \[7.7274066103125465e0, 12.929447639179834e0, 15.062650138\]), ?Y12)

- md:eval(md:native(`abs(sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2)))`, \[7.7274066103125465e0, 12.929447639179834e0, 15.062650138\]), 4.396412123242044e-09)

### md:all\_native(\[7.7274066103125465e0, 12.929447639179834e0, 15.062650138\])

No.

### md:all\_native(\[15.062650138\])

No.

### md:eval(`abs(sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2)))`, ?Z12)

- md:eval(`abs(sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2)))`, 4.396412123242044e-09)

### md:eval\_args(\[`sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2))`\], ?A13)

- md:eval\_args(\[`sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2))`\], \[-4.396412123242044e-09\])

### md:eval(`sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2))`, ?B13)

- md:eval(`sub(add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2)), pow(decimal(15062650138, 9), 2))`, -4.396412123242044e-09)

### md:eval\_args(\[`add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2))`, `pow(decimal(15062650138, 9), 2)`\], ?C13)

- md:eval\_args(\[`add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2))`, `pow(decimal(15062650138, 9), 2)`\], \[226.883429175395e0, 226.883429179791419044\])

### md:eval(`add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2))`, ?D13)

- md:eval(`add(pow(7.7274066103125465, 2), pow(12.929447639179834, 2))`, 226.883429175395e0)

### md:eval\_args(\[`pow(7.7274066103125465, 2)`, `pow(12.929447639179834, 2)`\], ?E13)

- md:eval\_args(\[`pow(7.7274066103125465, 2)`, `pow(12.929447639179834, 2)`\], \[59.71281292110204e0, 167.17061625429298e0\])

### md:eval(`pow(7.7274066103125465, 2)`, ?F13)

- md:eval(`pow(7.7274066103125465, 2)`, 59.71281292110204e0)

### md:eval\_args(\[7.7274066103125465e0, 2\], ?G13)

- md:eval\_args(\[7.7274066103125465e0, 2\], \[7.7274066103125465e0, 2\])

### md:apply(pow, \[7.7274066103125465e0, 2\], ?H13)

- md:apply(pow, \[7.7274066103125465e0, 2\], 59.71281292110204e0)

### md:floats(\[7.7274066103125465e0, 2\], \[?I13, ?J13\])

- md:floats(\[7.7274066103125465e0, 2\], \[7.7274066103125465e0, 2.0e0\])

### md:eval(`pow(12.929447639179834, 2)`, ?K13)

- md:eval(`pow(12.929447639179834, 2)`, 167.17061625429298e0)

### md:eval\_args(\[12.929447639179834e0, 2\], ?L13)

- md:eval\_args(\[12.929447639179834e0, 2\], \[12.929447639179834e0, 2\])

### md:apply(pow, \[12.929447639179834e0, 2\], ?M13)

- md:apply(pow, \[12.929447639179834e0, 2\], 167.17061625429298e0)

### md:floats(\[12.929447639179834e0, 2\], \[?N13, ?O13\])

- md:floats(\[12.929447639179834e0, 2\], \[12.929447639179834e0, 2.0e0\])

### md:apply(add, \[59.71281292110204e0, 167.17061625429298e0\], ?P13)

- md:apply(add, \[59.71281292110204e0, 167.17061625429298e0\], 226.883429175395e0)

### md:floats(\[59.71281292110204e0, 167.17061625429298e0\], \[?Q13, ?R13\])

- md:floats(\[59.71281292110204e0, 167.17061625429298e0\], \[59.71281292110204e0, 167.17061625429298e0\])

### md:floats(\[167.17061625429298e0\], \[?S13\])

- md:floats(\[167.17061625429298e0\], \[167.17061625429298e0\])

### md:eval(`pow(decimal(15062650138, 9), 2)`, ?T13)

- md:eval(`pow(decimal(15062650138, 9), 2)`, 226.883429179791419044)

### md:eval\_args(\[15.062650138, 2\], ?U13)

- md:eval\_args(\[15.062650138, 2\], \[15.062650138, 2\])

### md:apply(pow, \[15.062650138, 2\], ?V13)

- md:apply(pow, \[15.062650138, 2\], 226.883429179791419044)

### md:calculate(pow, \[15.062650138, 2\], ?W13)

- md:calculate(pow, \[15.062650138, 2\], 226.883429179791419044)

### md:shortest(226883429179791419044, 18, ?X13)

- md:shortest(226883429179791419044, 18, 226.883429179791419044)

### md:apply(sub, \[226.883429175395e0, 226.883429179791419044\], ?Y13)

- md:apply(sub, \[226.883429175395e0, 226.883429179791419044\], -4.396412123242044e-09)

### md:floats(\[226.883429175395e0, 226.883429179791419044\], \[?Z13, ?A14\])

- md:floats(\[226.883429175395e0, 226.883429179791419044\], \[226.883429175395e0, 226.88342917979142e0\])

### md:floats(\[226.883429179791419044\], \[?B14\])

- md:floats(\[226.883429179791419044\], \[226.88342917979142e0\])

### md:float(226.883429179791419044, ?C14)

- md:float(226.883429179791419044, 226.88342917979142e0)

### md:srl\_float\_value(226.883429179791419044, ?D14)

- md:srl\_float\_value(226.883429179791419044, 226.88342917979142e0)

### md:srl\_float\_operand(226.883429179791419044)

No.

### md:srl\_decimal\_lexical(226.883429179791419044, ?E14)

- md:srl\_decimal\_lexical(226.883429179791419044, "226.883429179791419044")

### md:srl\_decimal\_normal(226.883429179791419044, `decimal(F14, G14)`)

- md:srl\_decimal\_normal(226.883429179791419044, 226.883429179791419044)

### md:srl\_decimal\_normal\_(226883429179791419044, 18, ?H14, ?I14)

- md:srl\_decimal\_normal\_(226883429179791419044, 18, 226883429179791419044, 18)

### md:srl\_point("226883429179791419044", 21, 3, ?J14)

- md:srl\_point("226883429179791419044", 21, 3, "226.883429179791419044")

### md:srl\_decimal\_prefix(226883429179791419044, ?K14)

- md:srl\_decimal\_prefix(226883429179791419044, "")

### md:apply(abs, \[-4.396412123242044e-09\], ?L14)

- md:apply(abs, \[-4.396412123242044e-09\], 4.396412123242044e-09)

### md:order(4.396412123242044e-09, 0.00000001, ?M14)

- md:order(4.396412123242044e-09, 0.00000001, "\<")

### md:floats(\[4.396412123242044e-09, 0.00000001\], \[?N14, ?O14\])

- md:floats(\[4.396412123242044e-09, 0.00000001\], \[4.396412123242044e-09, 1e-08\])

### md:srl\_compare(4.396412123242044e-09, 1e-08, ?P14)

- md:srl\_compare(4.396412123242044e-09, 1e-08, "\<")

### md:is(?R6, md:native(`mul(5, sin(radians(90)))`, \[5, 90\]))

- md:is(5.0e0, md:native(`mul(5, sin(radians(90)))`, \[5, 90\]))

### md:eval(md:native(`mul(5, sin(radians(90)))`, \[5, 90\]), ?Q14)

- md:eval(md:native(`mul(5, sin(radians(90)))`, \[5, 90\]), 5.0e0)

### md:all\_native(\[5, 90\])

Yes.

### md:is(?T6, md:native(`sub(12, mul(5, cos(radians(90))))`, \[12, 5, 90\]))

- md:is(12.0e0, md:native(`sub(12, mul(5, cos(radians(90))))`, \[12, 5, 90\]))

### md:eval(md:native(`sub(12, mul(5, cos(radians(90))))`, \[12, 5, 90\]), ?R14)

- md:eval(md:native(`sub(12, mul(5, cos(radians(90))))`, \[12, 5, 90\]), 12.0e0)

### md:all\_native(\[12, 5, 90\])

Yes.

### md:number(13)

Yes.

### md:compare(lt, md:native(`abs(sub(add(pow(5.0, 2), pow(12.0, 2)), pow(13, 2)))`, \[5.0e0, 12.0e0, 13\]), 0.00000001)

Yes.

### md:eval(md:native(`abs(sub(add(pow(5.0, 2), pow(12.0, 2)), pow(13, 2)))`, \[5.0e0, 12.0e0, 13\]), ?S14)

- md:eval(md:native(`abs(sub(add(pow(5.0, 2), pow(12.0, 2)), pow(13, 2)))`, \[5.0e0, 12.0e0, 13\]), 0.0e0)

### md:all\_native(\[5.0e0, 12.0e0, 13\])

Yes.

### md:all\_native(\[13\])

Yes.

### check 1 fails(?T14, ?U14)

No answers.

### check 1 holds(t1, 5)

Yes.

### check 1 holds(t2, 6.244997998)

Yes.

### check 1 holds(t3, 5.567764363)

Yes.

### check 1 holds(t4, 1.614835953)

Yes.

### check 1 holds(t5, 15.062650138)

Yes.

### check 1 holds(t6, 13)

Yes.

### side(t1, 5)

Yes.

### side(t6, 13)

Yes.
