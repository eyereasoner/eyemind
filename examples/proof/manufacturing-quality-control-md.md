# Proof in Logic Markdown

## Answers

### cpk(?run, ?index)

- cpk(line7, 0.667)
- cpk(line8, 1.667)

### capable(?run)

- capable(line8)

### adjust(?run)

- adjust(line7)

## Check results

### capable(?run)

- [x] capable(line8)

### adjust(?run)

- [x] adjust(line7)

## Steps

### question 1(line7, 0.667)

Clause 9, line 49:

?run = line7, ?index = 0.667

- cpk(line7, 0.667)

### cpk(line7, 0.667)

Clause 6, line 29:

?run = line7, ?mean = 10.12, ?spread = 0.04, ?room = 0.08, ?index = 0.667

- run(line7, 10.12, 0.04)
- room(line7, 0.08)
- ?room must be a number
- ?spread must be a number
- 0.667 = round(1000 \* 0.08 / (3 \* 0.04)) / 1000

### room(line7, 0.08)

Clause 5, line 23:

?run = line7, ?mean = 10.12, ?spread = 0.04, ?low = 10, ?high = 10.2, ?room = 0.08

- run(line7, 10.12, 0.04)
- limits(10, 10.2)
- ?mean must be a number
- ?low must be a number
- ?high must be a number
- 0.08 = min(10.12 - 10, 10.2 - 10.12)

### question 1(line8, 1.667)

Clause 9, line 49:

?run = line8, ?index = 1.667

- cpk(line8, 1.667)

### cpk(line8, 1.667)

Clause 6, line 29:

?run = line8, ?mean = 10.1, ?spread = 0.02, ?room = 0.1, ?index = 1.667

- run(line8, 10.1, 0.02)
- room(line8, 0.1)
- ?room must be a number
- ?spread must be a number
- 1.667 = round(1000 \* 0.1 / (3 \* 0.02)) / 1000

### room(line8, 0.1)

Clause 5, line 23:

?run = line8, ?mean = 10.1, ?spread = 0.02, ?low = 10, ?high = 10.2, ?room = 0.1

- run(line8, 10.1, 0.02)
- limits(10, 10.2)
- ?mean must be a number
- ?low must be a number
- ?high must be a number
- 0.1 = min(10.1 - 10, 10.2 - 10.1)

### question 2(line8)

Clause 11, line 50:

?run = line8

- capable(line8)

### capable(line8)

Clause 7, line 35:

?run = line8, ?index = 1.667, ?least = 1.33

- cpk(line8, 1.667)
- demand(1.33)
- ?index must be a number or a date
- ?least must be a number or a date
- 1.667 \>= 1.33

### question 3(line7)

Clause 13, line 51:

?run = line7

- adjust(line7)

### adjust(line7)

Clause 8, line 41:

?run = line7, ?index = 0.667, ?least = 1.33

- cpk(line7, 0.667)
- demand(1.33)
- ?index must be a number or a date
- ?least must be a number or a date
- 0.667 \< 1.33

### check 1 holds(line8)

Clause 15, line 57:

?run = line8, ?mean = 10.1, ?spread = 0.02, ?low = 10, ?high = 10.2

- capable(line8)
- run(line8, 10.1, 0.02)
- limits(10, 10.2)
- ?mean must be a number
- ?spread must be a number
- ?low must be a number
- 10.1 - 3.99 \* 0.02 \>= 10
- ?high must be a number
- 10.1 + 3.99 \* 0.02 \<= 10.2

### check 2 holds(line7)

Clause 19, line 64:

?run = line7, ?mean = 10.12, ?spread = 0.04, `List0` = "\[\]", `Total0` = 0

- adjust(line7)
- run(line7, 10.12, 0.04)
- every "\[\]" for capable(line7): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(line7, 0.667)
- question 1(line8, 1.667)

### cpk(?A, ?B)

- cpk(line7, 0.667)
- cpk(line8, 1.667)

### room(?A, ?B)

- room(line7, 0.08)
- room(line8, 0.1)

### question 2(?A)

- question 2(line8)

### capable(?A)

- capable(line8)

### question 3(?A)

- question 3(line7)

### adjust(?A)

- adjust(line7)

### check 1 holds(?A)

