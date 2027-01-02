# Proof in Logic Markdown

## Answers

### stress(?beam, ?kilopascals)

- stress(light shelf, 8333.333)
- stress(floor, 11250)
- stress(overloaded floor, 22500)
- stress(taller floor, 5000)

### verdict(?beam, ?verdict)

- verdict(light shelf, holds)
- verdict(floor, holds)
- verdict(taller floor, holds)
- verdict(overloaded floor, over the limit)

### times(?beam, ?other, ?times)

- times(floor, taller floor, 2.25)
- times(overloaded floor, floor, 2)
- times(overloaded floor, taller floor, 4.5)

## Check results

### stress(?beam, ?stress)

- [x] stress(light shelf, 8333.333)
- [x] stress(floor, 11250)
- [x] stress(overloaded floor, 22500)
- [x] stress(taller floor, 5000)

### times(?beam, ?other, ?times)

- [x] times(floor, taller floor, 2.25)
- [x] times(overloaded floor, floor, 2)
- [x] times(overloaded floor, taller floor, 4.5)

## Steps

### question 1(light shelf, 8333.333)

Clause 10, line 52:

?beam = light shelf, ?kilopascals = 8333.333

- stress(light shelf, 8333.333)

### stress(light shelf, 8333.333)

Clause 6, line 24:

?beam = light shelf, ?length = 800, ?load = 1000, ?width = 40, ?height = 60, ?stress = 8333.333

- beam(light shelf, 800, 1000, 40, 60)
- ?load must be a number
- ?length must be a number
- ?width must be a number
- ?height must be a number
- 8333.333 = round(1500 \* 1000 \* 800 / (40 \* 60 ^ 2) \* 1000) / 1000

### question 1(floor, 11250)

Clause 10, line 52:

?beam = floor, ?kilopascals = 11250

- stress(floor, 11250)

### stress(floor, 11250)

Clause 6, line 24:

?beam = floor, ?length = 3000, ?load = 5000, ?width = 50, ?height = 200, ?stress = 11250

- beam(floor, 3000, 5000, 50, 200)
- ?load must be a number
- ?length must be a number
- ?width must be a number
- ?height must be a number
- 11250 = round(1500 \* 5000 \* 3000 / (50 \* 200 ^ 2) \* 1000) / 1000

### question 1(overloaded floor, 22500)

Clause 10, line 52:

?beam = overloaded floor, ?kilopascals = 22500

- stress(overloaded floor, 22500)

### stress(overloaded floor, 22500)

Clause 6, line 24:

?beam = overloaded floor, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?stress = 22500

- beam(overloaded floor, 3000, 10000, 50, 200)
- ?load must be a number
- ?length must be a number
- ?width must be a number
- ?height must be a number
- 22500 = round(1500 \* 10000 \* 3000 / (50 \* 200 ^ 2) \* 1000) / 1000

### question 1(taller floor, 5000)

Clause 10, line 52:

?beam = taller floor, ?kilopascals = 5000

- stress(taller floor, 5000)

### stress(taller floor, 5000)

Clause 6, line 24:

?beam = taller floor, ?length = 3000, ?load = 5000, ?width = 50, ?height = 300, ?stress = 5000

- beam(taller floor, 3000, 5000, 50, 300)
- ?load must be a number
- ?length must be a number
- ?width must be a number
- ?height must be a number
- 5000 = round(1500 \* 5000 \* 3000 / (50 \* 300 ^ 2) \* 1000) / 1000

### question 2(light shelf, holds)

Clause 12, line 53:

?beam = light shelf, ?verdict = holds

- verdict(light shelf, holds)

### verdict(light shelf, holds)

Clause 7, line 29:

?beam = light shelf, ?stress = 8333.333, ?limit = 12000

- stress(light shelf, 8333.333)
- limit(12000)
- ?stress must be a number or a date
- ?limit must be a number or a date
- 8333.333 \<= 12000

### question 2(floor, holds)

Clause 12, line 53:

?beam = floor, ?verdict = holds

- verdict(floor, holds)

### verdict(floor, holds)

Clause 7, line 29:

?beam = floor, ?stress = 11250, ?limit = 12000

- stress(floor, 11250)
- limit(12000)
- ?stress must be a number or a date
- ?limit must be a number or a date
- 11250 \<= 12000

### question 2(taller floor, holds)

Clause 12, line 53:

?beam = taller floor, ?verdict = holds

- verdict(taller floor, holds)

### verdict(taller floor, holds)

Clause 7, line 29:

?beam = taller floor, ?stress = 5000, ?limit = 12000

- stress(taller floor, 5000)
- limit(12000)
- ?stress must be a number or a date
- ?limit must be a number or a date
- 5000 \<= 12000

### question 2(overloaded floor, over the limit)

Clause 12, line 53:

?beam = overloaded floor, ?verdict = over the limit

- verdict(overloaded floor, over the limit)

### verdict(overloaded floor, over the limit)

Clause 8, line 35:

?beam = overloaded floor, ?stress = 22500, ?limit = 12000

- stress(overloaded floor, 22500)
- limit(12000)
- ?stress must be a number or a date
- ?limit must be a number or a date
- 22500 \> 12000

### question 3(floor, taller floor, 2.25)

Clause 14, line 54:

?beam = floor, ?other = taller floor, ?times = 2.25

- times(floor, taller floor, 2.25)

### times(floor, taller floor, 2.25)

Clause 9, line 41:

?beam = floor, ?stress = 11250, ?other = taller floor, ?less = 5000, ?length = 3000, ?load = 5000, ?width = 50, ?height = 200, ?some = 5000, ?high = 300, ?times = 2.25

- stress(floor, 11250)
- stress(taller floor, 5000)
- beam(floor, 3000, 5000, 50, 200)
- beam(taller floor, 3000, 5000, 50, 300)
- ?stress must be a number or a date
- ?less must be a number or a date
- 11250 \> 5000
- ?stress must be a number
- ?less must be a number
- 2.25 = 11250 / 5000

### question 3(overloaded floor, floor, 2)

Clause 14, line 54:

?beam = overloaded floor, ?other = floor, ?times = 2

- times(overloaded floor, floor, 2)

### times(overloaded floor, floor, 2)

Clause 9, line 41:

?beam = overloaded floor, ?stress = 22500, ?other = floor, ?less = 11250, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?some = 5000, ?high = 200, ?times = 2

- stress(overloaded floor, 22500)
- stress(floor, 11250)
- beam(overloaded floor, 3000, 10000, 50, 200)
- beam(floor, 3000, 5000, 50, 200)
- ?stress must be a number or a date
- ?less must be a number or a date
- 22500 \> 11250
- ?stress must be a number
- ?less must be a number
- 2 = 22500 / 11250

### question 3(overloaded floor, taller floor, 4.5)

Clause 14, line 54:

?beam = overloaded floor, ?other = taller floor, ?times = 4.5

- times(overloaded floor, taller floor, 4.5)

### times(overloaded floor, taller floor, 4.5)

Clause 9, line 41:

?beam = overloaded floor, ?stress = 22500, ?other = taller floor, ?less = 5000, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?some = 5000, ?high = 300, ?times = 4.5

