# Proof in Logic Markdown

## Answers

### chance(?fault, ?weight, ?total, ?chance)

- chance(paper jam, 18000, 37200, 0.483871)
- chance(network loss, 14250, 37200, 0.383065)
- chance(power loss, 4950, 37200, 0.133065)

### likely(?fault)

- likely(paper jam)

## Check results

### total(?total)

- [x] total(37200)

### likely(?fault)

- [x] likely(paper jam)

## Steps

### question 1(paper jam, 18000, 37200, 0.483871)

Clause 9, line 52:

?fault = paper jam, ?weight = 18000, ?total = 37200, ?chance = 0.483871

- chance(paper jam, 18000, 37200, 0.483871)

### chance(paper jam, 18000, 37200, 0.483871)

Clause 6, line 31:

?fault = paper jam, ?weight = 18000, ?total = 37200, ?chance = 0.483871

- weight(paper jam, 18000)
- total(37200)
- ?weight must be a number
- ?total must be a number
- 0.483871 = round(1000000 \* 18000 / 37200) / 1000000

### weight(paper jam, 18000)

Clause 4, line 20:

?fault = paper jam, ?often = 20, ?jam = 90, ?offline = 10, ?weight = 18000

- fault(paper jam, 20, 90, 10)
- ?often must be a number
- ?jam must be a number
- ?offline must be a number
- 18000 = 20 \* 90 \* 10

### total(37200)

Clause 5, line 25:

?weight = ?A, ?fault = ?B, `List0` = \[4950, 14250, 18000\], ?total = 37200

- every ?A for weight(?B, ?A), ?weight must be a number: \[4950, 14250, 18000\]
- 37200 = sum(\[4950, 14250, 18000\])

### 37200 = sum(\[4950, 14250, 18000\])

Clause 199:

`L` = \[4950, 14250, 18000\], `N` = 37200

- md:added(\[4950, 14250, 18000\], 0, none, 37200)

### question 1(network loss, 14250, 37200, 0.383065)

Clause 9, line 52:

?fault = network loss, ?weight = 14250, ?total = 37200, ?chance = 0.383065

- chance(network loss, 14250, 37200, 0.383065)

### chance(network loss, 14250, 37200, 0.383065)

Clause 6, line 31:

?fault = network loss, ?weight = 14250, ?total = 37200, ?chance = 0.383065

- weight(network loss, 14250)
- total(37200)
- ?weight must be a number
- ?total must be a number
- 0.383065 = round(1000000 \* 14250 / 37200) / 1000000

### weight(network loss, 14250)

Clause 4, line 20:

?fault = network loss, ?often = 30, ?jam = 5, ?offline = 95, ?weight = 14250

- fault(network loss, 30, 5, 95)
- ?often must be a number
- ?jam must be a number
- ?offline must be a number
- 14250 = 30 \* 5 \* 95

### question 1(power loss, 4950, 37200, 0.133065)

Clause 9, line 52:

?fault = power loss, ?weight = 4950, ?total = 37200, ?chance = 0.133065

- chance(power loss, 4950, 37200, 0.133065)

### chance(power loss, 4950, 37200, 0.133065)

Clause 6, line 31:

?fault = power loss, ?weight = 4950, ?total = 37200, ?chance = 0.133065

- weight(power loss, 4950)
- total(37200)
- ?weight must be a number
- ?total must be a number
- 0.133065 = round(1000000 \* 4950 / 37200) / 1000000

### weight(power loss, 4950)

Clause 4, line 20:

?fault = power loss, ?often = 50, ?jam = 1, ?offline = 99, ?weight = 4950

- fault(power loss, 50, 1, 99)
- ?often must be a number
- ?jam must be a number
- ?offline must be a number
- 4950 = 50 \* 1 \* 99

### question 2(paper jam)

Clause 11, line 53:

?fault = paper jam

- likely(paper jam)

### likely(paper jam)

Clause 7, line 37:

?fault = paper jam, ?weight = 18000, ?any = ?C, ?other = ?D, `List0` = \[4950, 14250, 18000\], `Total0` = 18000

- weight(paper jam, 18000)
- every ?C for weight(?D, ?C), ?any must be a number or a date: \[4950, 14250, 18000\]
- 18000 = max(\[4950, 14250, 18000\])
- ?weight must be a number
- 18000 = 18000

### 18000 = max(\[4950, 14250, 18000\])

Clause 206:

`A` = 4950, `As` = \[14250, 18000\], `V` = 18000

- md:furthest(max, \[14250, 18000\], 4950, 18000)

### check 1 holds(37200)

Clause 13, line 59:

?total = 37200, ?chance = ?E, ?fault = ?F, ?weight = ?G, `List0` = \[0.133065, 0.383065, 0.483871\], `Total0` = 1.000001, ?often = ?H, ?fault_1 = ?I, ?jam = ?J, ?offline = ?K, `List1` = \[20, 30, 50\], `Total1` = 100

- total(37200)
- every ?E for chance(?F, ?G, 37200, ?E), ?chance must be a number: \[0.133065, 0.383065, 0.483871\]
- 1.000001 = sum(\[0.133065, 0.383065, 0.483871\])
- abs(1.000001 - 1) \< 0.00001
- every ?H for fault(?I, ?H, ?J, ?K), ?often must be a number: \[20, 30, 50\]
- 100 = sum(\[20, 30, 50\])
- 100 = 100

### 1.000001 = sum(\[0.133065, 0.383065, 0.483871\])

Clause 199:

`L` = \[0.133065, 0.383065, 0.483871\], `N` = 1.000001

- md:added(\[0.133065, 0.383065, 0.483871\], 0, none, 1.000001)

### 100 = sum(\[20, 30, 50\])

Clause 199:

`L` = \[20, 30, 50\], `N` = 100

- md:added(\[20, 30, 50\], 0, none, 100)

### check 2 holds(paper jam)

Clause 17, line 66:

?fault = paper jam, `List0` = "\[\]", `Total0` = 0

- likely(paper jam)
- every "\[\]" for beaten(paper jam): \[\]
- 0 = count(\[\])
- 0 = 0

### beaten(network loss)

Clause 8, line 44:

?fault = network loss, ?weight = 14250, ?other = paper jam, ?more = 18000

