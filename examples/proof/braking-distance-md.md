# Proof in Logic Markdown

## Answers

### stops(?situation)

- stops(city dry)
- stops(city wet)

### tooClose(?situation)

- tooClose(highway short gap)
- tooClose(city ice)

### meters(?situation, ?distance)

- meters(city dry, 26.222066)
- meters(highway short gap, 77.088265)
- meters(city wet, 38.544133)
- meters(city ice, 63.188265)

## Check results

### stops(?situation)

- [x] stops(city dry)
- [x] stops(city wet)

### tooClose(?situation)

- [x] tooClose(highway short gap)
- [x] tooClose(city ice)

### meters(?situation, ?rounded)

- [x] meters(city dry, 26.222066)
- [x] meters(highway short gap, 77.088265)
- [x] meters(city wet, 38.544133)
- [x] meters(city ice, 63.188265)

## Steps

### question 1(city dry)

Clause 11, line 56:

?situation = city dry

- stops(city dry)

### stops(city dry)

Clause 8, line 35:

?situation = city dry, ?total = 26.222066326530612244897959183673469, ?speed = 13.9, ?friction = 0.8, ?gap = 40

- distance(city dry, 26.222066326530612244897959183673469)
- situation(city dry, 13.9, 0.8, 40)
- ?total must be a number or a date
- ?gap must be a number or a date
- 26.222066326530612244897959183673469 \<= 40

### distance(city dry, 26.222066326530612244897959183673469)

Clause 7, line 27:

?situation = city dry, ?speed = 13.9, ?friction = 0.8, ?gap = 40, ?g = 9.8, ?time = 1, ?total = 26.222066326530612244897959183673469

- situation(city dry, 13.9, 0.8, 40)
- gravity(9.8)
- reactionTime(1)
- ?friction must be a number or a date
- 0.8 \> 0
- ?speed must be a number
- ?time must be a number
- ?friction must be a number
- ?g must be a number
- 26.222066326530612244897959183673469 = 13.9 \* 1 + 13.9 ^ 2 / (2 \* 0.8 \* 9.8)

### question 1(city wet)

Clause 11, line 56:

?situation = city wet

- stops(city wet)

### stops(city wet)

Clause 8, line 35:

?situation = city wet, ?total = 38.54413265306122448979591836734694, ?speed = 13.9, ?friction = 0.4, ?gap = 40

- distance(city wet, 38.54413265306122448979591836734694)
- situation(city wet, 13.9, 0.4, 40)
- ?total must be a number or a date
- ?gap must be a number or a date
- 38.54413265306122448979591836734694 \<= 40

### distance(city wet, 38.54413265306122448979591836734694)

Clause 7, line 27:

?situation = city wet, ?speed = 13.9, ?friction = 0.4, ?gap = 40, ?g = 9.8, ?time = 1, ?total = 38.54413265306122448979591836734694

- situation(city wet, 13.9, 0.4, 40)
- gravity(9.8)
- reactionTime(1)
- ?friction must be a number or a date
- 0.4 \> 0
- ?speed must be a number
- ?time must be a number
- ?friction must be a number
- ?g must be a number
- 38.54413265306122448979591836734694 = 13.9 \* 1 + 13.9 ^ 2 / (2 \* 0.4 \* 9.8)

### distance(highway short gap, 77.08826530612244897959183673469388)

Clause 7, line 27:

?situation = highway short gap, ?speed = 27.8, ?friction = 0.8, ?gap = 60, ?g = 9.8, ?time = 1, ?total = 77.08826530612244897959183673469388

- situation(highway short gap, 27.8, 0.8, 60)
- gravity(9.8)
- reactionTime(1)
- ?friction must be a number or a date
- 0.8 \> 0
- ?speed must be a number
- ?time must be a number
- ?friction must be a number
- ?g must be a number
- 77.08826530612244897959183673469388 = 27.8 \* 1 + 27.8 ^ 2 / (2 \* 0.8 \* 9.8)

### distance(city ice, 63.18826530612244897959183673469388)

Clause 7, line 27:

?situation = city ice, ?speed = 13.9, ?friction = 0.2, ?gap = 30, ?g = 9.8, ?time = 1, ?total = 63.18826530612244897959183673469388

- situation(city ice, 13.9, 0.2, 30)
- gravity(9.8)
- reactionTime(1)
- ?friction must be a number or a date
- 0.2 \> 0
- ?speed must be a number
- ?time must be a number
- ?friction must be a number
- ?g must be a number
- 63.18826530612244897959183673469388 = 13.9 \* 1 + 13.9 ^ 2 / (2 \* 0.2 \* 9.8)

### question 2(highway short gap)

Clause 13, line 57:

?situation = highway short gap

- tooClose(highway short gap)

### tooClose(highway short gap)

Clause 9, line 41:

?situation = highway short gap, ?total = 77.08826530612244897959183673469388, ?speed = 27.8, ?friction = 0.8, ?gap = 60

- distance(highway short gap, 77.08826530612244897959183673469388)
- situation(highway short gap, 27.8, 0.8, 60)
- ?total must be a number or a date
- ?gap must be a number or a date
- 77.08826530612244897959183673469388 \> 60

### question 2(city ice)

Clause 13, line 57:

?situation = city ice

- tooClose(city ice)

### tooClose(city ice)

Clause 9, line 41:

?situation = city ice, ?total = 63.18826530612244897959183673469388, ?speed = 13.9, ?friction = 0.2, ?gap = 30

- distance(city ice, 63.18826530612244897959183673469388)
- situation(city ice, 13.9, 0.2, 30)
- ?total must be a number or a date
- ?gap must be a number or a date
- 63.18826530612244897959183673469388 \> 30

### question 3(city dry, 26.222066)

Clause 15, line 58:

?situation = city dry, ?distance = 26.222066

- meters(city dry, 26.222066)

### meters(city dry, 26.222066)

Clause 10, line 49:

?situation = city dry, ?total = 26.222066326530612244897959183673469, ?rounded = 26.222066

- distance(city dry, 26.222066326530612244897959183673469)
- ?total must be a number
- 26.222066 = round(26.222066326530612244897959183673469 \* 1000000) / 1000000

### question 3(highway short gap, 77.088265)

Clause 15, line 58:

?situation = highway short gap, ?distance = 77.088265

- meters(highway short gap, 77.088265)

### meters(highway short gap, 77.088265)

Clause 10, line 49:

?situation = highway short gap, ?total = 77.08826530612244897959183673469388, ?rounded = 77.088265

- distance(highway short gap, 77.08826530612244897959183673469388)
- ?total must be a number
- 77.088265 = round(77.08826530612244897959183673469388 \* 1000000) / 1000000

### question 3(city wet, 38.544133)

Clause 15, line 58:

?situation = city wet, ?distance = 38.544133

- meters(city wet, 38.544133)

### meters(city wet, 38.544133)

Clause 10, line 49:

?situation = city wet, ?total = 38.54413265306122448979591836734694, ?rounded = 38.544133

- distance(city wet, 38.54413265306122448979591836734694)
- ?total must be a number
- 38.544133 = round(38.54413265306122448979591836734694 \* 1000000) / 1000000

### question 3(city ice, 63.188265)

Clause 15, line 58:

?situation = city ice, ?distance = 63.188265

- meters(city ice, 63.188265)

### meters(city ice, 63.188265)

Clause 10, line 49:

?situation = city ice, ?total = 63.18826530612244897959183673469388, ?rounded = 63.188265

- distance(city ice, 63.18826530612244897959183673469388)
- ?total must be a number
- 63.188265 = round(63.18826530612244897959183673469388 \* 1000000) / 1000000

### check 1 holds(city dry)

Clause 17, line 65:

?situation = city dry, ?speed = 13.9, ?friction = 0.8, ?gap = 40, ?g = 9.8, ?time = 1

- stops(city dry)
- situation(city dry, 13.9, 0.8, 40)
- gravity(9.8)
- reactionTime(1)
- ?speed must be a number
- ?friction must be a number
- ?g must be a number
- ?gap must be a number
- ?time must be a number
- 13.9 ^ 2 \<= 2 \* 0.8 \* 9.8 \* (40 - 13.9 \* 1)

### check 1 holds(city wet)

Clause 17, line 65:

?situation = city wet, ?speed = 13.9, ?friction = 0.4, ?gap = 40, ?g = 9.8, ?time = 1

- stops(city wet)
- situation(city wet, 13.9, 0.4, 40)
- gravity(9.8)
- reactionTime(1)
- ?speed must be a number
- ?friction must be a number
- ?g must be a number
- ?gap must be a number
- ?time must be a number
- 13.9 ^ 2 \<= 2 \* 0.4 \* 9.8 \* (40 - 13.9 \* 1)

### check 2 holds(highway short gap)

Clause 21, line 74:

?situation = highway short gap, ?speed = 27.8, ?friction = 0.8, ?gap = 60

- tooClose(highway short gap)
- situation(highway short gap, 27.8, 0.8, 60)
- not stops(highway short gap)

### check 2 holds(city ice)

Clause 21, line 74:

?situation = city ice, ?speed = 13.9, ?friction = 0.2, ?gap = 30

- tooClose(city ice)
- situation(city ice, 13.9, 0.2, 30)
- not stops(city ice)

### check 3 holds(city dry, 26.222066)

Clause 25, line 81:

?situation = city dry, ?rounded = 26.222066, ?total = 26.222066326530612244897959183673469

- meters(city dry, 26.222066)
- distance(city dry, 26.222066326530612244897959183673469)
- ?rounded must be a number
- ?total must be a number
- abs(26.222066 - 26.222066326530612244897959183673469) \< 0.000001

### check 3 holds(highway short gap, 77.088265)

Clause 25, line 81:

?situation = highway short gap, ?rounded = 77.088265, ?total = 77.08826530612244897959183673469388

- meters(highway short gap, 77.088265)
- distance(highway short gap, 77.08826530612244897959183673469388)
- ?rounded must be a number
- ?total must be a number
- abs(77.088265 - 77.08826530612244897959183673469388) \< 0.000001

### check 3 holds(city wet, 38.544133)

Clause 25, line 81:

?situation = city wet, ?rounded = 38.544133, ?total = 38.54413265306122448979591836734694

- meters(city wet, 38.544133)
- distance(city wet, 38.54413265306122448979591836734694)
- ?rounded must be a number
- ?total must be a number
- abs(38.544133 - 38.54413265306122448979591836734694) \< 0.000001

### check 3 holds(city ice, 63.188265)

Clause 25, line 81:

?situation = city ice, ?rounded = 63.188265, ?total = 63.18826530612244897959183673469388

- meters(city ice, 63.188265)
- distance(city ice, 63.18826530612244897959183673469388)
- ?rounded must be a number
- ?total must be a number
- abs(63.188265 - 63.18826530612244897959183673469388) \< 0.000001

## Derived facts

### question 1(?A)

- question 1(city dry)
- question 1(city wet)

### stops(?A)

- stops(city dry)
- stops(city wet)

### distance(?A, ?B)

