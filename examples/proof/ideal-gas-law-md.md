# Proof in Logic Markdown

## Answers

### pressure(?cell, ?pascal)

- pressure(cell 1, 100000)

### nearAtmospheric(?cell)

- nearAtmospheric(cell 1)

## Check results

### pressure(?cell, ?pascal)

- [x] pressure(cell 1, 100000)

## Steps

### question 1(cell 1, 100000)

Clause 6, line 38:

?cell = cell 1, ?pascal = 100000

- pressure(cell 1, 100000)

### pressure(cell 1, 100000)

Clause 4, line 22:

?cell = cell 1, ?moles = 1, ?kelvin = 300, ?volume = 0.024, ?r = 8, ?pascal = 100000

- cell(cell 1, 1, 300, 0.024)
- gasConstant(8)
- ?volume must be a number or a date
- 0.024 \> 0
- ?moles must be a number
- ?r must be a number
- ?kelvin must be a number
- ?volume must be a number
- 100000 = 1 \* 8 \* 300 / 0.024

### question 2(cell 1)

Clause 8, line 39:

?cell = cell 1

- nearAtmospheric(cell 1)

### nearAtmospheric(cell 1)

Clause 5, line 29:

?cell = cell 1, ?pascal = 100000, ?low = 95000, ?high = 105000

- pressure(cell 1, 100000)
- band(95000, 105000)
- ?pascal must be a number or a date
- ?low must be a number or a date
- 100000 \> 95000
- ?pascal must be a number or a date
- ?high must be a number or a date
- 100000 \< 105000

### check 1 holds(cell 1, 100000)

Clause 10, line 45:

?cell = cell 1, ?pascal = 100000, ?moles = 1, ?kelvin = 300, ?volume = 0.024, ?r = 8

- pressure(cell 1, 100000)
- cell(cell 1, 1, 300, 0.024)
- gasConstant(8)
- ?pascal must be a number
- ?volume must be a number
- ?moles must be a number
- ?r must be a number
- ?kelvin must be a number
- 100000 \* 0.024 = 1 \* 8 \* 300

## Derived facts

### question 1(?A, ?B)

- question 1(cell 1, 100000)

### pressure(?A, ?B)

- pressure(cell 1, 100000)

### question 2(?A)

- question 2(cell 1)

### nearAtmospheric(?A)

- nearAtmospheric(cell 1)

### check 1 holds(?A, ?B)

- check 1 holds(cell 1, 100000)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(cell 1, 100000)

### pressure(?C, ?D)

- pressure(cell 1, 100000)

### md:ordered(0.024)

Yes.

### md:number(0.024)

Yes.

### md:compare(gt, 0.024, 0)

Yes.

### md:order(0.024, 0, ?E)

- md:order(0.024, 0, "\>")

### md:srl\_compare(24, 0, ?F)

- md:srl\_compare(24, 0, "\>")

### md:number(1)

Yes.

### md:number(8)

Yes.

### md:number(300)

Yes.

### md:is(?G, `div(struct('md:native', mul(mul(1, 8), 300), [1, 8, 300]), decimal(24, 3))`)

- md:is(100000, `div(struct('md:native', mul(mul(1, 8), 300), [1, 8, 300]), decimal(24, 3))`)

### md:eval(`div(struct('md:native', mul(mul(1, 8), 300), [1, 8, 300]), decimal(24, 3))`, ?H)

- md:eval(`div(struct('md:native', mul(mul(1, 8), 300), [1, 8, 300]), decimal(24, 3))`, 100000)

### md:eval\_args(\[md:native(`mul(mul(1, 8), 300)`, \[1, 8, 300\]), 0.024\], ?I)

- md:eval\_args(\[md:native(`mul(mul(1, 8), 300)`, \[1, 8, 300\]), 0.024\], \[2400, 0.024\])

### md:eval(md:native(`mul(mul(1, 8), 300)`, \[1, 8, 300\]), ?J)

- md:eval(md:native(`mul(mul(1, 8), 300)`, \[1, 8, 300\]), 2400)

### md:all\_native(\[1, 8, 300\])

Yes.

### md:all\_native(\[300\])

Yes.

### md:apply(div, \[2400, 0.024\], ?K)

