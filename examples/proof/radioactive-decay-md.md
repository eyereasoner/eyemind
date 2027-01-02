# Proof in Logic Markdown

## Answers

### halvings(?sample, ?times)

- halvings(demo, 2)

### left(?sample, ?activity)

- left(demo, 20)

### lost(?sample, ?activity)

- lost(demo, 60)

## Check results

### left(?sample, ?activity)

- [x] left(demo, 20)

### lost(?sample, ?activity)

- [x] lost(demo, 60)

## Steps

### question 1(demo, 2)

Clause 5, line 33:

?sample = demo, ?times = 2

- halvings(demo, 2)

### halvings(demo, 2)

Clause 2, line 14:

?sample = demo, ?start = 80, ?half = 8, ?hours = 16, ?times = 2

- sample(demo, 80, 8, 16)
- ?hours must be a number
- ?half must be a number
- 2 = 16 / 8

### question 2(demo, 20)

Clause 7, line 34:

?sample = demo, ?activity = 20

- left(demo, 20)

### left(demo, 20)

Clause 3, line 19:

?sample = demo, ?start = 80, ?half = 8, ?hours = 16, ?times = 2, ?activity = 20

- sample(demo, 80, 8, 16)
- halvings(demo, 2)
- ?start must be a number
- ?times must be a number
- 20 = 80 \* 0.5 ^ 2

### question 3(demo, 60)

Clause 9, line 35:

?sample = demo, ?activity = 60

- lost(demo, 60)

### lost(demo, 60)

Clause 4, line 25:

?sample = demo, ?start = 80, ?half = 8, ?hours = 16, ?now = 20, ?activity = 60

- sample(demo, 80, 8, 16)
- left(demo, 20)
- ?start must be a number
- ?now must be a number
- 60 = 80 - 20

### check 1 holds(demo, 20)

Clause 11, line 41:

?sample = demo, ?activity = 20, ?start = 80, ?half = 8, ?hours = 16

- left(demo, 20)
- sample(demo, 80, 8, 16)
- ?half must be a number
- ?start must be a number
- ?activity must be a number
- ?hours must be a number
- abs(8 \* ln(80 / 20) / ln(2) - 16) \< 0.000001

### check 2 holds(demo, 60)

Clause 15, line 46:

?sample = demo, ?activity = 60, ?start = 80, ?half = 8, ?hours = 16

- lost(demo, 60)
- sample(demo, 80, 8, 16)
- ?activity must be a number or a date
- 60 \>= 0
- ?activity must be a number or a date
- ?start must be a number or a date
- 60 \< 80

## Derived facts

### question 1(?A, ?B)

- question 1(demo, 2)

### halvings(?A, ?B)

- halvings(demo, 2)

### question 2(?A, ?B)

- question 2(demo, 20)

### left(?A, ?B)

- left(demo, 20)

### question 3(?A, ?B)

- question 3(demo, 60)

### lost(?A, ?B)

- lost(demo, 60)

### check 1 holds(?A, ?B)

- check 1 holds(demo, 20)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(demo, 60)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(demo, 2)

### halvings(?C, ?D)

- halvings(demo, 2)

### md:number(16)

Yes.

### md:number(8)

Yes.

### md:is(?E, `div(16, 8)`)

- md:is(2, `div(16, 8)`)

### md:eval(`div(16, 8)`, ?F)

- md:eval(`div(16, 8)`, 2)

### md:eval\_args(\[16, 8\], ?G)

- md:eval\_args(\[16, 8\], \[16, 8\])

### md:apply(div, \[16, 8\], ?H)

- md:apply(div, \[16, 8\], 2)

### md:calculate(div, \[16, 8\], ?I)

- md:calculate(div, \[16, 8\], 2)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(8, 0)`, `decimal(J, K)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(8, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?L)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?M, ?N)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?O, ?P)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?Q, ?R)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?S, ?T)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?U)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?V)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?W)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(16, 8, 2, ?X)

- md:srl\_decimal\_quotient\_sign(16, 8, 2, 2)

### md:srl\_float\_operand(`decimal(16, 0)`)

No.

### md:shortest(2, 0, ?Y)

- md:shortest(2, 0, 2)

### question 2(?Z, ?A1)

- question 2(demo, 20)

### left(?B1, ?C1)

- left(demo, 20)

### halvings(demo, ?D1)

- halvings(demo, 2)

### md:number(80)

Yes.

### md:number(2)

Yes.

### md:is(?E1, `mul(80, pow(decimal(5, 1), 2))`)

- md:is(20, `mul(80, pow(decimal(5, 1), 2))`)

### md:eval(`mul(80, pow(decimal(5, 1), 2))`, ?F1)

- md:eval(`mul(80, pow(decimal(5, 1), 2))`, 20)

### md:eval\_args(\[80, `pow(decimal(5, 1), 2)`\], ?G1)

- md:eval\_args(\[80, `pow(decimal(5, 1), 2)`\], \[80, 0.25\])