- stress(overloaded floor, 22500)
- stress(taller floor, 5000)
- beam(overloaded floor, 3000, 10000, 50, 200)
- beam(taller floor, 3000, 5000, 50, 300)
- ?stress must be a number or a date
- ?less must be a number or a date
- 22500 \> 5000
- ?stress must be a number
- ?less must be a number
- 4.5 = 22500 / 5000

### check 1 holds(light shelf, 8333.333)

Clause 16, line 58:

?beam = light shelf, ?stress = 8333.333, ?length = 800, ?load = 1000, ?width = 40, ?height = 60, ?any = ?A, `List0` = \[holds\], `Total0` = 1

- stress(light shelf, 8333.333)
- beam(light shelf, 800, 1000, 40, 60)
- ?stress must be a number
- ?width must be a number
- ?height must be a number
- ?load must be a number
- ?length must be a number
- abs(8333.333 \* 40 \* 60 \* 60 - 1500 \* 1000 \* 800) \< 1000
- every ?A for verdict(light shelf, ?A): \[holds\]
- 1 = count(\[holds\])
- 1 = 1

### check 1 holds(floor, 11250)

Clause 16, line 58:

?beam = floor, ?stress = 11250, ?length = 3000, ?load = 5000, ?width = 50, ?height = 200, ?any = ?A, `List0` = \[holds\], `Total0` = 1

- stress(floor, 11250)
- beam(floor, 3000, 5000, 50, 200)
- ?stress must be a number
- ?width must be a number
- ?height must be a number
- ?load must be a number
- ?length must be a number
- abs(11250 \* 50 \* 200 \* 200 - 1500 \* 5000 \* 3000) \< 1000
- every ?A for verdict(floor, ?A): \[holds\]
- 1 = count(\[holds\])
- 1 = 1

### check 1 holds(overloaded floor, 22500)

Clause 16, line 58:

?beam = overloaded floor, ?stress = 22500, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?any = ?A, `List0` = \[over the limit\], `Total0` = 1

- stress(overloaded floor, 22500)
- beam(overloaded floor, 3000, 10000, 50, 200)
- ?stress must be a number
- ?width must be a number
- ?height must be a number
- ?load must be a number
- ?length must be a number
- abs(22500 \* 50 \* 200 \* 200 - 1500 \* 10000 \* 3000) \< 1000
- every ?A for verdict(overloaded floor, ?A): \[over the limit\]
- 1 = count(\[over the limit\])
- 1 = 1

### check 1 holds(taller floor, 5000)

Clause 16, line 58:

?beam = taller floor, ?stress = 5000, ?length = 3000, ?load = 5000, ?width = 50, ?height = 300, ?any = ?A, `List0` = \[holds\], `Total0` = 1

- stress(taller floor, 5000)
- beam(taller floor, 3000, 5000, 50, 300)
- ?stress must be a number
- ?width must be a number
- ?height must be a number
- ?load must be a number
- ?length must be a number
- abs(5000 \* 50 \* 300 \* 300 - 1500 \* 5000 \* 3000) \< 1000
- every ?A for verdict(taller floor, ?A): \[holds\]
- 1 = count(\[holds\])
- 1 = 1

### check 2 holds(floor, taller floor, 2.25)

Clause 20, line 64:

?beam = floor, ?other = taller floor, ?times = 2.25, ?length = 3000, ?load = 5000, ?width = 50, ?height = 200, ?some = 5000, ?high = 300

- times(floor, taller floor, 2.25)
- beam(floor, 3000, 5000, 50, 200)
- beam(taller floor, 3000, 5000, 50, 300)
- ?times must be a number or a date
- 2.25 \> 1

### check 2 holds(overloaded floor, floor, 2)

Clause 20, line 64:

?beam = overloaded floor, ?other = floor, ?times = 2, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?some = 5000, ?high = 200

- times(overloaded floor, floor, 2)
- beam(overloaded floor, 3000, 10000, 50, 200)
- beam(floor, 3000, 5000, 50, 200)
- ?times must be a number or a date
- 2 \> 1

### check 2 holds(overloaded floor, taller floor, 4.5)

Clause 20, line 64:

?beam = overloaded floor, ?other = taller floor, ?times = 4.5, ?length = 3000, ?load = 10000, ?width = 50, ?height = 200, ?some = 5000, ?high = 300

- times(overloaded floor, taller floor, 4.5)
- beam(overloaded floor, 3000, 10000, 50, 200)
- beam(taller floor, 3000, 5000, 50, 300)
- ?times must be a number or a date
- 4.5 \> 1

## Derived facts

### question 1(?B, ?C)

- question 1(light shelf, 8333.333)
- question 1(floor, 11250)
- question 1(overloaded floor, 22500)
- question 1(taller floor, 5000)

### stress(?B, ?C)

- stress(light shelf, 8333.333)
- stress(floor, 11250)
- stress(overloaded floor, 22500)
- stress(taller floor, 5000)

### question 2(?B, ?C)

- question 2(light shelf, holds)
- question 2(floor, holds)
- question 2(taller floor, holds)
- question 2(overloaded floor, over the limit)

### verdict(?B, ?C)

- verdict(light shelf, holds)
- verdict(floor, holds)
- verdict(taller floor, holds)
- verdict(overloaded floor, over the limit)

### question 3(?B, ?C, ?D)

- question 3(floor, taller floor, 2.25)
- question 3(overloaded floor, floor, 2)
- question 3(overloaded floor, taller floor, 4.5)

### times(?B, ?C, ?D)

- times(floor, taller floor, 2.25)
- times(overloaded floor, floor, 2)
- times(overloaded floor, taller floor, 4.5)

### check 1 holds(?B, ?C)

- check 1 holds(light shelf, 8333.333)
- check 1 holds(floor, 11250)
- check 1 holds(overloaded floor, 22500)
- check 1 holds(taller floor, 5000)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C, ?D)

- check 2 holds(floor, taller floor, 2.25)
- check 2 holds(overloaded floor, floor, 2)
- check 2 holds(overloaded floor, taller floor, 4.5)

### check 2 fails(?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(light shelf, 8333.333)
- question 1(floor, 11250)
- question 1(overloaded floor, 22500)
- question 1(taller floor, 5000)

### stress(?C, ?D)

- stress(light shelf, 8333.333)
- stress(floor, 11250)
- stress(overloaded floor, 22500)
- stress(taller floor, 5000)

### md:number(1000)

Yes.

### md:number(800)

Yes.

### md:number(40)

Yes.

### md:number(60)

Yes.

### md:is(?E, `div(round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)), 1000)`)

- md:is(8333.333, `div(round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)), 1000)`)

### md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)), 1000)`, ?F)

- md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)), 1000)`, 8333.333)

### md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000))`, 1000\], ?G)

- md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000))`, 1000\], \[8333333, 1000\])

### md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000))`, ?H)

- md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000))`, 8333333)

### md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)`\], ?I)