- check 1 holds(line8)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(line7)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(line7, 0.667)
- question 1(line8, 1.667)

### cpk(?C, ?D)

- cpk(line7, 0.667)
- cpk(line8, 1.667)

### room(line7, ?E)

- room(line7, 0.08)

### md:number(0.08)

Yes.

### md:number(0.04)

Yes.

### md:is(?F, `div(round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))), 1000)`)

- md:is(0.667, `div(round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))), 1000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))), 1000)`, ?G)

- md:eval(`div(round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))), 1000)`, 0.667)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)])))`, 1000\], ?H)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)])))`, 1000\], \[667, 1000\])

### md:eval(`round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)])))`, ?I)

- md:eval(`round(div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)])))`, 667)

### md:eval\_args(\[`div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))`\], ?J)

- md:eval\_args(\[`div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))`\], \[666.6666666666666666666666666666667\])

### md:eval(`div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))`, ?K)

- md:eval(`div(struct('md:native', mul(1000, decimal(8, 2)), [decimal(8, 2)]), struct('md:native', mul(3, decimal(4, 2)), [decimal(4, 2)]))`, 666.6666666666666666666666666666667)

### md:eval\_args(\[md:native(`mul(1000, decimal(8, 2))`, \[0.08\]), md:native(`mul(3, decimal(4, 2))`, \[0.04\])\], ?L)

- md:eval\_args(\[md:native(`mul(1000, decimal(8, 2))`, \[0.08\]), md:native(`mul(3, decimal(4, 2))`, \[0.04\])\], \[80, 0.12\])

### md:eval(md:native(`mul(1000, decimal(8, 2))`, \[0.08\]), ?M)

- md:eval(md:native(`mul(1000, decimal(8, 2))`, \[0.08\]), 80)

### md:all\_native(\[0.08\])

No.

### md:eval(`mul(1000, decimal(8, 2))`, ?N)

- md:eval(`mul(1000, decimal(8, 2))`, 80)

### md:eval\_args(\[1000, 0.08\], ?O)

- md:eval\_args(\[1000, 0.08\], \[1000, 0.08\])

### md:apply(mul, \[1000, 0.08\], ?P)

- md:apply(mul, \[1000, 0.08\], 80)

### md:calculate(mul, \[1000, 0.08\], ?Q)

- md:calculate(mul, \[1000, 0.08\], 80)

### md:shortest(8000, 2, ?R)

- md:shortest(8000, 2, 80)

### md:shortest(800, 1, ?S)

- md:shortest(800, 1, 80)

### md:shortest(80, 0, ?T)

- md:shortest(80, 0, 80)

### md:eval(md:native(`mul(3, decimal(4, 2))`, \[0.04\]), ?U)

- md:eval(md:native(`mul(3, decimal(4, 2))`, \[0.04\]), 0.12)

### md:all\_native(\[0.04\])

No.

### md:eval(`mul(3, decimal(4, 2))`, ?V)

- md:eval(`mul(3, decimal(4, 2))`, 0.12)

### md:eval\_args(\[3, 0.04\], ?W)

- md:eval\_args(\[3, 0.04\], \[3, 0.04\])

### md:apply(mul, \[3, 0.04\], ?X)

- md:apply(mul, \[3, 0.04\], 0.12)

### md:calculate(mul, \[3, 0.04\], ?Y)

- md:calculate(mul, \[3, 0.04\], 0.12)

### md:shortest(12, 2, ?Z)

- md:shortest(12, 2, 0.12)

### md:apply(div, \[80, 0.12\], ?A1)

- md:apply(div, \[80, 0.12\], 666.6666666666666666666666666666667)

### md:calculate(div, \[80, 0.12\], ?B1)

- md:calculate(div, \[80, 0.12\], 666.6666666666666666666666666666667)

### md:srl\_calculate(div, `decimal(80, 0)`, 0.12, `decimal(C1, D1)`)

- md:srl\_calculate(div, `decimal(80, 0)`, 0.12, 666.6666666666666666666666666666667)

### md:srl\_decimal\_places(3, 2000, ?E1)

- md:srl\_decimal\_places(3, 2000, 31)

### md:srl\_decimal\_factors(3, 2, 0, ?F1, ?G1)

