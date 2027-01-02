# Proof in Logic Markdown

## Answers

### bends(?beam, ?millimeters)

- bends(demo, 3.90625)

### safe(?beam)

- safe(demo)

## Check results

### bends(?beam, ?millimeters)

- [x] bends(demo, 3.90625)

## Steps

### question 1(demo, 3.90625)

Clause 8, line 40:

?beam = demo, ?millimeters = 3.90625

- bends(demo, 3.90625)

### bends(demo, 3.90625)

Clause 6, line 24:

?beam = demo, ?force = 1200, ?length = 2.5, ?steel = 200000000000, ?shape = 0.000008, ?millimeters = 3.90625

- force(demo, 1200)
- reach(demo, 2.5)
- steel(demo, 200000000000)
- shape(demo, 0.000008)
- ?force must be a number
- ?length must be a number
- ?steel must be a number
- ?shape must be a number
- 3.90625 = 1000 \* 1200 \* 2.5 ^ 3 / (3 \* 200000000000 \* 0.000008)

### question 2(demo)

Clause 10, line 41:

?beam = demo

- safe(demo)

### safe(demo)

Clause 7, line 32:

?beam = demo, ?millimeters = 3.90625, ?limit = 5

- bends(demo, 3.90625)
- limit(demo, 5)
- ?millimeters must be a number or a date
- ?limit must be a number or a date
- 3.90625 \<= 5

### check 1 holds(demo, 3.90625)

Clause 12, line 47:

?beam = demo, ?millimeters = 3.90625, ?force = 1200, ?length = 2.5, ?steel = 200000000000, ?shape = 0.000008

- bends(demo, 3.90625)
- force(demo, 1200)
- reach(demo, 2.5)
- steel(demo, 200000000000)
- shape(demo, 0.000008)
- ?steel must be a number
- ?shape must be a number
- ?millimeters must be a number
- ?force must be a number
- ?length must be a number
- 3 \* 200000000000 \* 0.000008 \* 3.90625 / 1000 = 1200 \* 2.5 \* 2.5 \* 2.5

## Derived facts

### question 1(?A, ?B)

- question 1(demo, 3.90625)

### bends(?A, ?B)

- bends(demo, 3.90625)

### question 2(?A)

- question 2(demo)

### safe(?A)

- safe(demo)

### check 1 holds(?A, ?B)

- check 1 holds(demo, 3.90625)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(demo, 3.90625)

### bends(?C, ?D)

- bends(demo, 3.90625)

### md:number(1200)

Yes.

### md:number(2.5)

Yes.

### md:number(200000000000)

Yes.

### md:number(0.000008)

Yes.

### md:is(?E, `div(struct('md:native', mul(mul(1000, 1200), pow(decimal(25, 1), 3)), [1200, decimal(25, 1)]), struct('md:native', mul(mul(3, 200000000000), decimal(8, 6)), [200000000000, decimal(8, 6)]))`)

- md:is(3.90625, `div(struct('md:native', mul(mul(1000, 1200), pow(decimal(25, 1), 3)), [1200, decimal(25, 1)]), struct('md:native', mul(mul(3, 200000000000), decimal(8, 6)), [200000000000, decimal(8, 6)]))`)

### md:eval(`div(struct('md:native', mul(mul(1000, 1200), pow(decimal(25, 1), 3)), [1200, decimal(25, 1)]), struct('md:native', mul(mul(3, 200000000000), decimal(8, 6)), [200000000000, decimal(8, 6)]))`, ?F)

- md:eval(`div(struct('md:native', mul(mul(1000, 1200), pow(decimal(25, 1), 3)), [1200, decimal(25, 1)]), struct('md:native', mul(mul(3, 200000000000), decimal(8, 6)), [200000000000, decimal(8, 6)]))`, 3.90625)

### md:eval\_args(\[md:native(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, \[1200, 2.5\]), md:native(`mul(mul(3, 200000000000), decimal(8, 6))`, \[200000000000, 0.000008\])\], ?G)

- md:eval\_args(\[md:native(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, \[1200, 2.5\]), md:native(`mul(mul(3, 200000000000), decimal(8, 6))`, \[200000000000, 0.000008\])\], \[18750000, 4800000\])

### md:eval(md:native(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, \[1200, 2.5\]), ?H)

- md:eval(md:native(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, \[1200, 2.5\]), 18750000)

### md:all\_native(\[1200, 2.5\])

No.

### md:eval(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, ?I)

- md:eval(`mul(mul(1000, 1200), pow(decimal(25, 1), 3))`, 18750000)

### md:eval\_args(\[`mul(1000, 1200)`, `pow(decimal(25, 1), 3)`\], ?J)

- md:eval\_args(\[`mul(1000, 1200)`, `pow(decimal(25, 1), 3)`\], \[1200000, 15.625\])