- md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)`\], \[8333333.333333333333333333333333333\])

### md:eval(`mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)`, ?J)

- md:eval(`mul(div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60])), 1000)`, 8333333.333333333333333333333333333)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60]))`, 1000\], ?K)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60]))`, 1000\], \[8333.333333333333333333333333333333, 1000\])

### md:eval(`div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60]))`, ?L)

- md:eval(`div(struct('md:native', mul(mul(1500, 1000), 800), [1000, 800]), struct('md:native', mul(40, pow(60, 2)), [40, 60]))`, 8333.333333333333333333333333333333)

### md:eval\_args(\[md:native(`mul(mul(1500, 1000), 800)`, \[1000, 800\]), md:native(`mul(40, pow(60, 2))`, \[40, 60\])\], ?M)

- md:eval\_args(\[md:native(`mul(mul(1500, 1000), 800)`, \[1000, 800\]), md:native(`mul(40, pow(60, 2))`, \[40, 60\])\], \[1200000000, 144000\])

### md:eval(md:native(`mul(mul(1500, 1000), 800)`, \[1000, 800\]), ?N)

- md:eval(md:native(`mul(mul(1500, 1000), 800)`, \[1000, 800\]), 1200000000)

### md:all\_native(\[1000, 800\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:eval(md:native(`mul(40, pow(60, 2))`, \[40, 60\]), ?O)

- md:eval(md:native(`mul(40, pow(60, 2))`, \[40, 60\]), 144000)

### md:all\_native(\[40, 60\])

Yes.

### md:apply(div, \[1200000000, 144000\], ?P)

- md:apply(div, \[1200000000, 144000\], 8333.333333333333333333333333333333)

### md:calculate(div, \[1200000000, 144000\], ?Q)

- md:calculate(div, \[1200000000, 144000\], 8333.333333333333333333333333333333)

### md:srl\_calculate(div, `decimal(1200000000, 0)`, `decimal(144000, 0)`, `decimal(R, S)`)

- md:srl\_calculate(div, `decimal(1200000000, 0)`, `decimal(144000, 0)`, 8333.333333333333333333333333333333)

### md:srl\_decimal\_places(3, 25000, ?T)

- md:srl\_decimal\_places(3, 25000, 30)

### md:srl\_decimal\_factors(3, 2, 0, ?U, ?V)

- md:srl\_decimal\_factors(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 2, 0, ?W, ?X)

- md:srl\_decimal\_factors\_(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors(3, 5, 0, ?Y, ?Z)

- md:srl\_decimal\_factors(3, 5, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 5, 0, ?A1, ?B1)

- md:srl\_decimal\_factors\_(3, 5, 0, 3, 0)

### md:srl\_decimal\_precision(3, 25000, 3, 0, 0, ?C1)

- md:srl\_decimal\_precision(3, 25000, 3, 0, 0, 30)

### md:srl\_length(\["2", "5", "0", "0", "0"\], ?D1)

- md:srl\_length(\["2", "5", "0", "0", "0"\], 5)

### md:srl\_length\_(\["2", "5", "0", "0", "0"\], 0, ?E1)

- md:srl\_length\_(\["2", "5", "0", "0", "0"\], 0, 5)

### md:srl\_length\_(\["5", "0", "0", "0"\], 1, ?F1)

- md:srl\_length\_(\["5", "0", "0", "0"\], 1, 5)

### md:srl\_length\_(\["0", "0", "0"\], 2, ?G1)

- md:srl\_length\_(\["0", "0", "0"\], 2, 5)

### md:srl\_length\_(\["0", "0"\], 3, ?H1)

- md:srl\_length\_(\["0", "0"\], 3, 5)

### md:srl\_length\_(\["0"\], 4, ?I1)

- md:srl\_length\_(\["0"\], 4, 5)

### md:srl\_length\_("\[\]", 5, ?J1)

- md:srl\_length\_("\[\]", 5, 5)

### md:srl\_length(\["3"\], ?K1)

- md:srl\_length(\["3"\], 1)

### md:srl\_length\_(\["3"\], 0, ?L1)

- md:srl\_length\_(\["3"\], 0, 1)

### md:srl\_length\_("\[\]", 1, ?M1)

- md:srl\_length\_("\[\]", 1, 1)

### md:srl\_decimal\_round(8333333333333333333333333333333333, 1, 3, ?N1)

- md:srl\_decimal\_round(8333333333333333333333333333333333, 1, 3, 8333333333333333333333333333333333)

### md:srl\_decimal\_round\_(-1, 8333333333333333333333333333333333, ?O1)

- md:srl\_decimal\_round\_(-1, 8333333333333333333333333333333333, 8333333333333333333333333333333333)

### md:srl\_decimal\_quotient\_sign(1200000000, 144000, 8333333333333333333333333333333333, ?P1)

- md:srl\_decimal\_quotient\_sign(1200000000, 144000, 8333333333333333333333333333333333, 8333333333333333333333333333333333)

### md:srl\_float\_operand(`decimal(1200000000, 0)`)

No.

### md:shortest(8333333333333333333333333333333333, 30, ?Q1)

- md:shortest(8333333333333333333333333333333333, 30, 8333.333333333333333333333333333333)

### md:apply(mul, \[8333.333333333333333333333333333333, 1000\], ?R1)

- md:apply(mul, \[8333.333333333333333333333333333333, 1000\], 8333333.333333333333333333333333333)

### md:calculate(mul, \[8333.333333333333333333333333333333, 1000\], ?S1)

- md:calculate(mul, \[8333.333333333333333333333333333333, 1000\], 8333333.333333333333333333333333333)

### md:shortest(8333333333333333333333333333333333000, 30, ?T1)

- md:shortest(8333333333333333333333333333333333000, 30, 8333333.333333333333333333333333333)

### md:shortest(833333333333333333333333333333333300, 29, ?U1)

- md:shortest(833333333333333333333333333333333300, 29, 8333333.333333333333333333333333333)

### md:shortest(83333333333333333333333333333333330, 28, ?V1)

- md:shortest(83333333333333333333333333333333330, 28, 8333333.333333333333333333333333333)

### md:shortest(8333333333333333333333333333333333, 27, ?W1)

- md:shortest(8333333333333333333333333333333333, 27, 8333333.333333333333333333333333333)

### md:apply(round, \[8333333.333333333333333333333333333\], ?X1)

- md:apply(round, \[8333333.333333333333333333333333333\], 8333333)

### md:calculate(round, \[8333333.333333333333333333333333333\], ?Y1)

- md:calculate(round, \[8333333.333333333333333333333333333\], 8333333)

### md:srl\_decimal\_round(8333333, 333333333333333333333333333, 1000000000000000000000000000, ?Z1)

- md:srl\_decimal\_round(8333333, 333333333333333333333333333, 1000000000000000000000000000, 8333333)

### md:srl\_decimal\_round\_(-333333333333333333333333334, 8333333, ?A2)

- md:srl\_decimal\_round\_(-333333333333333333333333334, 8333333, 8333333)

### md:apply(div, \[8333333, 1000\], ?B2)

- md:apply(div, \[8333333, 1000\], 8333.333)

### md:calculate(div, \[8333333, 1000\], ?C2)

- md:calculate(div, \[8333333, 1000\], 8333.333)

### md:srl\_calculate(div, `decimal(8333333, 0)`, `decimal(1000, 0)`, `decimal(D2, E2)`)

- md:srl\_calculate(div, `decimal(8333333, 0)`, `decimal(1000, 0)`, 8333.333)

### md:srl\_decimal\_places(1000, 8333333, ?F2)

- md:srl\_decimal\_places(1000, 8333333, 3)

### md:srl\_decimal\_factors(1000, 2, 0, ?G2, ?H2)

- md:srl\_decimal\_factors(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(1000, 2, 0, ?I2, ?J2)

- md:srl\_decimal\_factors\_(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(500, 2, 1, ?K2, ?L2)

- md:srl\_decimal\_factors\_(500, 2, 1, 125, 3)

### md:srl\_decimal\_factors\_(250, 2, 2, ?M2, ?N2)

- md:srl\_decimal\_factors\_(250, 2, 2, 125, 3)

### md:srl\_decimal\_factors\_(125, 2, 3, ?O2, ?P2)

- md:srl\_decimal\_factors\_(125, 2, 3, 125, 3)

### md:srl\_decimal\_factors(125, 5, 0, ?Q2, ?R2)

- md:srl\_decimal\_factors(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(125, 5, 0, ?S2, ?T2)

- md:srl\_decimal\_factors\_(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(25, 5, 1, ?U2, ?V2)

- md:srl\_decimal\_factors\_(25, 5, 1, 1, 3)

### md:srl\_decimal\_factors\_(5, 5, 2, ?W2, ?X2)

- md:srl\_decimal\_factors\_(5, 5, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 5, 3, ?Y2, ?Z2)

- md:srl\_decimal\_factors\_(1, 5, 3, 1, 3)

### md:srl\_decimal\_precision(1, 8333333, 1000, 3, 3, ?A3)

- md:srl\_decimal\_precision(1, 8333333, 1000, 3, 3, 3)

### md:srl\_decimal\_round(8333333, 0, 1000, ?B3)

- md:srl\_decimal\_round(8333333, 0, 1000, 8333333)

### md:srl\_decimal\_round\_(-1000, 8333333, ?C3)

- md:srl\_decimal\_round\_(-1000, 8333333, 8333333)

### md:srl\_decimal\_quotient\_sign(8333333, 1000, 8333333, ?D3)

- md:srl\_decimal\_quotient\_sign(8333333, 1000, 8333333, 8333333)

### md:srl\_float\_operand(`decimal(8333333, 0)`)

No.

### md:shortest(8333333, 3, ?E3)

- md:shortest(8333333, 3, 8333.333)

### md:number(5000)

Yes.

### md:number(3000)

Yes.

### md:number(50)

Yes.

### md:number(200)

Yes.

### md:is(?E, `div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`)

- md:is(11250, `div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`)

### md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`, ?F3)