- md:srl\_decimal\_factors(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors\_(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors(3, 5, 0, ?J1, ?K1)

- md:srl\_decimal\_factors(3, 5, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 5, 0, ?L1, ?M1)

- md:srl\_decimal\_factors\_(3, 5, 0, 3, 0)

### md:srl\_decimal\_precision(3, 2000, 3, 0, 0, ?N1)

- md:srl\_decimal\_precision(3, 2000, 3, 0, 0, 31)

### md:srl\_length(\["2", "0", "0", "0"\], ?O1)

- md:srl\_length(\["2", "0", "0", "0"\], 4)

### md:srl\_length\_(\["2", "0", "0", "0"\], 0, ?P1)

- md:srl\_length\_(\["2", "0", "0", "0"\], 0, 4)

### md:srl\_length\_(\["0", "0", "0"\], 1, ?Q1)

- md:srl\_length\_(\["0", "0", "0"\], 1, 4)

### md:srl\_length\_(\["0", "0"\], 2, ?R1)

- md:srl\_length\_(\["0", "0"\], 2, 4)

### md:srl\_length\_(\["0"\], 3, ?S1)

- md:srl\_length\_(\["0"\], 3, 4)

### md:srl\_length\_("\[\]", 4, ?T1)

- md:srl\_length\_("\[\]", 4, 4)

### md:srl\_length(\["3"\], ?U1)

- md:srl\_length(\["3"\], 1)

### md:srl\_length\_(\["3"\], 0, ?V1)

- md:srl\_length\_(\["3"\], 0, 1)

### md:srl\_length\_("\[\]", 1, ?W1)

- md:srl\_length\_("\[\]", 1, 1)

### md:srl\_decimal\_round(6666666666666666666666666666666666, 2, 3, ?X1)

- md:srl\_decimal\_round(6666666666666666666666666666666666, 2, 3, 6666666666666666666666666666666667)

### md:srl\_decimal\_round\_(1, 6666666666666666666666666666666666, ?Y1)

- md:srl\_decimal\_round\_(1, 6666666666666666666666666666666666, 6666666666666666666666666666666667)

### md:srl\_decimal\_quotient\_sign(8000, 12, 6666666666666666666666666666666667, ?Z1)

- md:srl\_decimal\_quotient\_sign(8000, 12, 6666666666666666666666666666666667, 6666666666666666666666666666666667)

### md:srl\_float\_operand(`decimal(80, 0)`)

No.

### md:shortest(6666666666666666666666666666666667, 31, ?A2)

- md:shortest(6666666666666666666666666666666667, 31, 666.6666666666666666666666666666667)

### md:apply(round, \[666.6666666666666666666666666666667\], ?B2)

- md:apply(round, \[666.6666666666666666666666666666667\], 667)

### md:calculate(round, \[666.6666666666666666666666666666667\], ?C2)

- md:calculate(round, \[666.6666666666666666666666666666667\], 667)

### md:srl\_decimal\_round(666, 6666666666666666666666666666667, 10000000000000000000000000000000, ?D2)

- md:srl\_decimal\_round(666, 6666666666666666666666666666667, 10000000000000000000000000000000, 667)

### md:srl\_decimal\_round\_(3333333333333333333333333333334, 666, ?E2)

- md:srl\_decimal\_round\_(3333333333333333333333333333334, 666, 667)

### md:apply(div, \[667, 1000\], ?F2)

- md:apply(div, \[667, 1000\], 0.667)

### md:calculate(div, \[667, 1000\], ?G2)

- md:calculate(div, \[667, 1000\], 0.667)

### md:srl\_calculate(div, `decimal(667, 0)`, `decimal(1000, 0)`, `decimal(H2, I2)`)

- md:srl\_calculate(div, `decimal(667, 0)`, `decimal(1000, 0)`, 0.667)

### md:srl\_decimal\_places(1000, 667, ?J2)

- md:srl\_decimal\_places(1000, 667, 3)

### md:srl\_decimal\_factors(1000, 2, 0, ?K2, ?L2)

- md:srl\_decimal\_factors(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(1000, 2, 0, ?M2, ?N2)

- md:srl\_decimal\_factors\_(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(500, 2, 1, ?O2, ?P2)

- md:srl\_decimal\_factors\_(500, 2, 1, 125, 3)

### md:srl\_decimal\_factors\_(250, 2, 2, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(250, 2, 2, 125, 3)

### md:srl\_decimal\_factors\_(125, 2, 3, ?S2, ?T2)

- md:srl\_decimal\_factors\_(125, 2, 3, 125, 3)

### md:srl\_decimal\_factors(125, 5, 0, ?U2, ?V2)

- md:srl\_decimal\_factors(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(125, 5, 0, ?W2, ?X2)

- md:srl\_decimal\_factors\_(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(25, 5, 1, ?Y2, ?Z2)

- md:srl\_decimal\_factors\_(25, 5, 1, 1, 3)

### md:srl\_decimal\_factors\_(5, 5, 2, ?A3, ?B3)

- md:srl\_decimal\_factors\_(5, 5, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 5, 3, ?C3, ?D3)

- md:srl\_decimal\_factors\_(1, 5, 3, 1, 3)

### md:srl\_decimal\_precision(1, 667, 1000, 3, 3, ?E3)

- md:srl\_decimal\_precision(1, 667, 1000, 3, 3, 3)

### md:srl\_decimal\_round(667, 0, 1000, ?F3)

- md:srl\_decimal\_round(667, 0, 1000, 667)

### md:srl\_decimal\_round\_(-1000, 667, ?G3)

- md:srl\_decimal\_round\_(-1000, 667, 667)

### md:srl\_decimal\_quotient\_sign(667, 1000, 667, ?H3)

- md:srl\_decimal\_quotient\_sign(667, 1000, 667, 667)

### md:srl\_float\_operand(`decimal(667, 0)`)

No.

### md:shortest(667, 3, ?I3)

- md:shortest(667, 3, 0.667)

### room(line8, ?E)

- room(line8, 0.1)

### md:number(0.1)

Yes.

### md:number(0.02)

Yes.

### md:is(?F, `div(round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))), 1000)`)

- md:is(1.667, `div(round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))), 1000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))), 1000)`, ?J3)

- md:eval(`div(round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))), 1000)`, 1.667)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)])))`, 1000\], ?K3)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)])))`, 1000\], \[1667, 1000\])