- distance(city dry, 26.222066326530612244897959183673469)
- distance(highway short gap, 77.08826530612244897959183673469388)
- distance(city wet, 38.54413265306122448979591836734694)
- distance(city ice, 63.18826530612244897959183673469388)

### question 2(?A)

- question 2(highway short gap)
- question 2(city ice)

### tooClose(?A)

- tooClose(highway short gap)
- tooClose(city ice)

### question 3(?A, ?B)

- question 3(city dry, 26.222066)
- question 3(highway short gap, 77.088265)
- question 3(city wet, 38.544133)
- question 3(city ice, 63.188265)

### meters(?A, ?B)

- meters(city dry, 26.222066)
- meters(highway short gap, 77.088265)
- meters(city wet, 38.544133)
- meters(city ice, 63.188265)

### check 1 holds(?A)

- check 1 holds(city dry)
- check 1 holds(city wet)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(highway short gap)
- check 2 holds(city ice)

### check 2 fails(?A)

No answers.

### check 3 holds(?A, ?B)

- check 3 holds(city dry, 26.222066)
- check 3 holds(highway short gap, 77.088265)
- check 3 holds(city wet, 38.544133)
- check 3 holds(city ice, 63.188265)

### check 3 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(city dry)
- question 1(city wet)

### stops(?B)

- stops(city dry)
- stops(city wet)

### distance(?C, ?D)

- distance(city dry, 26.222066326530612244897959183673469)
- distance(highway short gap, 77.08826530612244897959183673469388)
- distance(city wet, 38.54413265306122448979591836734694)
- distance(city ice, 63.18826530612244897959183673469388)

### md:ordered(26.222066326530612244897959183673469)

Yes.

### md:number(26.222066326530612244897959183673469)

Yes.

### md:ordered(40)

Yes.

### md:number(40)

Yes.

### md:compare(le, 26.222066326530612244897959183673469, 40)

Yes.

### md:order(26.222066326530612244897959183673469, 40, ?E)

- md:order(26.222066326530612244897959183673469, 40, "\<")

### md:srl\_compare(26222066326530612244897959183673469, 40000000000000000000000000000000000, ?F)

- md:srl\_compare(26222066326530612244897959183673469, 40000000000000000000000000000000000, "\<")

### md:ordered(77.08826530612244897959183673469388)

Yes.

### md:number(77.08826530612244897959183673469388)

Yes.

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(le, 77.08826530612244897959183673469388, 60)

No.

### md:order(77.08826530612244897959183673469388, 60, ?G)

- md:order(77.08826530612244897959183673469388, 60, "\>")

### md:srl\_compare(7708826530612244897959183673469388, 6000000000000000000000000000000000, ?H)

- md:srl\_compare(7708826530612244897959183673469388, 6000000000000000000000000000000000, "\>")

### md:ordered(38.54413265306122448979591836734694)

Yes.

### md:number(38.54413265306122448979591836734694)

Yes.

### md:compare(le, 38.54413265306122448979591836734694, 40)

Yes.

### md:order(38.54413265306122448979591836734694, 40, ?I)

- md:order(38.54413265306122448979591836734694, 40, "\<")

### md:srl\_compare(3854413265306122448979591836734694, 4000000000000000000000000000000000, ?J)

- md:srl\_compare(3854413265306122448979591836734694, 4000000000000000000000000000000000, "\<")

### md:ordered(63.18826530612244897959183673469388)

Yes.

### md:number(63.18826530612244897959183673469388)

Yes.

### md:ordered(30)

Yes.

### md:number(30)

Yes.

### md:compare(le, 63.18826530612244897959183673469388, 30)

No.

### md:order(63.18826530612244897959183673469388, 30, ?K)

- md:order(63.18826530612244897959183673469388, 30, "\>")

### md:srl\_compare(6318826530612244897959183673469388, 3000000000000000000000000000000000, ?L)

- md:srl\_compare(6318826530612244897959183673469388, 3000000000000000000000000000000000, "\>")

### md:ordered(0.8)

Yes.

### md:number(0.8)

Yes.

### md:compare(gt, 0.8, 0)

Yes.

### md:order(0.8, 0, ?M)

- md:order(0.8, 0, "\>")

### md:srl\_compare(8, 0, ?N)

- md:srl\_compare(8, 0, "\>")

### md:number(13.9)

Yes.

### md:number(1)

Yes.

### md:number(9.8)

Yes.

### md:is(?O, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`)

- md:is(26.222066326530612244897959183673469, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`)

### md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`, ?P)

- md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`, 26.222066326530612244897959183673469)

### md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`\], ?Q)

- md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`\], \[13.9, 12.322066326530612244897959183673469\])

### md:eval(md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), ?R)

- md:eval(md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), 13.9)

### md:all\_native(\[13.9, 1\])

No.

### md:eval(`mul(decimal(139, 1), 1)`, ?S)

- md:eval(`mul(decimal(139, 1), 1)`, 13.9)

### md:eval\_args(\[13.9, 1\], ?T)

- md:eval\_args(\[13.9, 1\], \[13.9, 1\])

### md:apply(mul, \[13.9, 1\], ?U)

- md:apply(mul, \[13.9, 1\], 13.9)

### md:calculate(mul, \[13.9, 1\], ?V)

- md:calculate(mul, \[13.9, 1\], 13.9)

### md:shortest(139, 1, ?W)

- md:shortest(139, 1, 13.9)

### md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`, ?X)

- md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`, 12.322066326530612244897959183673469)

### md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\])\], ?Y)

- md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\])\], \[193.21, 15.68\])

### md:eval(md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), ?Z)

- md:eval(md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), 193.21)

### md:all\_native(\[13.9\])

No.

### md:eval(`pow(decimal(139, 1), 2)`, ?A1)

- md:eval(`pow(decimal(139, 1), 2)`, 193.21)

### md:eval\_args(\[13.9, 2\], ?B1)

- md:eval\_args(\[13.9, 2\], \[13.9, 2\])

### md:apply(pow, \[13.9, 2\], ?C1)

- md:apply(pow, \[13.9, 2\], 193.21)

### md:calculate(pow, \[13.9, 2\], ?D1)

- md:calculate(pow, \[13.9, 2\], 193.21)

### md:shortest(19321, 2, ?E1)

- md:shortest(19321, 2, 193.21)

### md:eval(md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\]), ?F1)

- md:eval(md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\]), 15.68)

### md:all\_native(\[0.8, 9.8\])

No.

### md:eval(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, ?G1)

- md:eval(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, 15.68)

### md:eval\_args(\[`mul(2, decimal(8, 1))`, 9.8\], ?H1)

- md:eval\_args(\[`mul(2, decimal(8, 1))`, 9.8\], \[1.6, 9.8\])

### md:eval(`mul(2, decimal(8, 1))`, ?I1)

- md:eval(`mul(2, decimal(8, 1))`, 1.6)

### md:eval\_args(\[2, 0.8\], ?J1)

- md:eval\_args(\[2, 0.8\], \[2, 0.8\])

### md:apply(mul, \[2, 0.8\], ?K1)

- md:apply(mul, \[2, 0.8\], 1.6)

### md:calculate(mul, \[2, 0.8\], ?L1)

- md:calculate(mul, \[2, 0.8\], 1.6)

### md:shortest(16, 1, ?M1)

- md:shortest(16, 1, 1.6)

### md:apply(mul, \[1.6, 9.8\], ?N1)

- md:apply(mul, \[1.6, 9.8\], 15.68)

### md:calculate(mul, \[1.6, 9.8\], ?O1)

- md:calculate(mul, \[1.6, 9.8\], 15.68)

### md:shortest(1568, 2, ?P1)

- md:shortest(1568, 2, 15.68)

### md:apply(div, \[193.21, 15.68\], ?Q1)

- md:apply(div, \[193.21, 15.68\], 12.322066326530612244897959183673469)

### md:calculate(div, \[193.21, 15.68\], ?R1)

- md:calculate(div, \[193.21, 15.68\], 12.322066326530612244897959183673469)

### md:srl\_calculate(div, 193.21, 15.68, `decimal(S1, T1)`)

- md:srl\_calculate(div, 193.21, 15.68, 12.322066326530612244897959183673469)

### md:srl\_decimal\_places(1568, 19321, ?U1)

- md:srl\_decimal\_places(1568, 19321, 33)

### md:srl\_decimal\_factors(1568, 2, 0, ?V1, ?W1)

- md:srl\_decimal\_factors(1568, 2, 0, 49, 5)

### md:srl\_decimal\_factors\_(1568, 2, 0, ?X1, ?Y1)

- md:srl\_decimal\_factors\_(1568, 2, 0, 49, 5)

### md:srl\_decimal\_factors\_(784, 2, 1, ?Z1, ?A2)

- md:srl\_decimal\_factors\_(784, 2, 1, 49, 5)

### md:srl\_decimal\_factors\_(392, 2, 2, ?B2, ?C2)

- md:srl\_decimal\_factors\_(392, 2, 2, 49, 5)

### md:srl\_decimal\_factors\_(196, 2, 3, ?D2, ?E2)

- md:srl\_decimal\_factors\_(196, 2, 3, 49, 5)

### md:srl\_decimal\_factors\_(98, 2, 4, ?F2, ?G2)

- md:srl\_decimal\_factors\_(98, 2, 4, 49, 5)

### md:srl\_decimal\_factors\_(49, 2, 5, ?H2, ?I2)

- md:srl\_decimal\_factors\_(49, 2, 5, 49, 5)

### md:srl\_decimal\_factors(49, 5, 0, ?J2, ?K2)

- md:srl\_decimal\_factors(49, 5, 0, 49, 0)

### md:srl\_decimal\_factors\_(49, 5, 0, ?L2, ?M2)

- md:srl\_decimal\_factors\_(49, 5, 0, 49, 0)

### md:srl\_decimal\_precision(49, 19321, 1568, 5, 0, ?N2)

- md:srl\_decimal\_precision(49, 19321, 1568, 5, 0, 33)

### md:srl\_length(\["1", "9", "3", "2", "1"\], ?O2)

- md:srl\_length(\["1", "9", "3", "2", "1"\], 5)

### md:srl\_length\_(\["1", "9", "3", "2", "1"\], 0, ?P2)

- md:srl\_length\_(\["1", "9", "3", "2", "1"\], 0, 5)

### md:srl\_length\_(\["9", "3", "2", "1"\], 1, ?Q2)

- md:srl\_length\_(\["9", "3", "2", "1"\], 1, 5)

### md:srl\_length\_(\["3", "2", "1"\], 2, ?R2)

- md:srl\_length\_(\["3", "2", "1"\], 2, 5)

### md:srl\_length\_(\["2", "1"\], 3, ?S2)

- md:srl\_length\_(\["2", "1"\], 3, 5)

### md:srl\_length\_(\["1"\], 4, ?T2)

- md:srl\_length\_(\["1"\], 4, 5)

### md:srl\_length\_("\[\]", 5, ?U2)

- md:srl\_length\_("\[\]", 5, 5)

### md:srl\_length(\["1", "5", "6", "8"\], ?V2)

- md:srl\_length(\["1", "5", "6", "8"\], 4)

### md:srl\_length\_(\["1", "5", "6", "8"\], 0, ?W2)

- md:srl\_length\_(\["1", "5", "6", "8"\], 0, 4)

### md:srl\_length\_(\["5", "6", "8"\], 1, ?X2)

- md:srl\_length\_(\["5", "6", "8"\], 1, 4)

### md:srl\_length\_(\["6", "8"\], 2, ?Y2)

- md:srl\_length\_(\["6", "8"\], 2, 4)

### md:srl\_length\_(\["8"\], 3, ?Z2)

- md:srl\_length\_(\["8"\], 3, 4)

### md:srl\_length\_("\[\]", 4, ?A3)

- md:srl\_length\_("\[\]", 4, 4)

### md:srl\_decimal\_round(12322066326530612244897959183673469, 608, 1568, ?B3)

- md:srl\_decimal\_round(12322066326530612244897959183673469, 608, 1568, 12322066326530612244897959183673469)

### md:srl\_decimal\_round\_(-352, 12322066326530612244897959183673469, ?C3)

- md:srl\_decimal\_round\_(-352, 12322066326530612244897959183673469, 12322066326530612244897959183673469)

### md:srl\_decimal\_quotient\_sign(1932100, 156800, 12322066326530612244897959183673469, ?D3)

- md:srl\_decimal\_quotient\_sign(1932100, 156800, 12322066326530612244897959183673469, 12322066326530612244897959183673469)

### md:srl\_float\_operand(193.21)

No.

### md:shortest(12322066326530612244897959183673469, 33, ?E3)

- md:shortest(12322066326530612244897959183673469, 33, 12.322066326530612244897959183673469)

### md:apply(add, \[13.9, 12.322066326530612244897959183673469\], ?F3)

- md:apply(add, \[13.9, 12.322066326530612244897959183673469\], 26.222066326530612244897959183673469)

### md:calculate(add, \[13.9, 12.322066326530612244897959183673469\], ?G3)

- md:calculate(add, \[13.9, 12.322066326530612244897959183673469\], 26.222066326530612244897959183673469)

### md:shortest(26222066326530612244897959183673469, 33, ?H3)

- md:shortest(26222066326530612244897959183673469, 33, 26.222066326530612244897959183673469)

### md:number(27.8)

Yes.

### md:is(?O, `add(struct('md:native', mul(decimal(278, 1), 1), [decimal(278, 1), 1]), div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`)

- md:is(77.08826530612244897959183673469388, `add(struct('md:native', mul(decimal(278, 1), 1), [decimal(278, 1), 1]), div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`)

### md:eval(`add(struct('md:native', mul(decimal(278, 1), 1), [decimal(278, 1), 1]), div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`, ?I3)

- md:eval(`add(struct('md:native', mul(decimal(278, 1), 1), [decimal(278, 1), 1]), div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)])))`, 77.08826530612244897959183673469388)

### md:eval\_args(\[md:native(`mul(decimal(278, 1), 1)`, \[27.8, 1\]), `div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`\], ?J3)

- md:eval\_args(\[md:native(`mul(decimal(278, 1), 1)`, \[27.8, 1\]), `div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`\], \[27.8, 49.28826530612244897959183673469388\])

### md:eval(md:native(`mul(decimal(278, 1), 1)`, \[27.8, 1\]), ?K3)

- md:eval(md:native(`mul(decimal(278, 1), 1)`, \[27.8, 1\]), 27.8)

### md:all\_native(\[27.8, 1\])

No.

### md:eval(`mul(decimal(278, 1), 1)`, ?L3)

- md:eval(`mul(decimal(278, 1), 1)`, 27.8)

### md:eval\_args(\[27.8, 1\], ?M3)

- md:eval\_args(\[27.8, 1\], \[27.8, 1\])

### md:apply(mul, \[27.8, 1\], ?N3)

- md:apply(mul, \[27.8, 1\], 27.8)

### md:calculate(mul, \[27.8, 1\], ?O3)

- md:calculate(mul, \[27.8, 1\], 27.8)

### md:shortest(278, 1, ?P3)

- md:shortest(278, 1, 27.8)

### md:eval(`div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`, ?Q3)

- md:eval(`div(struct('md:native', pow(decimal(278, 1), 2), [decimal(278, 1)]), struct('md:native', mul(mul(2, decimal(8, 1)), decimal(98, 1)), [decimal(8, 1), decimal(98, 1)]))`, 49.28826530612244897959183673469388)

### md:eval\_args(\[md:native(`pow(decimal(278, 1), 2)`, \[27.8\]), md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\])\], ?R3)

- md:eval\_args(\[md:native(`pow(decimal(278, 1), 2)`, \[27.8\]), md:native(`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, \[0.8, 9.8\])\], \[772.84, 15.68\])