- md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`, 11250)

### md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 1000\], ?G3)

- md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 1000\], \[11250000, 1000\])

### md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, ?H3)

- md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 11250000)

### md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`\], ?I3)

- md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`\], \[11250000\])

### md:eval(`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`, ?J3)

- md:eval(`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`, 11250000)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 1000\], ?K3)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 1000\], \[11250, 1000\])

### md:eval(`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, ?L3)

- md:eval(`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 11250)

### md:eval\_args(\[md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), md:native(`mul(50, pow(200, 2))`, \[50, 200\])\], ?M3)

- md:eval\_args(\[md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), md:native(`mul(50, pow(200, 2))`, \[50, 200\])\], \[22500000000, 2000000\])

### md:eval(md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), ?N3)

- md:eval(md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), 22500000000)

### md:all\_native(\[5000, 3000\])

Yes.

### md:eval(md:native(`mul(50, pow(200, 2))`, \[50, 200\]), ?O3)

- md:eval(md:native(`mul(50, pow(200, 2))`, \[50, 200\]), 2000000)

### md:all\_native(\[50, 200\])

Yes.

### md:apply(div, \[22500000000, 2000000\], ?P3)

- md:apply(div, \[22500000000, 2000000\], 11250)

### md:calculate(div, \[22500000000, 2000000\], ?Q3)

- md:calculate(div, \[22500000000, 2000000\], 11250)

### md:srl\_calculate(div, `decimal(22500000000, 0)`, `decimal(2000000, 0)`, `decimal(R3, S3)`)

- md:srl\_calculate(div, `decimal(22500000000, 0)`, `decimal(2000000, 0)`, `decimal(11250, 0)`)

### md:srl\_decimal\_places(1, 11250, ?T3)

- md:srl\_decimal\_places(1, 11250, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?U3, ?V3)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?W3, ?X3)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?Y3, ?Z3)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?A4, ?B4)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 11250, 1, 0, 0, ?C4)

- md:srl\_decimal\_precision(1, 11250, 1, 0, 0, 0)

### md:srl\_decimal\_round(11250, 0, 1, ?D4)

- md:srl\_decimal\_round(11250, 0, 1, 11250)

### md:srl\_decimal\_round\_(-1, 11250, ?E4)

- md:srl\_decimal\_round\_(-1, 11250, 11250)

### md:srl\_decimal\_quotient\_sign(22500000000, 2000000, 11250, ?F4)

- md:srl\_decimal\_quotient\_sign(22500000000, 2000000, 11250, 11250)

### md:srl\_float\_operand(`decimal(22500000000, 0)`)

No.

### md:shortest(11250, 0, ?G4)

- md:shortest(11250, 0, 11250)

### md:apply(mul, \[11250, 1000\], ?H4)

- md:apply(mul, \[11250, 1000\], 11250000)

### md:calculate(mul, \[11250, 1000\], ?I4)

- md:calculate(mul, \[11250, 1000\], 11250000)

### md:shortest(11250000, 0, ?J4)

- md:shortest(11250000, 0, 11250000)

### md:apply(round, \[11250000\], ?K4)

- md:apply(round, \[11250000\], 11250000)

### md:calculate(round, \[11250000\], ?L4)

- md:calculate(round, \[11250000\], 11250000)

### md:apply(div, \[11250000, 1000\], ?M4)

- md:apply(div, \[11250000, 1000\], 11250)

### md:calculate(div, \[11250000, 1000\], ?N4)

- md:calculate(div, \[11250000, 1000\], 11250)

### md:srl\_calculate(div, `decimal(11250000, 0)`, `decimal(1000, 0)`, `decimal(O4, P4)`)

- md:srl\_calculate(div, `decimal(11250000, 0)`, `decimal(1000, 0)`, `decimal(11250, 0)`)

### md:srl\_decimal\_quotient\_sign(11250000, 1000, 11250, ?Q4)

- md:srl\_decimal\_quotient\_sign(11250000, 1000, 11250, 11250)

### md:srl\_float\_operand(`decimal(11250000, 0)`)

No.

### md:number(10000)

Yes.

### md:is(?E, `div(round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`)

- md:is(22500, `div(round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`)

### md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`, ?R4)

- md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)), 1000)`, 22500)

### md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 1000\], ?S4)

- md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 1000\], \[22500000, 1000\])

### md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, ?T4)

- md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000))`, 22500000)

### md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`\], ?U4)

- md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`\], \[22500000\])

### md:eval(`mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`, ?V4)

- md:eval(`mul(div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200])), 1000)`, 22500000)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 1000\], ?W4)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 1000\], \[22500, 1000\])

### md:eval(`div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, ?X4)

- md:eval(`div(struct('md:native', mul(mul(1500, 10000), 3000), [10000, 3000]), struct('md:native', mul(50, pow(200, 2)), [50, 200]))`, 22500)

### md:eval\_args(\[md:native(`mul(mul(1500, 10000), 3000)`, \[10000, 3000\]), md:native(`mul(50, pow(200, 2))`, \[50, 200\])\], ?Y4)