### md:eval(`mul(1000, 1200)`, ?K)

- md:eval(`mul(1000, 1200)`, 1200000)

### md:eval\_args(\[1000, 1200\], ?L)

- md:eval\_args(\[1000, 1200\], \[1000, 1200\])

### md:apply(mul, \[1000, 1200\], ?M)

- md:apply(mul, \[1000, 1200\], 1200000)

### md:calculate(mul, \[1000, 1200\], ?N)

- md:calculate(mul, \[1000, 1200\], 1200000)

### md:shortest(1200000, 0, ?O)

- md:shortest(1200000, 0, 1200000)

### md:eval(`pow(decimal(25, 1), 3)`, ?P)

- md:eval(`pow(decimal(25, 1), 3)`, 15.625)

### md:eval\_args(\[2.5, 3\], ?Q)

- md:eval\_args(\[2.5, 3\], \[2.5, 3\])

### md:apply(pow, \[2.5, 3\], ?R)

- md:apply(pow, \[2.5, 3\], 15.625)

### md:calculate(pow, \[2.5, 3\], ?S)

- md:calculate(pow, \[2.5, 3\], 15.625)

### md:shortest(15625, 3, ?T)

- md:shortest(15625, 3, 15.625)

### md:apply(mul, \[1200000, 15.625\], ?U)

- md:apply(mul, \[1200000, 15.625\], 18750000)

### md:calculate(mul, \[1200000, 15.625\], ?V)

- md:calculate(mul, \[1200000, 15.625\], 18750000)

### md:shortest(18750000000, 3, ?W)

- md:shortest(18750000000, 3, 18750000)

### md:shortest(1875000000, 2, ?X)

- md:shortest(1875000000, 2, 18750000)

### md:shortest(187500000, 1, ?Y)

- md:shortest(187500000, 1, 18750000)

### md:shortest(18750000, 0, ?Z)

- md:shortest(18750000, 0, 18750000)

### md:eval(md:native(`mul(mul(3, 200000000000), decimal(8, 6))`, \[200000000000, 0.000008\]), ?A1)

- md:eval(md:native(`mul(mul(3, 200000000000), decimal(8, 6))`, \[200000000000, 0.000008\]), 4800000)

### md:all\_native(\[200000000000, 0.000008\])

No.

### md:eval(`mul(mul(3, 200000000000), decimal(8, 6))`, ?B1)

- md:eval(`mul(mul(3, 200000000000), decimal(8, 6))`, 4800000)

### md:eval\_args(\[`mul(3, 200000000000)`, 0.000008\], ?C1)

- md:eval\_args(\[`mul(3, 200000000000)`, 0.000008\], \[600000000000, 0.000008\])

### md:eval(`mul(3, 200000000000)`, ?D1)

- md:eval(`mul(3, 200000000000)`, 600000000000)

### md:eval\_args(\[3, 200000000000\], ?E1)

- md:eval\_args(\[3, 200000000000\], \[3, 200000000000\])

### md:apply(mul, \[3, 200000000000\], ?F1)

- md:apply(mul, \[3, 200000000000\], 600000000000)

### md:calculate(mul, \[3, 200000000000\], ?G1)

- md:calculate(mul, \[3, 200000000000\], 600000000000)

### md:shortest(600000000000, 0, ?H1)

- md:shortest(600000000000, 0, 600000000000)

### md:apply(mul, \[600000000000, 0.000008\], ?I1)

- md:apply(mul, \[600000000000, 0.000008\], 4800000)

### md:calculate(mul, \[600000000000, 0.000008\], ?J1)

- md:calculate(mul, \[600000000000, 0.000008\], 4800000)

### md:shortest(4800000000000, 6, ?K1)

- md:shortest(4800000000000, 6, 4800000)

### md:shortest(480000000000, 5, ?L1)

- md:shortest(480000000000, 5, 4800000)

### md:shortest(48000000000, 4, ?M1)

- md:shortest(48000000000, 4, 4800000)

### md:shortest(4800000000, 3, ?N1)

- md:shortest(4800000000, 3, 4800000)

### md:shortest(480000000, 2, ?O1)

- md:shortest(480000000, 2, 4800000)

### md:shortest(48000000, 1, ?P1)

- md:shortest(48000000, 1, 4800000)

### md:shortest(4800000, 0, ?Q1)

- md:shortest(4800000, 0, 4800000)

### md:apply(div, \[18750000, 4800000\], ?R1)

- md:apply(div, \[18750000, 4800000\], 3.90625)

### md:calculate(div, \[18750000, 4800000\], ?S1)

- md:calculate(div, \[18750000, 4800000\], 3.90625)

### md:srl\_calculate(div, `decimal(18750000, 0)`, `decimal(4800000, 0)`, `decimal(T1, U1)`)

