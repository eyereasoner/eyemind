# Proof in Logic Markdown

## Answers

### command(?part, ?command)

- command(first part, 39.273462)
- command(second part, 26.08)

## Check results

### command("first part", ?command)

- [x] command(first part, 39.273462)

### command("second part", ?command)

- [x] command(second part, 26.08)

## Steps

### question 1(first part, 39.273462)

Clause 16, line 82:

?part = first part, ?command = 39.273462

- command(first part, 39.273462)

### command(first part, 39.273462)

Clause 11, line 47:

?push = 43.82693235899588e0, ?correction = 4.553470372213121e0, ?command = 39.273462

- ahead(43.82693235899588e0, 4.553470372213121e0)
- ?push must be a number
- ?correction must be a number
- 39.273462 = round(1000000 \* (43.82693235899588e0 - 4.553470372213121e0)) / 1000000

### ahead(43.82693235899588e0, 4.553470372213121e0)

Clause 10, line 38:

?level = 2.23606797749979e0, ?d = 35766, ?push = 43.82693235899588e0, ?correction = 4.553470372213121e0

- level(input, 2.23606797749979e0)
- switched(on)
- disturbance(35766)
- ?d must be a number or a date
- 35766 \> 0
- ?level must be a number
- 43.82693235899588e0 = 19.6 \* 2.23606797749979e0
- ?d must be a number
- 4.553470372213121e0 = ln(35766) / ln(10)

### level(input, 2.23606797749979e0)

Clause 8, line 25:

?sensor = input, ?first = 6, ?second = 11, ?level = 2.23606797749979e0

- measured(input, 6, 11)
- ?first must be a number or a date
- ?second must be a number or a date
- 6 \< 11
- ?second must be a number
- ?first must be a number
- 2.23606797749979e0 = sqrt(11 - 6)

### question 1(second part, 26.08)

Clause 16, line 82:

?part = second part, ?command = 26.08

- command(second part, 26.08)

### command(second part, 26.08)

Clause 15, line 74:

?error = 5, ?difference = -2, ?extra = -2.92, ?command = 26.08

- error(5, -2)
- extra(-2.92)
- ?error must be a number
- ?extra must be a number
- 26.08 = 5.8 \* 5 + -2.92

### error(5, -2)

Clause 12, line 54:

?target = 29, ?output = 24, ?seen = 22, ?error = 5, ?difference = -2

- target(29)
- output(24)
- seen(22)
- ?target must be a number
- ?output must be a number
- 5 = 29 - 24
- ?seen must be a number
- -2 = 22 - 24

### extra(-2.92)

Clause 13, line 62:

?error = 5, ?difference = -2, ?extra = -2.92

- error(5, -2)
- 5 \!= 0
- ?error must be a number
- ?difference must be a number
- -2.92 = 7.3 / 5 \* -2

### level(wind, 45)

Clause 9, line 31:

?sensor = wind, ?first = 45, ?second = 39

- measured(wind, 45, 39)
- ?first must be a number or a date
- ?second must be a number or a date
- 45 \>= 39

### check 1 holds(39.273462)

Clause 18, line 88:

?command = 39.273462, ?push = 43.82693235899588e0, ?correction = 4.553470372213121e0, ?d = 35766

- command(first part, 39.273462)
- ahead(43.82693235899588e0, 4.553470372213121e0)
- disturbance(35766)
- ?correction must be a number
- ?d must be a number
- abs(10 ^ 4.553470372213121e0 - 35766) \< 0.001
- ?push must be a number
- abs((43.82693235899588e0 / 19.6) ^ 2 - 5) \< 0.000001
- ?command must be a number
- abs(39.273462 + 4.553470372213121e0 - 43.82693235899588e0) \< 0.00001

### check 2 holds(26.08)

Clause 22, line 96:

?command = 26.08, ?error = 5, ?difference = -2

- command(second part, 26.08)
- error(5, -2)
- ?command must be a number
- ?error must be a number
- ?difference must be a number
- (26.08 \* 5 - 5.8 \* 5 ^ 2 - 7.3 \* -2) \* 5 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(first part, 39.273462)
- question 1(second part, 26.08)

### command(?A, ?B)

- command(first part, 39.273462)
- command(second part, 26.08)

### ahead(?A, ?B)

- ahead(43.82693235899588e0, 4.553470372213121e0)

### error(?A, ?B)

- error(5, -2)

### extra(?A)

- extra(-2.92)

### level(?A, ?B)

- level(input, 2.23606797749979e0)
- level(wind, 45)

### check 1 holds(?A)

- check 1 holds(39.273462)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(26.08)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(first part, 39.273462)
- question 1(second part, 26.08)

### command(?C, ?D)

- command(first part, 39.273462)
- command(second part, 26.08)

### ahead(?E, ?F)

- ahead(43.82693235899588e0, 4.553470372213121e0)

### md:number(43.82693235899588e0)

Yes.

### md:number(4.553470372213121e0)

Yes.

### md:is(?G, `div(struct('md:native', round(mul(1000000, sub(43.82693235899588, 4.553470372213121))), [43.82693235899588, 4.553470372213121]), 1000000)`)

