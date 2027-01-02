# Proof in Logic Markdown

## Answers

### difference(?wall, ?degrees)

- difference(wall1, 25)

### leak(?wall, ?watts)

- leak(wall1, 48)

### loss(?wall, ?watts)

- loss(wall1, 1200)

### excessive(?wall)

- excessive(wall1)

## Check results

### loss(?wall, ?watts)

- [x] loss(wall1, 1200)

## Steps

### question 1(wall1, 25)

Clause 11, line 52:

?wall = wall1, ?degrees = 25

- difference(wall1, 25)

### difference(wall1, 25)

Clause 7, line 23:

?wall = wall1, ?in = 21, ?out = -4, ?degrees = 25

- inside(wall1, 21)
- outside(wall1, -4)
- ?in must be a number
- ?out must be a number
- 25 = 21 - -4

### question 2(wall1, 48)

Clause 13, line 53:

?wall = wall1, ?watts = 48

- leak(wall1, 48)

### leak(wall1, 48)

Clause 8, line 31:

?wall = wall1, ?meters = 0.2, ?area = 12, ?k = 0.8, ?watts = 48

- thickness(wall1, 0.2)
- area(wall1, 12)
- conducts(wall1, 0.8)
- ?k must be a number
- ?area must be a number
- ?meters must be a number
- 48 = 0.8 \* 12 / 0.2

### question 3(wall1, 1200)

Clause 15, line 54:

?wall = wall1, ?watts = 1200

- loss(wall1, 1200)

### loss(wall1, 1200)

Clause 9, line 38:

?wall = wall1, ?degrees = 25, ?each = 48, ?watts = 1200

- difference(wall1, 25)
- leak(wall1, 48)
- ?degrees must be a number
- ?each must be a number
- 1200 = 25 \* 48

### question 4(wall1)

Clause 17, line 55:

?wall = wall1

- excessive(wall1)

### excessive(wall1)

Clause 10, line 44:

?wall = wall1, ?watts = 1200, ?limit = 1000

- loss(wall1, 1200)
- high(1000)
- ?watts must be a number or a date
- ?limit must be a number or a date
- 1200 \> 1000

### check 1 holds(wall1, 1200)

Clause 19, line 61:

?wall = wall1, ?watts = 1200, ?in = 21, ?meters = 0.2, ?area = 12, ?k = 0.8, ?out = -4

- loss(wall1, 1200)
- inside(wall1, 21)
- thickness(wall1, 0.2)
- area(wall1, 12)
- conducts(wall1, 0.8)
- outside(wall1, -4)
- ?in must be a number
- ?watts must be a number
- ?meters must be a number
- ?k must be a number
- ?area must be a number
- ?out must be a number
- 21 - 1200 \* 0.2 / (0.8 \* 12) = -4

## Derived facts

### question 1(?A, ?B)

- question 1(wall1, 25)

### difference(?A, ?B)

- difference(wall1, 25)

### question 2(?A, ?B)

- question 2(wall1, 48)

### leak(?A, ?B)

- leak(wall1, 48)

### question 3(?A, ?B)

- question 3(wall1, 1200)

### loss(?A, ?B)

- loss(wall1, 1200)

### question 4(?A)

- question 4(wall1)

### excessive(?A)

- excessive(wall1)

### check 1 holds(?A, ?B)

- check 1 holds(wall1, 1200)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(wall1, 25)

### difference(?C, ?D)

- difference(wall1, 25)

### md:number(21)

Yes.

### md:number(-4)

Yes.

### md:is(?E, md:native(`sub(21, -4)`, \[21, -4\]))

- md:is(25, md:native(`sub(21, -4)`, \[21, -4\]))

### md:eval(md:native(`sub(21, -4)`, \[21, -4\]), ?F)

- md:eval(md:native(`sub(21, -4)`, \[21, -4\]), 25)

### md:all\_native(\[21, -4\])

Yes.

### md:all\_native("\[\]")

Yes.

### question 2(?G, ?H)

- question 2(wall1, 48)