### md:eval(`round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)])))`, ?L3)

- md:eval(`round(div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)])))`, 1667)

### md:eval\_args(\[`div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))`\], ?M3)

- md:eval\_args(\[`div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))`\], \[1666.6666666666666666666666666666667\])

### md:eval(`div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))`, ?N3)

- md:eval(`div(struct('md:native', mul(1000, decimal(1, 1)), [decimal(1, 1)]), struct('md:native', mul(3, decimal(2, 2)), [decimal(2, 2)]))`, 1666.6666666666666666666666666666667)

### md:eval\_args(\[md:native(`mul(1000, decimal(1, 1))`, \[0.1\]), md:native(`mul(3, decimal(2, 2))`, \[0.02\])\], ?O3)

- md:eval\_args(\[md:native(`mul(1000, decimal(1, 1))`, \[0.1\]), md:native(`mul(3, decimal(2, 2))`, \[0.02\])\], \[100, 0.06\])

### md:eval(md:native(`mul(1000, decimal(1, 1))`, \[0.1\]), ?P3)

- md:eval(md:native(`mul(1000, decimal(1, 1))`, \[0.1\]), 100)

### md:all\_native(\[0.1\])

No.

### md:eval(`mul(1000, decimal(1, 1))`, ?Q3)

- md:eval(`mul(1000, decimal(1, 1))`, 100)

### md:eval\_args(\[1000, 0.1\], ?R3)

- md:eval\_args(\[1000, 0.1\], \[1000, 0.1\])

### md:apply(mul, \[1000, 0.1\], ?S3)

- md:apply(mul, \[1000, 0.1\], 100)

### md:calculate(mul, \[1000, 0.1\], ?T3)

- md:calculate(mul, \[1000, 0.1\], 100)

### md:shortest(1000, 1, ?U3)

- md:shortest(1000, 1, 100)

### md:shortest(100, 0, ?V3)

- md:shortest(100, 0, 100)

### md:eval(md:native(`mul(3, decimal(2, 2))`, \[0.02\]), ?W3)

- md:eval(md:native(`mul(3, decimal(2, 2))`, \[0.02\]), 0.06)

### md:all\_native(\[0.02\])