### md:eval(md:native(`pow(decimal(278, 1), 2)`, \[27.8\]), ?S3)

- md:eval(md:native(`pow(decimal(278, 1), 2)`, \[27.8\]), 772.84)

### md:all\_native(\[27.8\])

No.

### md:eval(`pow(decimal(278, 1), 2)`, ?T3)

- md:eval(`pow(decimal(278, 1), 2)`, 772.84)

### md:eval\_args(\[27.8, 2\], ?U3)

- md:eval\_args(\[27.8, 2\], \[27.8, 2\])

### md:apply(pow, \[27.8, 2\], ?V3)

- md:apply(pow, \[27.8, 2\], 772.84)

### md:calculate(pow, \[27.8, 2\], ?W3)

- md:calculate(pow, \[27.8, 2\], 772.84)

### md:shortest(77284, 2, ?X3)

- md:shortest(77284, 2, 772.84)

### md:apply(div, \[772.84, 15.68\], ?Y3)

- md:apply(div, \[772.84, 15.68\], 49.28826530612244897959183673469388)

### md:calculate(div, \[772.84, 15.68\], ?Z3)

- md:calculate(div, \[772.84, 15.68\], 49.28826530612244897959183673469388)

### md:srl\_calculate(div, 772.84, 15.68, `decimal(A4, B4)`)

- md:srl\_calculate(div, 772.84, 15.68, 49.28826530612244897959183673469388)

### md:srl\_decimal\_places(392, 19321, ?C4)

- md:srl\_decimal\_places(392, 19321, 32)

### md:srl\_decimal\_factors(392, 2, 0, ?D4, ?E4)

- md:srl\_decimal\_factors(392, 2, 0, 49, 3)

### md:srl\_decimal\_factors\_(392, 2, 0, ?F4, ?G4)

- md:srl\_decimal\_factors\_(392, 2, 0, 49, 3)

### md:srl\_decimal\_factors\_(196, 2, 1, ?H4, ?I4)

- md:srl\_decimal\_factors\_(196, 2, 1, 49, 3)

### md:srl\_decimal\_factors\_(98, 2, 2, ?J4, ?K4)

- md:srl\_decimal\_factors\_(98, 2, 2, 49, 3)

### md:srl\_decimal\_factors\_(49, 2, 3, ?L4, ?M4)

- md:srl\_decimal\_factors\_(49, 2, 3, 49, 3)

### md:srl\_decimal\_precision(49, 19321, 392, 3, 0, ?N4)

- md:srl\_decimal\_precision(49, 19321, 392, 3, 0, 32)

### md:srl\_length(\["3", "9", "2"\], ?O4)

- md:srl\_length(\["3", "9", "2"\], 3)

### md:srl\_length\_(\["3", "9", "2"\], 0, ?P4)

- md:srl\_length\_(\["3", "9", "2"\], 0, 3)

### md:srl\_length\_(\["9", "2"\], 1, ?Q4)

- md:srl\_length\_(\["9", "2"\], 1, 3)

### md:srl\_length\_(\["2"\], 2, ?R4)

- md:srl\_length\_(\["2"\], 2, 3)

### md:srl\_length\_("\[\]", 3, ?S4)

- md:srl\_length\_("\[\]", 3, 3)

### md:srl\_decimal\_round(4928826530612244897959183673469387, 296, 392, ?T4)

- md:srl\_decimal\_round(4928826530612244897959183673469387, 296, 392, 4928826530612244897959183673469388)

### md:srl\_decimal\_round\_(200, 4928826530612244897959183673469387, ?U4)

- md:srl\_decimal\_round\_(200, 4928826530612244897959183673469387, 4928826530612244897959183673469388)

### md:srl\_decimal\_quotient\_sign(7728400, 156800, 4928826530612244897959183673469388, ?V4)

- md:srl\_decimal\_quotient\_sign(7728400, 156800, 4928826530612244897959183673469388, 4928826530612244897959183673469388)

### md:srl\_float\_operand(772.84)

No.

### md:shortest(4928826530612244897959183673469388, 32, ?W4)

- md:shortest(4928826530612244897959183673469388, 32, 49.28826530612244897959183673469388)

### md:apply(add, \[27.8, 49.28826530612244897959183673469388\], ?X4)

- md:apply(add, \[27.8, 49.28826530612244897959183673469388\], 77.08826530612244897959183673469388)

### md:calculate(add, \[27.8, 49.28826530612244897959183673469388\], ?Y4)

- md:calculate(add, \[27.8, 49.28826530612244897959183673469388\], 77.08826530612244897959183673469388)

### md:shortest(7708826530612244897959183673469388, 32, ?Z4)

- md:shortest(7708826530612244897959183673469388, 32, 77.08826530612244897959183673469388)

### md:ordered(0.4)

Yes.

### md:number(0.4)

Yes.

### md:compare(gt, 0.4, 0)

Yes.

### md:order(0.4, 0, ?A5)

- md:order(0.4, 0, "\>")

### md:srl\_compare(4, 0, ?B5)

- md:srl\_compare(4, 0, "\>")

### md:is(?O, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)])))`)

- md:is(38.54413265306122448979591836734694, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)])))`)

### md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)])))`, ?C5)

- md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)])))`, 38.54413265306122448979591836734694)

### md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)]))`\], ?D5)

- md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)]))`\], \[13.9, 24.64413265306122448979591836734694\])

### md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)]))`, ?E5)

- md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(4, 1)), decimal(98, 1)), [decimal(4, 1), decimal(98, 1)]))`, 24.64413265306122448979591836734694)

### md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, \[0.4, 9.8\])\], ?F5)

- md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, \[0.4, 9.8\])\], \[193.21, 7.84\])

### md:eval(md:native(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, \[0.4, 9.8\]), ?G5)

- md:eval(md:native(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, \[0.4, 9.8\]), 7.84)

### md:all\_native(\[0.4, 9.8\])

No.

### md:eval(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, ?H5)

- md:eval(`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, 7.84)

### md:eval\_args(\[`mul(2, decimal(4, 1))`, 9.8\], ?I5)

- md:eval\_args(\[`mul(2, decimal(4, 1))`, 9.8\], \[0.8, 9.8\])

### md:eval(`mul(2, decimal(4, 1))`, ?J5)

- md:eval(`mul(2, decimal(4, 1))`, 0.8)

### md:eval\_args(\[2, 0.4\], ?K5)

