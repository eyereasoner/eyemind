# Proof in Logic Markdown

## Answers

### order(?kind, ?pizzas)

- order(regular, 4)
- order(gluten-free, 1)

### total(?pizzas)

- total(5)

## Check results

### order(?kind, ?pizzas)

- [x] order(regular, 4)
- [x] order(gluten-free, 1)

### guest(?guest, ?slices, ?kind)

- [x] guest(Ann, 8, regular)
- [x] guest(Bob, 10, regular)
- [x] guest(Cas, 7, regular)
- [x] guest(Dee, 7, regular)
- [x] guest(Eli, 4, gluten-free)

## Steps

### question 1(regular, 4)

Clause 10, line 47:

?kind = regular, ?pizzas = 4

- order(regular, 4)

### order(regular, 4)

Clause 8, line 35:

?kind = regular, ?wanted = 32, ?perPizza = 8, ?pizzas = 4

- demand(regular, 32)
- slices(8)
- ?wanted must be a number
- ?perPizza must be a number
- 4 = ceiling(32 / 8)

### demand(regular, 32)

Clause 7, line 28:

?somebody = Ann, ?number = 8, ?kind = regular, ?slices = ?A, ?guest = ?B, `List0` = \[7, 7, 8, 10\], ?wanted = 32

- guest(Ann, 8, regular)
- every ?A for guest(?B, ?A, regular), ?slices must be a number: \[7, 7, 8, 10\]
- 32 = sum(\[7, 7, 8, 10\])

### 32 = sum(\[7, 7, 8, 10\])

Clause 196:

`L` = \[7, 7, 8, 10\], `N` = 32

- md:added(\[7, 7, 8, 10\], 0, none, 32)

### question 1(gluten-free, 1)

Clause 10, line 47:

?kind = gluten-free, ?pizzas = 1

- order(gluten-free, 1)

### order(gluten-free, 1)

Clause 8, line 35:

?kind = gluten-free, ?wanted = 4, ?perPizza = 8, ?pizzas = 1

- demand(gluten-free, 4)
- slices(8)
- ?wanted must be a number
- ?perPizza must be a number
- 1 = ceiling(4 / 8)

### demand(gluten-free, 4)

Clause 7, line 28:

?somebody = Eli, ?number = 4, ?kind = gluten-free, ?slices = ?A, ?guest = ?B, `List0` = \[4\], ?wanted = 4

- guest(Eli, 4, gluten-free)
- every ?A for guest(?B, ?A, gluten-free), ?slices must be a number: \[4\]
- 4 = sum(\[4\])

### 4 = sum(\[4\])

Clause 196:

`L` = \[4\], `N` = 4

- md:added(\[4\], 0, none, 4)

### question 2(5)

Clause 12, line 48:

?pizzas = 5

- total(5)

### total(5)

Clause 9, line 41:

?number = ?C, ?kind = ?D, `List0` = \[1, 4\], ?pizzas = 5

- every ?C for order(?D, ?C), ?number must be a number: \[1, 4\]
- 5 = sum(\[1, 4\])

### 5 = sum(\[1, 4\])

Clause 196:

`L` = \[1, 4\], `N` = 5

- md:added(\[1, 4\], 0, none, 5)

### check 1 holds(regular, 4)

Clause 14, line 55:

?kind = regular, ?pizzas = 4, ?perPizza = 8, ?slices = ?E, ?guest = ?F, `List0` = \[7, 7, 8, 10\], `Total0` = 32, ?wanted = ?G, ?eater = ?H, `List1` = \[7, 7, 8, 10\], `Total1` = 32

- order(regular, 4)
- slices(8)
- every ?E for guest(?F, ?E, regular), ?slices must be a number: \[7, 7, 8, 10\]
- 32 = sum(\[7, 7, 8, 10\])
- ?pizzas must be a number
- ?perPizza must be a number
- 4 \* 8 \>= 32
- every ?G for guest(?H, ?G, regular), ?wanted must be a number: \[7, 7, 8, 10\]
- 32 = sum(\[7, 7, 8, 10\])
- (4 - 1) \* 8 \< 32

### check 1 holds(gluten-free, 1)

Clause 14, line 55:

?kind = gluten-free, ?pizzas = 1, ?perPizza = 8, ?slices = ?E, ?guest = ?F, `List0` = \[4\], `Total0` = 4, ?wanted = ?G, ?eater = ?H, `List1` = \[4\], `Total1` = 4

