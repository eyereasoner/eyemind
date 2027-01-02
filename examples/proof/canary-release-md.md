# Proof in Logic Markdown

## Answers

### rate(?release, ?rate)

- rate(canary42, 0.015)

### fast(?release)

- fast(canary42)

### rollback(?release, ?reason)

- rollback(canary42, too many errors)

## Check results

### rollback(?release, ?reason)

- [x] rollback(canary42, too many errors)

### rate(?release, ?rate)

- [x] rate(canary42, 0.015)

## Steps

### question 1(canary42, 0.015)

Clause 10, line 44:

?release = canary42, ?rate = 0.015

- rate(canary42, 0.015)

### rate(canary42, 0.015)

Clause 6, line 19:

?release = canary42, ?errors = 75, ?requests = 5000, ?rate = 0.015

- errors(canary42, 75)
- requests(canary42, 5000)
- ?errors must be a number
- ?requests must be a number
- 0.015 = 75 / 5000

### question 2(canary42)

Clause 12, line 45:

?release = canary42

- fast(canary42)

### fast(canary42)

Clause 7, line 25:

?release = canary42, ?milliseconds = 180, ?limit = 200

- latency(canary42, 180)
- slowest(200)
- ?milliseconds must be a number or a date
- ?limit must be a number or a date
- 180 \< 200

### question 3(canary42, too many errors)

Clause 14, line 46:

?release = canary42, ?reason = too many errors

- rollback(canary42, too many errors)

### rollback(canary42, too many errors)

Clause 8, line 31:

?release = canary42, ?rate = 0.015, ?limit = 0.01

- rate(canary42, 0.015)
- budget(0.01)
- ?rate must be a number or a date
- ?limit must be a number or a date
- 0.015 \> 0.01

### check 1 holds(canary42, too many errors)

Clause 16, line 52:

?release = canary42, ?reason = too many errors, ?requests = 5000, ?errors = 75

- rollback(canary42, too many errors)
- requests(canary42, 5000)
- errors(canary42, 75)
- ?errors must be a number
- ?requests must be a number
- 75 \> 5000 / 100

### check 2 holds(canary42, 0.015)

Clause 20, line 58:

?release = canary42, ?rate = 0.015, ?requests = 5000, ?errors = 75

- rate(canary42, 0.015)
- requests(canary42, 5000)
- errors(canary42, 75)
- ?requests must be a number
- ?rate must be a number
- ?errors must be a number
- 5000 \* 0.015 = 75

## Derived facts

### question 1(?A, ?B)

- question 1(canary42, 0.015)

### rate(?A, ?B)

- rate(canary42, 0.015)

### question 2(?A)

- question 2(canary42)

### fast(?A)

- fast(canary42)

### question 3(?A, ?B)

- question 3(canary42, too many errors)

### rollback(?A, ?B)

- rollback(canary42, too many errors)

### check 1 holds(?A, ?B)

- check 1 holds(canary42, too many errors)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(canary42, 0.015)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(canary42, 0.015)

### rate(?C, ?D)

- rate(canary42, 0.015)

### md:number(75)

Yes.

### md:number(5000)

Yes.

### md:is(?E, `div(75, 5000)`)

- md:is(0.015, `div(75, 5000)`)

### md:eval(`div(75, 5000)`, ?F)

- md:eval(`div(75, 5000)`, 0.015)

### md:eval\_args(\[75, 5000\], ?G)

- md:eval\_args(\[75, 5000\], \[75, 5000\])

### md:apply(div, \[75, 5000\], ?H)

- md:apply(div, \[75, 5000\], 0.015)

### md:calculate(div, \[75, 5000\], ?I)

- md:calculate(div, \[75, 5000\], 0.015)

### md:srl\_calculate(div, `decimal(75, 0)`, `decimal(5000, 0)`, `decimal(J, K)`)

- md:srl\_calculate(div, `decimal(75, 0)`, `decimal(5000, 0)`, 0.015)

### md:srl\_decimal\_places(200, 3, ?L)

- md:srl\_decimal\_places(200, 3, 3)

### md:srl\_decimal\_factors(200, 2, 0, ?M, ?N)

- md:srl\_decimal\_factors(200, 2, 0, 25, 3)

### md:srl\_decimal\_factors\_(200, 2, 0, ?O, ?P)

- md:srl\_decimal\_factors\_(200, 2, 0, 25, 3)

### md:srl\_decimal\_factors\_(100, 2, 1, ?Q, ?R)

- md:srl\_decimal\_factors\_(100, 2, 1, 25, 3)

### md:srl\_decimal\_factors\_(50, 2, 2, ?S, ?T)

- md:srl\_decimal\_factors\_(50, 2, 2, 25, 3)

### md:srl\_decimal\_factors\_(25, 2, 3, ?U, ?V)

- md:srl\_decimal\_factors\_(25, 2, 3, 25, 3)

### md:srl\_decimal\_factors(25, 5, 0, ?W, ?X)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?Y, ?Z)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?A1, ?B1)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?C1, ?D1)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 3, 200, 3, 2, ?E1)

- md:srl\_decimal\_precision(1, 3, 200, 3, 2, 3)

### md:srl\_decimal\_round(15, 0, 200, ?F1)

- md:srl\_decimal\_round(15, 0, 200, 15)

### md:srl\_decimal\_round\_(-200, 15, ?G1)

- md:srl\_decimal\_round\_(-200, 15, 15)