No.

### md:eval(`mul(3, decimal(2, 2))`, ?X3)

- md:eval(`mul(3, decimal(2, 2))`, 0.06)

### md:eval\_args(\[3, 0.02\], ?Y3)

- md:eval\_args(\[3, 0.02\], \[3, 0.02\])

### md:apply(mul, \[3, 0.02\], ?Z3)

- md:apply(mul, \[3, 0.02\], 0.06)

### md:calculate(mul, \[3, 0.02\], ?A4)

- md:calculate(mul, \[3, 0.02\], 0.06)

### md:shortest(6, 2, ?B4)

- md:shortest(6, 2, 0.06)

### md:apply(div, \[100, 0.06\], ?C4)

- md:apply(div, \[100, 0.06\], 1666.6666666666666666666666666666667)

### md:calculate(div, \[100, 0.06\], ?D4)

- md:calculate(div, \[100, 0.06\], 1666.6666666666666666666666666666667)

### md:srl\_calculate(div, `decimal(100, 0)`, 0.06, `decimal(E4, F4)`)

- md:srl\_calculate(div, `decimal(100, 0)`, 0.06, 1666.6666666666666666666666666666667)

### md:srl\_decimal\_places(3, 5000, ?G4)

- md:srl\_decimal\_places(3, 5000, 31)

### md:srl\_decimal\_precision(3, 5000, 3, 0, 0, ?H4)

- md:srl\_decimal\_precision(3, 5000, 3, 0, 0, 31)

### md:srl\_length(\["5", "0", "0", "0"\], ?I4)

- md:srl\_length(\["5", "0", "0", "0"\], 4)

### md:srl\_length\_(\["5", "0", "0", "0"\], 0, ?J4)

- md:srl\_length\_(\["5", "0", "0", "0"\], 0, 4)

### md:srl\_decimal\_round(16666666666666666666666666666666666, 2, 3, ?K4)

- md:srl\_decimal\_round(16666666666666666666666666666666666, 2, 3, 16666666666666666666666666666666667)

### md:srl\_decimal\_round\_(1, 16666666666666666666666666666666666, ?L4)

- md:srl\_decimal\_round\_(1, 16666666666666666666666666666666666, 16666666666666666666666666666666667)

### md:srl\_decimal\_quotient\_sign(10000, 6, 16666666666666666666666666666666667, ?M4)

- md:srl\_decimal\_quotient\_sign(10000, 6, 16666666666666666666666666666666667, 16666666666666666666666666666666667)

### md:srl\_float\_operand(`decimal(100, 0)`)

No.

### md:shortest(16666666666666666666666666666666667, 31, ?N4)

- md:shortest(16666666666666666666666666666666667, 31, 1666.6666666666666666666666666666667)

### md:apply(round, \[1666.6666666666666666666666666666667\], ?O4)

- md:apply(round, \[1666.6666666666666666666666666666667\], 1667)

### md:calculate(round, \[1666.6666666666666666666666666666667\], ?P4)

- md:calculate(round, \[1666.6666666666666666666666666666667\], 1667)

### md:srl\_decimal\_round(1666, 6666666666666666666666666666667, 10000000000000000000000000000000, ?Q4)

- md:srl\_decimal\_round(1666, 6666666666666666666666666666667, 10000000000000000000000000000000, 1667)

### md:srl\_decimal\_round\_(3333333333333333333333333333334, 1666, ?R4)

- md:srl\_decimal\_round\_(3333333333333333333333333333334, 1666, 1667)

### md:apply(div, \[1667, 1000\], ?S4)

- md:apply(div, \[1667, 1000\], 1.667)

### md:calculate(div, \[1667, 1000\], ?T4)

- md:calculate(div, \[1667, 1000\], 1.667)

### md:srl\_calculate(div, `decimal(1667, 0)`, `decimal(1000, 0)`, `decimal(U4, V4)`)

- md:srl\_calculate(div, `decimal(1667, 0)`, `decimal(1000, 0)`, 1.667)

### md:srl\_decimal\_places(1000, 1667, ?W4)

- md:srl\_decimal\_places(1000, 1667, 3)

### md:srl\_decimal\_precision(1, 1667, 1000, 3, 3, ?X4)