- weight(network loss, 14250)
- weight(paper jam, 18000)
- ?more must be a number or a date
- ?weight must be a number or a date
- 18000 \> 14250

### beaten(power loss)

Clause 8, line 44:

?fault = power loss, ?weight = 4950, ?other = paper jam, ?more = 18000

- weight(power loss, 4950)
- weight(paper jam, 18000)
- ?more must be a number or a date
- ?weight must be a number or a date
- 18000 \> 4950

## Derived facts

### question 1(?L, ?M, ?N, ?O)

- question 1(paper jam, 18000, 37200, 0.483871)
- question 1(network loss, 14250, 37200, 0.383065)
- question 1(power loss, 4950, 37200, 0.133065)

### chance(?L, ?M, ?N, ?O)

- chance(paper jam, 18000, 37200, 0.483871)
- chance(network loss, 14250, 37200, 0.383065)
- chance(power loss, 4950, 37200, 0.133065)

### weight(?L, ?M)

- weight(paper jam, 18000)
- weight(network loss, 14250)
- weight(power loss, 4950)

### total(?L)

- total(37200)

### question 2(?L)

- question 2(paper jam)

### likely(?L)

- likely(paper jam)

### check 1 holds(?L)

- check 1 holds(37200)

### check 1 fails(?L)

No answers.

### check 2 holds(?L)

- check 2 holds(paper jam)

### beaten(?L)

- beaten(network loss)
- beaten(power loss)

### check 2 fails(?L)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(paper jam, 18000, 37200, 0.483871)
- question 1(network loss, 14250, 37200, 0.383065)
- question 1(power loss, 4950, 37200, 0.133065)

### chance(?E, ?F, ?G, ?H)

- chance(paper jam, 18000, 37200, 0.483871)
- chance(network loss, 14250, 37200, 0.383065)
- chance(power loss, 4950, 37200, 0.133065)

### weight(?I, ?J)

- weight(paper jam, 18000)
- weight(network loss, 14250)
- weight(power loss, 4950)

### total(?K)

- total(37200)

### md:number(18000)

Yes.

### md:number(37200)

Yes.

### md:is(?L, `div(round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200)), 1000000)`)

- md:is(0.483871, `div(round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200)), 1000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200)), 1000000)`, ?M)

- md:eval(`div(round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200)), 1000000)`, 0.483871)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200))`, 1000000\], ?N)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200))`, 1000000\], \[483871, 1000000\])

### md:eval(`round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200))`, ?O)

- md:eval(`round(div(struct('md:native', mul(1000000, 18000), [18000]), 37200))`, 483871)

### md:eval\_args(\[`div(struct('md:native', mul(1000000, 18000), [18000]), 37200)`\], ?P)

- md:eval\_args(\[`div(struct('md:native', mul(1000000, 18000), [18000]), 37200)`\], \[483870.9677419354838709677419354839\])

### md:eval(`div(struct('md:native', mul(1000000, 18000), [18000]), 37200)`, ?Q)

- md:eval(`div(struct('md:native', mul(1000000, 18000), [18000]), 37200)`, 483870.9677419354838709677419354839)

### md:eval\_args(\[md:native(`mul(1000000, 18000)`, \[18000\]), 37200\], ?R)

- md:eval\_args(\[md:native(`mul(1000000, 18000)`, \[18000\]), 37200\], \[18000000000, 37200\])

### md:eval(md:native(`mul(1000000, 18000)`, \[18000\]), ?S)

- md:eval(md:native(`mul(1000000, 18000)`, \[18000\]), 18000000000)

### md:all\_native(\[18000\])

Yes.

### md:apply(div, \[18000000000, 37200\], ?T)

- md:apply(div, \[18000000000, 37200\], 483870.9677419354838709677419354839)

### md:calculate(div, \[18000000000, 37200\], ?U)

- md:calculate(div, \[18000000000, 37200\], 483870.9677419354838709677419354839)

### md:srl\_calculate(div, `decimal(18000000000, 0)`, `decimal(37200, 0)`, `decimal(V, W)`)

- md:srl\_calculate(div, `decimal(18000000000, 0)`, `decimal(37200, 0)`, 483870.9677419354838709677419354839)

### md:srl\_decimal\_places(31, 15000000, ?X)

- md:srl\_decimal\_places(31, 15000000, 28)

### md:srl\_decimal\_factors(31, 2, 0, ?Y, ?Z)

- md:srl\_decimal\_factors(31, 2, 0, 31, 0)

### md:srl\_decimal\_factors\_(31, 2, 0, ?A1, ?B1)

- md:srl\_decimal\_factors\_(31, 2, 0, 31, 0)

### md:srl\_decimal\_factors(31, 5, 0, ?C1, ?D1)

- md:srl\_decimal\_factors(31, 5, 0, 31, 0)

### md:srl\_decimal\_factors\_(31, 5, 0, ?E1, ?F1)

- md:srl\_decimal\_factors\_(31, 5, 0, 31, 0)

### md:srl\_decimal\_precision(31, 15000000, 31, 0, 0, ?G1)

- md:srl\_decimal\_precision(31, 15000000, 31, 0, 0, 28)

### md:srl\_length(\["1", "5", "0", "0", "0", "0", "0", "0"\], ?H1)

- md:srl\_length(\["1", "5", "0", "0", "0", "0", "0", "0"\], 8)

### md:srl\_length\_(\["1", "5", "0", "0", "0", "0", "0", "0"\], 0, ?I1)

- md:srl\_length\_(\["1", "5", "0", "0", "0", "0", "0", "0"\], 0, 8)

### md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0"\], 1, ?J1)

- md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0"\], 1, 8)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 2, ?K1)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 2, 8)

### md:srl\_length\_(\["0", "0", "0", "0", "0"\], 3, ?L1)

- md:srl\_length\_(\["0", "0", "0", "0", "0"\], 3, 8)

### md:srl\_length\_(\["0", "0", "0", "0"\], 4, ?M1)

- md:srl\_length\_(\["0", "0", "0", "0"\], 4, 8)

### md:srl\_length\_(\["0", "0", "0"\], 5, ?N1)

- md:srl\_length\_(\["0", "0", "0"\], 5, 8)

### md:srl\_length\_(\["0", "0"\], 6, ?O1)

- md:srl\_length\_(\["0", "0"\], 6, 8)