- md:is(39.273462, `div(struct('md:native', round(mul(1000000, sub(43.82693235899588, 4.553470372213121))), [43.82693235899588, 4.553470372213121]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000, sub(43.82693235899588, 4.553470372213121))), [43.82693235899588, 4.553470372213121]), 1000000)`, ?H)

- md:eval(`div(struct('md:native', round(mul(1000000, sub(43.82693235899588, 4.553470372213121))), [43.82693235899588, 4.553470372213121]), 1000000)`, 39.273462)

### md:eval\_args(\[md:native(`round(mul(1000000, sub(43.82693235899588, 4.553470372213121)))`, \[43.82693235899588e0, 4.553470372213121e0\]), 1000000\], ?I)

- md:eval\_args(\[md:native(`round(mul(1000000, sub(43.82693235899588, 4.553470372213121)))`, \[43.82693235899588e0, 4.553470372213121e0\]), 1000000\], \[39273462, 1000000\])

### md:eval(md:native(`round(mul(1000000, sub(43.82693235899588, 4.553470372213121)))`, \[43.82693235899588e0, 4.553470372213121e0\]), ?J)

- md:eval(md:native(`round(mul(1000000, sub(43.82693235899588, 4.553470372213121)))`, \[43.82693235899588e0, 4.553470372213121e0\]), 39273462)

### md:all\_native(\[43.82693235899588e0, 4.553470372213121e0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(div, \[39273462, 1000000\], ?K)

- md:apply(div, \[39273462, 1000000\], 39.273462)

### md:calculate(div, \[39273462, 1000000\], ?L)

- md:calculate(div, \[39273462, 1000000\], 39.273462)

### md:srl\_calculate(div, `decimal(39273462, 0)`, `decimal(1000000, 0)`, `decimal(M, N)`)

- md:srl\_calculate(div, `decimal(39273462, 0)`, `decimal(1000000, 0)`, 39.273462)

### md:srl\_decimal\_places(500000, 19636731, ?O)

- md:srl\_decimal\_places(500000, 19636731, 6)

### md:srl\_decimal\_factors(500000, 2, 0, ?P, ?Q)

- md:srl\_decimal\_factors(500000, 2, 0, 15625, 5)

### md:srl\_decimal\_factors\_(500000, 2, 0, ?R, ?S)

- md:srl\_decimal\_factors\_(500000, 2, 0, 15625, 5)

### md:srl\_decimal\_factors\_(250000, 2, 1, ?T, ?U)

- md:srl\_decimal\_factors\_(250000, 2, 1, 15625, 5)

### md:srl\_decimal\_factors\_(125000, 2, 2, ?V, ?W)

- md:srl\_decimal\_factors\_(125000, 2, 2, 15625, 5)

### md:srl\_decimal\_factors\_(62500, 2, 3, ?X, ?Y)

- md:srl\_decimal\_factors\_(62500, 2, 3, 15625, 5)

### md:srl\_decimal\_factors\_(31250, 2, 4, ?Z, ?A1)

- md:srl\_decimal\_factors\_(31250, 2, 4, 15625, 5)

### md:srl\_decimal\_factors\_(15625, 2, 5, ?B1, ?C1)

- md:srl\_decimal\_factors\_(15625, 2, 5, 15625, 5)

### md:srl\_decimal\_factors(15625, 5, 0, ?D1, ?E1)