- md:srl\_decimal\_precision(1, 1667, 1000, 3, 3, 3)

### md:srl\_decimal\_round(1667, 0, 1000, ?Y4)

- md:srl\_decimal\_round(1667, 0, 1000, 1667)

### md:srl\_decimal\_round\_(-1000, 1667, ?Z4)

- md:srl\_decimal\_round\_(-1000, 1667, 1667)

### md:srl\_decimal\_quotient\_sign(1667, 1000, 1667, ?A5)

- md:srl\_decimal\_quotient\_sign(1667, 1000, 1667, 1667)

### md:srl\_float\_operand(`decimal(1667, 0)`)

No.

### md:shortest(1667, 3, ?B5)

- md:shortest(1667, 3, 1.667)

### md:number(10.12)

Yes.

### md:number(10)

Yes.

### md:number(10.2)

Yes.

### md:is(?C5, `min(struct('md:native', sub(decimal(1012, 2), 10), [decimal(1012, 2), 10]), struct('md:native', sub(decimal(102, 1), decimal(1012, 2)), [decimal(102, 1), decimal(1012, 2)]))`)

- md:is(0.08, `min(struct('md:native', sub(decimal(1012, 2), 10), [decimal(1012, 2), 10]), struct('md:native', sub(decimal(102, 1), decimal(1012, 2)), [decimal(102, 1), decimal(1012, 2)]))`)

### md:eval(`min(struct('md:native', sub(decimal(1012, 2), 10), [decimal(1012, 2), 10]), struct('md:native', sub(decimal(102, 1), decimal(1012, 2)), [decimal(102, 1), decimal(1012, 2)]))`, ?D5)

- md:eval(`min(struct('md:native', sub(decimal(1012, 2), 10), [decimal(1012, 2), 10]), struct('md:native', sub(decimal(102, 1), decimal(1012, 2)), [decimal(102, 1), decimal(1012, 2)]))`, 0.08)

### md:eval\_args(\[md:native(`sub(decimal(1012, 2), 10)`, \[10.12, 10\]), md:native(`sub(decimal(102, 1), decimal(1012, 2))`, \[10.2, 10.12\])\], ?E5)

- md:eval\_args(\[md:native(`sub(decimal(1012, 2), 10)`, \[10.12, 10\]), md:native(`sub(decimal(102, 1), decimal(1012, 2))`, \[10.2, 10.12\])\], \[0.12, 0.08\])

### md:eval(md:native(`sub(decimal(1012, 2), 10)`, \[10.12, 10\]), ?F5)

- md:eval(md:native(`sub(decimal(1012, 2), 10)`, \[10.12, 10\]), 0.12)

### md:all\_native(\[10.12, 10\])

No.

### md:eval(`sub(decimal(1012, 2), 10)`, ?G5)

- md:eval(`sub(decimal(1012, 2), 10)`, 0.12)

### md:eval\_args(\[10.12, 10\], ?H5)

- md:eval\_args(\[10.12, 10\], \[10.12, 10\])

### md:apply(sub, \[10.12, 10\], ?I5)

- md:apply(sub, \[10.12, 10\], 0.12)

### md:calculate(sub, \[10.12, 10\], ?J5)

- md:calculate(sub, \[10.12, 10\], 0.12)

### md:eval(md:native(`sub(decimal(102, 1), decimal(1012, 2))`, \[10.2, 10.12\]), ?K5)

- md:eval(md:native(`sub(decimal(102, 1), decimal(1012, 2))`, \[10.2, 10.12\]), 0.08)

### md:all\_native(\[10.2, 10.12\])

No.

### md:eval(`sub(decimal(102, 1), decimal(1012, 2))`, ?L5)

- md:eval(`sub(decimal(102, 1), decimal(1012, 2))`, 0.08)

### md:eval\_args(\[10.2, 10.12\], ?M5)

- md:eval\_args(\[10.2, 10.12\], \[10.2, 10.12\])

### md:apply(sub, \[10.2, 10.12\], ?N5)

- md:apply(sub, \[10.2, 10.12\], 0.08)

### md:calculate(sub, \[10.2, 10.12\], ?O5)

- md:calculate(sub, \[10.2, 10.12\], 0.08)

### md:shortest(8, 2, ?P5)

- md:shortest(8, 2, 0.08)