### md:srl\_length\_(\["0"\], 7, ?P1)

- md:srl\_length\_(\["0"\], 7, 8)

### md:srl\_length\_("\[\]", 8, ?Q1)

- md:srl\_length\_("\[\]", 8, 8)

### md:srl\_length(\["3", "1"\], ?R1)

- md:srl\_length(\["3", "1"\], 2)

### md:srl\_length\_(\["3", "1"\], 0, ?S1)

- md:srl\_length\_(\["3", "1"\], 0, 2)

### md:srl\_length\_(\["1"\], 1, ?T1)

- md:srl\_length\_(\["1"\], 1, 2)

### md:srl\_length\_("\[\]", 2, ?U1)

- md:srl\_length\_("\[\]", 2, 2)

### md:srl\_decimal\_round(4838709677419354838709677419354838, 22, 31, ?V1)

- md:srl\_decimal\_round(4838709677419354838709677419354838, 22, 31, 4838709677419354838709677419354839)

### md:srl\_decimal\_round\_(13, 4838709677419354838709677419354838, ?W1)

- md:srl\_decimal\_round\_(13, 4838709677419354838709677419354838, 4838709677419354838709677419354839)

### md:srl\_decimal\_quotient\_sign(18000000000, 37200, 4838709677419354838709677419354839, ?X1)

- md:srl\_decimal\_quotient\_sign(18000000000, 37200, 4838709677419354838709677419354839, 4838709677419354838709677419354839)

### md:srl\_float\_operand(`decimal(18000000000, 0)`)

No.

### md:shortest(4838709677419354838709677419354839, 28, ?Y1)

- md:shortest(4838709677419354838709677419354839, 28, 483870.9677419354838709677419354839)

### md:apply(round, \[483870.9677419354838709677419354839\], ?Z1)

- md:apply(round, \[483870.9677419354838709677419354839\], 483871)

### md:calculate(round, \[483870.9677419354838709677419354839\], ?A2)

- md:calculate(round, \[483870.9677419354838709677419354839\], 483871)

### md:srl\_decimal\_round(483870, 9677419354838709677419354839, 10000000000000000000000000000, ?B2)

- md:srl\_decimal\_round(483870, 9677419354838709677419354839, 10000000000000000000000000000, 483871)

### md:srl\_decimal\_round\_(9354838709677419354838709678, 483870, ?C2)

- md:srl\_decimal\_round\_(9354838709677419354838709678, 483870, 483871)

### md:apply(div, \[483871, 1000000\], ?D2)

- md:apply(div, \[483871, 1000000\], 0.483871)

### md:calculate(div, \[483871, 1000000\], ?E2)

- md:calculate(div, \[483871, 1000000\], 0.483871)

### md:srl\_calculate(div, `decimal(483871, 0)`, `decimal(1000000, 0)`, `decimal(F2, G2)`)

- md:srl\_calculate(div, `decimal(483871, 0)`, `decimal(1000000, 0)`, 0.483871)

### md:srl\_decimal\_places(1000000, 483871, ?H2)

- md:srl\_decimal\_places(1000000, 483871, 6)

### md:srl\_decimal\_factors(1000000, 2, 0, ?I2, ?J2)

- md:srl\_decimal\_factors(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(1000000, 2, 0, ?K2, ?L2)

- md:srl\_decimal\_factors\_(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(500000, 2, 1, ?M2, ?N2)

- md:srl\_decimal\_factors\_(500000, 2, 1, 15625, 6)

### md:srl\_decimal\_factors\_(250000, 2, 2, ?O2, ?P2)

- md:srl\_decimal\_factors\_(250000, 2, 2, 15625, 6)

### md:srl\_decimal\_factors\_(125000, 2, 3, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(125000, 2, 3, 15625, 6)

### md:srl\_decimal\_factors\_(62500, 2, 4, ?S2, ?T2)

- md:srl\_decimal\_factors\_(62500, 2, 4, 15625, 6)

### md:srl\_decimal\_factors\_(31250, 2, 5, ?U2, ?V2)

- md:srl\_decimal\_factors\_(31250, 2, 5, 15625, 6)

### md:srl\_decimal\_factors\_(15625, 2, 6, ?W2, ?X2)

- md:srl\_decimal\_factors\_(15625, 2, 6, 15625, 6)

### md:srl\_decimal\_factors(15625, 5, 0, ?Y2, ?Z2)

- md:srl\_decimal\_factors(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(15625, 5, 0, ?A3, ?B3)

- md:srl\_decimal\_factors\_(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(3125, 5, 1, ?C3, ?D3)

- md:srl\_decimal\_factors\_(3125, 5, 1, 1, 6)

### md:srl\_decimal\_factors\_(625, 5, 2, ?E3, ?F3)

- md:srl\_decimal\_factors\_(625, 5, 2, 1, 6)

### md:srl\_decimal\_factors\_(125, 5, 3, ?G3, ?H3)

- md:srl\_decimal\_factors\_(125, 5, 3, 1, 6)

### md:srl\_decimal\_factors\_(25, 5, 4, ?I3, ?J3)

- md:srl\_decimal\_factors\_(25, 5, 4, 1, 6)

### md:srl\_decimal\_factors\_(5, 5, 5, ?K3, ?L3)

- md:srl\_decimal\_factors\_(5, 5, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 5, 6, ?M3, ?N3)

- md:srl\_decimal\_factors\_(1, 5, 6, 1, 6)

### md:srl\_decimal\_precision(1, 483871, 1000000, 6, 6, ?O3)

- md:srl\_decimal\_precision(1, 483871, 1000000, 6, 6, 6)

### md:srl\_decimal\_round(483871, 0, 1000000, ?P3)

- md:srl\_decimal\_round(483871, 0, 1000000, 483871)

### md:srl\_decimal\_round\_(-1000000, 483871, ?Q3)

- md:srl\_decimal\_round\_(-1000000, 483871, 483871)

### md:srl\_decimal\_quotient\_sign(483871, 1000000, 483871, ?R3)

- md:srl\_decimal\_quotient\_sign(483871, 1000000, 483871, 483871)

### md:srl\_float\_operand(`decimal(483871, 0)`)

No.

### md:shortest(483871, 6, ?S3)

- md:shortest(483871, 6, 0.483871)

### md:number(14250)

Yes.

### md:is(?L, `div(round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200)), 1000000)`)

- md:is(0.383065, `div(round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200)), 1000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200)), 1000000)`, ?T3)

- md:eval(`div(round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200)), 1000000)`, 0.383065)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200))`, 1000000\], ?U3)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200))`, 1000000\], \[383065, 1000000\])