- order(gluten-free, 1)
- slices(8)
- every ?E for guest(?F, ?E, gluten-free), ?slices must be a number: \[4\]
- 4 = sum(\[4\])
- ?pizzas must be a number
- ?perPizza must be a number
- 1 \* 8 \>= 4
- every ?G for guest(?H, ?G, gluten-free), ?wanted must be a number: \[4\]
- 4 = sum(\[4\])
- (1 - 1) \* 8 \< 4

### check 2 holds(Ann, 8, regular)

Clause 18, line 63:

?guest = Ann, ?slices = 8, ?kind = regular, ?pizzas = 4

- guest(Ann, 8, regular)
- order(regular, 4)
- ?pizzas must be a number or a date
- 4 \> 0

### check 2 holds(Bob, 10, regular)

Clause 18, line 63:

?guest = Bob, ?slices = 10, ?kind = regular, ?pizzas = 4

- guest(Bob, 10, regular)
- order(regular, 4)
- ?pizzas must be a number or a date
- 4 \> 0

### check 2 holds(Cas, 7, regular)

Clause 18, line 63:

?guest = Cas, ?slices = 7, ?kind = regular, ?pizzas = 4

- guest(Cas, 7, regular)
- order(regular, 4)
- ?pizzas must be a number or a date
- 4 \> 0

### check 2 holds(Dee, 7, regular)

Clause 18, line 63:

?guest = Dee, ?slices = 7, ?kind = regular, ?pizzas = 4

- guest(Dee, 7, regular)
- order(regular, 4)
- ?pizzas must be a number or a date
- 4 \> 0

### check 2 holds(Eli, 4, gluten-free)

Clause 18, line 63:

?guest = Eli, ?slices = 4, ?kind = gluten-free, ?pizzas = 1

- guest(Eli, 4, gluten-free)
- order(gluten-free, 1)
- ?pizzas must be a number or a date
- 1 \> 0

## Derived facts

### question 1(?I, ?J)

- question 1(regular, 4)
- question 1(gluten-free, 1)

### order(?I, ?J)

- order(regular, 4)
- order(gluten-free, 1)

### demand(?I, ?J)

- demand(regular, 32)
- demand(gluten-free, 4)

### question 2(?I)

- question 2(5)

### total(?I)

- total(5)

### check 1 holds(?I, ?J)

- check 1 holds(regular, 4)
- check 1 holds(gluten-free, 1)

### check 1 fails(?I, ?J)

No answers.

### check 2 holds(?I, ?J, ?K)

- check 2 holds(Ann, 8, regular)
- check 2 holds(Bob, 10, regular)
- check 2 holds(Cas, 7, regular)
- check 2 holds(Dee, 7, regular)
- check 2 holds(Eli, 4, gluten-free)

### check 2 fails(?I, ?J, ?K)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(regular, 4)
- question 1(gluten-free, 1)

### order(?C, ?D)

- order(regular, 4)
- order(gluten-free, 1)

### demand(?E, ?F)

- demand(regular, 32)
- demand(gluten-free, 4)

### md:number(32)

Yes.

### md:number(8)

Yes.

### md:is(?G, `ceil(div(32, 8))`)

- md:is(4, `ceil(div(32, 8))`)

### md:eval(`ceil(div(32, 8))`, ?H)

- md:eval(`ceil(div(32, 8))`, 4)

### md:eval\_args(\[`div(32, 8)`\], ?I)

- md:eval\_args(\[`div(32, 8)`\], \[4\])

### md:eval(`div(32, 8)`, ?J)

- md:eval(`div(32, 8)`, 4)

### md:eval\_args(\[32, 8\], ?K)

- md:eval\_args(\[32, 8\], \[32, 8\])

### md:apply(div, \[32, 8\], ?L)

- md:apply(div, \[32, 8\], 4)

### md:calculate(div, \[32, 8\], ?M)

- md:calculate(div, \[32, 8\], 4)

### md:srl\_calculate(div, `decimal(32, 0)`, `decimal(8, 0)`, `decimal(N, O)`)