- md:srl\_calculate(div, `decimal(18750000, 0)`, `decimal(4800000, 0)`, 3.90625)

### md:srl\_decimal\_places(32, 125, ?V1)

- md:srl\_decimal\_places(32, 125, 5)

### md:srl\_decimal\_factors(32, 2, 0, ?W1, ?X1)

- md:srl\_decimal\_factors(32, 2, 0, 1, 5)

### md:srl\_decimal\_factors\_(32, 2, 0, ?Y1, ?Z1)

- md:srl\_decimal\_factors\_(32, 2, 0, 1, 5)

### md:srl\_decimal\_factors\_(16, 2, 1, ?A2, ?B2)

- md:srl\_decimal\_factors\_(16, 2, 1, 1, 5)

### md:srl\_decimal\_factors\_(8, 2, 2, ?C2, ?D2)

- md:srl\_decimal\_factors\_(8, 2, 2, 1, 5)

### md:srl\_decimal\_factors\_(4, 2, 3, ?E2, ?F2)

- md:srl\_decimal\_factors\_(4, 2, 3, 1, 5)

### md:srl\_decimal\_factors\_(2, 2, 4, ?G2, ?H2)

- md:srl\_decimal\_factors\_(2, 2, 4, 1, 5)

### md:srl\_decimal\_factors\_(1, 2, 5, ?I2, ?J2)

- md:srl\_decimal\_factors\_(1, 2, 5, 1, 5)

### md:srl\_decimal\_factors(1, 5, 0, ?K2, ?L2)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?M2, ?N2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 125, 32, 5, 0, ?O2)

- md:srl\_decimal\_precision(1, 125, 32, 5, 0, 5)

### md:srl\_decimal\_round(390625, 0, 32, ?P2)

- md:srl\_decimal\_round(390625, 0, 32, 390625)

### md:srl\_decimal\_round\_(-32, 390625, ?Q2)

- md:srl\_decimal\_round\_(-32, 390625, 390625)

### md:srl\_decimal\_quotient\_sign(18750000, 4800000, 390625, ?R2)

- md:srl\_decimal\_quotient\_sign(18750000, 4800000, 390625, 390625)

### md:srl\_float\_operand(`decimal(18750000, 0)`)

No.

### md:shortest(390625, 5, ?S2)

- md:shortest(390625, 5, 3.90625)

### question 2(?T2)

- question 2(demo)

### safe(?U2)

- safe(demo)

### md:ordered(3.90625)

Yes.

### md:number(3.90625)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(le, 3.90625, 5)

Yes.

### md:order(3.90625, 5, ?V2)

- md:order(3.90625, 5, "\<")

### md:srl\_compare(390625, 500000, ?W2)

- md:srl\_compare(390625, 500000, "\<")

### check 1 holds(?X2, ?Y2)

- check 1 holds(demo, 3.90625)

### md:compare(eq, `div(struct('md:native', mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5)), [200000000000, decimal(8, 6), decimal(390625, 5)]), 1000)`, md:native(`mul(mul(mul(1200, decimal(25, 1)), decimal(25, 1)), decimal(25, 1))`, \[1200, 2.5\]))

Yes.

### md:eval(`div(struct('md:native', mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5)), [200000000000, decimal(8, 6), decimal(390625, 5)]), 1000)`, ?Z2)

- md:eval(`div(struct('md:native', mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5)), [200000000000, decimal(8, 6), decimal(390625, 5)]), 1000)`, 18750)

### md:eval\_args(\[md:native(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, \[200000000000, 0.000008, 3.90625\]), 1000\], ?A3)

- md:eval\_args(\[md:native(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, \[200000000000, 0.000008, 3.90625\]), 1000\], \[18750000, 1000\])

### md:eval(md:native(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, \[200000000000, 0.000008, 3.90625\]), ?B3)

- md:eval(md:native(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, \[200000000000, 0.000008, 3.90625\]), 18750000)

### md:all\_native(\[200000000000, 0.000008, 3.90625\])

No.

### md:eval(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, ?C3)

- md:eval(`mul(mul(mul(3, 200000000000), decimal(8, 6)), decimal(390625, 5))`, 18750000)

### md:eval\_args(\[`mul(mul(3, 200000000000), decimal(8, 6))`, 3.90625\], ?D3)

- md:eval\_args(\[`mul(mul(3, 200000000000), decimal(8, 6))`, 3.90625\], \[4800000, 3.90625\])

### md:apply(mul, \[4800000, 3.90625\], ?E3)

- md:apply(mul, \[4800000, 3.90625\], 18750000)

### md:calculate(mul, \[4800000, 3.90625\], ?F3)

- md:calculate(mul, \[4800000, 3.90625\], 18750000)

### md:shortest(1875000000000, 5, ?G3)

- md:shortest(1875000000000, 5, 18750000)