### md:eval(`round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200))`, ?V3)

- md:eval(`round(div(struct('md:native', mul(1000000, 14250), [14250]), 37200))`, 383065)

### md:eval\_args(\[`div(struct('md:native', mul(1000000, 14250), [14250]), 37200)`\], ?W3)

- md:eval\_args(\[`div(struct('md:native', mul(1000000, 14250), [14250]), 37200)`\], \[383064.5161290322580645161290322581\])

### md:eval(`div(struct('md:native', mul(1000000, 14250), [14250]), 37200)`, ?X3)

- md:eval(`div(struct('md:native', mul(1000000, 14250), [14250]), 37200)`, 383064.5161290322580645161290322581)

### md:eval\_args(\[md:native(`mul(1000000, 14250)`, \[14250\]), 37200\], ?Y3)

- md:eval\_args(\[md:native(`mul(1000000, 14250)`, \[14250\]), 37200\], \[14250000000, 37200\])

### md:eval(md:native(`mul(1000000, 14250)`, \[14250\]), ?Z3)

- md:eval(md:native(`mul(1000000, 14250)`, \[14250\]), 14250000000)

### md:all\_native(\[14250\])

Yes.

### md:apply(div, \[14250000000, 37200\], ?A4)

- md:apply(div, \[14250000000, 37200\], 383064.5161290322580645161290322581)

### md:calculate(div, \[14250000000, 37200\], ?B4)

- md:calculate(div, \[14250000000, 37200\], 383064.5161290322580645161290322581)

### md:srl\_calculate(div, `decimal(14250000000, 0)`, `decimal(37200, 0)`, `decimal(C4, D4)`)

- md:srl\_calculate(div, `decimal(14250000000, 0)`, `decimal(37200, 0)`, 383064.5161290322580645161290322581)

### md:srl\_decimal\_places(31, 11875000, ?E4)

- md:srl\_decimal\_places(31, 11875000, 28)

### md:srl\_decimal\_precision(31, 11875000, 31, 0, 0, ?F4)

- md:srl\_decimal\_precision(31, 11875000, 31, 0, 0, 28)

### md:srl\_length(\["1", "1", "8", "7", "5", "0", "0", "0"\], ?G4)

- md:srl\_length(\["1", "1", "8", "7", "5", "0", "0", "0"\], 8)

### md:srl\_length\_(\["1", "1", "8", "7", "5", "0", "0", "0"\], 0, ?H4)

- md:srl\_length\_(\["1", "1", "8", "7", "5", "0", "0", "0"\], 0, 8)

### md:srl\_length\_(\["1", "8", "7", "5", "0", "0", "0"\], 1, ?I4)

- md:srl\_length\_(\["1", "8", "7", "5", "0", "0", "0"\], 1, 8)

### md:srl\_length\_(\["8", "7", "5", "0", "0", "0"\], 2, ?J4)

- md:srl\_length\_(\["8", "7", "5", "0", "0", "0"\], 2, 8)

### md:srl\_length\_(\["7", "5", "0", "0", "0"\], 3, ?K4)

- md:srl\_length\_(\["7", "5", "0", "0", "0"\], 3, 8)

### md:srl\_length\_(\["5", "0", "0", "0"\], 4, ?L4)

- md:srl\_length\_(\["5", "0", "0", "0"\], 4, 8)

### md:srl\_decimal\_round(3830645161290322580645161290322580, 20, 31, ?M4)

- md:srl\_decimal\_round(3830645161290322580645161290322580, 20, 31, 3830645161290322580645161290322581)

### md:srl\_decimal\_round\_(9, 3830645161290322580645161290322580, ?N4)

- md:srl\_decimal\_round\_(9, 3830645161290322580645161290322580, 3830645161290322580645161290322581)

### md:srl\_decimal\_quotient\_sign(14250000000, 37200, 3830645161290322580645161290322581, ?O4)

- md:srl\_decimal\_quotient\_sign(14250000000, 37200, 3830645161290322580645161290322581, 3830645161290322580645161290322581)

### md:srl\_float\_operand(`decimal(14250000000, 0)`)

No.

### md:shortest(3830645161290322580645161290322581, 28, ?P4)

- md:shortest(3830645161290322580645161290322581, 28, 383064.5161290322580645161290322581)

### md:apply(round, \[383064.5161290322580645161290322581\], ?Q4)

- md:apply(round, \[383064.5161290322580645161290322581\], 383065)

### md:calculate(round, \[383064.5161290322580645161290322581\], ?R4)

- md:calculate(round, \[383064.5161290322580645161290322581\], 383065)

### md:srl\_decimal\_round(383064, 5161290322580645161290322581, 10000000000000000000000000000, ?S4)

- md:srl\_decimal\_round(383064, 5161290322580645161290322581, 10000000000000000000000000000, 383065)

### md:srl\_decimal\_round\_(322580645161290322580645162, 383064, ?T4)

- md:srl\_decimal\_round\_(322580645161290322580645162, 383064, 383065)

### md:apply(div, \[383065, 1000000\], ?U4)

- md:apply(div, \[383065, 1000000\], 0.383065)

### md:calculate(div, \[383065, 1000000\], ?V4)

- md:calculate(div, \[383065, 1000000\], 0.383065)

### md:srl\_calculate(div, `decimal(383065, 0)`, `decimal(1000000, 0)`, `decimal(W4, X4)`)

- md:srl\_calculate(div, `decimal(383065, 0)`, `decimal(1000000, 0)`, 0.383065)

### md:srl\_decimal\_places(200000, 76613, ?Y4)

- md:srl\_decimal\_places(200000, 76613, 6)

### md:srl\_decimal\_factors(200000, 2, 0, ?Z4, ?A5)

- md:srl\_decimal\_factors(200000, 2, 0, 3125, 6)

### md:srl\_decimal\_factors\_(200000, 2, 0, ?B5, ?C5)

- md:srl\_decimal\_factors\_(200000, 2, 0, 3125, 6)