### leak(?I, ?J)

- leak(wall1, 48)

### md:number(0.8)

Yes.

### md:number(12)

Yes.

### md:number(0.2)

Yes.

### md:is(?K, `div(struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]), decimal(2, 1))`)

- md:is(48, `div(struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]), decimal(2, 1))`)

### md:eval(`div(struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]), decimal(2, 1))`, ?L)

- md:eval(`div(struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]), decimal(2, 1))`, 48)

### md:eval\_args(\[md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\]), 0.2\], ?M)

- md:eval\_args(\[md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\]), 0.2\], \[9.6, 0.2\])

### md:eval(md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\]), ?N)

- md:eval(md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\]), 9.6)

### md:all\_native(\[0.8, 12\])

No.

### md:eval(`mul(decimal(8, 1), 12)`, ?O)

- md:eval(`mul(decimal(8, 1), 12)`, 9.6)

### md:eval\_args(\[0.8, 12\], ?P)

- md:eval\_args(\[0.8, 12\], \[0.8, 12\])

### md:apply(mul, \[0.8, 12\], ?Q)

- md:apply(mul, \[0.8, 12\], 9.6)

### md:calculate(mul, \[0.8, 12\], ?R)

- md:calculate(mul, \[0.8, 12\], 9.6)

### md:shortest(96, 1, ?S)

- md:shortest(96, 1, 9.6)

### md:apply(div, \[9.6, 0.2\], ?T)

- md:apply(div, \[9.6, 0.2\], 48)

### md:calculate(div, \[9.6, 0.2\], ?U)

- md:calculate(div, \[9.6, 0.2\], 48)

### md:srl\_calculate(div, 9.6, 0.2, `decimal(V, W)`)

- md:srl\_calculate(div, 9.6, 0.2, `decimal(48, 0)`)

### md:srl\_decimal\_places(1, 48, ?X)

- md:srl\_decimal\_places(1, 48, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Y, ?Z)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?A1, ?B1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?C1, ?D1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?E1, ?F1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 48, 1, 0, 0, ?G1)

- md:srl\_decimal\_precision(1, 48, 1, 0, 0, 0)

### md:srl\_decimal\_round(48, 0, 1, ?H1)

- md:srl\_decimal\_round(48, 0, 1, 48)

### md:srl\_decimal\_round\_(-1, 48, ?I1)

- md:srl\_decimal\_round\_(-1, 48, 48)

### md:srl\_decimal\_quotient\_sign(960, 20, 48, ?J1)

- md:srl\_decimal\_quotient\_sign(960, 20, 48, 48)

### md:srl\_float\_operand(9.6)

No.

### md:shortest(48, 0, ?K1)

- md:shortest(48, 0, 48)

### question 3(?L1, ?M1)

- question 3(wall1, 1200)

### loss(?N1, ?O1)

- loss(wall1, 1200)

### leak(wall1, ?P1)

- leak(wall1, 48)

### md:number(25)

Yes.

### md:number(48)

Yes.

### md:is(?Q1, md:native(`mul(25, 48)`, \[25, 48\]))

- md:is(1200, md:native(`mul(25, 48)`, \[25, 48\]))

### md:eval(md:native(`mul(25, 48)`, \[25, 48\]), ?R1)

- md:eval(md:native(`mul(25, 48)`, \[25, 48\]), 1200)

### md:all\_native(\[25, 48\])

Yes.

### question 4(?S1)

- question 4(wall1)

### excessive(?T1)

- excessive(wall1)

### md:ordered(1200)

Yes.

### md:number(1200)

Yes.

### md:ordered(1000)

Yes.

### md:number(1000)

Yes.

### md:compare(gt, 1200, 1000)

Yes.

### md:order(1200, 1000, ?U1)

- md:order(1200, 1000, "\>")

### md:srl\_compare(1200, 1000, ?V1)

- md:srl\_compare(1200, 1000, "\>")

### check 1 holds(?W1, ?X1)

- check 1 holds(wall1, 1200)

### md:compare(eq, `sub(21, div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12])))`, -4)