### md:shortest(187500000000, 4, ?H3)

- md:shortest(187500000000, 4, 18750000)

### md:apply(div, \[18750000, 1000\], ?I3)

- md:apply(div, \[18750000, 1000\], 18750)

### md:calculate(div, \[18750000, 1000\], ?J3)

- md:calculate(div, \[18750000, 1000\], 18750)

### md:srl\_calculate(div, `decimal(18750000, 0)`, `decimal(1000, 0)`, `decimal(K3, L3)`)

- md:srl\_calculate(div, `decimal(18750000, 0)`, `decimal(1000, 0)`, `decimal(18750, 0)`)

### md:srl\_decimal\_places(1, 18750, ?M3)

- md:srl\_decimal\_places(1, 18750, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?N3, ?O3)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?P3, ?Q3)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_precision(1, 18750, 1, 0, 0, ?R3)

- md:srl\_decimal\_precision(1, 18750, 1, 0, 0, 0)

### md:srl\_decimal\_round(18750, 0, 1, ?S3)

- md:srl\_decimal\_round(18750, 0, 1, 18750)

### md:srl\_decimal\_round\_(-1, 18750, ?T3)

- md:srl\_decimal\_round\_(-1, 18750, 18750)

### md:srl\_decimal\_quotient\_sign(18750000, 1000, 18750, ?U3)

- md:srl\_decimal\_quotient\_sign(18750000, 1000, 18750, 18750)

### md:shortest(18750, 0, ?V3)

- md:shortest(18750, 0, 18750)

### md:eval(md:native(`mul(mul(mul(1200, decimal(25, 1)), decimal(25, 1)), decimal(25, 1))`, \[1200, 2.5\]), ?W3)

- md:eval(md:native(`mul(mul(mul(1200, decimal(25, 1)), decimal(25, 1)), decimal(25, 1))`, \[1200, 2.5\]), 18750)

### md:eval(`mul(mul(mul(1200, decimal(25, 1)), decimal(25, 1)), decimal(25, 1))`, ?X3)

- md:eval(`mul(mul(mul(1200, decimal(25, 1)), decimal(25, 1)), decimal(25, 1))`, 18750)

### md:eval\_args(\[`mul(mul(1200, decimal(25, 1)), decimal(25, 1))`, 2.5\], ?Y3)

- md:eval\_args(\[`mul(mul(1200, decimal(25, 1)), decimal(25, 1))`, 2.5\], \[7500, 2.5\])

### md:eval(`mul(mul(1200, decimal(25, 1)), decimal(25, 1))`, ?Z3)

- md:eval(`mul(mul(1200, decimal(25, 1)), decimal(25, 1))`, 7500)

### md:eval\_args(\[`mul(1200, decimal(25, 1))`, 2.5\], ?A4)

- md:eval\_args(\[`mul(1200, decimal(25, 1))`, 2.5\], \[3000, 2.5\])

### md:eval(`mul(1200, decimal(25, 1))`, ?B4)

- md:eval(`mul(1200, decimal(25, 1))`, 3000)

### md:eval\_args(\[1200, 2.5\], ?C4)

- md:eval\_args(\[1200, 2.5\], \[1200, 2.5\])

### md:apply(mul, \[1200, 2.5\], ?D4)

- md:apply(mul, \[1200, 2.5\], 3000)

### md:calculate(mul, \[1200, 2.5\], ?E4)

- md:calculate(mul, \[1200, 2.5\], 3000)

### md:shortest(30000, 1, ?F4)

- md:shortest(30000, 1, 3000)

### md:shortest(3000, 0, ?G4)

- md:shortest(3000, 0, 3000)

### md:apply(mul, \[3000, 2.5\], ?H4)

- md:apply(mul, \[3000, 2.5\], 7500)

### md:calculate(mul, \[3000, 2.5\], ?I4)

- md:calculate(mul, \[3000, 2.5\], 7500)

### md:shortest(75000, 1, ?J4)

- md:shortest(75000, 1, 7500)

### md:shortest(7500, 0, ?K4)

- md:shortest(7500, 0, 7500)

### md:apply(mul, \[7500, 2.5\], ?L4)

- md:apply(mul, \[7500, 2.5\], 18750)

### md:calculate(mul, \[7500, 2.5\], ?M4)

- md:calculate(mul, \[7500, 2.5\], 18750)

### md:shortest(187500, 1, ?N4)

- md:shortest(187500, 1, 18750)

### md:order(18750, 18750, ?O4)

- md:order(18750, 18750, "=")

### md:srl\_compare(18750, 18750, ?P4)

- md:srl\_compare(18750, 18750, "=")

### check 1 fails(?Q4, ?R4)

No answers.

### check 1 holds(demo, 3.90625)

Yes.

### bends(demo, 3.90625)

Yes.

### safe(demo)

Yes.