- md:eval\_args(\[2, 0.4\], \[2, 0.4\])

### md:apply(mul, \[2, 0.4\], ?L5)

- md:apply(mul, \[2, 0.4\], 0.8)

### md:calculate(mul, \[2, 0.4\], ?M5)

- md:calculate(mul, \[2, 0.4\], 0.8)

### md:shortest(8, 1, ?N5)

- md:shortest(8, 1, 0.8)

### md:apply(mul, \[0.8, 9.8\], ?O5)

- md:apply(mul, \[0.8, 9.8\], 7.84)

### md:calculate(mul, \[0.8, 9.8\], ?P5)

- md:calculate(mul, \[0.8, 9.8\], 7.84)

### md:shortest(784, 2, ?Q5)

- md:shortest(784, 2, 7.84)

### md:apply(div, \[193.21, 7.84\], ?R5)

- md:apply(div, \[193.21, 7.84\], 24.64413265306122448979591836734694)

### md:calculate(div, \[193.21, 7.84\], ?S5)

- md:calculate(div, \[193.21, 7.84\], 24.64413265306122448979591836734694)

### md:srl\_calculate(div, 193.21, 7.84, `decimal(T5, U5)`)

- md:srl\_calculate(div, 193.21, 7.84, 24.64413265306122448979591836734694)

### md:srl\_decimal\_places(784, 19321, ?V5)

- md:srl\_decimal\_places(784, 19321, 32)

### md:srl\_decimal\_factors(784, 2, 0, ?W5, ?X5)

- md:srl\_decimal\_factors(784, 2, 0, 49, 4)

### md:srl\_decimal\_factors\_(784, 2, 0, ?Y5, ?Z5)

- md:srl\_decimal\_factors\_(784, 2, 0, 49, 4)

### md:srl\_decimal\_factors\_(392, 2, 1, ?A6, ?B6)

- md:srl\_decimal\_factors\_(392, 2, 1, 49, 4)

### md:srl\_decimal\_factors\_(196, 2, 2, ?C6, ?D6)

- md:srl\_decimal\_factors\_(196, 2, 2, 49, 4)

### md:srl\_decimal\_factors\_(98, 2, 3, ?E6, ?F6)

- md:srl\_decimal\_factors\_(98, 2, 3, 49, 4)

### md:srl\_decimal\_factors\_(49, 2, 4, ?G6, ?H6)

- md:srl\_decimal\_factors\_(49, 2, 4, 49, 4)

### md:srl\_decimal\_precision(49, 19321, 784, 4, 0, ?I6)

- md:srl\_decimal\_precision(49, 19321, 784, 4, 0, 32)

### md:srl\_length(\["7", "8", "4"\], ?J6)

- md:srl\_length(\["7", "8", "4"\], 3)

### md:srl\_length\_(\["7", "8", "4"\], 0, ?K6)

- md:srl\_length\_(\["7", "8", "4"\], 0, 3)

### md:srl\_length\_(\["8", "4"\], 1, ?L6)

- md:srl\_length\_(\["8", "4"\], 1, 3)

### md:srl\_length\_(\["4"\], 2, ?M6)

- md:srl\_length\_(\["4"\], 2, 3)

### md:srl\_decimal\_round(2464413265306122448979591836734693, 688, 784, ?N6)

- md:srl\_decimal\_round(2464413265306122448979591836734693, 688, 784, 2464413265306122448979591836734694)

### md:srl\_decimal\_round\_(592, 2464413265306122448979591836734693, ?O6)

- md:srl\_decimal\_round\_(592, 2464413265306122448979591836734693, 2464413265306122448979591836734694)

### md:srl\_decimal\_quotient\_sign(1932100, 78400, 2464413265306122448979591836734694, ?P6)

- md:srl\_decimal\_quotient\_sign(1932100, 78400, 2464413265306122448979591836734694, 2464413265306122448979591836734694)

### md:shortest(2464413265306122448979591836734694, 32, ?Q6)

- md:shortest(2464413265306122448979591836734694, 32, 24.64413265306122448979591836734694)

### md:apply(add, \[13.9, 24.64413265306122448979591836734694\], ?R6)

- md:apply(add, \[13.9, 24.64413265306122448979591836734694\], 38.54413265306122448979591836734694)

### md:calculate(add, \[13.9, 24.64413265306122448979591836734694\], ?S6)

- md:calculate(add, \[13.9, 24.64413265306122448979591836734694\], 38.54413265306122448979591836734694)

### md:shortest(3854413265306122448979591836734694, 32, ?T6)

- md:shortest(3854413265306122448979591836734694, 32, 38.54413265306122448979591836734694)

### md:ordered(0.2)

Yes.

### md:number(0.2)

Yes.

### md:compare(gt, 0.2, 0)

Yes.

### md:order(0.2, 0, ?U6)

- md:order(0.2, 0, "\>")

### md:srl\_compare(2, 0, ?V6)

- md:srl\_compare(2, 0, "\>")

### md:is(?O, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)])))`)

- md:is(63.18826530612244897959183673469388, `add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)])))`)

### md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)])))`, ?W6)

- md:eval(`add(struct('md:native', mul(decimal(139, 1), 1), [decimal(139, 1), 1]), div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)])))`, 63.18826530612244897959183673469388)

### md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)]))`\], ?X6)

- md:eval\_args(\[md:native(`mul(decimal(139, 1), 1)`, \[13.9, 1\]), `div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)]))`\], \[13.9, 49.28826530612244897959183673469388\])

### md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)]))`, ?Y6)

- md:eval(`div(struct('md:native', pow(decimal(139, 1), 2), [decimal(139, 1)]), struct('md:native', mul(mul(2, decimal(2, 1)), decimal(98, 1)), [decimal(2, 1), decimal(98, 1)]))`, 49.28826530612244897959183673469388)

### md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, \[0.2, 9.8\])\], ?Z6)

- md:eval\_args(\[md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, \[0.2, 9.8\])\], \[193.21, 3.92\])

### md:eval(md:native(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, \[0.2, 9.8\]), ?A7)

- md:eval(md:native(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, \[0.2, 9.8\]), 3.92)

### md:all\_native(\[0.2, 9.8\])

No.

### md:eval(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, ?B7)

- md:eval(`mul(mul(2, decimal(2, 1)), decimal(98, 1))`, 3.92)

### md:eval\_args(\[`mul(2, decimal(2, 1))`, 9.8\], ?C7)

- md:eval\_args(\[`mul(2, decimal(2, 1))`, 9.8\], \[0.4, 9.8\])

### md:eval(`mul(2, decimal(2, 1))`, ?D7)

- md:eval(`mul(2, decimal(2, 1))`, 0.4)

### md:eval\_args(\[2, 0.2\], ?E7)

- md:eval\_args(\[2, 0.2\], \[2, 0.2\])

### md:apply(mul, \[2, 0.2\], ?F7)

- md:apply(mul, \[2, 0.2\], 0.4)

### md:calculate(mul, \[2, 0.2\], ?G7)

- md:calculate(mul, \[2, 0.2\], 0.4)

### md:shortest(4, 1, ?H7)

- md:shortest(4, 1, 0.4)

### md:apply(mul, \[0.4, 9.8\], ?I7)

- md:apply(mul, \[0.4, 9.8\], 3.92)

### md:calculate(mul, \[0.4, 9.8\], ?J7)

- md:calculate(mul, \[0.4, 9.8\], 3.92)

### md:shortest(392, 2, ?K7)

- md:shortest(392, 2, 3.92)

### md:apply(div, \[193.21, 3.92\], ?L7)

- md:apply(div, \[193.21, 3.92\], 49.28826530612244897959183673469388)

### md:calculate(div, \[193.21, 3.92\], ?M7)

- md:calculate(div, \[193.21, 3.92\], 49.28826530612244897959183673469388)

### md:srl\_calculate(div, 193.21, 3.92, `decimal(N7, O7)`)

- md:srl\_calculate(div, 193.21, 3.92, 49.28826530612244897959183673469388)

### md:srl\_decimal\_quotient\_sign(1932100, 39200, 4928826530612244897959183673469388, ?P7)

- md:srl\_decimal\_quotient\_sign(1932100, 39200, 4928826530612244897959183673469388, 4928826530612244897959183673469388)

### md:apply(add, \[13.9, 49.28826530612244897959183673469388\], ?Q7)

- md:apply(add, \[13.9, 49.28826530612244897959183673469388\], 63.18826530612244897959183673469388)

### md:calculate(add, \[13.9, 49.28826530612244897959183673469388\], ?R7)

- md:calculate(add, \[13.9, 49.28826530612244897959183673469388\], 63.18826530612244897959183673469388)

### md:shortest(6318826530612244897959183673469388, 32, ?S7)

- md:shortest(6318826530612244897959183673469388, 32, 63.18826530612244897959183673469388)

### question 2(?T7)

- question 2(highway short gap)
- question 2(city ice)

### tooClose(?U7)

- tooClose(highway short gap)
- tooClose(city ice)

### md:compare(gt, 26.222066326530612244897959183673469, 40)

No.

### md:compare(gt, 77.08826530612244897959183673469388, 60)

Yes.

### md:compare(gt, 38.54413265306122448979591836734694, 40)

No.

### md:compare(gt, 63.18826530612244897959183673469388, 30)

Yes.

### question 3(?V7, ?W7)

- question 3(city dry, 26.222066)
- question 3(highway short gap, 77.088265)
- question 3(city wet, 38.544133)
- question 3(city ice, 63.188265)

### meters(?X7, ?Y7)

- meters(city dry, 26.222066)
- meters(highway short gap, 77.088265)
- meters(city wet, 38.544133)
- meters(city ice, 63.188265)

### md:is(?Z7, `div(struct('md:native', round(mul(decimal(26222066326530612244897959183673469, 33), 1000000)), [decimal(26222066326530612244897959183673469, 33)]), 1000000)`)

- md:is(26.222066, `div(struct('md:native', round(mul(decimal(26222066326530612244897959183673469, 33), 1000000)), [decimal(26222066326530612244897959183673469, 33)]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(decimal(26222066326530612244897959183673469, 33), 1000000)), [decimal(26222066326530612244897959183673469, 33)]), 1000000)`, ?A8)

- md:eval(`div(struct('md:native', round(mul(decimal(26222066326530612244897959183673469, 33), 1000000)), [decimal(26222066326530612244897959183673469, 33)]), 1000000)`, 26.222066)

### md:eval\_args(\[md:native(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, \[26.222066326530612244897959183673469\]), 1000000\], ?B8)

- md:eval\_args(\[md:native(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, \[26.222066326530612244897959183673469\]), 1000000\], \[26222066, 1000000\])

### md:eval(md:native(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, \[26.222066326530612244897959183673469\]), ?C8)

- md:eval(md:native(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, \[26.222066326530612244897959183673469\]), 26222066)

### md:all\_native(\[26.222066326530612244897959183673469\])

No.

### md:eval(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, ?D8)

- md:eval(`round(mul(decimal(26222066326530612244897959183673469, 33), 1000000))`, 26222066)