- md:eval\_args(\[md:native(`mul(mul(1500, 10000), 3000)`, \[10000, 3000\]), md:native(`mul(50, pow(200, 2))`, \[50, 200\])\], \[45000000000, 2000000\])

### md:eval(md:native(`mul(mul(1500, 10000), 3000)`, \[10000, 3000\]), ?Z4)

- md:eval(md:native(`mul(mul(1500, 10000), 3000)`, \[10000, 3000\]), 45000000000)

### md:all\_native(\[10000, 3000\])

Yes.

### md:apply(div, \[45000000000, 2000000\], ?A5)

- md:apply(div, \[45000000000, 2000000\], 22500)

### md:calculate(div, \[45000000000, 2000000\], ?B5)

- md:calculate(div, \[45000000000, 2000000\], 22500)

### md:srl\_calculate(div, `decimal(45000000000, 0)`, `decimal(2000000, 0)`, `decimal(C5, D5)`)

- md:srl\_calculate(div, `decimal(45000000000, 0)`, `decimal(2000000, 0)`, `decimal(22500, 0)`)

### md:srl\_decimal\_places(1, 22500, ?E5)

- md:srl\_decimal\_places(1, 22500, 0)

### md:srl\_decimal\_precision(1, 22500, 1, 0, 0, ?F5)

- md:srl\_decimal\_precision(1, 22500, 1, 0, 0, 0)

### md:srl\_decimal\_round(22500, 0, 1, ?G5)

- md:srl\_decimal\_round(22500, 0, 1, 22500)

### md:srl\_decimal\_round\_(-1, 22500, ?H5)

- md:srl\_decimal\_round\_(-1, 22500, 22500)

### md:srl\_decimal\_quotient\_sign(45000000000, 2000000, 22500, ?I5)

- md:srl\_decimal\_quotient\_sign(45000000000, 2000000, 22500, 22500)

### md:srl\_float\_operand(`decimal(45000000000, 0)`)

No.

### md:shortest(22500, 0, ?J5)

- md:shortest(22500, 0, 22500)

### md:apply(mul, \[22500, 1000\], ?K5)

- md:apply(mul, \[22500, 1000\], 22500000)

### md:calculate(mul, \[22500, 1000\], ?L5)

- md:calculate(mul, \[22500, 1000\], 22500000)

### md:shortest(22500000, 0, ?M5)

- md:shortest(22500000, 0, 22500000)

### md:apply(round, \[22500000\], ?N5)

- md:apply(round, \[22500000\], 22500000)

### md:calculate(round, \[22500000\], ?O5)

- md:calculate(round, \[22500000\], 22500000)

### md:apply(div, \[22500000, 1000\], ?P5)

- md:apply(div, \[22500000, 1000\], 22500)

### md:calculate(div, \[22500000, 1000\], ?Q5)

- md:calculate(div, \[22500000, 1000\], 22500)

### md:srl\_calculate(div, `decimal(22500000, 0)`, `decimal(1000, 0)`, `decimal(R5, S5)`)

- md:srl\_calculate(div, `decimal(22500000, 0)`, `decimal(1000, 0)`, `decimal(22500, 0)`)

### md:srl\_decimal\_quotient\_sign(22500000, 1000, 22500, ?T5)

- md:srl\_decimal\_quotient\_sign(22500000, 1000, 22500, 22500)

### md:srl\_float\_operand(`decimal(22500000, 0)`)

No.

### md:number(300)

Yes.

### md:is(?E, `div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)), 1000)`)

- md:is(5000, `div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)), 1000)`)

### md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)), 1000)`, ?U5)

- md:eval(`div(round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)), 1000)`, 5000)

### md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000))`, 1000\], ?V5)

- md:eval\_args(\[`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000))`, 1000\], \[5000000, 1000\])

### md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000))`, ?W5)

- md:eval(`round(mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000))`, 5000000)

### md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)`\], ?X5)

- md:eval\_args(\[`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)`\], \[5000000\])

### md:eval(`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)`, ?Y5)

- md:eval(`mul(div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300])), 1000)`, 5000000)

### md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300]))`, 1000\], ?Z5)

- md:eval\_args(\[`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300]))`, 1000\], \[5000, 1000\])

### md:eval(`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300]))`, ?A6)

- md:eval(`div(struct('md:native', mul(mul(1500, 5000), 3000), [5000, 3000]), struct('md:native', mul(50, pow(300, 2)), [50, 300]))`, 5000)

### md:eval\_args(\[md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), md:native(`mul(50, pow(300, 2))`, \[50, 300\])\], ?B6)

- md:eval\_args(\[md:native(`mul(mul(1500, 5000), 3000)`, \[5000, 3000\]), md:native(`mul(50, pow(300, 2))`, \[50, 300\])\], \[22500000000, 4500000\])

### md:eval(md:native(`mul(50, pow(300, 2))`, \[50, 300\]), ?C6)

- md:eval(md:native(`mul(50, pow(300, 2))`, \[50, 300\]), 4500000)

### md:all\_native(\[50, 300\])

Yes.

### md:apply(div, \[22500000000, 4500000\], ?D6)

- md:apply(div, \[22500000000, 4500000\], 5000)

### md:calculate(div, \[22500000000, 4500000\], ?E6)

- md:calculate(div, \[22500000000, 4500000\], 5000)

### md:srl\_calculate(div, `decimal(22500000000, 0)`, `decimal(4500000, 0)`, `decimal(F6, G6)`)

- md:srl\_calculate(div, `decimal(22500000000, 0)`, `decimal(4500000, 0)`, `decimal(5000, 0)`)

### md:srl\_decimal\_places(1, 5000, ?H6)

- md:srl\_decimal\_places(1, 5000, 0)

### md:srl\_decimal\_precision(1, 5000, 1, 0, 0, ?I6)

- md:srl\_decimal\_precision(1, 5000, 1, 0, 0, 0)

### md:srl\_decimal\_round(5000, 0, 1, ?J6)

- md:srl\_decimal\_round(5000, 0, 1, 5000)

### md:srl\_decimal\_round\_(-1, 5000, ?K6)

- md:srl\_decimal\_round\_(-1, 5000, 5000)

### md:srl\_decimal\_quotient\_sign(22500000000, 4500000, 5000, ?L6)

- md:srl\_decimal\_quotient\_sign(22500000000, 4500000, 5000, 5000)

### md:shortest(5000, 0, ?M6)

- md:shortest(5000, 0, 5000)

### md:apply(mul, \[5000, 1000\], ?N6)

- md:apply(mul, \[5000, 1000\], 5000000)

### md:calculate(mul, \[5000, 1000\], ?O6)

- md:calculate(mul, \[5000, 1000\], 5000000)

### md:shortest(5000000, 0, ?P6)

- md:shortest(5000000, 0, 5000000)

### md:apply(round, \[5000000\], ?Q6)

- md:apply(round, \[5000000\], 5000000)

### md:calculate(round, \[5000000\], ?R6)

- md:calculate(round, \[5000000\], 5000000)

### md:apply(div, \[5000000, 1000\], ?S6)

- md:apply(div, \[5000000, 1000\], 5000)

### md:calculate(div, \[5000000, 1000\], ?T6)

- md:calculate(div, \[5000000, 1000\], 5000)

### md:srl\_calculate(div, `decimal(5000000, 0)`, `decimal(1000, 0)`, `decimal(U6, V6)`)