### md:srl\_decimal\_factors\_(100000, 2, 1, ?D5, ?E5)

- md:srl\_decimal\_factors\_(100000, 2, 1, 3125, 6)

### md:srl\_decimal\_factors\_(50000, 2, 2, ?F5, ?G5)

- md:srl\_decimal\_factors\_(50000, 2, 2, 3125, 6)

### md:srl\_decimal\_factors\_(25000, 2, 3, ?H5, ?I5)

- md:srl\_decimal\_factors\_(25000, 2, 3, 3125, 6)

### md:srl\_decimal\_factors\_(12500, 2, 4, ?J5, ?K5)

- md:srl\_decimal\_factors\_(12500, 2, 4, 3125, 6)

### md:srl\_decimal\_factors\_(6250, 2, 5, ?L5, ?M5)

- md:srl\_decimal\_factors\_(6250, 2, 5, 3125, 6)

### md:srl\_decimal\_factors\_(3125, 2, 6, ?N5, ?O5)

- md:srl\_decimal\_factors\_(3125, 2, 6, 3125, 6)

### md:srl\_decimal\_factors(3125, 5, 0, ?P5, ?Q5)

- md:srl\_decimal\_factors(3125, 5, 0, 1, 5)

### md:srl\_decimal\_factors\_(3125, 5, 0, ?R5, ?S5)

- md:srl\_decimal\_factors\_(3125, 5, 0, 1, 5)

### md:srl\_decimal\_factors\_(625, 5, 1, ?T5, ?U5)

- md:srl\_decimal\_factors\_(625, 5, 1, 1, 5)

### md:srl\_decimal\_factors\_(125, 5, 2, ?V5, ?W5)

- md:srl\_decimal\_factors\_(125, 5, 2, 1, 5)

### md:srl\_decimal\_factors\_(25, 5, 3, ?X5, ?Y5)

- md:srl\_decimal\_factors\_(25, 5, 3, 1, 5)

### md:srl\_decimal\_factors\_(5, 5, 4, ?Z5, ?A6)

- md:srl\_decimal\_factors\_(5, 5, 4, 1, 5)

### md:srl\_decimal\_factors\_(1, 5, 5, ?B6, ?C6)

- md:srl\_decimal\_factors\_(1, 5, 5, 1, 5)

### md:srl\_decimal\_precision(1, 76613, 200000, 6, 5, ?D6)

- md:srl\_decimal\_precision(1, 76613, 200000, 6, 5, 6)

### md:srl\_decimal\_round(383065, 0, 200000, ?E6)

- md:srl\_decimal\_round(383065, 0, 200000, 383065)

### md:srl\_decimal\_round\_(-200000, 383065, ?F6)

- md:srl\_decimal\_round\_(-200000, 383065, 383065)

### md:srl\_decimal\_quotient\_sign(383065, 1000000, 383065, ?G6)

- md:srl\_decimal\_quotient\_sign(383065, 1000000, 383065, 383065)

### md:srl\_float\_operand(`decimal(383065, 0)`)

No.

### md:shortest(383065, 6, ?H6)

- md:shortest(383065, 6, 0.383065)

### md:number(4950)

Yes.

### md:is(?L, `div(round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200)), 1000000)`)

- md:is(0.133065, `div(round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200)), 1000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200)), 1000000)`, ?I6)

- md:eval(`div(round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200)), 1000000)`, 0.133065)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200))`, 1000000\], ?J6)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200))`, 1000000\], \[133065, 1000000\])

### md:eval(`round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200))`, ?K6)

- md:eval(`round(div(struct('md:native', mul(1000000, 4950), [4950]), 37200))`, 133065)

### md:eval\_args(\[`div(struct('md:native', mul(1000000, 4950), [4950]), 37200)`\], ?L6)

- md:eval\_args(\[`div(struct('md:native', mul(1000000, 4950), [4950]), 37200)`\], \[133064.51612903225806451612903225806\])

### md:eval(`div(struct('md:native', mul(1000000, 4950), [4950]), 37200)`, ?M6)

- md:eval(`div(struct('md:native', mul(1000000, 4950), [4950]), 37200)`, 133064.51612903225806451612903225806)

### md:eval\_args(\[md:native(`mul(1000000, 4950)`, \[4950\]), 37200\], ?N6)

- md:eval\_args(\[md:native(`mul(1000000, 4950)`, \[4950\]), 37200\], \[4950000000, 37200\])

### md:eval(md:native(`mul(1000000, 4950)`, \[4950\]), ?O6)

- md:eval(md:native(`mul(1000000, 4950)`, \[4950\]), 4950000000)

### md:all\_native(\[4950\])

Yes.

### md:apply(div, \[4950000000, 37200\], ?P6)

- md:apply(div, \[4950000000, 37200\], 133064.51612903225806451612903225806)

### md:calculate(div, \[4950000000, 37200\], ?Q6)

- md:calculate(div, \[4950000000, 37200\], 133064.51612903225806451612903225806)

### md:srl\_calculate(div, `decimal(4950000000, 0)`, `decimal(37200, 0)`, `decimal(R6, S6)`)

- md:srl\_calculate(div, `decimal(4950000000, 0)`, `decimal(37200, 0)`, 133064.51612903225806451612903225806)

### md:srl\_decimal\_places(31, 4125000, ?T6)

- md:srl\_decimal\_places(31, 4125000, 29)

### md:srl\_decimal\_precision(31, 4125000, 31, 0, 0, ?U6)

- md:srl\_decimal\_precision(31, 4125000, 31, 0, 0, 29)

### md:srl\_length(\["4", "1", "2", "5", "0", "0", "0"\], ?V6)

- md:srl\_length(\["4", "1", "2", "5", "0", "0", "0"\], 7)

### md:srl\_length\_(\["4", "1", "2", "5", "0", "0", "0"\], 0, ?W6)

- md:srl\_length\_(\["4", "1", "2", "5", "0", "0", "0"\], 0, 7)

### md:srl\_length\_(\["1", "2", "5", "0", "0", "0"\], 1, ?X6)

- md:srl\_length\_(\["1", "2", "5", "0", "0", "0"\], 1, 7)

### md:srl\_length\_(\["2", "5", "0", "0", "0"\], 2, ?Y6)