### md:apply(min, \[0.12, 0.08\], ?Q5)

- md:apply(min, \[0.12, 0.08\], 0.08)

### md:calculate(min, \[0.12, 0.08\], ?R5)

- md:calculate(min, \[0.12, 0.08\], 0.08)

### md:order(0.12, 0.08, ?S5)

- md:order(0.12, 0.08, "\>")

### md:srl\_compare(12, 8, ?T5)

- md:srl\_compare(12, 8, "\>")

### md:number(10.1)

Yes.

### md:is(?C5, `min(struct('md:native', sub(decimal(101, 1), 10), [decimal(101, 1), 10]), struct('md:native', sub(decimal(102, 1), decimal(101, 1)), [decimal(102, 1), decimal(101, 1)]))`)

- md:is(0.1, `min(struct('md:native', sub(decimal(101, 1), 10), [decimal(101, 1), 10]), struct('md:native', sub(decimal(102, 1), decimal(101, 1)), [decimal(102, 1), decimal(101, 1)]))`)

### md:eval(`min(struct('md:native', sub(decimal(101, 1), 10), [decimal(101, 1), 10]), struct('md:native', sub(decimal(102, 1), decimal(101, 1)), [decimal(102, 1), decimal(101, 1)]))`, ?U5)

- md:eval(`min(struct('md:native', sub(decimal(101, 1), 10), [decimal(101, 1), 10]), struct('md:native', sub(decimal(102, 1), decimal(101, 1)), [decimal(102, 1), decimal(101, 1)]))`, 0.1)

### md:eval\_args(\[md:native(`sub(decimal(101, 1), 10)`, \[10.1, 10\]), md:native(`sub(decimal(102, 1), decimal(101, 1))`, \[10.2, 10.1\])\], ?V5)

- md:eval\_args(\[md:native(`sub(decimal(101, 1), 10)`, \[10.1, 10\]), md:native(`sub(decimal(102, 1), decimal(101, 1))`, \[10.2, 10.1\])\], \[0.1, 0.1\])

### md:eval(md:native(`sub(decimal(101, 1), 10)`, \[10.1, 10\]), ?W5)

- md:eval(md:native(`sub(decimal(101, 1), 10)`, \[10.1, 10\]), 0.1)

### md:all\_native(\[10.1, 10\])

No.

### md:eval(`sub(decimal(101, 1), 10)`, ?X5)

- md:eval(`sub(decimal(101, 1), 10)`, 0.1)

### md:eval\_args(\[10.1, 10\], ?Y5)

- md:eval\_args(\[10.1, 10\], \[10.1, 10\])

### md:apply(sub, \[10.1, 10\], ?Z5)

- md:apply(sub, \[10.1, 10\], 0.1)

### md:calculate(sub, \[10.1, 10\], ?A6)

- md:calculate(sub, \[10.1, 10\], 0.1)

### md:shortest(1, 1, ?B6)

- md:shortest(1, 1, 0.1)

### md:eval(md:native(`sub(decimal(102, 1), decimal(101, 1))`, \[10.2, 10.1\]), ?C6)

- md:eval(md:native(`sub(decimal(102, 1), decimal(101, 1))`, \[10.2, 10.1\]), 0.1)

### md:all\_native(\[10.2, 10.1\])

No.

### md:eval(`sub(decimal(102, 1), decimal(101, 1))`, ?D6)

- md:eval(`sub(decimal(102, 1), decimal(101, 1))`, 0.1)

### md:eval\_args(\[10.2, 10.1\], ?E6)

- md:eval\_args(\[10.2, 10.1\], \[10.2, 10.1\])

### md:apply(sub, \[10.2, 10.1\], ?F6)

- md:apply(sub, \[10.2, 10.1\], 0.1)

### md:calculate(sub, \[10.2, 10.1\], ?G6)

- md:calculate(sub, \[10.2, 10.1\], 0.1)

### md:apply(min, \[0.1, 0.1\], ?H6)

- md:apply(min, \[0.1, 0.1\], 0.1)

### md:calculate(min, \[0.1, 0.1\], ?I6)

- md:calculate(min, \[0.1, 0.1\], 0.1)

### md:order(0.1, 0.1, ?J6)

- md:order(0.1, 0.1, "=")