- md:srl\_calculate(div, `decimal(32, 0)`, `decimal(8, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?P)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Q, ?R)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?S, ?T)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?U, ?V)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?W, ?X)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?Y)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?Z)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?A1)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(32, 8, 4, ?B1)

- md:srl\_decimal\_quotient\_sign(32, 8, 4, 4)

### md:srl\_float\_operand(`decimal(32, 0)`)

No.

### md:shortest(4, 0, ?C1)

- md:shortest(4, 0, 4)

### md:apply(ceil, \[4\], ?D1)

- md:apply(ceil, \[4\], 4)

### md:calculate(ceil, \[4\], ?E1)

- md:calculate(ceil, \[4\], 4)

### md:srl\_unary(ceil, 4, ?F1)

- md:srl\_unary(ceil, 4, 4)

### md:srl\_float\_operand(4)

Yes.

### md:number(4)

Yes.

### md:is(?G, `ceil(div(4, 8))`)

- md:is(1, `ceil(div(4, 8))`)

### md:eval(`ceil(div(4, 8))`, ?G1)

- md:eval(`ceil(div(4, 8))`, 1)

### md:eval\_args(\[`div(4, 8)`\], ?H1)

- md:eval\_args(\[`div(4, 8)`\], \[0.5\])

### md:eval(`div(4, 8)`, ?I1)

- md:eval(`div(4, 8)`, 0.5)

### md:eval\_args(\[4, 8\], ?J1)

- md:eval\_args(\[4, 8\], \[4, 8\])

### md:apply(div, \[4, 8\], ?K1)

- md:apply(div, \[4, 8\], 0.5)

### md:calculate(div, \[4, 8\], ?L1)

- md:calculate(div, \[4, 8\], 0.5)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(8, 0)`, `decimal(M1, N1)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(8, 0)`, 0.5)

### md:srl\_decimal\_places(2, 1, ?O1)

- md:srl\_decimal\_places(2, 1, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?P1, ?Q1)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?R1, ?S1)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?T1, ?U1)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_precision(1, 1, 2, 1, 0, ?V1)

- md:srl\_decimal\_precision(1, 1, 2, 1, 0, 1)

### md:srl\_decimal\_round(5, 0, 2, ?W1)

- md:srl\_decimal\_round(5, 0, 2, 5)

### md:srl\_decimal\_round\_(-2, 5, ?X1)

- md:srl\_decimal\_round\_(-2, 5, 5)

### md:srl\_decimal\_quotient\_sign(4, 8, 5, ?Y1)

- md:srl\_decimal\_quotient\_sign(4, 8, 5, 5)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:shortest(5, 1, ?Z1)

- md:shortest(5, 1, 0.5)

### md:apply(ceil, \[0.5\], ?A2)

- md:apply(ceil, \[0.5\], 1)

### md:calculate(ceil, \[0.5\], ?B2)

- md:calculate(ceil, \[0.5\], 1)

### md:srl\_unary(ceil, 0.5, ?C2)

- md:srl\_unary(ceil, 0.5, 1)

### md:srl\_float\_operand(0.5)

No.

### md:number(10)

Yes.

### md:number(7)

Yes.

### md:sum(\[7, 7, 8, 10\], ?D2)

- md:sum(\[7, 7, 8, 10\], 32)

### md:sum(\[4\], ?D2)

- md:sum(\[4\], 4)

### md:added(\[4\], 0, none, ?E2)

- md:added(\[4\], 0, none, 4)

### md:run(sum, \[4\], ?F2, ?G2)

No answers.

### md:exactly(0, 4, ?H2)

- md:exactly(0, 4, 4)

### md:added("\[\]", 4, none, ?I2)

- md:added("\[\]", 4, none, 4)

### md:added(\[7, 7, 8, 10\], 0, none, ?J2)

- md:added(\[7, 7, 8, 10\], 0, none, 32)

### md:run(sum, \[7, 7, 8, 10\], ?K2, ?L2)

No answers.

### md:exactly(0, 7, ?M2)

- md:exactly(0, 7, 7)

### md:added(\[7, 8, 10\], 7, none, ?N2)

- md:added(\[7, 8, 10\], 7, none, 32)

### md:run(sum, \[7, 8, 10\], ?O2, ?P2)

No answers.

### md:exactly(7, 7, ?Q2)

- md:exactly(7, 7, 14)

### md:added(\[8, 10\], 14, none, ?R2)

- md:added(\[8, 10\], 14, none, 32)

### md:run(sum, \[8, 10\], ?S2, ?T2)

No answers.

### md:exactly(14, 8, ?U2)

- md:exactly(14, 8, 22)

### md:added(\[10\], 22, none, ?V2)

- md:added(\[10\], 22, none, 32)

### md:run(sum, \[10\], ?W2, ?X2)

No answers.

### md:exactly(22, 10, ?Y2)

- md:exactly(22, 10, 32)

### md:added("\[\]", 32, none, ?Z2)

- md:added("\[\]", 32, none, 32)

### question 2(?A3)

- question 2(5)

### total(?B3)

- total(5)

### md:number(1)

Yes.

### md:sum(\[1, 4\], ?C3)