- md:srl\_length\_(\["2", "5", "0", "0", "0"\], 2, 7)

### md:srl\_length\_(\["5", "0", "0", "0"\], 3, ?Z6)

- md:srl\_length\_(\["5", "0", "0", "0"\], 3, 7)

### md:srl\_length\_(\["0", "0", "0"\], 4, ?A7)

- md:srl\_length\_(\["0", "0", "0"\], 4, 7)

### md:srl\_length\_(\["0", "0"\], 5, ?B7)

- md:srl\_length\_(\["0", "0"\], 5, 7)

### md:srl\_length\_(\["0"\], 6, ?C7)

- md:srl\_length\_(\["0"\], 6, 7)

### md:srl\_length\_("\[\]", 7, ?D7)

- md:srl\_length\_("\[\]", 7, 7)

### md:srl\_decimal\_round(13306451612903225806451612903225806, 14, 31, ?E7)

- md:srl\_decimal\_round(13306451612903225806451612903225806, 14, 31, 13306451612903225806451612903225806)

### md:srl\_decimal\_round\_(-3, 13306451612903225806451612903225806, ?F7)

- md:srl\_decimal\_round\_(-3, 13306451612903225806451612903225806, 13306451612903225806451612903225806)

### md:srl\_decimal\_quotient\_sign(4950000000, 37200, 13306451612903225806451612903225806, ?G7)

- md:srl\_decimal\_quotient\_sign(4950000000, 37200, 13306451612903225806451612903225806, 13306451612903225806451612903225806)

### md:srl\_float\_operand(`decimal(4950000000, 0)`)

No.

### md:shortest(13306451612903225806451612903225806, 29, ?H7)

- md:shortest(13306451612903225806451612903225806, 29, 133064.51612903225806451612903225806)

### md:apply(round, \[133064.51612903225806451612903225806\], ?I7)

- md:apply(round, \[133064.51612903225806451612903225806\], 133065)

### md:calculate(round, \[133064.51612903225806451612903225806\], ?J7)

- md:calculate(round, \[133064.51612903225806451612903225806\], 133065)

### md:srl\_decimal\_round(133064, 51612903225806451612903225806, 100000000000000000000000000000, ?K7)

- md:srl\_decimal\_round(133064, 51612903225806451612903225806, 100000000000000000000000000000, 133065)

### md:srl\_decimal\_round\_(3225806451612903225806451612, 133064, ?L7)

- md:srl\_decimal\_round\_(3225806451612903225806451612, 133064, 133065)

### md:apply(div, \[133065, 1000000\], ?M7)

- md:apply(div, \[133065, 1000000\], 0.133065)

### md:calculate(div, \[133065, 1000000\], ?N7)

- md:calculate(div, \[133065, 1000000\], 0.133065)

### md:srl\_calculate(div, `decimal(133065, 0)`, `decimal(1000000, 0)`, `decimal(O7, P7)`)

- md:srl\_calculate(div, `decimal(133065, 0)`, `decimal(1000000, 0)`, 0.133065)

### md:srl\_decimal\_places(200000, 26613, ?Q7)

- md:srl\_decimal\_places(200000, 26613, 6)

### md:srl\_decimal\_precision(1, 26613, 200000, 6, 5, ?R7)

- md:srl\_decimal\_precision(1, 26613, 200000, 6, 5, 6)

### md:srl\_decimal\_round(133065, 0, 200000, ?S7)

- md:srl\_decimal\_round(133065, 0, 200000, 133065)

### md:srl\_decimal\_round\_(-200000, 133065, ?T7)

- md:srl\_decimal\_round\_(-200000, 133065, 133065)

### md:srl\_decimal\_quotient\_sign(133065, 1000000, 133065, ?U7)

- md:srl\_decimal\_quotient\_sign(133065, 1000000, 133065, 133065)

### md:srl\_float\_operand(`decimal(133065, 0)`)

No.

### md:shortest(133065, 6, ?V7)

- md:shortest(133065, 6, 0.133065)

### md:number(20)

Yes.

### md:number(90)

Yes.

### md:number(10)

Yes.

### md:is(?W7, md:native(`mul(mul(20, 90), 10)`, \[20, 90, 10\]))

- md:is(18000, md:native(`mul(mul(20, 90), 10)`, \[20, 90, 10\]))

### md:eval(md:native(`mul(mul(20, 90), 10)`, \[20, 90, 10\]), ?X7)

- md:eval(md:native(`mul(mul(20, 90), 10)`, \[20, 90, 10\]), 18000)

### md:all\_native(\[20, 90, 10\])

Yes.

### md:all\_native(\[10\])

Yes.

### md:number(30)

Yes.

### md:number(5)

Yes.

### md:number(95)

Yes.

### md:is(?W7, md:native(`mul(mul(30, 5), 95)`, \[30, 5, 95\]))

- md:is(14250, md:native(`mul(mul(30, 5), 95)`, \[30, 5, 95\]))

### md:eval(md:native(`mul(mul(30, 5), 95)`, \[30, 5, 95\]), ?Y7)

- md:eval(md:native(`mul(mul(30, 5), 95)`, \[30, 5, 95\]), 14250)

### md:all\_native(\[30, 5, 95\])

Yes.

### md:all\_native(\[95\])

Yes.

### md:number(50)

Yes.

### md:number(1)

Yes.

### md:number(99)

Yes.

### md:is(?W7, md:native(`mul(mul(50, 1), 99)`, \[50, 1, 99\]))

- md:is(4950, md:native(`mul(mul(50, 1), 99)`, \[50, 1, 99\]))

### md:eval(md:native(`mul(mul(50, 1), 99)`, \[50, 1, 99\]), ?Z7)

- md:eval(md:native(`mul(mul(50, 1), 99)`, \[50, 1, 99\]), 4950)

### md:all\_native(\[50, 1, 99\])

Yes.

### md:all\_native(\[99\])

Yes.

### md:sum(\[4950, 14250, 18000\], ?A8)

- md:sum(\[4950, 14250, 18000\], 37200)

### md:added(\[4950, 14250, 18000\], 0, none, ?B8)

- md:added(\[4950, 14250, 18000\], 0, none, 37200)

### md:run(sum, \[4950, 14250, 18000\], ?C8, ?D8)

No answers.