### md:eval\_args(\[`mul(decimal(26222066326530612244897959183673469, 33), 1000000)`\], ?E8)

- md:eval\_args(\[`mul(decimal(26222066326530612244897959183673469, 33), 1000000)`\], \[26222066.326530612244897959183673469\])

### md:eval(`mul(decimal(26222066326530612244897959183673469, 33), 1000000)`, ?F8)

- md:eval(`mul(decimal(26222066326530612244897959183673469, 33), 1000000)`, 26222066.326530612244897959183673469)

### md:eval\_args(\[26.222066326530612244897959183673469, 1000000\], ?G8)

- md:eval\_args(\[26.222066326530612244897959183673469, 1000000\], \[26.222066326530612244897959183673469, 1000000\])

### md:apply(mul, \[26.222066326530612244897959183673469, 1000000\], ?H8)

- md:apply(mul, \[26.222066326530612244897959183673469, 1000000\], 26222066.326530612244897959183673469)

### md:calculate(mul, \[26.222066326530612244897959183673469, 1000000\], ?I8)

- md:calculate(mul, \[26.222066326530612244897959183673469, 1000000\], 26222066.326530612244897959183673469)

### md:shortest(26222066326530612244897959183673469000000, 33, ?J8)

- md:shortest(26222066326530612244897959183673469000000, 33, 26222066.326530612244897959183673469)

### md:shortest(2622206632653061224489795918367346900000, 32, ?K8)

- md:shortest(2622206632653061224489795918367346900000, 32, 26222066.326530612244897959183673469)

### md:shortest(262220663265306122448979591836734690000, 31, ?L8)

- md:shortest(262220663265306122448979591836734690000, 31, 26222066.326530612244897959183673469)

### md:shortest(26222066326530612244897959183673469000, 30, ?M8)

- md:shortest(26222066326530612244897959183673469000, 30, 26222066.326530612244897959183673469)

### md:shortest(2622206632653061224489795918367346900, 29, ?N8)

- md:shortest(2622206632653061224489795918367346900, 29, 26222066.326530612244897959183673469)

### md:shortest(262220663265306122448979591836734690, 28, ?O8)

- md:shortest(262220663265306122448979591836734690, 28, 26222066.326530612244897959183673469)

### md:shortest(26222066326530612244897959183673469, 27, ?P8)

- md:shortest(26222066326530612244897959183673469, 27, 26222066.326530612244897959183673469)

### md:apply(round, \[26222066.326530612244897959183673469\], ?Q8)

- md:apply(round, \[26222066.326530612244897959183673469\], 26222066)

### md:calculate(round, \[26222066.326530612244897959183673469\], ?R8)

- md:calculate(round, \[26222066.326530612244897959183673469\], 26222066)

### md:srl\_decimal\_round(26222066, 326530612244897959183673469, 1000000000000000000000000000, ?S8)

- md:srl\_decimal\_round(26222066, 326530612244897959183673469, 1000000000000000000000000000, 26222066)

### md:srl\_decimal\_round\_(-346938775510204081632653062, 26222066, ?T8)

- md:srl\_decimal\_round\_(-346938775510204081632653062, 26222066, 26222066)

### md:apply(div, \[26222066, 1000000\], ?U8)

- md:apply(div, \[26222066, 1000000\], 26.222066)

### md:calculate(div, \[26222066, 1000000\], ?V8)

- md:calculate(div, \[26222066, 1000000\], 26.222066)

### md:srl\_calculate(div, `decimal(26222066, 0)`, `decimal(1000000, 0)`, `decimal(W8, X8)`)

- md:srl\_calculate(div, `decimal(26222066, 0)`, `decimal(1000000, 0)`, 26.222066)

### md:srl\_decimal\_places(500000, 13111033, ?Y8)

- md:srl\_decimal\_places(500000, 13111033, 6)

### md:srl\_decimal\_factors(500000, 2, 0, ?Z8, ?A9)

- md:srl\_decimal\_factors(500000, 2, 0, 15625, 5)

### md:srl\_decimal\_factors\_(500000, 2, 0, ?B9, ?C9)

- md:srl\_decimal\_factors\_(500000, 2, 0, 15625, 5)

### md:srl\_decimal\_factors\_(250000, 2, 1, ?D9, ?E9)

- md:srl\_decimal\_factors\_(250000, 2, 1, 15625, 5)

### md:srl\_decimal\_factors\_(125000, 2, 2, ?F9, ?G9)

- md:srl\_decimal\_factors\_(125000, 2, 2, 15625, 5)

### md:srl\_decimal\_factors\_(62500, 2, 3, ?H9, ?I9)

- md:srl\_decimal\_factors\_(62500, 2, 3, 15625, 5)

### md:srl\_decimal\_factors\_(31250, 2, 4, ?J9, ?K9)

- md:srl\_decimal\_factors\_(31250, 2, 4, 15625, 5)

### md:srl\_decimal\_factors\_(15625, 2, 5, ?L9, ?M9)

- md:srl\_decimal\_factors\_(15625, 2, 5, 15625, 5)

### md:srl\_decimal\_factors(15625, 5, 0, ?N9, ?O9)