Yes.

### md:eval(`sub(21, div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12])))`, ?Y1)

- md:eval(`sub(21, div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12])))`, -4)

### md:eval\_args(\[21, `div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]))`\], ?Z1)

- md:eval\_args(\[21, `div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]))`\], \[21, 25\])

### md:eval(`div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]))`, ?A2)

- md:eval(`div(struct('md:native', mul(1200, decimal(2, 1)), [1200, decimal(2, 1)]), struct('md:native', mul(decimal(8, 1), 12), [decimal(8, 1), 12]))`, 25)

### md:eval\_args(\[md:native(`mul(1200, decimal(2, 1))`, \[1200, 0.2\]), md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\])\], ?B2)

- md:eval\_args(\[md:native(`mul(1200, decimal(2, 1))`, \[1200, 0.2\]), md:native(`mul(decimal(8, 1), 12)`, \[0.8, 12\])\], \[240, 9.6\])

### md:eval(md:native(`mul(1200, decimal(2, 1))`, \[1200, 0.2\]), ?C2)

- md:eval(md:native(`mul(1200, decimal(2, 1))`, \[1200, 0.2\]), 240)

### md:all\_native(\[1200, 0.2\])

No.

### md:eval(`mul(1200, decimal(2, 1))`, ?D2)

- md:eval(`mul(1200, decimal(2, 1))`, 240)

### md:eval\_args(\[1200, 0.2\], ?E2)

- md:eval\_args(\[1200, 0.2\], \[1200, 0.2\])

### md:apply(mul, \[1200, 0.2\], ?F2)

- md:apply(mul, \[1200, 0.2\], 240)

### md:calculate(mul, \[1200, 0.2\], ?G2)

- md:calculate(mul, \[1200, 0.2\], 240)

### md:shortest(2400, 1, ?H2)

- md:shortest(2400, 1, 240)

### md:shortest(240, 0, ?I2)

- md:shortest(240, 0, 240)

### md:apply(div, \[240, 9.6\], ?J2)

- md:apply(div, \[240, 9.6\], 25)

### md:calculate(div, \[240, 9.6\], ?K2)

- md:calculate(div, \[240, 9.6\], 25)

### md:srl\_calculate(div, `decimal(240, 0)`, 9.6, `decimal(L2, M2)`)

- md:srl\_calculate(div, `decimal(240, 0)`, 9.6, `decimal(25, 0)`)

### md:srl\_decimal\_places(1, 25, ?N2)

- md:srl\_decimal\_places(1, 25, 0)

### md:srl\_decimal\_precision(1, 25, 1, 0, 0, ?O2)

- md:srl\_decimal\_precision(1, 25, 1, 0, 0, 0)

### md:srl\_decimal\_round(25, 0, 1, ?P2)

- md:srl\_decimal\_round(25, 0, 1, 25)

### md:srl\_decimal\_round\_(-1, 25, ?Q2)

- md:srl\_decimal\_round\_(-1, 25, 25)

### md:srl\_decimal\_quotient\_sign(2400, 96, 25, ?R2)

- md:srl\_decimal\_quotient\_sign(2400, 96, 25, 25)

### md:srl\_float\_operand(`decimal(240, 0)`)

No.

### md:shortest(25, 0, ?S2)

- md:shortest(25, 0, 25)

### md:apply(sub, \[21, 25\], ?T2)

- md:apply(sub, \[21, 25\], -4)

### md:calculate(sub, \[21, 25\], ?U2)

- md:calculate(sub, \[21, 25\], -4)

### md:shortest(-4, 0, ?V2)

- md:shortest(-4, 0, -4)

### md:order(-4, -4, ?W2)

- md:order(-4, -4, "=")

### md:srl\_compare(-4, -4, ?X2)

- md:srl\_compare(-4, -4, "=")

### check 1 fails(?Y2, ?Z2)

No answers.

### check 1 holds(wall1, 1200)

Yes.

### loss(wall1, 1200)

Yes.

### excessive(wall1)

Yes.