- md:sum(\[1, 4\], 5)

### md:added(\[1, 4\], 0, none, ?D3)

- md:added(\[1, 4\], 0, none, 5)

### md:run(sum, \[1, 4\], ?E3, ?F3)

No answers.

### md:exactly(0, 1, ?G3)

- md:exactly(0, 1, 1)

### md:added(\[4\], 1, none, ?H3)

- md:added(\[4\], 1, none, 5)

### md:exactly(1, 4, ?I3)

- md:exactly(1, 4, 5)

### md:added("\[\]", 5, none, ?J3)

- md:added("\[\]", 5, none, 5)

### check 1 holds(?K3, ?L3)

- check 1 holds(regular, 4)
- check 1 holds(gluten-free, 1)

### md:compare(ge, md:native(`mul(4, 8)`, \[4, 8\]), 32)

Yes.

### md:eval(md:native(`mul(4, 8)`, \[4, 8\]), ?M3)

- md:eval(md:native(`mul(4, 8)`, \[4, 8\]), 32)

### md:all\_native(\[4, 8\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(32, 32, ?N3)

- md:order(32, 32, "=")

### md:srl\_compare(32, 32, ?O3)

- md:srl\_compare(32, 32, "=")

### md:compare(lt, md:native(`mul(sub(4, 1), 8)`, \[4, 8\]), 32)

Yes.

### md:eval(md:native(`mul(sub(4, 1), 8)`, \[4, 8\]), ?P3)

- md:eval(md:native(`mul(sub(4, 1), 8)`, \[4, 8\]), 24)

### md:order(24, 32, ?Q3)

- md:order(24, 32, "\<")

### md:srl\_compare(24, 32, ?R3)

- md:srl\_compare(24, 32, "\<")

### md:compare(ge, md:native(`mul(1, 8)`, \[1, 8\]), 4)

Yes.

### md:eval(md:native(`mul(1, 8)`, \[1, 8\]), ?S3)

- md:eval(md:native(`mul(1, 8)`, \[1, 8\]), 8)

### md:all\_native(\[1, 8\])

Yes.

### md:order(8, 4, ?T3)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?U3)

- md:srl\_compare(8, 4, "\>")

### md:compare(lt, md:native(`mul(sub(1, 1), 8)`, \[1, 8\]), 4)

Yes.

### md:eval(md:native(`mul(sub(1, 1), 8)`, \[1, 8\]), ?V3)

- md:eval(md:native(`mul(sub(1, 1), 8)`, \[1, 8\]), 0)

### md:order(0, 4, ?W3)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?X3)

- md:srl\_compare(0, 4, "\<")

### check 1 fails(?Y3, ?Z3)

No answers.

### check 1 holds(regular, 4)

Yes.

### check 1 holds(gluten-free, 1)

Yes.

### check 2 holds(?A4, ?B4, ?C4)

- check 2 holds(Ann, 8, regular)
- check 2 holds(Bob, 10, regular)
- check 2 holds(Cas, 7, regular)
- check 2 holds(Dee, 7, regular)
- check 2 holds(Eli, 4, gluten-free)

### order(regular, ?D4)

- order(regular, 4)

### md:ordered(4)

Yes.

### md:compare(gt, 4, 0)

Yes.

### md:order(4, 0, ?E4)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?F4)

- md:srl\_compare(4, 0, "\>")

### order(gluten-free, ?D4)

- order(gluten-free, 1)

### md:ordered(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?G4)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?H4)

- md:srl\_compare(1, 0, "\>")

### check 2 fails(?I4, ?J4, ?K4)

No answers.

### check 2 holds(Ann, 8, regular)

Yes.

### check 2 holds(Bob, 10, regular)

Yes.

### check 2 holds(Cas, 7, regular)

Yes.

### check 2 holds(Dee, 7, regular)

Yes.

### check 2 holds(Eli, 4, gluten-free)

Yes.

### total(5)

Yes.

### md:added(\[4\], 0, none, 4)

Yes.

### md:added("\[\]", 4, none, 4)

Yes.

### md:added(\[7, 7, 8, 10\], 0, none, 32)

Yes.

### md:added(\[7, 8, 10\], 7, none, 32)

Yes.

### md:added(\[8, 10\], 14, none, 32)

Yes.

### md:added(\[10\], 22, none, 32)

Yes.

### md:added("\[\]", 32, none, 32)

Yes.

### md:added(\[1, 4\], 0, none, 5)

Yes.

### md:added(\[4\], 1, none, 5)

Yes.

### md:added("\[\]", 5, none, 5)

Yes.