### md:exactly(0, 4950, ?E8)

- md:exactly(0, 4950, 4950)

### md:added(\[14250, 18000\], 4950, none, ?F8)

- md:added(\[14250, 18000\], 4950, none, 37200)

### md:run(sum, \[14250, 18000\], ?G8, ?H8)

No answers.

### md:exactly(4950, 14250, ?I8)

- md:exactly(4950, 14250, 19200)

### md:added(\[18000\], 19200, none, ?J8)

- md:added(\[18000\], 19200, none, 37200)

### md:run(sum, \[18000\], ?K8, ?L8)

No answers.

### md:exactly(19200, 18000, ?M8)

- md:exactly(19200, 18000, 37200)

### md:added("\[\]", 37200, none, ?N8)

- md:added("\[\]", 37200, none, 37200)

### question 2(?O8)

- question 2(paper jam)

### likely(?P8)

- likely(paper jam)

### md:ordered(18000)

Yes.

### md:ordered(14250)

Yes.

### md:ordered(4950)

Yes.

### md:max(\[4950, 14250, 18000\], ?Q8)

- md:max(\[4950, 14250, 18000\], 18000)

### md:compare(eq, 18000, 18000)

Yes.

### md:order(18000, 18000, ?R8)

- md:order(18000, 18000, "=")

### md:srl\_compare(18000, 18000, ?S8)

- md:srl\_compare(18000, 18000, "=")

### md:compare(eq, 14250, 18000)

No.

### md:order(14250, 18000, ?T8)

- md:order(14250, 18000, "\<")

### md:srl\_compare(14250, 18000, ?U8)

- md:srl\_compare(14250, 18000, "\<")

### md:compare(eq, 4950, 18000)

No.

### md:order(4950, 18000, ?V8)

- md:order(4950, 18000, "\<")

### md:srl\_compare(4950, 18000, ?W8)

- md:srl\_compare(4950, 18000, "\<")

### md:furthest(max, \[14250, 18000\], 4950, ?X8)

- md:furthest(max, \[14250, 18000\], 4950, 18000)

### md:run(max, \[14250, 18000\], ?Y8, ?Z8)

No answers.

### md:further(max, 14250, 4950, ?A9)

- md:further(max, 14250, 4950, 14250)

### md:apply(max, \[14250, 4950\], ?B9)

- md:apply(max, \[14250, 4950\], 14250)

### md:calculate(max, \[14250, 4950\], ?C9)

- md:calculate(max, \[14250, 4950\], 14250)

### md:order(14250, 4950, ?D9)

- md:order(14250, 4950, "\>")

### md:srl\_compare(14250, 4950, ?E9)

- md:srl\_compare(14250, 4950, "\>")

### md:furthest(max, \[18000\], 14250, ?F9)

- md:furthest(max, \[18000\], 14250, 18000)

### md:run(max, \[18000\], ?G9, ?H9)

No answers.

### md:further(max, 18000, 14250, ?I9)

- md:further(max, 18000, 14250, 18000)

### md:apply(max, \[18000, 14250\], ?J9)

- md:apply(max, \[18000, 14250\], 18000)

### md:calculate(max, \[18000, 14250\], ?K9)

- md:calculate(max, \[18000, 14250\], 18000)

### md:order(18000, 14250, ?L9)

- md:order(18000, 14250, "\>")

### md:srl\_compare(18000, 14250, ?M9)

- md:srl\_compare(18000, 14250, "\>")

### md:furthest(max, "\[\]", 18000, ?N9)

- md:furthest(max, "\[\]", 18000, 18000)

### check 1 holds(?O9)

- check 1 holds(37200)

### chance(?P9, ?Q9, 37200, ?R9)

- chance(paper jam, 18000, 37200, 0.483871)
- chance(network loss, 14250, 37200, 0.383065)
- chance(power loss, 4950, 37200, 0.133065)

### md:number(0.483871)

Yes.

### md:number(0.383065)

Yes.

### md:number(0.133065)

Yes.

### md:sum(\[0.133065, 0.383065, 0.483871\], ?S9)

- md:sum(\[0.133065, 0.383065, 0.483871\], 1.000001)

### md:compare(lt, md:native(`abs(sub(decimal(1000001, 6), 1))`, \[1.000001\]), 0.00001)

Yes.

### md:eval(md:native(`abs(sub(decimal(1000001, 6), 1))`, \[1.000001\]), ?T9)

- md:eval(md:native(`abs(sub(decimal(1000001, 6), 1))`, \[1.000001\]), 0.000001)

### md:all\_native(\[1.000001\])

No.

### md:eval(`abs(sub(decimal(1000001, 6), 1))`, ?U9)

- md:eval(`abs(sub(decimal(1000001, 6), 1))`, 0.000001)

### md:eval\_args(\[`sub(decimal(1000001, 6), 1)`\], ?V9)

- md:eval\_args(\[`sub(decimal(1000001, 6), 1)`\], \[0.000001\])

### md:eval(`sub(decimal(1000001, 6), 1)`, ?W9)

- md:eval(`sub(decimal(1000001, 6), 1)`, 0.000001)

### md:eval\_args(\[1.000001, 1\], ?X9)

- md:eval\_args(\[1.000001, 1\], \[1.000001, 1\])

### md:apply(sub, \[1.000001, 1\], ?Y9)

- md:apply(sub, \[1.000001, 1\], 0.000001)

### md:calculate(sub, \[1.000001, 1\], ?Z9)

- md:calculate(sub, \[1.000001, 1\], 0.000001)

### md:shortest(1, 6, ?A10)

- md:shortest(1, 6, 0.000001)

### md:apply(abs, \[0.000001\], ?B10)

- md:apply(abs, \[0.000001\], 0.000001)

### md:calculate(abs, \[0.000001\], ?C10)

- md:calculate(abs, \[0.000001\], 0.000001)

### md:srl\_unary(abs, 0.000001, ?D10)

- md:srl\_unary(abs, 0.000001, 0.000001)

### md:srl\_float\_operand(0.000001)

No.

### md:order(0.000001, 0.00001, ?E10)

- md:order(0.000001, 0.00001, "\<")

### md:srl\_compare(1, 10, ?F10)

- md:srl\_compare(1, 10, "\<")

### md:sum(\[20, 30, 50\], ?G10)