- md:apply(div, \[2400, 0.024\], 100000)

### md:calculate(div, \[2400, 0.024\], ?L)

- md:calculate(div, \[2400, 0.024\], 100000)

### md:srl\_calculate(div, `decimal(2400, 0)`, 0.024, `decimal(M, N)`)

- md:srl\_calculate(div, `decimal(2400, 0)`, 0.024, `decimal(100000, 0)`)

### md:srl\_decimal\_places(1, 100000, ?O)

- md:srl\_decimal\_places(1, 100000, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?P, ?Q)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?R, ?S)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?T, ?U)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?V, ?W)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 100000, 1, 0, 0, ?X)

- md:srl\_decimal\_precision(1, 100000, 1, 0, 0, 0)

### md:srl\_decimal\_round(100000, 0, 1, ?Y)

- md:srl\_decimal\_round(100000, 0, 1, 100000)

### md:srl\_decimal\_round\_(-1, 100000, ?Z)

- md:srl\_decimal\_round\_(-1, 100000, 100000)

### md:srl\_decimal\_quotient\_sign(2400000, 24, 100000, ?A1)

- md:srl\_decimal\_quotient\_sign(2400000, 24, 100000, 100000)

### md:srl\_float\_operand(`decimal(2400, 0)`)

No.

### md:shortest(100000, 0, ?B1)

- md:shortest(100000, 0, 100000)

### question 2(?C1)

- question 2(cell 1)

### nearAtmospheric(?D1)

- nearAtmospheric(cell 1)

### md:ordered(100000)

Yes.

### md:number(100000)

Yes.

### md:ordered(95000)

Yes.

### md:number(95000)

Yes.

### md:compare(gt, 100000, 95000)

Yes.

### md:order(100000, 95000, ?E1)

- md:order(100000, 95000, "\>")

### md:srl\_compare(100000, 95000, ?F1)

- md:srl\_compare(100000, 95000, "\>")

### md:ordered(105000)

Yes.

### md:number(105000)

Yes.

### md:compare(lt, 100000, 105000)

Yes.

### md:order(100000, 105000, ?G1)

- md:order(100000, 105000, "\<")

### md:srl\_compare(100000, 105000, ?H1)

- md:srl\_compare(100000, 105000, "\<")

### check 1 holds(?I1, ?J1)

- check 1 holds(cell 1, 100000)

### md:compare(eq, md:native(`mul(100000, decimal(24, 3))`, \[100000, 0.024\]), md:native(`mul(mul(1, 8), 300)`, \[1, 8, 300\]))

Yes.

### md:eval(md:native(`mul(100000, decimal(24, 3))`, \[100000, 0.024\]), ?K1)

- md:eval(md:native(`mul(100000, decimal(24, 3))`, \[100000, 0.024\]), 2400)

### md:all\_native(\[100000, 0.024\])

No.

### md:eval(`mul(100000, decimal(24, 3))`, ?L1)

- md:eval(`mul(100000, decimal(24, 3))`, 2400)

### md:eval\_args(\[100000, 0.024\], ?M1)

- md:eval\_args(\[100000, 0.024\], \[100000, 0.024\])

### md:apply(mul, \[100000, 0.024\], ?N1)

- md:apply(mul, \[100000, 0.024\], 2400)

### md:calculate(mul, \[100000, 0.024\], ?O1)

- md:calculate(mul, \[100000, 0.024\], 2400)

### md:shortest(2400000, 3, ?P1)

- md:shortest(2400000, 3, 2400)

### md:shortest(240000, 2, ?Q1)

- md:shortest(240000, 2, 2400)

### md:shortest(24000, 1, ?R1)

- md:shortest(24000, 1, 2400)

### md:shortest(2400, 0, ?S1)

- md:shortest(2400, 0, 2400)

### md:order(2400, 2400, ?T1)

- md:order(2400, 2400, "=")

### md:srl\_compare(2400, 2400, ?U1)

- md:srl\_compare(2400, 2400, "=")

### check 1 fails(?V1, ?W1)

No answers.

### check 1 holds(cell 1, 100000)

Yes.

### pressure(cell 1, 100000)

Yes.

### nearAtmospheric(cell 1)

Yes.