- md:srl\_decimal\_factors(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(15625, 5, 0, ?P9, ?Q9)

- md:srl\_decimal\_factors\_(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(3125, 5, 1, ?R9, ?S9)

- md:srl\_decimal\_factors\_(3125, 5, 1, 1, 6)

### md:srl\_decimal\_factors\_(625, 5, 2, ?T9, ?U9)

- md:srl\_decimal\_factors\_(625, 5, 2, 1, 6)

### md:srl\_decimal\_factors\_(125, 5, 3, ?V9, ?W9)

- md:srl\_decimal\_factors\_(125, 5, 3, 1, 6)

### md:srl\_decimal\_factors\_(25, 5, 4, ?X9, ?Y9)

- md:srl\_decimal\_factors\_(25, 5, 4, 1, 6)

### md:srl\_decimal\_factors\_(5, 5, 5, ?Z9, ?A10)

- md:srl\_decimal\_factors\_(5, 5, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 5, 6, ?B10, ?C10)

- md:srl\_decimal\_factors\_(1, 5, 6, 1, 6)

### md:srl\_decimal\_precision(1, 13111033, 500000, 5, 6, ?D10)

- md:srl\_decimal\_precision(1, 13111033, 500000, 5, 6, 6)

### md:srl\_decimal\_round(26222066, 0, 500000, ?E10)

- md:srl\_decimal\_round(26222066, 0, 500000, 26222066)

### md:srl\_decimal\_round\_(-500000, 26222066, ?F10)

- md:srl\_decimal\_round\_(-500000, 26222066, 26222066)

### md:srl\_decimal\_quotient\_sign(26222066, 1000000, 26222066, ?G10)

- md:srl\_decimal\_quotient\_sign(26222066, 1000000, 26222066, 26222066)

### md:srl\_float\_operand(`decimal(26222066, 0)`)

No.

### md:shortest(26222066, 6, ?H10)

- md:shortest(26222066, 6, 26.222066)

### md:is(?Z7, `div(struct('md:native', round(mul(decimal(7708826530612244897959183673469388, 32), 1000000)), [decimal(7708826530612244897959183673469388, 32)]), 1000000)`)

- md:is(77.088265, `div(struct('md:native', round(mul(decimal(7708826530612244897959183673469388, 32), 1000000)), [decimal(7708826530612244897959183673469388, 32)]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(decimal(7708826530612244897959183673469388, 32), 1000000)), [decimal(7708826530612244897959183673469388, 32)]), 1000000)`, ?I10)

- md:eval(`div(struct('md:native', round(mul(decimal(7708826530612244897959183673469388, 32), 1000000)), [decimal(7708826530612244897959183673469388, 32)]), 1000000)`, 77.088265)

### md:eval\_args(\[md:native(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, \[77.08826530612244897959183673469388\]), 1000000\], ?J10)

- md:eval\_args(\[md:native(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, \[77.08826530612244897959183673469388\]), 1000000\], \[77088265, 1000000\])

### md:eval(md:native(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, \[77.08826530612244897959183673469388\]), ?K10)

- md:eval(md:native(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, \[77.08826530612244897959183673469388\]), 77088265)

### md:all\_native(\[77.08826530612244897959183673469388\])

No.

### md:eval(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, ?L10)

- md:eval(`round(mul(decimal(7708826530612244897959183673469388, 32), 1000000))`, 77088265)

### md:eval\_args(\[`mul(decimal(7708826530612244897959183673469388, 32), 1000000)`\], ?M10)

- md:eval\_args(\[`mul(decimal(7708826530612244897959183673469388, 32), 1000000)`\], \[77088265.30612244897959183673469388\])

### md:eval(`mul(decimal(7708826530612244897959183673469388, 32), 1000000)`, ?N10)

- md:eval(`mul(decimal(7708826530612244897959183673469388, 32), 1000000)`, 77088265.30612244897959183673469388)

### md:eval\_args(\[77.08826530612244897959183673469388, 1000000\], ?O10)

- md:eval\_args(\[77.08826530612244897959183673469388, 1000000\], \[77.08826530612244897959183673469388, 1000000\])

### md:apply(mul, \[77.08826530612244897959183673469388, 1000000\], ?P10)

- md:apply(mul, \[77.08826530612244897959183673469388, 1000000\], 77088265.30612244897959183673469388)

### md:calculate(mul, \[77.08826530612244897959183673469388, 1000000\], ?Q10)

- md:calculate(mul, \[77.08826530612244897959183673469388, 1000000\], 77088265.30612244897959183673469388)

### md:shortest(7708826530612244897959183673469388000000, 32, ?R10)

- md:shortest(7708826530612244897959183673469388000000, 32, 77088265.30612244897959183673469388)

### md:shortest(770882653061224489795918367346938800000, 31, ?S10)

- md:shortest(770882653061224489795918367346938800000, 31, 77088265.30612244897959183673469388)

### md:shortest(77088265306122448979591836734693880000, 30, ?T10)

- md:shortest(77088265306122448979591836734693880000, 30, 77088265.30612244897959183673469388)

### md:shortest(7708826530612244897959183673469388000, 29, ?U10)

- md:shortest(7708826530612244897959183673469388000, 29, 77088265.30612244897959183673469388)

### md:shortest(770882653061224489795918367346938800, 28, ?V10)

- md:shortest(770882653061224489795918367346938800, 28, 77088265.30612244897959183673469388)

### md:shortest(77088265306122448979591836734693880, 27, ?W10)

- md:shortest(77088265306122448979591836734693880, 27, 77088265.30612244897959183673469388)

### md:shortest(7708826530612244897959183673469388, 26, ?X10)

- md:shortest(7708826530612244897959183673469388, 26, 77088265.30612244897959183673469388)

### md:apply(round, \[77088265.30612244897959183673469388\], ?Y10)

- md:apply(round, \[77088265.30612244897959183673469388\], 77088265)

### md:calculate(round, \[77088265.30612244897959183673469388\], ?Z10)

- md:calculate(round, \[77088265.30612244897959183673469388\], 77088265)

### md:srl\_decimal\_round(77088265, 30612244897959183673469388, 100000000000000000000000000, ?A11)

- md:srl\_decimal\_round(77088265, 30612244897959183673469388, 100000000000000000000000000, 77088265)

### md:srl\_decimal\_round\_(-38775510204081632653061224, 77088265, ?B11)

- md:srl\_decimal\_round\_(-38775510204081632653061224, 77088265, 77088265)

### md:apply(div, \[77088265, 1000000\], ?C11)

- md:apply(div, \[77088265, 1000000\], 77.088265)

### md:calculate(div, \[77088265, 1000000\], ?D11)

- md:calculate(div, \[77088265, 1000000\], 77.088265)

### md:srl\_calculate(div, `decimal(77088265, 0)`, `decimal(1000000, 0)`, `decimal(E11, F11)`)

- md:srl\_calculate(div, `decimal(77088265, 0)`, `decimal(1000000, 0)`, 77.088265)

### md:srl\_decimal\_places(200000, 15417653, ?G11)

- md:srl\_decimal\_places(200000, 15417653, 6)

### md:srl\_decimal\_factors(200000, 2, 0, ?H11, ?I11)

- md:srl\_decimal\_factors(200000, 2, 0, 3125, 6)

### md:srl\_decimal\_factors\_(200000, 2, 0, ?J11, ?K11)

- md:srl\_decimal\_factors\_(200000, 2, 0, 3125, 6)

### md:srl\_decimal\_factors\_(100000, 2, 1, ?L11, ?M11)

- md:srl\_decimal\_factors\_(100000, 2, 1, 3125, 6)

### md:srl\_decimal\_factors\_(50000, 2, 2, ?N11, ?O11)

- md:srl\_decimal\_factors\_(50000, 2, 2, 3125, 6)

### md:srl\_decimal\_factors\_(25000, 2, 3, ?P11, ?Q11)

- md:srl\_decimal\_factors\_(25000, 2, 3, 3125, 6)

### md:srl\_decimal\_factors\_(12500, 2, 4, ?R11, ?S11)

- md:srl\_decimal\_factors\_(12500, 2, 4, 3125, 6)

### md:srl\_decimal\_factors\_(6250, 2, 5, ?T11, ?U11)

- md:srl\_decimal\_factors\_(6250, 2, 5, 3125, 6)

### md:srl\_decimal\_factors\_(3125, 2, 6, ?V11, ?W11)

- md:srl\_decimal\_factors\_(3125, 2, 6, 3125, 6)

### md:srl\_decimal\_factors(3125, 5, 0, ?X11, ?Y11)

- md:srl\_decimal\_factors(3125, 5, 0, 1, 5)

### md:srl\_decimal\_factors\_(3125, 5, 0, ?Z11, ?A12)

- md:srl\_decimal\_factors\_(3125, 5, 0, 1, 5)

### md:srl\_decimal\_factors\_(625, 5, 1, ?B12, ?C12)

- md:srl\_decimal\_factors\_(625, 5, 1, 1, 5)

### md:srl\_decimal\_factors\_(125, 5, 2, ?D12, ?E12)

- md:srl\_decimal\_factors\_(125, 5, 2, 1, 5)

### md:srl\_decimal\_factors\_(25, 5, 3, ?F12, ?G12)

- md:srl\_decimal\_factors\_(25, 5, 3, 1, 5)

### md:srl\_decimal\_factors\_(5, 5, 4, ?H12, ?I12)

- md:srl\_decimal\_factors\_(5, 5, 4, 1, 5)

### md:srl\_decimal\_factors\_(1, 5, 5, ?J12, ?K12)

- md:srl\_decimal\_factors\_(1, 5, 5, 1, 5)

### md:srl\_decimal\_precision(1, 15417653, 200000, 6, 5, ?L12)

- md:srl\_decimal\_precision(1, 15417653, 200000, 6, 5, 6)

### md:srl\_decimal\_round(77088265, 0, 200000, ?M12)

- md:srl\_decimal\_round(77088265, 0, 200000, 77088265)

### md:srl\_decimal\_round\_(-200000, 77088265, ?N12)

- md:srl\_decimal\_round\_(-200000, 77088265, 77088265)

### md:srl\_decimal\_quotient\_sign(77088265, 1000000, 77088265, ?O12)

- md:srl\_decimal\_quotient\_sign(77088265, 1000000, 77088265, 77088265)

### md:srl\_float\_operand(`decimal(77088265, 0)`)

No.

### md:shortest(77088265, 6, ?P12)

- md:shortest(77088265, 6, 77.088265)

### md:is(?Z7, `div(struct('md:native', round(mul(decimal(3854413265306122448979591836734694, 32), 1000000)), [decimal(3854413265306122448979591836734694, 32)]), 1000000)`)

- md:is(38.544133, `div(struct('md:native', round(mul(decimal(3854413265306122448979591836734694, 32), 1000000)), [decimal(3854413265306122448979591836734694, 32)]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(decimal(3854413265306122448979591836734694, 32), 1000000)), [decimal(3854413265306122448979591836734694, 32)]), 1000000)`, ?Q12)

- md:eval(`div(struct('md:native', round(mul(decimal(3854413265306122448979591836734694, 32), 1000000)), [decimal(3854413265306122448979591836734694, 32)]), 1000000)`, 38.544133)

### md:eval\_args(\[md:native(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, \[38.54413265306122448979591836734694\]), 1000000\], ?R12)

- md:eval\_args(\[md:native(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, \[38.54413265306122448979591836734694\]), 1000000\], \[38544133, 1000000\])

### md:eval(md:native(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, \[38.54413265306122448979591836734694\]), ?S12)

- md:eval(md:native(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, \[38.54413265306122448979591836734694\]), 38544133)

### md:all\_native(\[38.54413265306122448979591836734694\])

No.

### md:eval(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, ?T12)

- md:eval(`round(mul(decimal(3854413265306122448979591836734694, 32), 1000000))`, 38544133)

### md:eval\_args(\[`mul(decimal(3854413265306122448979591836734694, 32), 1000000)`\], ?U12)

- md:eval\_args(\[`mul(decimal(3854413265306122448979591836734694, 32), 1000000)`\], \[38544132.65306122448979591836734694\])

### md:eval(`mul(decimal(3854413265306122448979591836734694, 32), 1000000)`, ?V12)

- md:eval(`mul(decimal(3854413265306122448979591836734694, 32), 1000000)`, 38544132.65306122448979591836734694)

### md:eval\_args(\[38.54413265306122448979591836734694, 1000000\], ?W12)

- md:eval\_args(\[38.54413265306122448979591836734694, 1000000\], \[38.54413265306122448979591836734694, 1000000\])

### md:apply(mul, \[38.54413265306122448979591836734694, 1000000\], ?X12)

- md:apply(mul, \[38.54413265306122448979591836734694, 1000000\], 38544132.65306122448979591836734694)

### md:calculate(mul, \[38.54413265306122448979591836734694, 1000000\], ?Y12)

- md:calculate(mul, \[38.54413265306122448979591836734694, 1000000\], 38544132.65306122448979591836734694)

### md:shortest(3854413265306122448979591836734694000000, 32, ?Z12)

- md:shortest(3854413265306122448979591836734694000000, 32, 38544132.65306122448979591836734694)

### md:shortest(385441326530612244897959183673469400000, 31, ?A13)

- md:shortest(385441326530612244897959183673469400000, 31, 38544132.65306122448979591836734694)

### md:shortest(38544132653061224489795918367346940000, 30, ?B13)

- md:shortest(38544132653061224489795918367346940000, 30, 38544132.65306122448979591836734694)

### md:shortest(3854413265306122448979591836734694000, 29, ?C13)

- md:shortest(3854413265306122448979591836734694000, 29, 38544132.65306122448979591836734694)

### md:shortest(385441326530612244897959183673469400, 28, ?D13)

- md:shortest(385441326530612244897959183673469400, 28, 38544132.65306122448979591836734694)

### md:shortest(38544132653061224489795918367346940, 27, ?E13)

- md:shortest(38544132653061224489795918367346940, 27, 38544132.65306122448979591836734694)

### md:shortest(3854413265306122448979591836734694, 26, ?F13)

- md:shortest(3854413265306122448979591836734694, 26, 38544132.65306122448979591836734694)

### md:apply(round, \[38544132.65306122448979591836734694\], ?G13)

- md:apply(round, \[38544132.65306122448979591836734694\], 38544133)

### md:calculate(round, \[38544132.65306122448979591836734694\], ?H13)

- md:calculate(round, \[38544132.65306122448979591836734694\], 38544133)

### md:srl\_decimal\_round(38544132, 65306122448979591836734694, 100000000000000000000000000, ?I13)

- md:srl\_decimal\_round(38544132, 65306122448979591836734694, 100000000000000000000000000, 38544133)

### md:srl\_decimal\_round\_(30612244897959183673469388, 38544132, ?J13)

- md:srl\_decimal\_round\_(30612244897959183673469388, 38544132, 38544133)

### md:apply(div, \[38544133, 1000000\], ?K13)

- md:apply(div, \[38544133, 1000000\], 38.544133)

### md:calculate(div, \[38544133, 1000000\], ?L13)

- md:calculate(div, \[38544133, 1000000\], 38.544133)

### md:srl\_calculate(div, `decimal(38544133, 0)`, `decimal(1000000, 0)`, `decimal(M13, N13)`)

- md:srl\_calculate(div, `decimal(38544133, 0)`, `decimal(1000000, 0)`, 38.544133)

### md:srl\_decimal\_places(1000000, 38544133, ?O13)

- md:srl\_decimal\_places(1000000, 38544133, 6)

### md:srl\_decimal\_factors(1000000, 2, 0, ?P13, ?Q13)

- md:srl\_decimal\_factors(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(1000000, 2, 0, ?R13, ?S13)

- md:srl\_decimal\_factors\_(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(500000, 2, 1, ?T13, ?U13)

- md:srl\_decimal\_factors\_(500000, 2, 1, 15625, 6)

### md:srl\_decimal\_factors\_(250000, 2, 2, ?V13, ?W13)

- md:srl\_decimal\_factors\_(250000, 2, 2, 15625, 6)

### md:srl\_decimal\_factors\_(125000, 2, 3, ?X13, ?Y13)

- md:srl\_decimal\_factors\_(125000, 2, 3, 15625, 6)

### md:srl\_decimal\_factors\_(62500, 2, 4, ?Z13, ?A14)

- md:srl\_decimal\_factors\_(62500, 2, 4, 15625, 6)

### md:srl\_decimal\_factors\_(31250, 2, 5, ?B14, ?C14)

- md:srl\_decimal\_factors\_(31250, 2, 5, 15625, 6)

### md:srl\_decimal\_factors\_(15625, 2, 6, ?D14, ?E14)

- md:srl\_decimal\_factors\_(15625, 2, 6, 15625, 6)

### md:srl\_decimal\_precision(1, 38544133, 1000000, 6, 6, ?F14)

- md:srl\_decimal\_precision(1, 38544133, 1000000, 6, 6, 6)

### md:srl\_decimal\_round(38544133, 0, 1000000, ?G14)

- md:srl\_decimal\_round(38544133, 0, 1000000, 38544133)

### md:srl\_decimal\_round\_(-1000000, 38544133, ?H14)

- md:srl\_decimal\_round\_(-1000000, 38544133, 38544133)

### md:srl\_decimal\_quotient\_sign(38544133, 1000000, 38544133, ?I14)

- md:srl\_decimal\_quotient\_sign(38544133, 1000000, 38544133, 38544133)

### md:srl\_float\_operand(`decimal(38544133, 0)`)

No.

### md:shortest(38544133, 6, ?J14)

- md:shortest(38544133, 6, 38.544133)

### md:is(?Z7, `div(struct('md:native', round(mul(decimal(6318826530612244897959183673469388, 32), 1000000)), [decimal(6318826530612244897959183673469388, 32)]), 1000000)`)

- md:is(63.188265, `div(struct('md:native', round(mul(decimal(6318826530612244897959183673469388, 32), 1000000)), [decimal(6318826530612244897959183673469388, 32)]), 1000000)`)

### md:eval(`div(struct('md:native', round(mul(decimal(6318826530612244897959183673469388, 32), 1000000)), [decimal(6318826530612244897959183673469388, 32)]), 1000000)`, ?K14)

- md:eval(`div(struct('md:native', round(mul(decimal(6318826530612244897959183673469388, 32), 1000000)), [decimal(6318826530612244897959183673469388, 32)]), 1000000)`, 63.188265)

### md:eval\_args(\[md:native(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, \[63.18826530612244897959183673469388\]), 1000000\], ?L14)

- md:eval\_args(\[md:native(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, \[63.18826530612244897959183673469388\]), 1000000\], \[63188265, 1000000\])

### md:eval(md:native(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, \[63.18826530612244897959183673469388\]), ?M14)

- md:eval(md:native(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, \[63.18826530612244897959183673469388\]), 63188265)

### md:all\_native(\[63.18826530612244897959183673469388\])

No.

### md:eval(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, ?N14)

- md:eval(`round(mul(decimal(6318826530612244897959183673469388, 32), 1000000))`, 63188265)

### md:eval\_args(\[`mul(decimal(6318826530612244897959183673469388, 32), 1000000)`\], ?O14)

- md:eval\_args(\[`mul(decimal(6318826530612244897959183673469388, 32), 1000000)`\], \[63188265.30612244897959183673469388\])

### md:eval(`mul(decimal(6318826530612244897959183673469388, 32), 1000000)`, ?P14)

- md:eval(`mul(decimal(6318826530612244897959183673469388, 32), 1000000)`, 63188265.30612244897959183673469388)

### md:eval\_args(\[63.18826530612244897959183673469388, 1000000\], ?Q14)

- md:eval\_args(\[63.18826530612244897959183673469388, 1000000\], \[63.18826530612244897959183673469388, 1000000\])

### md:apply(mul, \[63.18826530612244897959183673469388, 1000000\], ?R14)

- md:apply(mul, \[63.18826530612244897959183673469388, 1000000\], 63188265.30612244897959183673469388)

### md:calculate(mul, \[63.18826530612244897959183673469388, 1000000\], ?S14)

- md:calculate(mul, \[63.18826530612244897959183673469388, 1000000\], 63188265.30612244897959183673469388)

### md:shortest(6318826530612244897959183673469388000000, 32, ?T14)

- md:shortest(6318826530612244897959183673469388000000, 32, 63188265.30612244897959183673469388)

### md:shortest(631882653061224489795918367346938800000, 31, ?U14)

- md:shortest(631882653061224489795918367346938800000, 31, 63188265.30612244897959183673469388)

### md:shortest(63188265306122448979591836734693880000, 30, ?V14)

- md:shortest(63188265306122448979591836734693880000, 30, 63188265.30612244897959183673469388)

### md:shortest(6318826530612244897959183673469388000, 29, ?W14)

- md:shortest(6318826530612244897959183673469388000, 29, 63188265.30612244897959183673469388)

### md:shortest(631882653061224489795918367346938800, 28, ?X14)

- md:shortest(631882653061224489795918367346938800, 28, 63188265.30612244897959183673469388)

### md:shortest(63188265306122448979591836734693880, 27, ?Y14)

- md:shortest(63188265306122448979591836734693880, 27, 63188265.30612244897959183673469388)

### md:shortest(6318826530612244897959183673469388, 26, ?Z14)

- md:shortest(6318826530612244897959183673469388, 26, 63188265.30612244897959183673469388)

### md:apply(round, \[63188265.30612244897959183673469388\], ?A15)

- md:apply(round, \[63188265.30612244897959183673469388\], 63188265)

### md:calculate(round, \[63188265.30612244897959183673469388\], ?B15)

- md:calculate(round, \[63188265.30612244897959183673469388\], 63188265)

### md:srl\_decimal\_round(63188265, 30612244897959183673469388, 100000000000000000000000000, ?C15)

- md:srl\_decimal\_round(63188265, 30612244897959183673469388, 100000000000000000000000000, 63188265)

### md:srl\_decimal\_round\_(-38775510204081632653061224, 63188265, ?D15)

- md:srl\_decimal\_round\_(-38775510204081632653061224, 63188265, 63188265)

### md:apply(div, \[63188265, 1000000\], ?E15)

- md:apply(div, \[63188265, 1000000\], 63.188265)

### md:calculate(div, \[63188265, 1000000\], ?F15)

- md:calculate(div, \[63188265, 1000000\], 63.188265)

### md:srl\_calculate(div, `decimal(63188265, 0)`, `decimal(1000000, 0)`, `decimal(G15, H15)`)

- md:srl\_calculate(div, `decimal(63188265, 0)`, `decimal(1000000, 0)`, 63.188265)

### md:srl\_decimal\_places(200000, 12637653, ?I15)

- md:srl\_decimal\_places(200000, 12637653, 6)

### md:srl\_decimal\_precision(1, 12637653, 200000, 6, 5, ?J15)

- md:srl\_decimal\_precision(1, 12637653, 200000, 6, 5, 6)

### md:srl\_decimal\_round(63188265, 0, 200000, ?K15)

- md:srl\_decimal\_round(63188265, 0, 200000, 63188265)

### md:srl\_decimal\_round\_(-200000, 63188265, ?L15)

- md:srl\_decimal\_round\_(-200000, 63188265, 63188265)

### md:srl\_decimal\_quotient\_sign(63188265, 1000000, 63188265, ?M15)

- md:srl\_decimal\_quotient\_sign(63188265, 1000000, 63188265, 63188265)

### md:srl\_float\_operand(`decimal(63188265, 0)`)

No.

### md:shortest(63188265, 6, ?N15)

- md:shortest(63188265, 6, 63.188265)

### check 1 holds(?O15)

- check 1 holds(city dry)
- check 1 holds(city wet)

### md:compare(le, md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(mul(2, decimal(8, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.8, 9.8, 40, 13.9, 1\]))

Yes.

### md:eval(md:native(`mul(mul(mul(2, decimal(8, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.8, 9.8, 40, 13.9, 1\]), ?P15)

- md:eval(md:native(`mul(mul(mul(2, decimal(8, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.8, 9.8, 40, 13.9, 1\]), 409.248)

### md:all\_native(\[0.8, 9.8, 40, 13.9, 1\])

No.

### md:eval(`mul(mul(mul(2, decimal(8, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, ?Q15)

- md:eval(`mul(mul(mul(2, decimal(8, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, 409.248)

### md:eval\_args(\[`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, `sub(40, mul(decimal(139, 1), 1))`\], ?R15)

- md:eval\_args(\[`mul(mul(2, decimal(8, 1)), decimal(98, 1))`, `sub(40, mul(decimal(139, 1), 1))`\], \[15.68, 26.1\])

### md:eval(`sub(40, mul(decimal(139, 1), 1))`, ?S15)

- md:eval(`sub(40, mul(decimal(139, 1), 1))`, 26.1)

### md:eval\_args(\[40, `mul(decimal(139, 1), 1)`\], ?T15)

- md:eval\_args(\[40, `mul(decimal(139, 1), 1)`\], \[40, 13.9\])

### md:apply(sub, \[40, 13.9\], ?U15)

- md:apply(sub, \[40, 13.9\], 26.1)

### md:calculate(sub, \[40, 13.9\], ?V15)

- md:calculate(sub, \[40, 13.9\], 26.1)

### md:shortest(261, 1, ?W15)

- md:shortest(261, 1, 26.1)

### md:apply(mul, \[15.68, 26.1\], ?X15)

- md:apply(mul, \[15.68, 26.1\], 409.248)

### md:calculate(mul, \[15.68, 26.1\], ?Y15)

- md:calculate(mul, \[15.68, 26.1\], 409.248)

### md:shortest(409248, 3, ?Z15)

- md:shortest(409248, 3, 409.248)

### md:order(193.21, 409.248, ?A16)

- md:order(193.21, 409.248, "\<")

### md:srl\_compare(193210, 409248, ?B16)

- md:srl\_compare(193210, 409248, "\<")

### md:compare(le, md:native(`pow(decimal(139, 1), 2)`, \[13.9\]), md:native(`mul(mul(mul(2, decimal(4, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.4, 9.8, 40, 13.9, 1\]))

Yes.

### md:eval(md:native(`mul(mul(mul(2, decimal(4, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.4, 9.8, 40, 13.9, 1\]), ?C16)

- md:eval(md:native(`mul(mul(mul(2, decimal(4, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, \[0.4, 9.8, 40, 13.9, 1\]), 204.624)

### md:all\_native(\[0.4, 9.8, 40, 13.9, 1\])

No.

### md:eval(`mul(mul(mul(2, decimal(4, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, ?D16)

- md:eval(`mul(mul(mul(2, decimal(4, 1)), decimal(98, 1)), sub(40, mul(decimal(139, 1), 1)))`, 204.624)

### md:eval\_args(\[`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, `sub(40, mul(decimal(139, 1), 1))`\], ?E16)

- md:eval\_args(\[`mul(mul(2, decimal(4, 1)), decimal(98, 1))`, `sub(40, mul(decimal(139, 1), 1))`\], \[7.84, 26.1\])

### md:apply(mul, \[7.84, 26.1\], ?F16)

- md:apply(mul, \[7.84, 26.1\], 204.624)

### md:calculate(mul, \[7.84, 26.1\], ?G16)

- md:calculate(mul, \[7.84, 26.1\], 204.624)

### md:shortest(204624, 3, ?H16)

- md:shortest(204624, 3, 204.624)

### md:order(193.21, 204.624, ?I16)

- md:order(193.21, 204.624, "\<")

### md:srl\_compare(193210, 204624, ?J16)

- md:srl\_compare(193210, 204624, "\<")

### check 1 fails(?K16)

No answers.

### check 1 holds(city dry)

Yes.

### check 1 holds(city wet)

Yes.

### check 2 holds(?L16)

- check 2 holds(highway short gap)
- check 2 holds(city ice)

### stops(highway short gap)

No.

### stops(city ice)

No.

### check 2 fails(?M16)

No answers.

### check 2 holds(highway short gap)

Yes.

### check 2 holds(city ice)

Yes.

### check 3 holds(?N16, ?O16)

- check 3 holds(city dry, 26.222066)
- check 3 holds(highway short gap, 77.088265)
- check 3 holds(city wet, 38.544133)
- check 3 holds(city ice, 63.188265)

### distance(city dry, ?P16)

- distance(city dry, 26.222066326530612244897959183673469)

### md:number(26.222066)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33)))`, \[26.222066, 26.222066326530612244897959183673469\]), 0.000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33)))`, \[26.222066, 26.222066326530612244897959183673469\]), ?Q16)

- md:eval(md:native(`abs(sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33)))`, \[26.222066, 26.222066326530612244897959183673469\]), 0.000000326530612244897959183673469)

### md:all\_native(\[26.222066, 26.222066326530612244897959183673469\])

No.

### md:eval(`abs(sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33)))`, ?R16)

- md:eval(`abs(sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33)))`, 0.000000326530612244897959183673469)

### md:eval\_args(\[`sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33))`\], ?S16)

- md:eval\_args(\[`sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33))`\], \[-0.000000326530612244897959183673469\])

### md:eval(`sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33))`, ?T16)

- md:eval(`sub(decimal(26222066, 6), decimal(26222066326530612244897959183673469, 33))`, -0.000000326530612244897959183673469)

### md:eval\_args(\[26.222066, 26.222066326530612244897959183673469\], ?U16)

- md:eval\_args(\[26.222066, 26.222066326530612244897959183673469\], \[26.222066, 26.222066326530612244897959183673469\])

### md:apply(sub, \[26.222066, 26.222066326530612244897959183673469\], ?V16)

- md:apply(sub, \[26.222066, 26.222066326530612244897959183673469\], -0.000000326530612244897959183673469)

### md:calculate(sub, \[26.222066, 26.222066326530612244897959183673469\], ?W16)

- md:calculate(sub, \[26.222066, 26.222066326530612244897959183673469\], -0.000000326530612244897959183673469)

### md:shortest(-326530612244897959183673469, 33, ?X16)

- md:shortest(-326530612244897959183673469, 33, -0.000000326530612244897959183673469)

### md:apply(abs, \[-0.000000326530612244897959183673469\], ?Y16)

- md:apply(abs, \[-0.000000326530612244897959183673469\], 0.000000326530612244897959183673469)

### md:calculate(abs, \[-0.000000326530612244897959183673469\], ?Z16)

- md:calculate(abs, \[-0.000000326530612244897959183673469\], 0.000000326530612244897959183673469)

### md:srl\_unary(abs, -0.000000326530612244897959183673469, ?A17)

- md:srl\_unary(abs, -0.000000326530612244897959183673469, 0.000000326530612244897959183673469)

### md:srl\_float\_operand(-0.000000326530612244897959183673469)

No.

### md:order(0.000000326530612244897959183673469, 0.000001, ?B17)

- md:order(0.000000326530612244897959183673469, 0.000001, "\<")

### md:srl\_compare(326530612244897959183673469, 1000000000000000000000000000, ?C17)

- md:srl\_compare(326530612244897959183673469, 1000000000000000000000000000, "\<")

### distance(highway short gap, ?P16)

- distance(highway short gap, 77.08826530612244897959183673469388)

### md:number(77.088265)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32)))`, \[77.088265, 77.08826530612244897959183673469388\]), 0.000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32)))`, \[77.088265, 77.08826530612244897959183673469388\]), ?D17)

- md:eval(md:native(`abs(sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32)))`, \[77.088265, 77.08826530612244897959183673469388\]), 0.00000030612244897959183673469388)

### md:all\_native(\[77.088265, 77.08826530612244897959183673469388\])

No.

### md:eval(`abs(sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32)))`, ?E17)

- md:eval(`abs(sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32)))`, 0.00000030612244897959183673469388)

### md:eval\_args(\[`sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32))`\], ?F17)

- md:eval\_args(\[`sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32))`\], \[-0.00000030612244897959183673469388\])

### md:eval(`sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32))`, ?G17)

- md:eval(`sub(decimal(77088265, 6), decimal(7708826530612244897959183673469388, 32))`, -0.00000030612244897959183673469388)

### md:eval\_args(\[77.088265, 77.08826530612244897959183673469388\], ?H17)

- md:eval\_args(\[77.088265, 77.08826530612244897959183673469388\], \[77.088265, 77.08826530612244897959183673469388\])

### md:apply(sub, \[77.088265, 77.08826530612244897959183673469388\], ?I17)

- md:apply(sub, \[77.088265, 77.08826530612244897959183673469388\], -0.00000030612244897959183673469388)

### md:calculate(sub, \[77.088265, 77.08826530612244897959183673469388\], ?J17)

- md:calculate(sub, \[77.088265, 77.08826530612244897959183673469388\], -0.00000030612244897959183673469388)

### md:shortest(-30612244897959183673469388, 32, ?K17)

- md:shortest(-30612244897959183673469388, 32, -0.00000030612244897959183673469388)

### md:apply(abs, \[-0.00000030612244897959183673469388\], ?L17)

- md:apply(abs, \[-0.00000030612244897959183673469388\], 0.00000030612244897959183673469388)

### md:calculate(abs, \[-0.00000030612244897959183673469388\], ?M17)

- md:calculate(abs, \[-0.00000030612244897959183673469388\], 0.00000030612244897959183673469388)

### md:srl\_unary(abs, -0.00000030612244897959183673469388, ?N17)

- md:srl\_unary(abs, -0.00000030612244897959183673469388, 0.00000030612244897959183673469388)

### md:srl\_float\_operand(-0.00000030612244897959183673469388)

No.

### md:order(0.00000030612244897959183673469388, 0.000001, ?O17)

- md:order(0.00000030612244897959183673469388, 0.000001, "\<")

### md:srl\_compare(30612244897959183673469388, 100000000000000000000000000, ?P17)

- md:srl\_compare(30612244897959183673469388, 100000000000000000000000000, "\<")

### distance(city wet, ?P16)

- distance(city wet, 38.54413265306122448979591836734694)

### md:number(38.544133)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32)))`, \[38.544133, 38.54413265306122448979591836734694\]), 0.000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32)))`, \[38.544133, 38.54413265306122448979591836734694\]), ?Q17)

- md:eval(md:native(`abs(sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32)))`, \[38.544133, 38.54413265306122448979591836734694\]), 0.00000034693877551020408163265306)

### md:all\_native(\[38.544133, 38.54413265306122448979591836734694\])

No.

### md:eval(`abs(sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32)))`, ?R17)

- md:eval(`abs(sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32)))`, 0.00000034693877551020408163265306)

### md:eval\_args(\[`sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32))`\], ?S17)

- md:eval\_args(\[`sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32))`\], \[0.00000034693877551020408163265306\])

### md:eval(`sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32))`, ?T17)

- md:eval(`sub(decimal(38544133, 6), decimal(3854413265306122448979591836734694, 32))`, 0.00000034693877551020408163265306)

### md:eval\_args(\[38.544133, 38.54413265306122448979591836734694\], ?U17)

- md:eval\_args(\[38.544133, 38.54413265306122448979591836734694\], \[38.544133, 38.54413265306122448979591836734694\])

### md:apply(sub, \[38.544133, 38.54413265306122448979591836734694\], ?V17)

- md:apply(sub, \[38.544133, 38.54413265306122448979591836734694\], 0.00000034693877551020408163265306)

### md:calculate(sub, \[38.544133, 38.54413265306122448979591836734694\], ?W17)

- md:calculate(sub, \[38.544133, 38.54413265306122448979591836734694\], 0.00000034693877551020408163265306)

### md:shortest(34693877551020408163265306, 32, ?X17)

- md:shortest(34693877551020408163265306, 32, 0.00000034693877551020408163265306)

### md:apply(abs, \[0.00000034693877551020408163265306\], ?Y17)

- md:apply(abs, \[0.00000034693877551020408163265306\], 0.00000034693877551020408163265306)

### md:calculate(abs, \[0.00000034693877551020408163265306\], ?Z17)

- md:calculate(abs, \[0.00000034693877551020408163265306\], 0.00000034693877551020408163265306)

### md:srl\_unary(abs, 0.00000034693877551020408163265306, ?A18)

- md:srl\_unary(abs, 0.00000034693877551020408163265306, 0.00000034693877551020408163265306)

### md:srl\_float\_operand(0.00000034693877551020408163265306)

No.

### md:order(0.00000034693877551020408163265306, 0.000001, ?B18)

- md:order(0.00000034693877551020408163265306, 0.000001, "\<")

### md:srl\_compare(34693877551020408163265306, 100000000000000000000000000, ?C18)

- md:srl\_compare(34693877551020408163265306, 100000000000000000000000000, "\<")

### distance(city ice, ?P16)

- distance(city ice, 63.18826530612244897959183673469388)

### md:number(63.188265)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32)))`, \[63.188265, 63.18826530612244897959183673469388\]), 0.000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32)))`, \[63.188265, 63.18826530612244897959183673469388\]), ?D18)

- md:eval(md:native(`abs(sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32)))`, \[63.188265, 63.18826530612244897959183673469388\]), 0.00000030612244897959183673469388)

### md:all\_native(\[63.188265, 63.18826530612244897959183673469388\])

No.

### md:eval(`abs(sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32)))`, ?E18)

- md:eval(`abs(sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32)))`, 0.00000030612244897959183673469388)

### md:eval\_args(\[`sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32))`\], ?F18)

- md:eval\_args(\[`sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32))`\], \[-0.00000030612244897959183673469388\])

### md:eval(`sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32))`, ?G18)

- md:eval(`sub(decimal(63188265, 6), decimal(6318826530612244897959183673469388, 32))`, -0.00000030612244897959183673469388)

### md:eval\_args(\[63.188265, 63.18826530612244897959183673469388\], ?H18)

- md:eval\_args(\[63.188265, 63.18826530612244897959183673469388\], \[63.188265, 63.18826530612244897959183673469388\])

### md:apply(sub, \[63.188265, 63.18826530612244897959183673469388\], ?I18)

- md:apply(sub, \[63.188265, 63.18826530612244897959183673469388\], -0.00000030612244897959183673469388)

### md:calculate(sub, \[63.188265, 63.18826530612244897959183673469388\], ?J18)

- md:calculate(sub, \[63.188265, 63.18826530612244897959183673469388\], -0.00000030612244897959183673469388)

### check 3 fails(?K18, ?L18)

No answers.

### check 3 holds(city dry, 26.222066)

Yes.

### check 3 holds(highway short gap, 77.088265)

Yes.

### check 3 holds(city wet, 38.544133)

Yes.

### check 3 holds(city ice, 63.188265)

Yes.

### stops(city dry)

Yes.

### stops(city wet)

Yes.

### tooClose(highway short gap)

Yes.

### tooClose(city ice)

Yes.