- md:sum(\[20, 30, 50\], 100)

### md:compare(eq, 100, 100)

Yes.

### md:order(100, 100, ?H10)

- md:order(100, 100, "=")

### md:srl\_compare(100, 100, ?I10)

- md:srl\_compare(100, 100, "=")

### md:added(\[20, 30, 50\], 0, none, ?J10)

- md:added(\[20, 30, 50\], 0, none, 100)

### md:run(sum, \[20, 30, 50\], ?K10, ?L10)

No answers.

### md:exactly(0, 20, ?M10)

- md:exactly(0, 20, 20)

### md:added(\[30, 50\], 20, none, ?N10)

- md:added(\[30, 50\], 20, none, 100)

### md:run(sum, \[30, 50\], ?O10, ?P10)

No answers.

### md:exactly(20, 30, ?Q10)

- md:exactly(20, 30, 50)

### md:added(\[50\], 50, none, ?R10)

- md:added(\[50\], 50, none, 100)

### md:run(sum, \[50\], ?S10, ?T10)

No answers.

### md:exactly(50, 50, ?U10)

- md:exactly(50, 50, 100)

### md:added("\[\]", 100, none, ?V10)

- md:added("\[\]", 100, none, 100)

### md:added(\[0.133065, 0.383065, 0.483871\], 0, none, ?W10)

- md:added(\[0.133065, 0.383065, 0.483871\], 0, none, 1.000001)

### md:run(sum, \[0.133065, 0.383065, 0.483871\], ?X10, ?Y10)

No answers.

### md:exactly(0, 0.133065, ?Z10)

- md:exactly(0, 0.133065, 0.133065)

### md:calculate(add, \[0, 0.133065\], ?A11)

- md:calculate(add, \[0, 0.133065\], 0.133065)

### md:added(\[0.383065, 0.483871\], 0.133065, none, ?B11)

- md:added(\[0.383065, 0.483871\], 0.133065, none, 1.000001)

### md:run(sum, \[0.383065, 0.483871\], ?C11, ?D11)

No answers.

### md:exactly(0.133065, 0.383065, ?E11)

- md:exactly(0.133065, 0.383065, 0.51613)

### md:calculate(add, \[0.133065, 0.383065\], ?F11)

- md:calculate(add, \[0.133065, 0.383065\], 0.51613)

### md:shortest(516130, 6, ?G11)

- md:shortest(516130, 6, 0.51613)

### md:shortest(51613, 5, ?H11)

- md:shortest(51613, 5, 0.51613)

### md:added(\[0.483871\], 0.51613, none, ?I11)

- md:added(\[0.483871\], 0.51613, none, 1.000001)

### md:run(sum, \[0.483871\], ?J11, ?K11)

No answers.

### md:exactly(0.51613, 0.483871, ?L11)

- md:exactly(0.51613, 0.483871, 1.000001)

### md:calculate(add, \[0.51613, 0.483871\], ?M11)

- md:calculate(add, \[0.51613, 0.483871\], 1.000001)

### md:shortest(1000001, 6, ?N11)

- md:shortest(1000001, 6, 1.000001)

### md:added("\[\]", 1.000001, none, ?O11)

- md:added("\[\]", 1.000001, none, 1.000001)

### check 1 fails(?P11)

No answers.

### check 1 holds(37200)

Yes.

### check 2 holds(?Q11)

- check 2 holds(paper jam)

### beaten(paper jam)

No.

### md:count("\[\]", ?R11)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?S11)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?T11)

- md:srl\_compare(0, 0, "=")

### md:compare(gt, 18000, 18000)

No.

### md:compare(gt, 14250, 18000)

No.

### md:compare(gt, 4950, 18000)

No.

### md:compare(gt, 18000, 14250)

Yes.

### md:compare(gt, 14250, 14250)

No.

### md:order(14250, 14250, ?U11)

- md:order(14250, 14250, "=")

### md:srl\_compare(14250, 14250, ?V11)

- md:srl\_compare(14250, 14250, "=")

### md:compare(gt, 4950, 14250)

No.

### md:order(4950, 14250, ?W11)

- md:order(4950, 14250, "\<")

### md:srl\_compare(4950, 14250, ?X11)

- md:srl\_compare(4950, 14250, "\<")

### md:compare(gt, 18000, 4950)

Yes.

### md:order(18000, 4950, ?Y11)

- md:order(18000, 4950, "\>")

### md:srl\_compare(18000, 4950, ?Z11)

- md:srl\_compare(18000, 4950, "\>")

### md:compare(gt, 14250, 4950)

Yes.

### md:compare(gt, 4950, 4950)

No.

### md:order(4950, 4950, ?A12)

- md:order(4950, 4950, "=")

### md:srl\_compare(4950, 4950, ?B12)

- md:srl\_compare(4950, 4950, "=")

### check 2 fails(?C12)

No answers.

### check 2 holds(paper jam)

Yes.

### chance(paper jam, 18000, 37200, 0.483871)

Yes.

### chance(network loss, 14250, 37200, 0.383065)

Yes.

### chance(power loss, 4950, 37200, 0.133065)

Yes.

### likely(paper jam)

Yes.

### md:added(\[4950, 14250, 18000\], 0, none, 37200)

Yes.

### md:added(\[14250, 18000\], 4950, none, 37200)

Yes.

### md:added(\[18000\], 19200, none, 37200)

Yes.

### md:added("\[\]", 37200, none, 37200)

Yes.

### md:furthest(max, \[14250, 18000\], 4950, 18000)

Yes.

### md:furthest(max, \[18000\], 14250, 18000)

Yes.

### md:furthest(max, "\[\]", 18000, 18000)

Yes.

### md:added(\[20, 30, 50\], 0, none, 100)

Yes.

### md:added(\[30, 50\], 20, none, 100)

Yes.

### md:added(\[50\], 50, none, 100)

Yes.

### md:added("\[\]", 100, none, 100)

Yes.

### md:added(\[0.133065, 0.383065, 0.483871\], 0, none, 1.000001)

Yes.

### md:added(\[0.383065, 0.483871\], 0.133065, none, 1.000001)

Yes.

### md:added(\[0.483871\], 0.51613, none, 1.000001)

Yes.

### md:added("\[\]", 1.000001, none, 1.000001)

Yes.