- md:srl\_calculate(div, `decimal(5000000, 0)`, `decimal(1000, 0)`, `decimal(5000, 0)`)

### md:srl\_decimal\_quotient\_sign(5000000, 1000, 5000, ?W6)

- md:srl\_decimal\_quotient\_sign(5000000, 1000, 5000, 5000)

### md:srl\_float\_operand(`decimal(5000000, 0)`)

No.

### question 2(?X6, ?Y6)

- question 2(light shelf, holds)
- question 2(floor, holds)
- question 2(taller floor, holds)
- question 2(overloaded floor, over the limit)

### verdict(?Z6, ?A7)

- verdict(light shelf, holds)
- verdict(floor, holds)
- verdict(taller floor, holds)
- verdict(overloaded floor, over the limit)

### md:ordered(8333.333)

Yes.

### md:number(8333.333)

Yes.

### md:ordered(12000)

Yes.

### md:number(12000)

Yes.

### md:compare(le, 8333.333, 12000)

Yes.

### md:order(8333.333, 12000, ?B7)

- md:order(8333.333, 12000, "\<")

### md:srl\_compare(8333333, 12000000, ?C7)

- md:srl\_compare(8333333, 12000000, "\<")

### md:ordered(11250)

Yes.

### md:number(11250)

Yes.

### md:compare(le, 11250, 12000)

Yes.

### md:order(11250, 12000, ?D7)

- md:order(11250, 12000, "\<")

### md:srl\_compare(11250, 12000, ?E7)

- md:srl\_compare(11250, 12000, "\<")

### md:ordered(22500)

Yes.

### md:number(22500)

Yes.

### md:compare(le, 22500, 12000)

No.

### md:order(22500, 12000, ?F7)

- md:order(22500, 12000, "\>")

### md:srl\_compare(22500, 12000, ?G7)

- md:srl\_compare(22500, 12000, "\>")

### md:ordered(5000)

Yes.

### md:compare(le, 5000, 12000)

Yes.

### md:order(5000, 12000, ?H7)

- md:order(5000, 12000, "\<")

### md:srl\_compare(5000, 12000, ?I7)

- md:srl\_compare(5000, 12000, "\<")

### md:compare(gt, 8333.333, 12000)

No.

### md:compare(gt, 11250, 12000)

No.

### md:compare(gt, 22500, 12000)

Yes.

### md:compare(gt, 5000, 12000)

No.

### question 3(?J7, ?K7, ?L7)

- question 3(floor, taller floor, 2.25)
- question 3(overloaded floor, floor, 2)
- question 3(overloaded floor, taller floor, 4.5)

### times(?M7, ?N7, ?O7)

- times(floor, taller floor, 2.25)
- times(overloaded floor, floor, 2)
- times(overloaded floor, taller floor, 4.5)

### md:compare(gt, 8333.333, 8333.333)

No.

### md:order(8333.333, 8333.333, ?P7)

- md:order(8333.333, 8333.333, "=")

### md:srl\_compare(8333333, 8333333, ?Q7)

- md:srl\_compare(8333333, 8333333, "=")

### md:compare(gt, 11250, 11250)

No.

### md:order(11250, 11250, ?R7)

- md:order(11250, 11250, "=")

### md:srl\_compare(11250, 11250, ?S7)

- md:srl\_compare(11250, 11250, "=")

### md:compare(gt, 11250, 22500)

No.

### md:order(11250, 22500, ?T7)

- md:order(11250, 22500, "\<")

### md:srl\_compare(11250, 22500, ?U7)

- md:srl\_compare(11250, 22500, "\<")

### md:compare(gt, 11250, 5000)

Yes.

### md:order(11250, 5000, ?V7)

- md:order(11250, 5000, "\>")

### md:srl\_compare(11250, 5000, ?W7)

- md:srl\_compare(11250, 5000, "\>")

### md:is(?X7, `div(11250, 5000)`)

- md:is(2.25, `div(11250, 5000)`)

### md:eval(`div(11250, 5000)`, ?Y7)

- md:eval(`div(11250, 5000)`, 2.25)

### md:eval\_args(\[11250, 5000\], ?Z7)

- md:eval\_args(\[11250, 5000\], \[11250, 5000\])

### md:apply(div, \[11250, 5000\], ?A8)

- md:apply(div, \[11250, 5000\], 2.25)

### md:calculate(div, \[11250, 5000\], ?B8)

- md:calculate(div, \[11250, 5000\], 2.25)

### md:srl\_calculate(div, `decimal(11250, 0)`, `decimal(5000, 0)`, `decimal(C8, D8)`)

- md:srl\_calculate(div, `decimal(11250, 0)`, `decimal(5000, 0)`, 2.25)

### md:srl\_decimal\_places(4, 9, ?E8)

- md:srl\_decimal\_places(4, 9, 2)

### md:srl\_decimal\_factors(4, 2, 0, ?F8, ?G8)