### md:eval(`pow(decimal(5, 1), 2)`, ?H1)

- md:eval(`pow(decimal(5, 1), 2)`, 0.25)

### md:eval\_args(\[0.5, 2\], ?I1)

- md:eval\_args(\[0.5, 2\], \[0.5, 2\])

### md:apply(pow, \[0.5, 2\], ?J1)

- md:apply(pow, \[0.5, 2\], 0.25)

### md:calculate(pow, \[0.5, 2\], ?K1)

- md:calculate(pow, \[0.5, 2\], 0.25)

### md:shortest(25, 2, ?L1)

- md:shortest(25, 2, 0.25)

### md:apply(mul, \[80, 0.25\], ?M1)

- md:apply(mul, \[80, 0.25\], 20)

### md:calculate(mul, \[80, 0.25\], ?N1)

- md:calculate(mul, \[80, 0.25\], 20)

### md:shortest(2000, 2, ?O1)

- md:shortest(2000, 2, 20)

### md:shortest(200, 1, ?P1)

- md:shortest(200, 1, 20)

### md:shortest(20, 0, ?Q1)

- md:shortest(20, 0, 20)

### question 3(?R1, ?S1)

- question 3(demo, 60)

### lost(?T1, ?U1)

- lost(demo, 60)

### left(demo, ?V1)

- left(demo, 20)

### md:number(20)

Yes.

### md:is(?W1, md:native(`sub(80, 20)`, \[80, 20\]))

- md:is(60, md:native(`sub(80, 20)`, \[80, 20\]))

### md:eval(md:native(`sub(80, 20)`, \[80, 20\]), ?X1)

- md:eval(md:native(`sub(80, 20)`, \[80, 20\]), 60)

### md:all\_native(\[80, 20\])

Yes.

### md:all\_native("\[\]")

Yes.

### check 1 holds(?Y1, ?Z1)

- check 1 holds(demo, 20)

### md:compare(lt, `abs(sub(div(mul(8, log(div(80, 20))), log(2)), 16))`, 0.000001)

Yes.

### md:eval(`abs(sub(div(mul(8, log(div(80, 20))), log(2)), 16))`, ?A2)

- md:eval(`abs(sub(div(mul(8, log(div(80, 20))), log(2)), 16))`, 0.0e0)

### md:eval\_args(\[`sub(div(mul(8, log(div(80, 20))), log(2)), 16)`\], ?B2)

- md:eval\_args(\[`sub(div(mul(8, log(div(80, 20))), log(2)), 16)`\], \[0.0e0\])

### md:eval(`sub(div(mul(8, log(div(80, 20))), log(2)), 16)`, ?C2)

- md:eval(`sub(div(mul(8, log(div(80, 20))), log(2)), 16)`, 0.0e0)

### md:eval\_args(\[`div(mul(8, log(div(80, 20))), log(2))`, 16\], ?D2)

- md:eval\_args(\[`div(mul(8, log(div(80, 20))), log(2))`, 16\], \[16.0e0, 16\])

### md:eval(`div(mul(8, log(div(80, 20))), log(2))`, ?E2)

- md:eval(`div(mul(8, log(div(80, 20))), log(2))`, 16.0e0)

### md:eval\_args(\[`mul(8, log(div(80, 20)))`, `log(2)`\], ?F2)

- md:eval\_args(\[`mul(8, log(div(80, 20)))`, `log(2)`\], \[11.090354888959125e0, 0.6931471805599453e0\])

### md:eval(`mul(8, log(div(80, 20)))`, ?G2)

- md:eval(`mul(8, log(div(80, 20)))`, 11.090354888959125e0)

### md:eval\_args(\[8, `log(div(80, 20))`\], ?H2)

- md:eval\_args(\[8, `log(div(80, 20))`\], \[8, 1.3862943611198906e0\])

### md:eval(`log(div(80, 20))`, ?I2)

- md:eval(`log(div(80, 20))`, 1.3862943611198906e0)

### md:eval\_args(\[`div(80, 20)`\], ?J2)

- md:eval\_args(\[`div(80, 20)`\], \[4\])

### md:eval(`div(80, 20)`, ?K2)

- md:eval(`div(80, 20)`, 4)

### md:eval\_args(\[80, 20\], ?L2)

- md:eval\_args(\[80, 20\], \[80, 20\])

### md:apply(div, \[80, 20\], ?M2)

- md:apply(div, \[80, 20\], 4)

### md:calculate(div, \[80, 20\], ?N2)

- md:calculate(div, \[80, 20\], 4)

### md:srl\_calculate(div, `decimal(80, 0)`, `decimal(20, 0)`, `decimal(O2, P2)`)