### md:srl\_compare(1, 1, ?K6)

- md:srl\_compare(1, 1, "=")

### question 2(?L6)

- question 2(line8)

### capable(?M6)

- capable(line8)

### md:ordered(0.667)

Yes.

### md:number(0.667)

Yes.

### md:ordered(1.33)

Yes.

### md:number(1.33)

Yes.

### md:compare(ge, 0.667, 1.33)

No.

### md:order(0.667, 1.33, ?N6)

- md:order(0.667, 1.33, "\<")

### md:srl\_compare(667, 1330, ?O6)

- md:srl\_compare(667, 1330, "\<")

### md:ordered(1.667)

Yes.

### md:number(1.667)

Yes.

### md:compare(ge, 1.667, 1.33)

Yes.

### md:order(1.667, 1.33, ?P6)

- md:order(1.667, 1.33, "\>")

### md:srl\_compare(1667, 1330, ?Q6)

- md:srl\_compare(1667, 1330, "\>")

### question 3(?R6)

- question 3(line7)

### adjust(?S6)

- adjust(line7)

### md:compare(lt, 0.667, 1.33)

Yes.

### md:compare(lt, 1.667, 1.33)

No.

### check 1 holds(?T6)

- check 1 holds(line8)

### md:compare(ge, `sub(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, 10)

Yes.

### md:eval(`sub(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, ?U6)

- md:eval(`sub(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, 10.0202)

### md:eval\_args(\[10.1, `mul(decimal(399, 2), decimal(2, 2))`\], ?V6)

- md:eval\_args(\[10.1, `mul(decimal(399, 2), decimal(2, 2))`\], \[10.1, 0.0798\])

### md:eval(`mul(decimal(399, 2), decimal(2, 2))`, ?W6)

- md:eval(`mul(decimal(399, 2), decimal(2, 2))`, 0.0798)

### md:eval\_args(\[3.99, 0.02\], ?X6)

- md:eval\_args(\[3.99, 0.02\], \[3.99, 0.02\])

### md:apply(mul, \[3.99, 0.02\], ?Y6)

- md:apply(mul, \[3.99, 0.02\], 0.0798)

### md:calculate(mul, \[3.99, 0.02\], ?Z6)

- md:calculate(mul, \[3.99, 0.02\], 0.0798)

### md:shortest(798, 4, ?A7)

- md:shortest(798, 4, 0.0798)

### md:apply(sub, \[10.1, 0.0798\], ?B7)

- md:apply(sub, \[10.1, 0.0798\], 10.0202)

### md:calculate(sub, \[10.1, 0.0798\], ?C7)

- md:calculate(sub, \[10.1, 0.0798\], 10.0202)

### md:shortest(100202, 4, ?D7)

- md:shortest(100202, 4, 10.0202)

### md:order(10.0202, 10, ?E7)

- md:order(10.0202, 10, "\>")

### md:srl\_compare(100202, 100000, ?F7)

- md:srl\_compare(100202, 100000, "\>")

### md:compare(le, `add(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, 10.2)

Yes.

### md:eval(`add(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, ?G7)

- md:eval(`add(decimal(101, 1), mul(decimal(399, 2), decimal(2, 2)))`, 10.1798)

### md:apply(add, \[10.1, 0.0798\], ?H7)

- md:apply(add, \[10.1, 0.0798\], 10.1798)

### md:calculate(add, \[10.1, 0.0798\], ?I7)

- md:calculate(add, \[10.1, 0.0798\], 10.1798)

### md:shortest(101798, 4, ?J7)

- md:shortest(101798, 4, 10.1798)

### md:order(10.1798, 10.2, ?K7)

- md:order(10.1798, 10.2, "\<")

### md:srl\_compare(101798, 102000, ?L7)

- md:srl\_compare(101798, 102000, "\<")

### check 1 fails(?M7)

No answers.

### check 1 holds(line8)

Yes.

### check 2 holds(?N7)

- check 2 holds(line7)

### capable(line7)

No.

### md:count("\[\]", ?O7)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?P7)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Q7)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?R7)

No answers.

### check 2 holds(line7)

Yes.

### cpk(line7, 0.667)

Yes.

### cpk(line8, 1.667)

Yes.

### capable(line8)

Yes.

### adjust(line7)

Yes.