- md:srl\_decimal\_factors(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(4, 2, 0, ?H8, ?I8)

- md:srl\_decimal\_factors\_(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(2, 2, 1, ?J8, ?K8)

- md:srl\_decimal\_factors\_(2, 2, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 2, 2, ?L8, ?M8)

- md:srl\_decimal\_factors\_(1, 2, 2, 1, 2)

### md:srl\_decimal\_precision(1, 9, 4, 2, 0, ?N8)

- md:srl\_decimal\_precision(1, 9, 4, 2, 0, 2)

### md:srl\_decimal\_round(225, 0, 4, ?O8)

- md:srl\_decimal\_round(225, 0, 4, 225)

### md:srl\_decimal\_round\_(-4, 225, ?P8)

- md:srl\_decimal\_round\_(-4, 225, 225)

### md:srl\_decimal\_quotient\_sign(11250, 5000, 225, ?Q8)

- md:srl\_decimal\_quotient\_sign(11250, 5000, 225, 225)

### md:srl\_float\_operand(`decimal(11250, 0)`)

No.

### md:shortest(225, 2, ?R8)

- md:shortest(225, 2, 2.25)

### md:compare(gt, 22500, 11250)

Yes.

### md:order(22500, 11250, ?S8)

- md:order(22500, 11250, "\>")

### md:srl\_compare(22500, 11250, ?T8)

- md:srl\_compare(22500, 11250, "\>")

### md:is(?X7, `div(22500, 11250)`)

- md:is(2, `div(22500, 11250)`)

### md:eval(`div(22500, 11250)`, ?U8)

- md:eval(`div(22500, 11250)`, 2)

### md:eval\_args(\[22500, 11250\], ?V8)

- md:eval\_args(\[22500, 11250\], \[22500, 11250\])

### md:apply(div, \[22500, 11250\], ?W8)

- md:apply(div, \[22500, 11250\], 2)

### md:calculate(div, \[22500, 11250\], ?X8)

- md:calculate(div, \[22500, 11250\], 2)

### md:srl\_calculate(div, `decimal(22500, 0)`, `decimal(11250, 0)`, `decimal(Y8, Z8)`)

- md:srl\_calculate(div, `decimal(22500, 0)`, `decimal(11250, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?A9)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?B9)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?C9)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?D9)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(22500, 11250, 2, ?E9)

- md:srl\_decimal\_quotient\_sign(22500, 11250, 2, 2)

### md:srl\_float\_operand(`decimal(22500, 0)`)

No.

### md:shortest(2, 0, ?F9)

- md:shortest(2, 0, 2)

### md:compare(gt, 22500, 22500)

No.

### md:order(22500, 22500, ?G9)

- md:order(22500, 22500, "=")

### md:srl\_compare(22500, 22500, ?H9)

- md:srl\_compare(22500, 22500, "=")

### md:compare(gt, 22500, 5000)

Yes.

### md:order(22500, 5000, ?I9)

- md:order(22500, 5000, "\>")

### md:srl\_compare(22500, 5000, ?J9)

- md:srl\_compare(22500, 5000, "\>")

### md:is(?X7, `div(22500, 5000)`)

- md:is(4.5, `div(22500, 5000)`)

### md:eval(`div(22500, 5000)`, ?K9)

- md:eval(`div(22500, 5000)`, 4.5)

### md:eval\_args(\[22500, 5000\], ?L9)

- md:eval\_args(\[22500, 5000\], \[22500, 5000\])

### md:apply(div, \[22500, 5000\], ?M9)

- md:apply(div, \[22500, 5000\], 4.5)

### md:calculate(div, \[22500, 5000\], ?N9)

- md:calculate(div, \[22500, 5000\], 4.5)

### md:srl\_calculate(div, `decimal(22500, 0)`, `decimal(5000, 0)`, `decimal(O9, P9)`)

- md:srl\_calculate(div, `decimal(22500, 0)`, `decimal(5000, 0)`, 4.5)

### md:srl\_decimal\_places(2, 9, ?Q9)

- md:srl\_decimal\_places(2, 9, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?R9, ?S9)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?T9, ?U9)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?V9, ?W9)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_precision(1, 9, 2, 1, 0, ?X9)

- md:srl\_decimal\_precision(1, 9, 2, 1, 0, 1)

### md:srl\_decimal\_round(45, 0, 2, ?Y9)

- md:srl\_decimal\_round(45, 0, 2, 45)

### md:srl\_decimal\_round\_(-2, 45, ?Z9)

- md:srl\_decimal\_round\_(-2, 45, 45)

### md:srl\_decimal\_quotient\_sign(22500, 5000, 45, ?A10)

- md:srl\_decimal\_quotient\_sign(22500, 5000, 45, 45)

### md:shortest(45, 1, ?B10)

- md:shortest(45, 1, 4.5)

### md:compare(gt, 5000, 11250)

No.

### md:order(5000, 11250, ?C10)

- md:order(5000, 11250, "\<")

### md:srl\_compare(5000, 11250, ?D10)

- md:srl\_compare(5000, 11250, "\<")

### md:compare(gt, 5000, 22500)

No.

### md:order(5000, 22500, ?E10)

- md:order(5000, 22500, "\<")

### md:srl\_compare(5000, 22500, ?F10)

- md:srl\_compare(5000, 22500, "\<")

### md:compare(gt, 5000, 5000)

No.

### md:order(5000, 5000, ?G10)

- md:order(5000, 5000, "=")

### md:srl\_compare(5000, 5000, ?H10)

- md:srl\_compare(5000, 5000, "=")

### check 1 holds(?I10, ?J10)

- check 1 holds(light shelf, 8333.333)
- check 1 holds(floor, 11250)
- check 1 holds(overloaded floor, 22500)
- check 1 holds(taller floor, 5000)

### md:compare(lt, md:native(`abs(sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800)))`, \[8333.333, 40, 60, 1000, 800\]), 1000)

Yes.

### md:eval(md:native(`abs(sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800)))`, \[8333.333, 40, 60, 1000, 800\]), ?K10)

- md:eval(md:native(`abs(sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800)))`, \[8333.333, 40, 60, 1000, 800\]), 48)

### md:all\_native(\[8333.333, 40, 60, 1000, 800\])

No.

### md:eval(`abs(sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800)))`, ?L10)

- md:eval(`abs(sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800)))`, 48)

### md:eval\_args(\[`sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800))`\], ?M10)

- md:eval\_args(\[`sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800))`\], \[-48\])

### md:eval(`sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800))`, ?N10)

- md:eval(`sub(mul(mul(mul(decimal(8333333, 3), 40), 60), 60), mul(mul(1500, 1000), 800))`, -48)

### md:eval\_args(\[`mul(mul(mul(decimal(8333333, 3), 40), 60), 60)`, `mul(mul(1500, 1000), 800)`\], ?O10)

- md:eval\_args(\[`mul(mul(mul(decimal(8333333, 3), 40), 60), 60)`, `mul(mul(1500, 1000), 800)`\], \[1199999952, 1200000000\])

### md:eval(`mul(mul(mul(decimal(8333333, 3), 40), 60), 60)`, ?P10)

- md:eval(`mul(mul(mul(decimal(8333333, 3), 40), 60), 60)`, 1199999952)

### md:eval\_args(\[`mul(mul(decimal(8333333, 3), 40), 60)`, 60\], ?Q10)

- md:eval\_args(\[`mul(mul(decimal(8333333, 3), 40), 60)`, 60\], \[19999999.2, 60\])

### md:eval(`mul(mul(decimal(8333333, 3), 40), 60)`, ?R10)

- md:eval(`mul(mul(decimal(8333333, 3), 40), 60)`, 19999999.2)

### md:eval\_args(\[`mul(decimal(8333333, 3), 40)`, 60\], ?S10)

- md:eval\_args(\[`mul(decimal(8333333, 3), 40)`, 60\], \[333333.32, 60\])

### md:eval(`mul(decimal(8333333, 3), 40)`, ?T10)

- md:eval(`mul(decimal(8333333, 3), 40)`, 333333.32)

### md:eval\_args(\[8333.333, 40\], ?U10)

- md:eval\_args(\[8333.333, 40\], \[8333.333, 40\])

### md:apply(mul, \[8333.333, 40\], ?V10)

- md:apply(mul, \[8333.333, 40\], 333333.32)

### md:calculate(mul, \[8333.333, 40\], ?W10)

- md:calculate(mul, \[8333.333, 40\], 333333.32)

### md:shortest(333333320, 3, ?X10)

- md:shortest(333333320, 3, 333333.32)

### md:shortest(33333332, 2, ?Y10)

- md:shortest(33333332, 2, 333333.32)

### md:apply(mul, \[333333.32, 60\], ?Z10)

- md:apply(mul, \[333333.32, 60\], 19999999.2)

### md:calculate(mul, \[333333.32, 60\], ?A11)

- md:calculate(mul, \[333333.32, 60\], 19999999.2)

### md:shortest(1999999920, 2, ?B11)

- md:shortest(1999999920, 2, 19999999.2)

### md:shortest(199999992, 1, ?C11)

- md:shortest(199999992, 1, 19999999.2)

### md:apply(mul, \[19999999.2, 60\], ?D11)

- md:apply(mul, \[19999999.2, 60\], 1199999952)

### md:calculate(mul, \[19999999.2, 60\], ?E11)

- md:calculate(mul, \[19999999.2, 60\], 1199999952)

### md:shortest(11999999520, 1, ?F11)

- md:shortest(11999999520, 1, 1199999952)

### md:shortest(1199999952, 0, ?G11)

- md:shortest(1199999952, 0, 1199999952)

### md:eval(`mul(mul(1500, 1000), 800)`, ?H11)

- md:eval(`mul(mul(1500, 1000), 800)`, 1200000000)

### md:eval\_args(\[`mul(1500, 1000)`, 800\], ?I11)

- md:eval\_args(\[`mul(1500, 1000)`, 800\], \[1500000, 800\])

### md:eval(`mul(1500, 1000)`, ?J11)

- md:eval(`mul(1500, 1000)`, 1500000)

### md:eval\_args(\[1500, 1000\], ?K11)

- md:eval\_args(\[1500, 1000\], \[1500, 1000\])

### md:apply(mul, \[1500, 1000\], ?L11)

- md:apply(mul, \[1500, 1000\], 1500000)

### md:calculate(mul, \[1500, 1000\], ?M11)

- md:calculate(mul, \[1500, 1000\], 1500000)

### md:shortest(1500000, 0, ?N11)

- md:shortest(1500000, 0, 1500000)

### md:apply(mul, \[1500000, 800\], ?O11)

- md:apply(mul, \[1500000, 800\], 1200000000)

### md:calculate(mul, \[1500000, 800\], ?P11)

- md:calculate(mul, \[1500000, 800\], 1200000000)

### md:shortest(1200000000, 0, ?Q11)

- md:shortest(1200000000, 0, 1200000000)

### md:apply(sub, \[1199999952, 1200000000\], ?R11)

- md:apply(sub, \[1199999952, 1200000000\], -48)

### md:calculate(sub, \[1199999952, 1200000000\], ?S11)

- md:calculate(sub, \[1199999952, 1200000000\], -48)

### md:shortest(-48, 0, ?T11)

- md:shortest(-48, 0, -48)

### md:apply(abs, \[-48\], ?U11)

- md:apply(abs, \[-48\], 48)

### md:calculate(abs, \[-48\], ?V11)

- md:calculate(abs, \[-48\], 48)

### md:srl\_unary(abs, -48, ?W11)

- md:srl\_unary(abs, -48, 48)

### md:srl\_float\_operand(-48)

Yes.

### md:order(48, 1000, ?X11)

- md:order(48, 1000, "\<")

### md:srl\_compare(48, 1000, ?Y11)

- md:srl\_compare(48, 1000, "\<")

### verdict(light shelf, ?Z11)

- verdict(light shelf, holds)

### md:count(\[holds\], ?A12)

- md:count(\[holds\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?B12)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?C12)

- md:srl\_compare(1, 1, "=")

### md:compare(lt, md:native(`abs(sub(mul(mul(mul(11250, 50), 200), 200), mul(mul(1500, 5000), 3000)))`, \[11250, 50, 200, 5000, 3000\]), 1000)

Yes.

### md:eval(md:native(`abs(sub(mul(mul(mul(11250, 50), 200), 200), mul(mul(1500, 5000), 3000)))`, \[11250, 50, 200, 5000, 3000\]), ?D12)

- md:eval(md:native(`abs(sub(mul(mul(mul(11250, 50), 200), 200), mul(mul(1500, 5000), 3000)))`, \[11250, 50, 200, 5000, 3000\]), 0)

### md:all\_native(\[11250, 50, 200, 5000, 3000\])

Yes.

### md:all\_native(\[200, 5000, 3000\])

Yes.

### md:all\_native(\[3000\])

Yes.

### md:order(0, 1000, ?E12)

- md:order(0, 1000, "\<")

### md:srl\_compare(0, 1000, ?F12)

- md:srl\_compare(0, 1000, "\<")

### verdict(floor, ?Z11)

- verdict(floor, holds)

### md:compare(lt, md:native(`abs(sub(mul(mul(mul(22500, 50), 200), 200), mul(mul(1500, 10000), 3000)))`, \[22500, 50, 200, 10000, 3000\]), 1000)

Yes.

### md:eval(md:native(`abs(sub(mul(mul(mul(22500, 50), 200), 200), mul(mul(1500, 10000), 3000)))`, \[22500, 50, 200, 10000, 3000\]), ?G12)

- md:eval(md:native(`abs(sub(mul(mul(mul(22500, 50), 200), 200), mul(mul(1500, 10000), 3000)))`, \[22500, 50, 200, 10000, 3000\]), 0)

### md:all\_native(\[22500, 50, 200, 10000, 3000\])

Yes.

### md:all\_native(\[200, 10000, 3000\])

Yes.

### verdict(overloaded floor, ?Z11)

- verdict(overloaded floor, over the limit)

### md:count(\[over the limit\], ?A12)

- md:count(\[over the limit\], 1)

### md:compare(lt, md:native(`abs(sub(mul(mul(mul(5000, 50), 300), 300), mul(mul(1500, 5000), 3000)))`, \[5000, 50, 300, 5000, 3000\]), 1000)

Yes.

### md:eval(md:native(`abs(sub(mul(mul(mul(5000, 50), 300), 300), mul(mul(1500, 5000), 3000)))`, \[5000, 50, 300, 5000, 3000\]), ?H12)

- md:eval(md:native(`abs(sub(mul(mul(mul(5000, 50), 300), 300), mul(mul(1500, 5000), 3000)))`, \[5000, 50, 300, 5000, 3000\]), 0)

### md:all\_native(\[5000, 50, 300, 5000, 3000\])

Yes.

### md:all\_native(\[300, 5000, 3000\])

Yes.

### verdict(taller floor, ?Z11)

- verdict(taller floor, holds)

### check 1 fails(?I12, ?J12)

No answers.

### check 1 holds(light shelf, 8333.333)

Yes.

### check 1 holds(floor, 11250)

Yes.

### check 1 holds(overloaded floor, 22500)

Yes.

### check 1 holds(taller floor, 5000)

Yes.

### check 2 holds(?K12, ?L12, ?M12)

- check 2 holds(floor, taller floor, 2.25)
- check 2 holds(overloaded floor, floor, 2)
- check 2 holds(overloaded floor, taller floor, 4.5)

### md:ordered(2.25)

Yes.

### md:number(2.25)

Yes.

### md:compare(gt, 2.25, 1)

Yes.

### md:order(2.25, 1, ?N12)

- md:order(2.25, 1, "\>")

### md:srl\_compare(225, 100, ?O12)

- md:srl\_compare(225, 100, "\>")

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 1)

Yes.

### md:order(2, 1, ?P12)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?Q12)

- md:srl\_compare(2, 1, "\>")

### md:ordered(4.5)

Yes.

### md:number(4.5)

Yes.

### md:compare(gt, 4.5, 1)

Yes.

### md:order(4.5, 1, ?R12)

- md:order(4.5, 1, "\>")

### md:srl\_compare(45, 10, ?S12)

- md:srl\_compare(45, 10, "\>")

### check 2 fails(?T12, ?U12, ?V12)

No answers.

### check 2 holds(floor, taller floor, 2.25)

Yes.

### check 2 holds(overloaded floor, floor, 2)

Yes.

### check 2 holds(overloaded floor, taller floor, 4.5)

Yes.

### stress(light shelf, 8333.333)

Yes.

### stress(floor, 11250)

Yes.

### stress(overloaded floor, 22500)

Yes.

### stress(taller floor, 5000)

Yes.

### verdict(floor, holds)

Yes.

### verdict(overloaded floor, over the limit)

Yes.

### times(overloaded floor, floor, 2)

Yes.

### times(floor, taller floor, 2.25)

Yes.