- md:srl\_calculate(div, `decimal(80, 0)`, `decimal(20, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?Q2)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?R2)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?S2)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?T2)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(80, 20, 4, ?U2)

- md:srl\_decimal\_quotient\_sign(80, 20, 4, 4)

### md:srl\_float\_operand(`decimal(80, 0)`)

No.

### md:shortest(4, 0, ?V2)

- md:shortest(4, 0, 4)

### md:apply(log, \[4\], ?W2)

- md:apply(log, \[4\], 1.3862943611198906e0)

### md:floats(\[4\], \[?X2\])

- md:floats(\[4\], \[4.0e0\])

### md:float(4, ?Y2)

- md:float(4, 4.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(mul, \[8, 1.3862943611198906e0\], ?Z2)

- md:apply(mul, \[8, 1.3862943611198906e0\], 11.090354888959125e0)

### md:floats(\[8, 1.3862943611198906e0\], \[?A3, ?B3\])

- md:floats(\[8, 1.3862943611198906e0\], \[8.0e0, 1.3862943611198906e0\])

### md:float(8, ?C3)

- md:float(8, 8.0e0)

### md:floats(\[1.3862943611198906e0\], \[?D3\])

- md:floats(\[1.3862943611198906e0\], \[1.3862943611198906e0\])

### md:eval(`log(2)`, ?E3)

- md:eval(`log(2)`, 0.6931471805599453e0)

### md:eval\_args(\[2\], ?F3)

- md:eval\_args(\[2\], \[2\])

### md:apply(log, \[2\], ?G3)

- md:apply(log, \[2\], 0.6931471805599453e0)

### md:floats(\[2\], \[?H3\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?I3)

- md:float(2, 2.0e0)

### md:apply(div, \[11.090354888959125e0, 0.6931471805599453e0\], ?J3)

- md:apply(div, \[11.090354888959125e0, 0.6931471805599453e0\], 16.0e0)

### md:floats(\[11.090354888959125e0, 0.6931471805599453e0\], \[?K3, ?L3\])

- md:floats(\[11.090354888959125e0, 0.6931471805599453e0\], \[11.090354888959125e0, 0.6931471805599453e0\])

### md:floats(\[0.6931471805599453e0\], \[?M3\])

- md:floats(\[0.6931471805599453e0\], \[0.6931471805599453e0\])

### md:apply(sub, \[16.0e0, 16\], ?N3)

- md:apply(sub, \[16.0e0, 16\], 0.0e0)

### md:floats(\[16.0e0, 16\], \[?O3, ?P3\])

- md:floats(\[16.0e0, 16\], \[16.0e0, 16.0e0\])

### md:floats(\[16\], \[?Q3\])

- md:floats(\[16\], \[16.0e0\])

### md:float(16, ?R3)

- md:float(16, 16.0e0)

### md:apply(abs, \[0.0e0\], ?S3)

- md:apply(abs, \[0.0e0\], 0.0e0)

### md:order(0.0e0, 0.000001, ?T3)

- md:order(0.0e0, 0.000001, "\<")

### md:floats(\[0.0e0, 0.000001\], \[?U3, ?V3\])

- md:floats(\[0.0e0, 0.000001\], \[0.0e0, 1e-06\])

### md:floats(\[0.000001\], \[?W3\])

- md:floats(\[0.000001\], \[1e-06\])

### md:float(0.000001, ?X3)

- md:float(0.000001, 1e-06)

### md:srl\_float\_value(0.000001, ?Y3)

- md:srl\_float\_value(0.000001, 1e-06)

### md:srl\_float\_operand(0.000001)

No.

### md:srl\_decimal\_lexical(0.000001, ?Z3)

- md:srl\_decimal\_lexical(0.000001, "0.000001")

### md:srl\_decimal\_normal(0.000001, `decimal(A4, B4)`)

- md:srl\_decimal\_normal(0.000001, 0.000001)

### md:srl\_decimal\_normal\_(1, 6, ?C4, ?D4)

- md:srl\_decimal\_normal\_(1, 6, 1, 6)

### md:srl\_point("1", 1, -5, ?E4)

- md:srl\_point("1", 1, -5, "0.000001")

### md:srl\_zeros(5, ?F4)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?G4)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?H4)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?I4)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?J4)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?K4)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?L4)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(0.0e0, 1e-06, ?M4)

- md:srl\_compare(0.0e0, 1e-06, "\<")

### check 1 fails(?N4, ?O4)

No answers.

### check 1 holds(demo, 20)

Yes.

### check 2 holds(?P4, ?Q4)

- check 2 holds(demo, 60)

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(ge, 60, 0)

Yes.

### md:order(60, 0, ?R4)

- md:order(60, 0, "\>")

### md:srl\_compare(60, 0, ?S4)

- md:srl\_compare(60, 0, "\>")

### md:ordered(80)

Yes.

### md:compare(lt, 60, 80)

Yes.

### md:order(60, 80, ?T4)

- md:order(60, 80, "\<")

### md:srl\_compare(60, 80, ?U4)

- md:srl\_compare(60, 80, "\<")

### check 2 fails(?V4, ?W4)

No answers.

### check 2 holds(demo, 60)

Yes.

### halvings(demo, 2)

Yes.

### left(demo, 20)

Yes.

### lost(demo, 60)

Yes.