### md:srl\_decimal\_quotient\_sign(75, 5000, 15, ?H1)

- md:srl\_decimal\_quotient\_sign(75, 5000, 15, 15)

### md:srl\_float\_operand(`decimal(75, 0)`)

No.

### md:shortest(15, 3, ?I1)

- md:shortest(15, 3, 0.015)

### question 2(?J1)

- question 2(canary42)

### fast(?K1)

- fast(canary42)

### md:ordered(180)

Yes.

### md:number(180)

Yes.

### md:ordered(200)

Yes.

### md:number(200)

Yes.

### md:compare(lt, 180, 200)

Yes.

### md:order(180, 200, ?L1)

- md:order(180, 200, "\<")

### md:srl\_compare(180, 200, ?M1)

- md:srl\_compare(180, 200, "\<")

### question 3(?N1, ?O1)

- question 3(canary42, too many errors)

### rollback(?P1, ?Q1)

- rollback(canary42, too many errors)

### md:ordered(0.015)

Yes.

### md:number(0.015)

Yes.

### md:ordered(0.01)

Yes.

### md:number(0.01)

Yes.

### md:compare(gt, 0.015, 0.01)

Yes.

### md:order(0.015, 0.01, ?R1)

- md:order(0.015, 0.01, "\>")

### md:srl\_compare(15, 10, ?S1)

- md:srl\_compare(15, 10, "\>")

### fast(canary42)

Yes.

### check 1 holds(?T1, ?U1)

- check 1 holds(canary42, too many errors)

### md:compare(gt, 75, `div(5000, 100)`)

Yes.

### md:eval(`div(5000, 100)`, ?V1)

- md:eval(`div(5000, 100)`, 50)

### md:eval\_args(\[5000, 100\], ?W1)

- md:eval\_args(\[5000, 100\], \[5000, 100\])

### md:apply(div, \[5000, 100\], ?X1)

- md:apply(div, \[5000, 100\], 50)

### md:calculate(div, \[5000, 100\], ?Y1)

- md:calculate(div, \[5000, 100\], 50)

### md:srl\_calculate(div, `decimal(5000, 0)`, `decimal(100, 0)`, `decimal(Z1, A2)`)

- md:srl\_calculate(div, `decimal(5000, 0)`, `decimal(100, 0)`, `decimal(50, 0)`)

### md:srl\_decimal\_places(1, 50, ?B2)

- md:srl\_decimal\_places(1, 50, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?C2, ?D2)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?E2, ?F2)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?G2, ?H2)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?I2, ?J2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 50, 1, 0, 0, ?K2)

- md:srl\_decimal\_precision(1, 50, 1, 0, 0, 0)

### md:srl\_decimal\_round(50, 0, 1, ?L2)

- md:srl\_decimal\_round(50, 0, 1, 50)

### md:srl\_decimal\_round\_(-1, 50, ?M2)

- md:srl\_decimal\_round\_(-1, 50, 50)

### md:srl\_decimal\_quotient\_sign(5000, 100, 50, ?N2)

- md:srl\_decimal\_quotient\_sign(5000, 100, 50, 50)

### md:srl\_float\_operand(`decimal(5000, 0)`)

No.

### md:shortest(50, 0, ?O2)

- md:shortest(50, 0, 50)

### md:order(75, 50, ?P2)

- md:order(75, 50, "\>")

### md:srl\_compare(75, 50, ?Q2)

- md:srl\_compare(75, 50, "\>")

### check 1 fails(?R2, ?S2)

No answers.

### check 1 holds(canary42, too many errors)

Yes.

### check 2 holds(?T2, ?U2)

- check 2 holds(canary42, 0.015)

### md:compare(eq, md:native(`mul(5000, decimal(15, 3))`, \[5000, 0.015\]), 75)

Yes.

### md:eval(md:native(`mul(5000, decimal(15, 3))`, \[5000, 0.015\]), ?V2)

- md:eval(md:native(`mul(5000, decimal(15, 3))`, \[5000, 0.015\]), 75)

### md:all\_native(\[5000, 0.015\])

No.

### md:eval(`mul(5000, decimal(15, 3))`, ?W2)

- md:eval(`mul(5000, decimal(15, 3))`, 75)

### md:eval\_args(\[5000, 0.015\], ?X2)

- md:eval\_args(\[5000, 0.015\], \[5000, 0.015\])

### md:apply(mul, \[5000, 0.015\], ?Y2)

- md:apply(mul, \[5000, 0.015\], 75)

### md:calculate(mul, \[5000, 0.015\], ?Z2)

- md:calculate(mul, \[5000, 0.015\], 75)

### md:shortest(75000, 3, ?A3)

- md:shortest(75000, 3, 75)

### md:shortest(7500, 2, ?B3)

- md:shortest(7500, 2, 75)

### md:shortest(750, 1, ?C3)

- md:shortest(750, 1, 75)

### md:shortest(75, 0, ?D3)

- md:shortest(75, 0, 75)

### md:order(75, 75, ?E3)

- md:order(75, 75, "=")

### md:srl\_compare(75, 75, ?F3)

- md:srl\_compare(75, 75, "=")

### check 2 fails(?G3, ?H3)

No answers.

### check 2 holds(canary42, 0.015)

Yes.

### rate(canary42, 0.015)

Yes.

### rollback(canary42, too many errors)

Yes.

### rollback(canary42, too slow)

No.