- md:srl\_decimal\_factors(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(15625, 5, 0, ?F1, ?G1)

- md:srl\_decimal\_factors\_(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(3125, 5, 1, ?H1, ?I1)

- md:srl\_decimal\_factors\_(3125, 5, 1, 1, 6)

### md:srl\_decimal\_factors\_(625, 5, 2, ?J1, ?K1)

- md:srl\_decimal\_factors\_(625, 5, 2, 1, 6)

### md:srl\_decimal\_factors\_(125, 5, 3, ?L1, ?M1)

- md:srl\_decimal\_factors\_(125, 5, 3, 1, 6)

### md:srl\_decimal\_factors\_(25, 5, 4, ?N1, ?O1)

- md:srl\_decimal\_factors\_(25, 5, 4, 1, 6)

### md:srl\_decimal\_factors\_(5, 5, 5, ?P1, ?Q1)

- md:srl\_decimal\_factors\_(5, 5, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 5, 6, ?R1, ?S1)

- md:srl\_decimal\_factors\_(1, 5, 6, 1, 6)

### md:srl\_decimal\_precision(1, 19636731, 500000, 5, 6, ?T1)

- md:srl\_decimal\_precision(1, 19636731, 500000, 5, 6, 6)

### md:srl\_decimal\_round(39273462, 0, 500000, ?U1)

- md:srl\_decimal\_round(39273462, 0, 500000, 39273462)

### md:srl\_decimal\_round\_(-500000, 39273462, ?V1)

- md:srl\_decimal\_round\_(-500000, 39273462, 39273462)

### md:srl\_decimal\_quotient\_sign(39273462, 1000000, 39273462, ?W1)

- md:srl\_decimal\_quotient\_sign(39273462, 1000000, 39273462, 39273462)

### md:srl\_float\_operand(`decimal(39273462, 0)`)

No.

### md:shortest(39273462, 6, ?X1)

- md:shortest(39273462, 6, 39.273462)

### error(?Y1, ?Z1)

- error(5, -2)

### extra(?A2)

- extra(-2.92)

### md:number(5)

Yes.

### md:number(-2.92)

Yes.

### md:is(?B2, `add(mul(decimal(58, 1), 5), decimal(-292, 2))`)

- md:is(26.08, `add(mul(decimal(58, 1), 5), decimal(-292, 2))`)

### md:eval(`add(mul(decimal(58, 1), 5), decimal(-292, 2))`, ?C2)

- md:eval(`add(mul(decimal(58, 1), 5), decimal(-292, 2))`, 26.08)

### md:eval\_args(\[`mul(decimal(58, 1), 5)`, -2.92\], ?D2)

- md:eval\_args(\[`mul(decimal(58, 1), 5)`, -2.92\], \[29, -2.92\])

### md:eval(`mul(decimal(58, 1), 5)`, ?E2)

- md:eval(`mul(decimal(58, 1), 5)`, 29)

### md:eval\_args(\[5.8, 5\], ?F2)

- md:eval\_args(\[5.8, 5\], \[5.8, 5\])

### md:apply(mul, \[5.8, 5\], ?G2)

- md:apply(mul, \[5.8, 5\], 29)

### md:calculate(mul, \[5.8, 5\], ?H2)

- md:calculate(mul, \[5.8, 5\], 29)

### md:shortest(290, 1, ?I2)

- md:shortest(290, 1, 29)

### md:shortest(29, 0, ?J2)

- md:shortest(29, 0, 29)

### md:apply(add, \[29, -2.92\], ?K2)

- md:apply(add, \[29, -2.92\], 26.08)

### md:calculate(add, \[29, -2.92\], ?L2)

- md:calculate(add, \[29, -2.92\], 26.08)

### md:shortest(2608, 2, ?M2)

- md:shortest(2608, 2, 26.08)

### level(input, ?N2)

- level(input, 2.23606797749979e0)

### md:ordered(35766)

Yes.

### md:number(35766)

Yes.

### md:compare(gt, 35766, 0)

Yes.

### md:order(35766, 0, ?O2)

- md:order(35766, 0, "\>")

### md:srl\_compare(35766, 0, ?P2)

- md:srl\_compare(35766, 0, "\>")

### md:number(2.23606797749979e0)

Yes.

### md:is(?Q2, `mul(decimal(196, 1), 2.23606797749979)`)

- md:is(43.82693235899588e0, `mul(decimal(196, 1), 2.23606797749979)`)

### md:eval(`mul(decimal(196, 1), 2.23606797749979)`, ?R2)

- md:eval(`mul(decimal(196, 1), 2.23606797749979)`, 43.82693235899588e0)

### md:eval\_args(\[19.6, 2.23606797749979e0\], ?S2)

- md:eval\_args(\[19.6, 2.23606797749979e0\], \[19.6, 2.23606797749979e0\])

### md:apply(mul, \[19.6, 2.23606797749979e0\], ?T2)

- md:apply(mul, \[19.6, 2.23606797749979e0\], 43.82693235899588e0)

### md:floats(\[19.6, 2.23606797749979e0\], \[?U2, ?V2\])

- md:floats(\[19.6, 2.23606797749979e0\], \[19.6e0, 2.23606797749979e0\])

### md:float(19.6, ?W2)

- md:float(19.6, 19.6e0)

### md:srl\_float\_value(19.6, ?X2)

- md:srl\_float\_value(19.6, 19.6e0)

### md:srl\_float\_operand(19.6)

No.

### md:srl\_decimal\_lexical(19.6, ?Y2)

- md:srl\_decimal\_lexical(19.6, "19.6")

### md:srl\_decimal\_normal(19.6, `decimal(Z2, A3)`)

- md:srl\_decimal\_normal(19.6, 19.6)

### md:srl\_decimal\_normal\_(196, 1, ?B3, ?C3)

- md:srl\_decimal\_normal\_(196, 1, 196, 1)

### md:srl\_point("196", 3, 2, ?D3)

- md:srl\_point("196", 3, 2, "19.6")

### md:srl\_decimal\_prefix(196, ?E3)

- md:srl\_decimal\_prefix(196, "")

### md:floats(\[2.23606797749979e0\], \[?F3\])

- md:floats(\[2.23606797749979e0\], \[2.23606797749979e0\])

### md:floats("\[\]", "\[\]")

Yes.

### md:is(?G3, `div(log(35766), log(10))`)

- md:is(4.553470372213121e0, `div(log(35766), log(10))`)

### md:eval(`div(log(35766), log(10))`, ?H3)

- md:eval(`div(log(35766), log(10))`, 4.553470372213121e0)

### md:eval\_args(\[`log(35766)`, `log(10)`\], ?I3)

- md:eval\_args(\[`log(35766)`, `log(10)`\], \[10.48475300044798e0, 2.302585092994046e0\])

### md:eval(`log(35766)`, ?J3)

- md:eval(`log(35766)`, 10.48475300044798e0)

### md:eval\_args(\[35766\], ?K3)

- md:eval\_args(\[35766\], \[35766\])

### md:apply(log, \[35766\], ?L3)

- md:apply(log, \[35766\], 10.48475300044798e0)

### md:floats(\[35766\], \[?M3\])

- md:floats(\[35766\], \[35766.0e0\])

### md:float(35766, ?N3)

- md:float(35766, 35766.0e0)

### md:eval(`log(10)`, ?O3)

- md:eval(`log(10)`, 2.302585092994046e0)

### md:eval\_args(\[10\], ?P3)

- md:eval\_args(\[10\], \[10\])

### md:apply(log, \[10\], ?Q3)

- md:apply(log, \[10\], 2.302585092994046e0)

### md:floats(\[10\], \[?R3\])

- md:floats(\[10\], \[10.0e0\])

### md:float(10, ?S3)

- md:float(10, 10.0e0)

### md:apply(div, \[10.48475300044798e0, 2.302585092994046e0\], ?T3)

- md:apply(div, \[10.48475300044798e0, 2.302585092994046e0\], 4.553470372213121e0)

### md:floats(\[10.48475300044798e0, 2.302585092994046e0\], \[?U3, ?V3\])

- md:floats(\[10.48475300044798e0, 2.302585092994046e0\], \[10.48475300044798e0, 2.302585092994046e0\])

### md:floats(\[2.302585092994046e0\], \[?W3\])

- md:floats(\[2.302585092994046e0\], \[2.302585092994046e0\])

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:ordered(11)

Yes.

### md:number(11)

Yes.

### md:compare(lt, 6, 11)

Yes.

### md:order(6, 11, ?X3)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?Y3)

- md:srl\_compare(6, 11, "\<")

### md:is(?Z3, md:native(`sqrt(sub(11, 6))`, \[11, 6\]))

- md:is(2.23606797749979e0, md:native(`sqrt(sub(11, 6))`, \[11, 6\]))

### md:eval(md:native(`sqrt(sub(11, 6))`, \[11, 6\]), ?A4)

- md:eval(md:native(`sqrt(sub(11, 6))`, \[11, 6\]), 2.23606797749979e0)

### md:all\_native(\[11, 6\])

Yes.

### md:ordered(45)

Yes.

### md:number(45)

Yes.

### md:ordered(39)

Yes.

### md:number(39)

Yes.

### md:compare(lt, 45, 39)

No.

### md:order(45, 39, ?B4)

- md:order(45, 39, "\>")

### md:srl\_compare(45, 39, ?C4)

- md:srl\_compare(45, 39, "\>")

### md:compare(ge, 6, 11)

No.

### md:compare(ge, 45, 39)

Yes.

### md:number(29)

Yes.

### md:number(24)

Yes.

### md:is(?D4, md:native(`sub(29, 24)`, \[29, 24\]))

- md:is(5, md:native(`sub(29, 24)`, \[29, 24\]))

### md:eval(md:native(`sub(29, 24)`, \[29, 24\]), ?E4)

- md:eval(md:native(`sub(29, 24)`, \[29, 24\]), 5)

### md:all\_native(\[29, 24\])

Yes.

### md:number(22)

Yes.

### md:is(?F4, md:native(`sub(22, 24)`, \[22, 24\]))

- md:is(-2, md:native(`sub(22, 24)`, \[22, 24\]))

### md:eval(md:native(`sub(22, 24)`, \[22, 24\]), ?G4)

- md:eval(md:native(`sub(22, 24)`, \[22, 24\]), -2)

### md:all\_native(\[22, 24\])

Yes.

### md:number(-2)

Yes.

### md:is(?H4, `mul(div(decimal(73, 1), 5), -2)`)

- md:is(-2.92, `mul(div(decimal(73, 1), 5), -2)`)

### md:eval(`mul(div(decimal(73, 1), 5), -2)`, ?I4)

- md:eval(`mul(div(decimal(73, 1), 5), -2)`, -2.92)

### md:eval\_args(\[`div(decimal(73, 1), 5)`, -2\], ?J4)

- md:eval\_args(\[`div(decimal(73, 1), 5)`, -2\], \[1.46, -2\])

### md:eval(`div(decimal(73, 1), 5)`, ?K4)

- md:eval(`div(decimal(73, 1), 5)`, 1.46)

### md:eval\_args(\[7.3, 5\], ?L4)

- md:eval\_args(\[7.3, 5\], \[7.3, 5\])

### md:apply(div, \[7.3, 5\], ?M4)

- md:apply(div, \[7.3, 5\], 1.46)

### md:calculate(div, \[7.3, 5\], ?N4)

- md:calculate(div, \[7.3, 5\], 1.46)

### md:srl\_calculate(div, 7.3, `decimal(5, 0)`, `decimal(O4, P4)`)

- md:srl\_calculate(div, 7.3, `decimal(5, 0)`, 1.46)

### md:srl\_decimal\_places(50, 73, ?Q4)

- md:srl\_decimal\_places(50, 73, 2)

### md:srl\_decimal\_factors(50, 2, 0, ?R4, ?S4)

- md:srl\_decimal\_factors(50, 2, 0, 25, 1)

### md:srl\_decimal\_factors\_(50, 2, 0, ?T4, ?U4)

- md:srl\_decimal\_factors\_(50, 2, 0, 25, 1)

### md:srl\_decimal\_factors\_(25, 2, 1, ?V4, ?W4)

- md:srl\_decimal\_factors\_(25, 2, 1, 25, 1)

### md:srl\_decimal\_factors(25, 5, 0, ?X4, ?Y4)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?Z4, ?A5)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?B5, ?C5)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?D5, ?E5)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 73, 50, 1, 2, ?F5)

- md:srl\_decimal\_precision(1, 73, 50, 1, 2, 2)

### md:srl\_decimal\_round(146, 0, 50, ?G5)

- md:srl\_decimal\_round(146, 0, 50, 146)

### md:srl\_decimal\_round\_(-50, 146, ?H5)

- md:srl\_decimal\_round\_(-50, 146, 146)

### md:srl\_decimal\_quotient\_sign(73, 50, 146, ?I5)

- md:srl\_decimal\_quotient\_sign(73, 50, 146, 146)

### md:srl\_float\_operand(7.3)

No.

### md:shortest(146, 2, ?J5)

- md:shortest(146, 2, 1.46)

### md:apply(mul, \[1.46, -2\], ?K5)

- md:apply(mul, \[1.46, -2\], -2.92)

### md:calculate(mul, \[1.46, -2\], ?L5)

- md:calculate(mul, \[1.46, -2\], -2.92)

### md:shortest(-292, 2, ?M5)

- md:shortest(-292, 2, -2.92)

### error(0, ?N5)

No answers.

### check 1 holds(?O5)

- check 1 holds(39.273462)

### command(first part, ?P5)

- command(first part, 39.273462)

### md:compare(lt, `abs(sub(pow(10, 4.553470372213121), 35766))`, 0.001)

Yes.

### md:eval(`abs(sub(pow(10, 4.553470372213121), 35766))`, ?Q5)

- md:eval(`abs(sub(pow(10, 4.553470372213121), 35766))`, 4.3655745685100555e-11)

### md:eval\_args(\[`sub(pow(10, 4.553470372213121), 35766)`\], ?R5)

- md:eval\_args(\[`sub(pow(10, 4.553470372213121), 35766)`\], \[-4.3655745685100555e-11\])

### md:eval(`sub(pow(10, 4.553470372213121), 35766)`, ?S5)

- md:eval(`sub(pow(10, 4.553470372213121), 35766)`, -4.3655745685100555e-11)

### md:eval\_args(\[`pow(10, 4.553470372213121)`, 35766\], ?T5)

- md:eval\_args(\[`pow(10, 4.553470372213121)`, 35766\], \[35765.999999999956e0, 35766\])

### md:eval(`pow(10, 4.553470372213121)`, ?U5)

- md:eval(`pow(10, 4.553470372213121)`, 35765.999999999956e0)

### md:eval\_args(\[10, 4.553470372213121e0\], ?V5)

- md:eval\_args(\[10, 4.553470372213121e0\], \[10, 4.553470372213121e0\])

### md:apply(pow, \[10, 4.553470372213121e0\], ?W5)

- md:apply(pow, \[10, 4.553470372213121e0\], 35765.999999999956e0)

### md:floats(\[10, 4.553470372213121e0\], \[?X5, ?Y5\])

- md:floats(\[10, 4.553470372213121e0\], \[10.0e0, 4.553470372213121e0\])

### md:floats(\[4.553470372213121e0\], \[?Z5\])

- md:floats(\[4.553470372213121e0\], \[4.553470372213121e0\])

### md:apply(sub, \[35765.999999999956e0, 35766\], ?A6)

- md:apply(sub, \[35765.999999999956e0, 35766\], -4.3655745685100555e-11)

### md:floats(\[35765.999999999956e0, 35766\], \[?B6, ?C6\])

- md:floats(\[35765.999999999956e0, 35766\], \[35765.999999999956e0, 35766.0e0\])

### md:apply(abs, \[-4.3655745685100555e-11\], ?D6)

- md:apply(abs, \[-4.3655745685100555e-11\], 4.3655745685100555e-11)

### md:order(4.3655745685100555e-11, 0.001, ?E6)

- md:order(4.3655745685100555e-11, 0.001, "\<")

### md:floats(\[4.3655745685100555e-11, 0.001\], \[?F6, ?G6\])

- md:floats(\[4.3655745685100555e-11, 0.001\], \[4.3655745685100555e-11, 0.001e0\])

### md:floats(\[0.001\], \[?H6\])

- md:floats(\[0.001\], \[0.001e0\])

### md:float(0.001, ?I6)

- md:float(0.001, 0.001e0)

### md:srl\_float\_value(0.001, ?J6)

- md:srl\_float\_value(0.001, 0.001e0)

### md:srl\_float\_operand(0.001)

No.

### md:srl\_decimal\_lexical(0.001, ?K6)

- md:srl\_decimal\_lexical(0.001, "0.001")

### md:srl\_decimal\_normal(0.001, `decimal(L6, M6)`)

- md:srl\_decimal\_normal(0.001, 0.001)

### md:srl\_decimal\_normal\_(1, 3, ?N6, ?O6)

- md:srl\_decimal\_normal\_(1, 3, 1, 3)

### md:srl\_point("1", 1, -2, ?P6)

- md:srl\_point("1", 1, -2, "0.001")

### md:srl\_zeros(2, ?Q6)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?R6)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?S6)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?T6)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(4.3655745685100555e-11, 0.001e0, ?U6)

- md:srl\_compare(4.3655745685100555e-11, 0.001e0, "\<")

### md:compare(lt, `abs(sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5))`, 0.000001)

Yes.

### md:eval(`abs(sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5))`, ?V6)

- md:eval(`abs(sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5))`, 8.881784197001252e-16)

### md:eval\_args(\[`sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5)`\], ?W6)

- md:eval\_args(\[`sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5)`\], \[8.881784197001252e-16\])

### md:eval(`sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5)`, ?X6)

- md:eval(`sub(pow(div(43.82693235899588, decimal(196, 1)), 2), 5)`, 8.881784197001252e-16)

### md:eval\_args(\[`pow(div(43.82693235899588, decimal(196, 1)), 2)`, 5\], ?Y6)

- md:eval\_args(\[`pow(div(43.82693235899588, decimal(196, 1)), 2)`, 5\], \[5.000000000000001e0, 5\])

### md:eval(`pow(div(43.82693235899588, decimal(196, 1)), 2)`, ?Z6)

- md:eval(`pow(div(43.82693235899588, decimal(196, 1)), 2)`, 5.000000000000001e0)

### md:eval\_args(\[`div(43.82693235899588, decimal(196, 1))`, 2\], ?A7)

- md:eval\_args(\[`div(43.82693235899588, decimal(196, 1))`, 2\], \[2.23606797749979e0, 2\])

### md:eval(`div(43.82693235899588, decimal(196, 1))`, ?B7)

- md:eval(`div(43.82693235899588, decimal(196, 1))`, 2.23606797749979e0)

### md:eval\_args(\[43.82693235899588e0, 19.6\], ?C7)

- md:eval\_args(\[43.82693235899588e0, 19.6\], \[43.82693235899588e0, 19.6\])

### md:apply(div, \[43.82693235899588e0, 19.6\], ?D7)

- md:apply(div, \[43.82693235899588e0, 19.6\], 2.23606797749979e0)

### md:floats(\[43.82693235899588e0, 19.6\], \[?E7, ?F7\])

- md:floats(\[43.82693235899588e0, 19.6\], \[43.82693235899588e0, 19.6e0\])

### md:floats(\[19.6\], \[?G7\])

- md:floats(\[19.6\], \[19.6e0\])

### md:apply(pow, \[2.23606797749979e0, 2\], ?H7)

- md:apply(pow, \[2.23606797749979e0, 2\], 5.000000000000001e0)

### md:floats(\[2.23606797749979e0, 2\], \[?I7, ?J7\])

- md:floats(\[2.23606797749979e0, 2\], \[2.23606797749979e0, 2.0e0\])

### md:floats(\[2\], \[?K7\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?L7)

- md:float(2, 2.0e0)

### md:apply(sub, \[5.000000000000001e0, 5\], ?M7)

- md:apply(sub, \[5.000000000000001e0, 5\], 8.881784197001252e-16)

### md:floats(\[5.000000000000001e0, 5\], \[?N7, ?O7\])

- md:floats(\[5.000000000000001e0, 5\], \[5.000000000000001e0, 5.0e0\])

### md:floats(\[5\], \[?P7\])

- md:floats(\[5\], \[5.0e0\])

### md:float(5, ?Q7)

- md:float(5, 5.0e0)

### md:apply(abs, \[8.881784197001252e-16\], ?R7)

- md:apply(abs, \[8.881784197001252e-16\], 8.881784197001252e-16)

### md:order(8.881784197001252e-16, 0.000001, ?S7)

- md:order(8.881784197001252e-16, 0.000001, "\<")

### md:floats(\[8.881784197001252e-16, 0.000001\], \[?T7, ?U7\])

- md:floats(\[8.881784197001252e-16, 0.000001\], \[8.881784197001252e-16, 1e-06\])

### md:floats(\[0.000001\], \[?V7\])

- md:floats(\[0.000001\], \[1e-06\])

### md:float(0.000001, ?W7)

- md:float(0.000001, 1e-06)

### md:srl\_float\_value(0.000001, ?X7)

- md:srl\_float\_value(0.000001, 1e-06)

### md:srl\_float\_operand(0.000001)

No.

### md:srl\_decimal\_lexical(0.000001, ?Y7)

- md:srl\_decimal\_lexical(0.000001, "0.000001")

### md:srl\_decimal\_normal(0.000001, `decimal(Z7, A8)`)

- md:srl\_decimal\_normal(0.000001, 0.000001)

### md:srl\_decimal\_normal\_(1, 6, ?B8, ?C8)

- md:srl\_decimal\_normal\_(1, 6, 1, 6)

### md:srl\_point("1", 1, -5, ?D8)

- md:srl\_point("1", 1, -5, "0.000001")

### md:srl\_zeros(5, ?E8)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?F8)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?G8)

- md:srl\_zeros(3, "000")

### md:srl\_compare(8.881784197001252e-16, 1e-06, ?H8)

- md:srl\_compare(8.881784197001252e-16, 1e-06, "\<")

### md:number(39.273462)

Yes.

### md:compare(lt, md:native(`abs(sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588))`, \[39.273462, 4.553470372213121e0, 43.82693235899588e0\]), 0.00001)

Yes.

### md:eval(md:native(`abs(sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588))`, \[39.273462, 4.553470372213121e0, 43.82693235899588e0\]), ?I8)

- md:eval(md:native(`abs(sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588))`, \[39.273462, 4.553470372213121e0, 43.82693235899588e0\]), 1.3217238858942437e-08)

### md:all\_native(\[39.273462, 4.553470372213121e0, 43.82693235899588e0\])

No.

### md:eval(`abs(sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588))`, ?J8)

- md:eval(`abs(sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588))`, 1.3217238858942437e-08)

### md:eval\_args(\[`sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588)`\], ?K8)

- md:eval\_args(\[`sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588)`\], \[1.3217238858942437e-08\])

### md:eval(`sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588)`, ?L8)

- md:eval(`sub(add(decimal(39273462, 6), 4.553470372213121), 43.82693235899588)`, 1.3217238858942437e-08)

### md:eval\_args(\[`add(decimal(39273462, 6), 4.553470372213121)`, 43.82693235899588e0\], ?M8)

- md:eval\_args(\[`add(decimal(39273462, 6), 4.553470372213121)`, 43.82693235899588e0\], \[43.82693237221312e0, 43.82693235899588e0\])

### md:eval(`add(decimal(39273462, 6), 4.553470372213121)`, ?N8)

- md:eval(`add(decimal(39273462, 6), 4.553470372213121)`, 43.82693237221312e0)

### md:eval\_args(\[39.273462, 4.553470372213121e0\], ?O8)

- md:eval\_args(\[39.273462, 4.553470372213121e0\], \[39.273462, 4.553470372213121e0\])

### md:apply(add, \[39.273462, 4.553470372213121e0\], ?P8)

- md:apply(add, \[39.273462, 4.553470372213121e0\], 43.82693237221312e0)

### md:floats(\[39.273462, 4.553470372213121e0\], \[?Q8, ?R8\])

- md:floats(\[39.273462, 4.553470372213121e0\], \[39.273462e0, 4.553470372213121e0\])

### md:float(39.273462, ?S8)

- md:float(39.273462, 39.273462e0)

### md:srl\_float\_value(39.273462, ?T8)

- md:srl\_float\_value(39.273462, 39.273462e0)

### md:srl\_float\_operand(39.273462)

No.

### md:srl\_decimal\_lexical(39.273462, ?U8)

- md:srl\_decimal\_lexical(39.273462, "39.273462")

### md:srl\_decimal\_normal(39.273462, `decimal(V8, W8)`)

- md:srl\_decimal\_normal(39.273462, 39.273462)

### md:srl\_decimal\_normal\_(39273462, 6, ?X8, ?Y8)

- md:srl\_decimal\_normal\_(39273462, 6, 39273462, 6)

### md:srl\_point("39273462", 8, 2, ?Z8)

- md:srl\_point("39273462", 8, 2, "39.273462")

### md:srl\_decimal\_prefix(39273462, ?A9)

- md:srl\_decimal\_prefix(39273462, "")

### md:apply(sub, \[43.82693237221312e0, 43.82693235899588e0\], ?B9)

- md:apply(sub, \[43.82693237221312e0, 43.82693235899588e0\], 1.3217238858942437e-08)

### md:floats(\[43.82693237221312e0, 43.82693235899588e0\], \[?C9, ?D9\])

- md:floats(\[43.82693237221312e0, 43.82693235899588e0\], \[43.82693237221312e0, 43.82693235899588e0\])

### md:floats(\[43.82693235899588e0\], \[?E9\])

- md:floats(\[43.82693235899588e0\], \[43.82693235899588e0\])

### md:apply(abs, \[1.3217238858942437e-08\], ?F9)

- md:apply(abs, \[1.3217238858942437e-08\], 1.3217238858942437e-08)

### md:order(1.3217238858942437e-08, 0.00001, ?G9)

- md:order(1.3217238858942437e-08, 0.00001, "\<")

### md:floats(\[1.3217238858942437e-08, 0.00001\], \[?H9, ?I9\])

- md:floats(\[1.3217238858942437e-08, 0.00001\], \[1.3217238858942437e-08, 1e-05\])

### md:floats(\[0.00001\], \[?J9\])

- md:floats(\[0.00001\], \[1e-05\])

### md:float(0.00001, ?K9)

- md:float(0.00001, 1e-05)

### md:srl\_float\_value(0.00001, ?L9)

- md:srl\_float\_value(0.00001, 1e-05)

### md:srl\_float\_operand(0.00001)

No.

### md:srl\_decimal\_lexical(0.00001, ?M9)

- md:srl\_decimal\_lexical(0.00001, "0.00001")

### md:srl\_decimal\_normal(0.00001, `decimal(N9, O9)`)

- md:srl\_decimal\_normal(0.00001, 0.00001)

### md:srl\_decimal\_normal\_(1, 5, ?P9, ?Q9)

- md:srl\_decimal\_normal\_(1, 5, 1, 5)

### md:srl\_point("1", 1, -4, ?R9)

- md:srl\_point("1", 1, -4, "0.00001")

### md:srl\_compare(1.3217238858942437e-08, 1e-05, ?S9)

- md:srl\_compare(1.3217238858942437e-08, 1e-05, "\<")

### check 1 fails(?T9)

No answers.

### check 1 holds(39.273462)

Yes.

### check 2 holds(?U9)

- check 2 holds(26.08)

### command(second part, ?V9)

- command(second part, 26.08)

### md:number(26.08)

Yes.

### md:compare(eq, `mul(sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2)), 5)`, 0)

Yes.

### md:eval(`mul(sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2)), 5)`, ?W9)

- md:eval(`mul(sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2)), 5)`, 0)

### md:eval\_args(\[`sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2))`, 5\], ?X9)

- md:eval\_args(\[`sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2))`, 5\], \[0, 5\])

### md:eval(`sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2))`, ?Y9)

- md:eval(`sub(sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))), mul(decimal(73, 1), -2))`, 0)

### md:eval\_args(\[`sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5])))`, `mul(decimal(73, 1), -2)`\], ?Z9)

- md:eval\_args(\[`sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5])))`, `mul(decimal(73, 1), -2)`\], \[-14.6, -14.6\])

### md:eval(`sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5])))`, ?A10)

- md:eval(`sub(struct('md:native', mul(decimal(2608, 2), 5), [decimal(2608, 2), 5]), mul(decimal(58, 1), struct('md:native', pow(5, 2), [5])))`, -14.6)

### md:eval\_args(\[md:native(`mul(decimal(2608, 2), 5)`, \[26.08, 5\]), `mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))`\], ?B10)

- md:eval\_args(\[md:native(`mul(decimal(2608, 2), 5)`, \[26.08, 5\]), `mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))`\], \[130.4, 145\])

### md:eval(md:native(`mul(decimal(2608, 2), 5)`, \[26.08, 5\]), ?C10)

- md:eval(md:native(`mul(decimal(2608, 2), 5)`, \[26.08, 5\]), 130.4)

### md:all\_native(\[26.08, 5\])

No.

### md:eval(`mul(decimal(2608, 2), 5)`, ?D10)

- md:eval(`mul(decimal(2608, 2), 5)`, 130.4)

### md:eval\_args(\[26.08, 5\], ?E10)

- md:eval\_args(\[26.08, 5\], \[26.08, 5\])

### md:apply(mul, \[26.08, 5\], ?F10)

- md:apply(mul, \[26.08, 5\], 130.4)

### md:calculate(mul, \[26.08, 5\], ?G10)

- md:calculate(mul, \[26.08, 5\], 130.4)

### md:shortest(13040, 2, ?H10)

- md:shortest(13040, 2, 130.4)

### md:shortest(1304, 1, ?I10)

- md:shortest(1304, 1, 130.4)

### md:eval(`mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))`, ?J10)

- md:eval(`mul(decimal(58, 1), struct('md:native', pow(5, 2), [5]))`, 145)

### md:eval\_args(\[5.8, md:native(`pow(5, 2)`, \[5\])\], ?K10)

- md:eval\_args(\[5.8, md:native(`pow(5, 2)`, \[5\])\], \[5.8, 25\])

### md:eval(md:native(`pow(5, 2)`, \[5\]), ?L10)

- md:eval(md:native(`pow(5, 2)`, \[5\]), 25)

### md:all\_native(\[5\])

Yes.

### md:apply(mul, \[5.8, 25\], ?M10)

- md:apply(mul, \[5.8, 25\], 145)

### md:calculate(mul, \[5.8, 25\], ?N10)

- md:calculate(mul, \[5.8, 25\], 145)

### md:shortest(1450, 1, ?O10)

- md:shortest(1450, 1, 145)

### md:shortest(145, 0, ?P10)

- md:shortest(145, 0, 145)

### md:apply(sub, \[130.4, 145\], ?Q10)

- md:apply(sub, \[130.4, 145\], -14.6)

### md:calculate(sub, \[130.4, 145\], ?R10)

- md:calculate(sub, \[130.4, 145\], -14.6)

### md:shortest(-146, 1, ?S10)

- md:shortest(-146, 1, -14.6)

### md:eval(`mul(decimal(73, 1), -2)`, ?T10)

- md:eval(`mul(decimal(73, 1), -2)`, -14.6)

### md:eval\_args(\[7.3, -2\], ?U10)

- md:eval\_args(\[7.3, -2\], \[7.3, -2\])

### md:apply(mul, \[7.3, -2\], ?V10)

- md:apply(mul, \[7.3, -2\], -14.6)

### md:calculate(mul, \[7.3, -2\], ?W10)

- md:calculate(mul, \[7.3, -2\], -14.6)

### md:apply(sub, \[-14.6, -14.6\], ?X10)

- md:apply(sub, \[-14.6, -14.6\], 0)

### md:calculate(sub, \[-14.6, -14.6\], ?Y10)

- md:calculate(sub, \[-14.6, -14.6\], 0)

### md:shortest(0, 1, ?Z10)

- md:shortest(0, 1, 0)

### md:shortest(0, 0, ?A11)

- md:shortest(0, 0, 0)

### md:apply(mul, \[0, 5\], ?B11)

- md:apply(mul, \[0, 5\], 0)

### md:calculate(mul, \[0, 5\], ?C11)

- md:calculate(mul, \[0, 5\], 0)

### md:order(0, 0, ?D11)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?E11)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?F11)

No answers.

### check 2 holds(26.08)

Yes.

### command(first part, 39.273462)

Yes.

### command(second part, 26.08)

Yes.

### level(wind, 45)

Yes.
