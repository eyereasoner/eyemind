# Proof in Logic Markdown

## Answers

### balance(?cow, ?energy)

- balance(early, -43.5)
- balance(middle, 7.05)
- balance(late, 20.4)
- balance(pasture, -8)

### supports(?cow, ?kilograms)

- supports(early, 26.40625)
- supports(middle, 30.203125)
- supports(late, 24.375)
- supports(pasture, 11.5)

### group(?cow, ?group)

- group(early, short)
- group(middle, in balance)
- group(pasture, in balance)
- group(late, to spare)

## Check results

### balance(?cow, ?energy)

- [x] balance(early, -43.5)
- [x] balance(middle, 7.05)
- [x] balance(late, 20.4)
- [x] balance(pasture, -8)

### group(?cow, ?group)

- [x] group(early, short)
- [x] group(middle, in balance)
- [x] group(pasture, in balance)
- [x] group(late, to spare)

## Steps

### question 1(early, -43.5)

Clause 13, line 66:

?cow = early, ?energy = -43.5

- balance(early, -43.5)

### balance(early, -43.5)

Clause 8, line 33:

?cow = early, ?weight = 650, ?milk = 40, ?density = 6.5, ?feed = 21, ?living = 52, ?milking = 128, ?energy = -43.5

- cow(early, 650, 40, 6.5, 21)
- needs(early, 52, 128)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?milking must be a number
- -43.5 = 6.5 \* 21 - 52 - 128

### needs(early, 52, 128)

Clause 7, line 25:

?cow = early, ?weight = 650, ?milk = 40, ?density = 6.5, ?feed = 21, ?a = 0.08, ?b = 3.2, ?living = 52, ?milking = 128

- cow(early, 650, 40, 6.5, 21)
- takes(weight, 0.08)
- takes(milk, 3.2)
- ?a must be a number
- ?weight must be a number
- 52 = 0.08 \* 650
- ?b must be a number
- ?milk must be a number
- 128 = 3.2 \* 40

### question 1(middle, 7.05)

Clause 13, line 66:

?cow = middle, ?energy = 7.05

- balance(middle, 7.05)

### balance(middle, 7.05)

Clause 8, line 33:

?cow = middle, ?weight = 620, ?milk = 28, ?density = 6.5, ?feed = 22.5, ?living = 49.6, ?milking = 89.6, ?energy = 7.05

- cow(middle, 620, 28, 6.5, 22.5)
- needs(middle, 49.6, 89.6)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?milking must be a number
- 7.05 = 6.5 \* 22.5 - 49.6 - 89.6

### needs(middle, 49.6, 89.6)

Clause 7, line 25:

?cow = middle, ?weight = 620, ?milk = 28, ?density = 6.5, ?feed = 22.5, ?a = 0.08, ?b = 3.2, ?living = 49.6, ?milking = 89.6

- cow(middle, 620, 28, 6.5, 22.5)
- takes(weight, 0.08)
- takes(milk, 3.2)
- ?a must be a number
- ?weight must be a number
- 49.6 = 0.08 \* 620
- ?b must be a number
- ?milk must be a number
- 89.6 = 3.2 \* 28

### question 1(late, 20.4)

Clause 13, line 66:

?cow = late, ?energy = 20.4

- balance(late, 20.4)

### balance(late, 20.4)

Clause 8, line 33:

?cow = late, ?weight = 650, ?milk = 18, ?density = 6.5, ?feed = 20, ?living = 52, ?milking = 57.6, ?energy = 20.4

- cow(late, 650, 18, 6.5, 20)
- needs(late, 52, 57.6)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?milking must be a number
- 20.4 = 6.5 \* 20 - 52 - 57.6

### needs(late, 52, 57.6)

Clause 7, line 25:

?cow = late, ?weight = 650, ?milk = 18, ?density = 6.5, ?feed = 20, ?a = 0.08, ?b = 3.2, ?living = 52, ?milking = 57.6

- cow(late, 650, 18, 6.5, 20)
- takes(weight, 0.08)
- takes(milk, 3.2)
- ?a must be a number
- ?weight must be a number
- 52 = 0.08 \* 650
- ?b must be a number
- ?milk must be a number
- 57.6 = 3.2 \* 18

### question 1(pasture, -8)

Clause 13, line 66:

?cow = pasture, ?energy = -8

- balance(pasture, -8)

### balance(pasture, -8)

Clause 8, line 33:

?cow = pasture, ?weight = 600, ?milk = 14, ?density = 5.3, ?feed = 16, ?living = 48, ?milking = 44.8, ?energy = -8

- cow(pasture, 600, 14, 5.3, 16)
- needs(pasture, 48, 44.8)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?milking must be a number
- -8 = 5.3 \* 16 - 48 - 44.8

### needs(pasture, 48, 44.8)

Clause 7, line 25:

?cow = pasture, ?weight = 600, ?milk = 14, ?density = 5.3, ?feed = 16, ?a = 0.08, ?b = 3.2, ?living = 48, ?milking = 44.8

- cow(pasture, 600, 14, 5.3, 16)
- takes(weight, 0.08)
- takes(milk, 3.2)
- ?a must be a number
- ?weight must be a number
- 48 = 0.08 \* 600
- ?b must be a number
- ?milk must be a number
- 44.8 = 3.2 \* 14

### question 2(early, 26.40625)

Clause 15, line 67:

?cow = early, ?kilograms = 26.40625

- supports(early, 26.40625)

### supports(early, 26.40625)

Clause 9, line 41:

?cow = early, ?weight = 650, ?milk = 40, ?density = 6.5, ?feed = 21, ?living = 52, ?milking = 128, ?b = 3.2, ?kilograms = 26.40625

- cow(early, 650, 40, 6.5, 21)
- needs(early, 52, 128)
- takes(milk, 3.2)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?b must be a number
- 26.40625 = (6.5 \* 21 - 52) / 3.2

### question 2(middle, 30.203125)

Clause 15, line 67:

?cow = middle, ?kilograms = 30.203125

- supports(middle, 30.203125)

### supports(middle, 30.203125)

Clause 9, line 41:

?cow = middle, ?weight = 620, ?milk = 28, ?density = 6.5, ?feed = 22.5, ?living = 49.6, ?milking = 89.6, ?b = 3.2, ?kilograms = 30.203125

- cow(middle, 620, 28, 6.5, 22.5)
- needs(middle, 49.6, 89.6)
- takes(milk, 3.2)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?b must be a number
- 30.203125 = (6.5 \* 22.5 - 49.6) / 3.2

### question 2(late, 24.375)

Clause 15, line 67:

?cow = late, ?kilograms = 24.375

- supports(late, 24.375)

### supports(late, 24.375)

Clause 9, line 41:

?cow = late, ?weight = 650, ?milk = 18, ?density = 6.5, ?feed = 20, ?living = 52, ?milking = 57.6, ?b = 3.2, ?kilograms = 24.375

- cow(late, 650, 18, 6.5, 20)
- needs(late, 52, 57.6)
- takes(milk, 3.2)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?b must be a number
- 24.375 = (6.5 \* 20 - 52) / 3.2

### question 2(pasture, 11.5)

Clause 15, line 67:

?cow = pasture, ?kilograms = 11.5

- supports(pasture, 11.5)

### supports(pasture, 11.5)

Clause 9, line 41:

?cow = pasture, ?weight = 600, ?milk = 14, ?density = 5.3, ?feed = 16, ?living = 48, ?milking = 44.8, ?b = 3.2, ?kilograms = 11.5

- cow(pasture, 600, 14, 5.3, 16)
- needs(pasture, 48, 44.8)
- takes(milk, 3.2)
- ?density must be a number
- ?feed must be a number
- ?living must be a number
- ?b must be a number
- 11.5 = (5.3 \* 16 - 48) / 3.2

### question 3(early, short)

Clause 17, line 68:

?cow = early, ?group = short

- group(early, short)

### group(early, short)

Clause 10, line 48:

?cow = early, ?energy = -43.5

- balance(early, -43.5)
- ?energy must be a number or a date
- -43.5 \< -10

### question 3(middle, in balance)

Clause 17, line 68:

?cow = middle, ?group = in balance

- group(middle, in balance)

### group(middle, in balance)

Clause 11, line 53:

?cow = middle, ?energy = 7.05

- balance(middle, 7.05)
- ?energy must be a number or a date
- 7.05 \>= -10
- ?energy must be a number or a date
- 7.05 \<= 10

### question 3(pasture, in balance)

Clause 17, line 68:

?cow = pasture, ?group = in balance

- group(pasture, in balance)

### group(pasture, in balance)

Clause 11, line 53:

?cow = pasture, ?energy = -8

- balance(pasture, -8)
- ?energy must be a number or a date
- -8 \>= -10
- ?energy must be a number or a date
- -8 \<= 10

### question 3(late, to spare)

Clause 17, line 68:

?cow = late, ?group = to spare

- group(late, to spare)

### group(late, to spare)

Clause 12, line 59:

?cow = late, ?energy = 20.4

- balance(late, 20.4)
- ?energy must be a number or a date
- 20.4 \> 10

### check 1 holds(early, -43.5)

Clause 19, line 74:

?cow = early, ?energy = -43.5, ?weight = 650, ?milk = 40, ?density = 6.5, ?feed = 21, ?kilograms = 26.40625

- balance(early, -43.5)
- cow(early, 650, 40, 6.5, 21)
- supports(early, 26.40625)
- ?energy must be a number
- ?kilograms must be a number
- ?milk must be a number
- -43.5 = 3.2 \* (26.40625 - 40)

### check 1 holds(middle, 7.05)

Clause 19, line 74:

?cow = middle, ?energy = 7.05, ?weight = 620, ?milk = 28, ?density = 6.5, ?feed = 22.5, ?kilograms = 30.203125

- balance(middle, 7.05)
- cow(middle, 620, 28, 6.5, 22.5)
- supports(middle, 30.203125)
- ?energy must be a number
- ?kilograms must be a number
- ?milk must be a number
- 7.05 = 3.2 \* (30.203125 - 28)

### check 1 holds(late, 20.4)

Clause 19, line 74:

?cow = late, ?energy = 20.4, ?weight = 650, ?milk = 18, ?density = 6.5, ?feed = 20, ?kilograms = 24.375

- balance(late, 20.4)
- cow(late, 650, 18, 6.5, 20)
- supports(late, 24.375)
- ?energy must be a number
- ?kilograms must be a number
- ?milk must be a number
- 20.4 = 3.2 \* (24.375 - 18)

### check 1 holds(pasture, -8)

Clause 19, line 74:

?cow = pasture, ?energy = -8, ?weight = 600, ?milk = 14, ?density = 5.3, ?feed = 16, ?kilograms = 11.5

- balance(pasture, -8)
- cow(pasture, 600, 14, 5.3, 16)
- supports(pasture, 11.5)
- ?energy must be a number
- ?kilograms must be a number
- ?milk must be a number
- -8 = 3.2 \* (11.5 - 14)

### check 2 holds(early, short)

Clause 23, line 82:

?cow = early, ?group = short, ?weight = 650, ?milk = 40, ?density = 6.5, ?feed = 21, ?any = ?A, `List0` = \[short\], `Total0` = 1

- group(early, short)
- cow(early, 650, 40, 6.5, 21)
- every ?A for group(early, ?A): \[short\]
- 1 = count(\[short\])
- 1 = 1

### check 2 holds(middle, in balance)

Clause 23, line 82:

?cow = middle, ?group = in balance, ?weight = 620, ?milk = 28, ?density = 6.5, ?feed = 22.5, ?any = ?A, `List0` = \[in balance\], `Total0` = 1

- group(middle, in balance)
- cow(middle, 620, 28, 6.5, 22.5)
- every ?A for group(middle, ?A): \[in balance\]
- 1 = count(\[in balance\])
- 1 = 1

### check 2 holds(pasture, in balance)

Clause 23, line 82:

?cow = pasture, ?group = in balance, ?weight = 600, ?milk = 14, ?density = 5.3, ?feed = 16, ?any = ?A, `List0` = \[in balance\], `Total0` = 1

- group(pasture, in balance)
- cow(pasture, 600, 14, 5.3, 16)
- every ?A for group(pasture, ?A): \[in balance\]
- 1 = count(\[in balance\])
- 1 = 1

### check 2 holds(late, to spare)

Clause 23, line 82:

?cow = late, ?group = to spare, ?weight = 650, ?milk = 18, ?density = 6.5, ?feed = 20, ?any = ?A, `List0` = \[to spare\], `Total0` = 1

- group(late, to spare)
- cow(late, 650, 18, 6.5, 20)
- every ?A for group(late, ?A): \[to spare\]
- 1 = count(\[to spare\])
- 1 = 1

## Derived facts

### question 1(?B, ?C)

- question 1(early, -43.5)
- question 1(middle, 7.05)
- question 1(late, 20.4)
- question 1(pasture, -8)

### balance(?B, ?C)

- balance(early, -43.5)
- balance(middle, 7.05)
- balance(late, 20.4)
- balance(pasture, -8)

### needs(?B, ?C, ?D)

- needs(early, 52, 128)
- needs(middle, 49.6, 89.6)
- needs(late, 52, 57.6)
- needs(pasture, 48, 44.8)

### question 2(?B, ?C)

- question 2(early, 26.40625)
- question 2(middle, 30.203125)
- question 2(late, 24.375)
- question 2(pasture, 11.5)

### supports(?B, ?C)

- supports(early, 26.40625)
- supports(middle, 30.203125)
- supports(late, 24.375)
- supports(pasture, 11.5)

### question 3(?B, ?C)

- question 3(early, short)
- question 3(middle, in balance)
- question 3(pasture, in balance)
- question 3(late, to spare)

### group(?B, ?C)

- group(early, short)
- group(middle, in balance)
- group(pasture, in balance)
- group(late, to spare)

### check 1 holds(?B, ?C)

- check 1 holds(early, -43.5)
- check 1 holds(middle, 7.05)
- check 1 holds(late, 20.4)
- check 1 holds(pasture, -8)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(early, short)
- check 2 holds(middle, in balance)
- check 2 holds(pasture, in balance)
- check 2 holds(late, to spare)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(early, -43.5)
- question 1(middle, 7.05)
- question 1(late, 20.4)
- question 1(pasture, -8)

### balance(?C, ?D)

- balance(early, -43.5)
- balance(middle, 7.05)
- balance(late, 20.4)
- balance(pasture, -8)

### needs(early, ?E, ?F)

- needs(early, 52, 128)

### md:number(6.5)

Yes.

### md:number(21)

Yes.

### md:number(52)

Yes.

### md:number(128)

Yes.

### md:is(?G, md:native(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, \[6.5, 21, 52, 128\]))

- md:is(-43.5, md:native(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, \[6.5, 21, 52, 128\]))

### md:eval(md:native(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, \[6.5, 21, 52, 128\]), ?H)

- md:eval(md:native(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, \[6.5, 21, 52, 128\]), -43.5)

### md:all\_native(\[6.5, 21, 52, 128\])

No.

### md:eval(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, ?I)

- md:eval(`sub(sub(mul(decimal(65, 1), 21), 52), 128)`, -43.5)

### md:eval\_args(\[`sub(mul(decimal(65, 1), 21), 52)`, 128\], ?J)

- md:eval\_args(\[`sub(mul(decimal(65, 1), 21), 52)`, 128\], \[84.5, 128\])

### md:eval(`sub(mul(decimal(65, 1), 21), 52)`, ?K)

- md:eval(`sub(mul(decimal(65, 1), 21), 52)`, 84.5)

### md:eval\_args(\[`mul(decimal(65, 1), 21)`, 52\], ?L)

- md:eval\_args(\[`mul(decimal(65, 1), 21)`, 52\], \[136.5, 52\])

### md:eval(`mul(decimal(65, 1), 21)`, ?M)

- md:eval(`mul(decimal(65, 1), 21)`, 136.5)

### md:eval\_args(\[6.5, 21\], ?N)

- md:eval\_args(\[6.5, 21\], \[6.5, 21\])

### md:apply(mul, \[6.5, 21\], ?O)

- md:apply(mul, \[6.5, 21\], 136.5)

### md:calculate(mul, \[6.5, 21\], ?P)

- md:calculate(mul, \[6.5, 21\], 136.5)

### md:shortest(1365, 1, ?Q)

- md:shortest(1365, 1, 136.5)

### md:apply(sub, \[136.5, 52\], ?R)

- md:apply(sub, \[136.5, 52\], 84.5)

### md:calculate(sub, \[136.5, 52\], ?S)

- md:calculate(sub, \[136.5, 52\], 84.5)

### md:shortest(845, 1, ?T)

- md:shortest(845, 1, 84.5)

### md:apply(sub, \[84.5, 128\], ?U)

- md:apply(sub, \[84.5, 128\], -43.5)

### md:calculate(sub, \[84.5, 128\], ?V)

- md:calculate(sub, \[84.5, 128\], -43.5)

### md:shortest(-435, 1, ?W)

- md:shortest(-435, 1, -43.5)

### needs(middle, ?E, ?F)

- needs(middle, 49.6, 89.6)

### md:number(22.5)

Yes.

### md:number(49.6)

Yes.

### md:number(89.6)

Yes.

### md:is(?G, md:native(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, \[6.5, 22.5, 49.6, 89.6\]))

- md:is(7.05, md:native(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, \[6.5, 22.5, 49.6, 89.6\]))

### md:eval(md:native(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, \[6.5, 22.5, 49.6, 89.6\]), ?X)

- md:eval(md:native(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, \[6.5, 22.5, 49.6, 89.6\]), 7.05)

### md:all\_native(\[6.5, 22.5, 49.6, 89.6\])

No.

### md:eval(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, ?Y)

- md:eval(`sub(sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), decimal(896, 1))`, 7.05)

### md:eval\_args(\[`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, 89.6\], ?Z)

- md:eval\_args(\[`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, 89.6\], \[96.65, 89.6\])

### md:eval(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, ?A1)

- md:eval(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, 96.65)

### md:eval\_args(\[`mul(decimal(65, 1), decimal(225, 1))`, 49.6\], ?B1)

- md:eval\_args(\[`mul(decimal(65, 1), decimal(225, 1))`, 49.6\], \[146.25, 49.6\])

### md:eval(`mul(decimal(65, 1), decimal(225, 1))`, ?C1)

- md:eval(`mul(decimal(65, 1), decimal(225, 1))`, 146.25)

### md:eval\_args(\[6.5, 22.5\], ?D1)

- md:eval\_args(\[6.5, 22.5\], \[6.5, 22.5\])

### md:apply(mul, \[6.5, 22.5\], ?E1)

- md:apply(mul, \[6.5, 22.5\], 146.25)

### md:calculate(mul, \[6.5, 22.5\], ?F1)

- md:calculate(mul, \[6.5, 22.5\], 146.25)

### md:shortest(14625, 2, ?G1)

- md:shortest(14625, 2, 146.25)

### md:apply(sub, \[146.25, 49.6\], ?H1)

- md:apply(sub, \[146.25, 49.6\], 96.65)

### md:calculate(sub, \[146.25, 49.6\], ?I1)

- md:calculate(sub, \[146.25, 49.6\], 96.65)

### md:shortest(9665, 2, ?J1)

- md:shortest(9665, 2, 96.65)

### md:apply(sub, \[96.65, 89.6\], ?K1)

- md:apply(sub, \[96.65, 89.6\], 7.05)

### md:calculate(sub, \[96.65, 89.6\], ?L1)

- md:calculate(sub, \[96.65, 89.6\], 7.05)

### md:shortest(705, 2, ?M1)

- md:shortest(705, 2, 7.05)

### needs(late, ?E, ?F)

- needs(late, 52, 57.6)

### md:number(20)

Yes.

### md:number(57.6)

Yes.

### md:is(?G, md:native(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, \[6.5, 20, 52, 57.6\]))

- md:is(20.4, md:native(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, \[6.5, 20, 52, 57.6\]))

### md:eval(md:native(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, \[6.5, 20, 52, 57.6\]), ?N1)

- md:eval(md:native(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, \[6.5, 20, 52, 57.6\]), 20.4)

### md:all\_native(\[6.5, 20, 52, 57.6\])

No.

### md:eval(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, ?O1)

- md:eval(`sub(sub(mul(decimal(65, 1), 20), 52), decimal(576, 1))`, 20.4)

### md:eval\_args(\[`sub(mul(decimal(65, 1), 20), 52)`, 57.6\], ?P1)

- md:eval\_args(\[`sub(mul(decimal(65, 1), 20), 52)`, 57.6\], \[78, 57.6\])

### md:eval(`sub(mul(decimal(65, 1), 20), 52)`, ?Q1)

- md:eval(`sub(mul(decimal(65, 1), 20), 52)`, 78)

### md:eval\_args(\[`mul(decimal(65, 1), 20)`, 52\], ?R1)

- md:eval\_args(\[`mul(decimal(65, 1), 20)`, 52\], \[130, 52\])

### md:eval(`mul(decimal(65, 1), 20)`, ?S1)

- md:eval(`mul(decimal(65, 1), 20)`, 130)

### md:eval\_args(\[6.5, 20\], ?T1)

- md:eval\_args(\[6.5, 20\], \[6.5, 20\])

### md:apply(mul, \[6.5, 20\], ?U1)

- md:apply(mul, \[6.5, 20\], 130)

### md:calculate(mul, \[6.5, 20\], ?V1)

- md:calculate(mul, \[6.5, 20\], 130)

### md:shortest(1300, 1, ?W1)

- md:shortest(1300, 1, 130)

### md:shortest(130, 0, ?X1)

- md:shortest(130, 0, 130)

### md:apply(sub, \[130, 52\], ?Y1)

- md:apply(sub, \[130, 52\], 78)

### md:calculate(sub, \[130, 52\], ?Z1)

- md:calculate(sub, \[130, 52\], 78)

### md:shortest(78, 0, ?A2)

- md:shortest(78, 0, 78)

### md:apply(sub, \[78, 57.6\], ?B2)

- md:apply(sub, \[78, 57.6\], 20.4)

### md:calculate(sub, \[78, 57.6\], ?C2)

- md:calculate(sub, \[78, 57.6\], 20.4)

### md:shortest(204, 1, ?D2)

- md:shortest(204, 1, 20.4)

### needs(pasture, ?E, ?F)

- needs(pasture, 48, 44.8)

### md:number(5.3)

Yes.

### md:number(16)

Yes.

### md:number(48)

Yes.

### md:number(44.8)

Yes.

### md:is(?G, md:native(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, \[5.3, 16, 48, 44.8\]))

- md:is(-8, md:native(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, \[5.3, 16, 48, 44.8\]))

### md:eval(md:native(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, \[5.3, 16, 48, 44.8\]), ?E2)

- md:eval(md:native(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, \[5.3, 16, 48, 44.8\]), -8)

### md:all\_native(\[5.3, 16, 48, 44.8\])

No.

### md:eval(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, ?F2)

- md:eval(`sub(sub(mul(decimal(53, 1), 16), 48), decimal(448, 1))`, -8)

### md:eval\_args(\[`sub(mul(decimal(53, 1), 16), 48)`, 44.8\], ?G2)

- md:eval\_args(\[`sub(mul(decimal(53, 1), 16), 48)`, 44.8\], \[36.8, 44.8\])

### md:eval(`sub(mul(decimal(53, 1), 16), 48)`, ?H2)

- md:eval(`sub(mul(decimal(53, 1), 16), 48)`, 36.8)

### md:eval\_args(\[`mul(decimal(53, 1), 16)`, 48\], ?I2)

- md:eval\_args(\[`mul(decimal(53, 1), 16)`, 48\], \[84.8, 48\])

### md:eval(`mul(decimal(53, 1), 16)`, ?J2)

- md:eval(`mul(decimal(53, 1), 16)`, 84.8)

### md:eval\_args(\[5.3, 16\], ?K2)

- md:eval\_args(\[5.3, 16\], \[5.3, 16\])

### md:apply(mul, \[5.3, 16\], ?L2)

- md:apply(mul, \[5.3, 16\], 84.8)

### md:calculate(mul, \[5.3, 16\], ?M2)

- md:calculate(mul, \[5.3, 16\], 84.8)

### md:shortest(848, 1, ?N2)

- md:shortest(848, 1, 84.8)

### md:apply(sub, \[84.8, 48\], ?O2)

- md:apply(sub, \[84.8, 48\], 36.8)

### md:calculate(sub, \[84.8, 48\], ?P2)

- md:calculate(sub, \[84.8, 48\], 36.8)

### md:shortest(368, 1, ?Q2)

- md:shortest(368, 1, 36.8)

### md:apply(sub, \[36.8, 44.8\], ?R2)

- md:apply(sub, \[36.8, 44.8\], -8)

### md:calculate(sub, \[36.8, 44.8\], ?S2)

- md:calculate(sub, \[36.8, 44.8\], -8)

### md:shortest(-80, 1, ?T2)

- md:shortest(-80, 1, -8)

### md:shortest(-8, 0, ?U2)

- md:shortest(-8, 0, -8)

### md:number(0.08)

Yes.

### md:number(650)

Yes.

### md:is(?V2, md:native(`mul(decimal(8, 2), 650)`, \[0.08, 650\]))

- md:is(52, md:native(`mul(decimal(8, 2), 650)`, \[0.08, 650\]))

### md:eval(md:native(`mul(decimal(8, 2), 650)`, \[0.08, 650\]), ?W2)

- md:eval(md:native(`mul(decimal(8, 2), 650)`, \[0.08, 650\]), 52)

### md:all\_native(\[0.08, 650\])

No.

### md:eval(`mul(decimal(8, 2), 650)`, ?X2)

- md:eval(`mul(decimal(8, 2), 650)`, 52)

### md:eval\_args(\[0.08, 650\], ?Y2)

- md:eval\_args(\[0.08, 650\], \[0.08, 650\])

### md:apply(mul, \[0.08, 650\], ?Z2)

- md:apply(mul, \[0.08, 650\], 52)

### md:calculate(mul, \[0.08, 650\], ?A3)

- md:calculate(mul, \[0.08, 650\], 52)

### md:shortest(5200, 2, ?B3)

- md:shortest(5200, 2, 52)

### md:shortest(520, 1, ?C3)

- md:shortest(520, 1, 52)

### md:shortest(52, 0, ?D3)

- md:shortest(52, 0, 52)

### md:number(3.2)

Yes.

### md:number(40)

Yes.

### md:is(?E3, md:native(`mul(decimal(32, 1), 40)`, \[3.2, 40\]))

- md:is(128, md:native(`mul(decimal(32, 1), 40)`, \[3.2, 40\]))

### md:eval(md:native(`mul(decimal(32, 1), 40)`, \[3.2, 40\]), ?F3)

- md:eval(md:native(`mul(decimal(32, 1), 40)`, \[3.2, 40\]), 128)

### md:all\_native(\[3.2, 40\])

No.

### md:eval(`mul(decimal(32, 1), 40)`, ?G3)

- md:eval(`mul(decimal(32, 1), 40)`, 128)

### md:eval\_args(\[3.2, 40\], ?H3)

- md:eval\_args(\[3.2, 40\], \[3.2, 40\])

### md:apply(mul, \[3.2, 40\], ?I3)

- md:apply(mul, \[3.2, 40\], 128)

### md:calculate(mul, \[3.2, 40\], ?J3)

- md:calculate(mul, \[3.2, 40\], 128)

### md:shortest(1280, 1, ?K3)

- md:shortest(1280, 1, 128)

### md:shortest(128, 0, ?L3)

- md:shortest(128, 0, 128)

### md:number(620)

Yes.

### md:is(?V2, md:native(`mul(decimal(8, 2), 620)`, \[0.08, 620\]))

- md:is(49.6, md:native(`mul(decimal(8, 2), 620)`, \[0.08, 620\]))

### md:eval(md:native(`mul(decimal(8, 2), 620)`, \[0.08, 620\]), ?M3)

- md:eval(md:native(`mul(decimal(8, 2), 620)`, \[0.08, 620\]), 49.6)

### md:all\_native(\[0.08, 620\])

No.

### md:eval(`mul(decimal(8, 2), 620)`, ?N3)

- md:eval(`mul(decimal(8, 2), 620)`, 49.6)

### md:eval\_args(\[0.08, 620\], ?O3)

- md:eval\_args(\[0.08, 620\], \[0.08, 620\])

### md:apply(mul, \[0.08, 620\], ?P3)

- md:apply(mul, \[0.08, 620\], 49.6)

### md:calculate(mul, \[0.08, 620\], ?Q3)

- md:calculate(mul, \[0.08, 620\], 49.6)

### md:shortest(4960, 2, ?R3)

- md:shortest(4960, 2, 49.6)

### md:shortest(496, 1, ?S3)

- md:shortest(496, 1, 49.6)

### md:number(28)

Yes.

### md:is(?E3, md:native(`mul(decimal(32, 1), 28)`, \[3.2, 28\]))

- md:is(89.6, md:native(`mul(decimal(32, 1), 28)`, \[3.2, 28\]))

### md:eval(md:native(`mul(decimal(32, 1), 28)`, \[3.2, 28\]), ?T3)

- md:eval(md:native(`mul(decimal(32, 1), 28)`, \[3.2, 28\]), 89.6)

### md:all\_native(\[3.2, 28\])

No.

### md:eval(`mul(decimal(32, 1), 28)`, ?U3)

- md:eval(`mul(decimal(32, 1), 28)`, 89.6)

### md:eval\_args(\[3.2, 28\], ?V3)

- md:eval\_args(\[3.2, 28\], \[3.2, 28\])

### md:apply(mul, \[3.2, 28\], ?W3)

- md:apply(mul, \[3.2, 28\], 89.6)

### md:calculate(mul, \[3.2, 28\], ?X3)

- md:calculate(mul, \[3.2, 28\], 89.6)

### md:shortest(896, 1, ?Y3)

- md:shortest(896, 1, 89.6)

### md:number(18)

Yes.

### md:is(?E3, md:native(`mul(decimal(32, 1), 18)`, \[3.2, 18\]))

- md:is(57.6, md:native(`mul(decimal(32, 1), 18)`, \[3.2, 18\]))

### md:eval(md:native(`mul(decimal(32, 1), 18)`, \[3.2, 18\]), ?Z3)

- md:eval(md:native(`mul(decimal(32, 1), 18)`, \[3.2, 18\]), 57.6)

### md:all\_native(\[3.2, 18\])

No.

### md:eval(`mul(decimal(32, 1), 18)`, ?A4)

- md:eval(`mul(decimal(32, 1), 18)`, 57.6)

### md:eval\_args(\[3.2, 18\], ?B4)

- md:eval\_args(\[3.2, 18\], \[3.2, 18\])

### md:apply(mul, \[3.2, 18\], ?C4)

- md:apply(mul, \[3.2, 18\], 57.6)

### md:calculate(mul, \[3.2, 18\], ?D4)

- md:calculate(mul, \[3.2, 18\], 57.6)

### md:shortest(576, 1, ?E4)

- md:shortest(576, 1, 57.6)

### md:number(600)

Yes.

### md:is(?V2, md:native(`mul(decimal(8, 2), 600)`, \[0.08, 600\]))

- md:is(48, md:native(`mul(decimal(8, 2), 600)`, \[0.08, 600\]))

### md:eval(md:native(`mul(decimal(8, 2), 600)`, \[0.08, 600\]), ?F4)

- md:eval(md:native(`mul(decimal(8, 2), 600)`, \[0.08, 600\]), 48)

### md:all\_native(\[0.08, 600\])

No.

### md:eval(`mul(decimal(8, 2), 600)`, ?G4)

- md:eval(`mul(decimal(8, 2), 600)`, 48)

### md:eval\_args(\[0.08, 600\], ?H4)

- md:eval\_args(\[0.08, 600\], \[0.08, 600\])

### md:apply(mul, \[0.08, 600\], ?I4)

- md:apply(mul, \[0.08, 600\], 48)

### md:calculate(mul, \[0.08, 600\], ?J4)

- md:calculate(mul, \[0.08, 600\], 48)

### md:shortest(4800, 2, ?K4)

- md:shortest(4800, 2, 48)

### md:shortest(480, 1, ?L4)

- md:shortest(480, 1, 48)

### md:shortest(48, 0, ?M4)

- md:shortest(48, 0, 48)

### md:number(14)

Yes.

### md:is(?E3, md:native(`mul(decimal(32, 1), 14)`, \[3.2, 14\]))

- md:is(44.8, md:native(`mul(decimal(32, 1), 14)`, \[3.2, 14\]))

### md:eval(md:native(`mul(decimal(32, 1), 14)`, \[3.2, 14\]), ?N4)

- md:eval(md:native(`mul(decimal(32, 1), 14)`, \[3.2, 14\]), 44.8)

### md:all\_native(\[3.2, 14\])

No.

### md:eval(`mul(decimal(32, 1), 14)`, ?O4)

- md:eval(`mul(decimal(32, 1), 14)`, 44.8)

### md:eval\_args(\[3.2, 14\], ?P4)

- md:eval\_args(\[3.2, 14\], \[3.2, 14\])

### md:apply(mul, \[3.2, 14\], ?Q4)

- md:apply(mul, \[3.2, 14\], 44.8)

### md:calculate(mul, \[3.2, 14\], ?R4)

- md:calculate(mul, \[3.2, 14\], 44.8)

### md:shortest(448, 1, ?S4)

- md:shortest(448, 1, 44.8)

### question 2(?T4, ?U4)

- question 2(early, 26.40625)
- question 2(middle, 30.203125)
- question 2(late, 24.375)
- question 2(pasture, 11.5)

### supports(?V4, ?W4)

- supports(early, 26.40625)
- supports(middle, 30.203125)
- supports(late, 24.375)
- supports(pasture, 11.5)

### md:is(?X4, `div(struct('md:native', sub(mul(decimal(65, 1), 21), 52), [decimal(65, 1), 21, 52]), decimal(32, 1))`)

- md:is(26.40625, `div(struct('md:native', sub(mul(decimal(65, 1), 21), 52), [decimal(65, 1), 21, 52]), decimal(32, 1))`)

### md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), 21), 52), [decimal(65, 1), 21, 52]), decimal(32, 1))`, ?Y4)

- md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), 21), 52), [decimal(65, 1), 21, 52]), decimal(32, 1))`, 26.40625)

### md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), 21), 52)`, \[6.5, 21, 52\]), 3.2\], ?Z4)

- md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), 21), 52)`, \[6.5, 21, 52\]), 3.2\], \[84.5, 3.2\])

### md:eval(md:native(`sub(mul(decimal(65, 1), 21), 52)`, \[6.5, 21, 52\]), ?A5)

- md:eval(md:native(`sub(mul(decimal(65, 1), 21), 52)`, \[6.5, 21, 52\]), 84.5)

### md:all\_native(\[6.5, 21, 52\])

No.

### md:apply(div, \[84.5, 3.2\], ?B5)

- md:apply(div, \[84.5, 3.2\], 26.40625)

### md:calculate(div, \[84.5, 3.2\], ?C5)

- md:calculate(div, \[84.5, 3.2\], 26.40625)

### md:srl\_calculate(div, 84.5, 3.2, `decimal(D5, E5)`)

- md:srl\_calculate(div, 84.5, 3.2, 26.40625)

### md:srl\_decimal\_places(32, 845, ?F5)

- md:srl\_decimal\_places(32, 845, 5)

### md:srl\_decimal\_factors(32, 2, 0, ?G5, ?H5)

- md:srl\_decimal\_factors(32, 2, 0, 1, 5)

### md:srl\_decimal\_factors\_(32, 2, 0, ?I5, ?J5)

- md:srl\_decimal\_factors\_(32, 2, 0, 1, 5)

### md:srl\_decimal\_factors\_(16, 2, 1, ?K5, ?L5)

- md:srl\_decimal\_factors\_(16, 2, 1, 1, 5)

### md:srl\_decimal\_factors\_(8, 2, 2, ?M5, ?N5)

- md:srl\_decimal\_factors\_(8, 2, 2, 1, 5)

### md:srl\_decimal\_factors\_(4, 2, 3, ?O5, ?P5)

- md:srl\_decimal\_factors\_(4, 2, 3, 1, 5)

### md:srl\_decimal\_factors\_(2, 2, 4, ?Q5, ?R5)

- md:srl\_decimal\_factors\_(2, 2, 4, 1, 5)

### md:srl\_decimal\_factors\_(1, 2, 5, ?S5, ?T5)

- md:srl\_decimal\_factors\_(1, 2, 5, 1, 5)

### md:srl\_decimal\_factors(1, 5, 0, ?U5, ?V5)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?W5, ?X5)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 845, 32, 5, 0, ?Y5)

- md:srl\_decimal\_precision(1, 845, 32, 5, 0, 5)

### md:srl\_decimal\_round(2640625, 0, 32, ?Z5)

- md:srl\_decimal\_round(2640625, 0, 32, 2640625)

### md:srl\_decimal\_round\_(-32, 2640625, ?A6)

- md:srl\_decimal\_round\_(-32, 2640625, 2640625)

### md:srl\_decimal\_quotient\_sign(8450, 320, 2640625, ?B6)

- md:srl\_decimal\_quotient\_sign(8450, 320, 2640625, 2640625)

### md:srl\_float\_operand(84.5)

No.

### md:shortest(2640625, 5, ?C6)

- md:shortest(2640625, 5, 26.40625)

### md:is(?X4, `div(struct('md:native', sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), [decimal(65, 1), decimal(225, 1), decimal(496, 1)]), decimal(32, 1))`)

- md:is(30.203125, `div(struct('md:native', sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), [decimal(65, 1), decimal(225, 1), decimal(496, 1)]), decimal(32, 1))`)

### md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), [decimal(65, 1), decimal(225, 1), decimal(496, 1)]), decimal(32, 1))`, ?D6)

- md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1)), [decimal(65, 1), decimal(225, 1), decimal(496, 1)]), decimal(32, 1))`, 30.203125)

### md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, \[6.5, 22.5, 49.6\]), 3.2\], ?E6)

- md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, \[6.5, 22.5, 49.6\]), 3.2\], \[96.65, 3.2\])

### md:eval(md:native(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, \[6.5, 22.5, 49.6\]), ?F6)

- md:eval(md:native(`sub(mul(decimal(65, 1), decimal(225, 1)), decimal(496, 1))`, \[6.5, 22.5, 49.6\]), 96.65)

### md:all\_native(\[6.5, 22.5, 49.6\])

No.

### md:apply(div, \[96.65, 3.2\], ?G6)

- md:apply(div, \[96.65, 3.2\], 30.203125)

### md:calculate(div, \[96.65, 3.2\], ?H6)

- md:calculate(div, \[96.65, 3.2\], 30.203125)

### md:srl\_calculate(div, 96.65, 3.2, `decimal(I6, J6)`)

- md:srl\_calculate(div, 96.65, 3.2, 30.203125)

### md:srl\_decimal\_places(64, 1933, ?K6)

- md:srl\_decimal\_places(64, 1933, 6)

### md:srl\_decimal\_factors(64, 2, 0, ?L6, ?M6)

- md:srl\_decimal\_factors(64, 2, 0, 1, 6)

### md:srl\_decimal\_factors\_(64, 2, 0, ?N6, ?O6)

- md:srl\_decimal\_factors\_(64, 2, 0, 1, 6)

### md:srl\_decimal\_factors\_(32, 2, 1, ?P6, ?Q6)

- md:srl\_decimal\_factors\_(32, 2, 1, 1, 6)

### md:srl\_decimal\_factors\_(16, 2, 2, ?R6, ?S6)

- md:srl\_decimal\_factors\_(16, 2, 2, 1, 6)

### md:srl\_decimal\_factors\_(8, 2, 3, ?T6, ?U6)

- md:srl\_decimal\_factors\_(8, 2, 3, 1, 6)

### md:srl\_decimal\_factors\_(4, 2, 4, ?V6, ?W6)

- md:srl\_decimal\_factors\_(4, 2, 4, 1, 6)

### md:srl\_decimal\_factors\_(2, 2, 5, ?X6, ?Y6)

- md:srl\_decimal\_factors\_(2, 2, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 2, 6, ?Z6, ?A7)

- md:srl\_decimal\_factors\_(1, 2, 6, 1, 6)

### md:srl\_decimal\_precision(1, 1933, 64, 6, 0, ?B7)

- md:srl\_decimal\_precision(1, 1933, 64, 6, 0, 6)

### md:srl\_decimal\_round(30203125, 0, 64, ?C7)

- md:srl\_decimal\_round(30203125, 0, 64, 30203125)

### md:srl\_decimal\_round\_(-64, 30203125, ?D7)

- md:srl\_decimal\_round\_(-64, 30203125, 30203125)

### md:srl\_decimal\_quotient\_sign(96650, 3200, 30203125, ?E7)

- md:srl\_decimal\_quotient\_sign(96650, 3200, 30203125, 30203125)

### md:srl\_float\_operand(96.65)

No.

### md:shortest(30203125, 6, ?F7)

- md:shortest(30203125, 6, 30.203125)

### md:is(?X4, `div(struct('md:native', sub(mul(decimal(65, 1), 20), 52), [decimal(65, 1), 20, 52]), decimal(32, 1))`)

- md:is(24.375, `div(struct('md:native', sub(mul(decimal(65, 1), 20), 52), [decimal(65, 1), 20, 52]), decimal(32, 1))`)

### md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), 20), 52), [decimal(65, 1), 20, 52]), decimal(32, 1))`, ?G7)

- md:eval(`div(struct('md:native', sub(mul(decimal(65, 1), 20), 52), [decimal(65, 1), 20, 52]), decimal(32, 1))`, 24.375)

### md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), 20), 52)`, \[6.5, 20, 52\]), 3.2\], ?H7)

- md:eval\_args(\[md:native(`sub(mul(decimal(65, 1), 20), 52)`, \[6.5, 20, 52\]), 3.2\], \[78, 3.2\])

### md:eval(md:native(`sub(mul(decimal(65, 1), 20), 52)`, \[6.5, 20, 52\]), ?I7)

- md:eval(md:native(`sub(mul(decimal(65, 1), 20), 52)`, \[6.5, 20, 52\]), 78)

### md:all\_native(\[6.5, 20, 52\])

No.

### md:apply(div, \[78, 3.2\], ?J7)

- md:apply(div, \[78, 3.2\], 24.375)

### md:calculate(div, \[78, 3.2\], ?K7)

- md:calculate(div, \[78, 3.2\], 24.375)

### md:srl\_calculate(div, `decimal(78, 0)`, 3.2, `decimal(L7, M7)`)

- md:srl\_calculate(div, `decimal(78, 0)`, 3.2, 24.375)

### md:srl\_decimal\_places(8, 195, ?N7)

- md:srl\_decimal\_places(8, 195, 3)

### md:srl\_decimal\_factors(8, 2, 0, ?O7, ?P7)

- md:srl\_decimal\_factors(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(8, 2, 0, ?Q7, ?R7)

- md:srl\_decimal\_factors\_(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(4, 2, 1, ?S7, ?T7)

- md:srl\_decimal\_factors\_(4, 2, 1, 1, 3)

### md:srl\_decimal\_factors\_(2, 2, 2, ?U7, ?V7)

- md:srl\_decimal\_factors\_(2, 2, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 2, 3, ?W7, ?X7)

- md:srl\_decimal\_factors\_(1, 2, 3, 1, 3)

### md:srl\_decimal\_precision(1, 195, 8, 3, 0, ?Y7)

- md:srl\_decimal\_precision(1, 195, 8, 3, 0, 3)

### md:srl\_decimal\_round(24375, 0, 8, ?Z7)

- md:srl\_decimal\_round(24375, 0, 8, 24375)

### md:srl\_decimal\_round\_(-8, 24375, ?A8)

- md:srl\_decimal\_round\_(-8, 24375, 24375)

### md:srl\_decimal\_quotient\_sign(780, 32, 24375, ?B8)

- md:srl\_decimal\_quotient\_sign(780, 32, 24375, 24375)

### md:srl\_float\_operand(`decimal(78, 0)`)

No.

### md:shortest(24375, 3, ?C8)

- md:shortest(24375, 3, 24.375)

### md:is(?X4, `div(struct('md:native', sub(mul(decimal(53, 1), 16), 48), [decimal(53, 1), 16, 48]), decimal(32, 1))`)

- md:is(11.5, `div(struct('md:native', sub(mul(decimal(53, 1), 16), 48), [decimal(53, 1), 16, 48]), decimal(32, 1))`)

### md:eval(`div(struct('md:native', sub(mul(decimal(53, 1), 16), 48), [decimal(53, 1), 16, 48]), decimal(32, 1))`, ?D8)

- md:eval(`div(struct('md:native', sub(mul(decimal(53, 1), 16), 48), [decimal(53, 1), 16, 48]), decimal(32, 1))`, 11.5)

### md:eval\_args(\[md:native(`sub(mul(decimal(53, 1), 16), 48)`, \[5.3, 16, 48\]), 3.2\], ?E8)

- md:eval\_args(\[md:native(`sub(mul(decimal(53, 1), 16), 48)`, \[5.3, 16, 48\]), 3.2\], \[36.8, 3.2\])

### md:eval(md:native(`sub(mul(decimal(53, 1), 16), 48)`, \[5.3, 16, 48\]), ?F8)

- md:eval(md:native(`sub(mul(decimal(53, 1), 16), 48)`, \[5.3, 16, 48\]), 36.8)

### md:all\_native(\[5.3, 16, 48\])

No.

### md:apply(div, \[36.8, 3.2\], ?G8)

- md:apply(div, \[36.8, 3.2\], 11.5)

### md:calculate(div, \[36.8, 3.2\], ?H8)

- md:calculate(div, \[36.8, 3.2\], 11.5)

### md:srl\_calculate(div, 36.8, 3.2, `decimal(I8, J8)`)

- md:srl\_calculate(div, 36.8, 3.2, 11.5)

### md:srl\_decimal\_places(2, 23, ?K8)

- md:srl\_decimal\_places(2, 23, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?L8, ?M8)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?N8, ?O8)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?P8, ?Q8)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_precision(1, 23, 2, 1, 0, ?R8)

- md:srl\_decimal\_precision(1, 23, 2, 1, 0, 1)

### md:srl\_decimal\_round(115, 0, 2, ?S8)

- md:srl\_decimal\_round(115, 0, 2, 115)

### md:srl\_decimal\_round\_(-2, 115, ?T8)

- md:srl\_decimal\_round\_(-2, 115, 115)

### md:srl\_decimal\_quotient\_sign(3680, 320, 115, ?U8)

- md:srl\_decimal\_quotient\_sign(3680, 320, 115, 115)

### md:srl\_float\_operand(36.8)

No.

### md:shortest(115, 1, ?V8)

- md:shortest(115, 1, 11.5)

### question 3(?W8, ?X8)

- question 3(early, short)
- question 3(middle, in balance)
- question 3(pasture, in balance)
- question 3(late, to spare)

### group(?Y8, ?Z8)

- group(early, short)
- group(middle, in balance)
- group(pasture, in balance)
- group(late, to spare)

### md:ordered(-43.5)

Yes.

### md:number(-43.5)

Yes.

### md:compare(lt, -43.5, -10)

Yes.

### md:order(-43.5, -10, ?A9)

- md:order(-43.5, -10, "\<")

### md:srl\_compare(-435, -100, ?B9)

- md:srl\_compare(-435, -100, "\<")

### md:ordered(7.05)

Yes.

### md:number(7.05)

Yes.

### md:compare(lt, 7.05, -10)

No.

### md:order(7.05, -10, ?C9)

- md:order(7.05, -10, "\>")

### md:srl\_compare(705, -1000, ?D9)

- md:srl\_compare(705, -1000, "\>")

### md:ordered(20.4)

Yes.

### md:number(20.4)

Yes.

### md:compare(lt, 20.4, -10)

No.

### md:order(20.4, -10, ?E9)

- md:order(20.4, -10, "\>")

### md:srl\_compare(204, -100, ?F9)

- md:srl\_compare(204, -100, "\>")

### md:ordered(-8)

Yes.

### md:number(-8)

Yes.

### md:compare(lt, -8, -10)

No.

### md:order(-8, -10, ?G9)

- md:order(-8, -10, "\>")

### md:srl\_compare(-8, -10, ?H9)

- md:srl\_compare(-8, -10, "\>")

### md:compare(ge, -43.5, -10)

No.

### md:compare(ge, 7.05, -10)

Yes.

### md:compare(le, 7.05, 10)

Yes.

### md:order(7.05, 10, ?I9)

- md:order(7.05, 10, "\<")

### md:srl\_compare(705, 1000, ?J9)

- md:srl\_compare(705, 1000, "\<")

### md:compare(ge, 20.4, -10)

Yes.

### md:compare(le, 20.4, 10)

No.

### md:order(20.4, 10, ?K9)

- md:order(20.4, 10, "\>")

### md:srl\_compare(204, 100, ?L9)

- md:srl\_compare(204, 100, "\>")

### md:compare(ge, -8, -10)

Yes.

### md:compare(le, -8, 10)

Yes.

### md:order(-8, 10, ?M9)

- md:order(-8, 10, "\<")

### md:srl\_compare(-8, 10, ?N9)

- md:srl\_compare(-8, 10, "\<")

### md:compare(gt, -43.5, 10)

No.

### md:order(-43.5, 10, ?O9)

- md:order(-43.5, 10, "\<")

### md:srl\_compare(-435, 100, ?P9)

- md:srl\_compare(-435, 100, "\<")

### md:compare(gt, 7.05, 10)

No.

### md:compare(gt, 20.4, 10)

Yes.

### md:compare(gt, -8, 10)

No.

### check 1 holds(?Q9, ?R9)

- check 1 holds(early, -43.5)
- check 1 holds(middle, 7.05)
- check 1 holds(late, 20.4)
- check 1 holds(pasture, -8)

### supports(early, ?S9)

- supports(early, 26.40625)

### md:number(26.40625)

Yes.

### md:compare(eq, -43.5, `mul(decimal(32, 1), struct('md:native', sub(decimal(2640625, 5), 40), [decimal(2640625, 5), 40]))`)

Yes.

### md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(2640625, 5), 40), [decimal(2640625, 5), 40]))`, ?T9)

- md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(2640625, 5), 40), [decimal(2640625, 5), 40]))`, -43.5)

### md:eval\_args(\[3.2, md:native(`sub(decimal(2640625, 5), 40)`, \[26.40625, 40\])\], ?U9)

- md:eval\_args(\[3.2, md:native(`sub(decimal(2640625, 5), 40)`, \[26.40625, 40\])\], \[3.2, -13.59375\])

### md:eval(md:native(`sub(decimal(2640625, 5), 40)`, \[26.40625, 40\]), ?V9)

- md:eval(md:native(`sub(decimal(2640625, 5), 40)`, \[26.40625, 40\]), -13.59375)

### md:all\_native(\[26.40625, 40\])

No.

### md:eval(`sub(decimal(2640625, 5), 40)`, ?W9)

- md:eval(`sub(decimal(2640625, 5), 40)`, -13.59375)

### md:eval\_args(\[26.40625, 40\], ?X9)

- md:eval\_args(\[26.40625, 40\], \[26.40625, 40\])

### md:apply(sub, \[26.40625, 40\], ?Y9)

- md:apply(sub, \[26.40625, 40\], -13.59375)

### md:calculate(sub, \[26.40625, 40\], ?Z9)

- md:calculate(sub, \[26.40625, 40\], -13.59375)

### md:shortest(-1359375, 5, ?A10)

- md:shortest(-1359375, 5, -13.59375)

### md:apply(mul, \[3.2, -13.59375\], ?B10)

- md:apply(mul, \[3.2, -13.59375\], -43.5)

### md:calculate(mul, \[3.2, -13.59375\], ?C10)

- md:calculate(mul, \[3.2, -13.59375\], -43.5)

### md:shortest(-43500000, 6, ?D10)

- md:shortest(-43500000, 6, -43.5)

### md:shortest(-4350000, 5, ?E10)

- md:shortest(-4350000, 5, -43.5)

### md:shortest(-435000, 4, ?F10)

- md:shortest(-435000, 4, -43.5)

### md:shortest(-43500, 3, ?G10)

- md:shortest(-43500, 3, -43.5)

### md:shortest(-4350, 2, ?H10)

- md:shortest(-4350, 2, -43.5)

### md:order(-43.5, -43.5, ?I10)

- md:order(-43.5, -43.5, "=")

### md:srl\_compare(-435, -435, ?J10)

- md:srl\_compare(-435, -435, "=")

### supports(middle, ?S9)

- supports(middle, 30.203125)

### md:number(30.203125)

Yes.

### md:compare(eq, 7.05, `mul(decimal(32, 1), struct('md:native', sub(decimal(30203125, 6), 28), [decimal(30203125, 6), 28]))`)

Yes.

### md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(30203125, 6), 28), [decimal(30203125, 6), 28]))`, ?K10)

- md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(30203125, 6), 28), [decimal(30203125, 6), 28]))`, 7.05)

### md:eval\_args(\[3.2, md:native(`sub(decimal(30203125, 6), 28)`, \[30.203125, 28\])\], ?L10)

- md:eval\_args(\[3.2, md:native(`sub(decimal(30203125, 6), 28)`, \[30.203125, 28\])\], \[3.2, 2.203125\])

### md:eval(md:native(`sub(decimal(30203125, 6), 28)`, \[30.203125, 28\]), ?M10)

- md:eval(md:native(`sub(decimal(30203125, 6), 28)`, \[30.203125, 28\]), 2.203125)

### md:all\_native(\[30.203125, 28\])

No.

### md:eval(`sub(decimal(30203125, 6), 28)`, ?N10)

- md:eval(`sub(decimal(30203125, 6), 28)`, 2.203125)

### md:eval\_args(\[30.203125, 28\], ?O10)

- md:eval\_args(\[30.203125, 28\], \[30.203125, 28\])

### md:apply(sub, \[30.203125, 28\], ?P10)

- md:apply(sub, \[30.203125, 28\], 2.203125)

### md:calculate(sub, \[30.203125, 28\], ?Q10)

- md:calculate(sub, \[30.203125, 28\], 2.203125)

### md:shortest(2203125, 6, ?R10)

- md:shortest(2203125, 6, 2.203125)

### md:apply(mul, \[3.2, 2.203125\], ?S10)

- md:apply(mul, \[3.2, 2.203125\], 7.05)

### md:calculate(mul, \[3.2, 2.203125\], ?T10)

- md:calculate(mul, \[3.2, 2.203125\], 7.05)

### md:shortest(70500000, 7, ?U10)

- md:shortest(70500000, 7, 7.05)

### md:shortest(7050000, 6, ?V10)

- md:shortest(7050000, 6, 7.05)

### md:shortest(705000, 5, ?W10)

- md:shortest(705000, 5, 7.05)

### md:shortest(70500, 4, ?X10)

- md:shortest(70500, 4, 7.05)

### md:shortest(7050, 3, ?Y10)

- md:shortest(7050, 3, 7.05)

### md:order(7.05, 7.05, ?Z10)

- md:order(7.05, 7.05, "=")

### md:srl\_compare(705, 705, ?A11)

- md:srl\_compare(705, 705, "=")

### supports(late, ?S9)

- supports(late, 24.375)

### md:number(24.375)

Yes.

### md:compare(eq, 20.4, `mul(decimal(32, 1), struct('md:native', sub(decimal(24375, 3), 18), [decimal(24375, 3), 18]))`)

Yes.

### md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(24375, 3), 18), [decimal(24375, 3), 18]))`, ?B11)

- md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(24375, 3), 18), [decimal(24375, 3), 18]))`, 20.4)

### md:eval\_args(\[3.2, md:native(`sub(decimal(24375, 3), 18)`, \[24.375, 18\])\], ?C11)

- md:eval\_args(\[3.2, md:native(`sub(decimal(24375, 3), 18)`, \[24.375, 18\])\], \[3.2, 6.375\])

### md:eval(md:native(`sub(decimal(24375, 3), 18)`, \[24.375, 18\]), ?D11)

- md:eval(md:native(`sub(decimal(24375, 3), 18)`, \[24.375, 18\]), 6.375)

### md:all\_native(\[24.375, 18\])

No.

### md:eval(`sub(decimal(24375, 3), 18)`, ?E11)

- md:eval(`sub(decimal(24375, 3), 18)`, 6.375)

### md:eval\_args(\[24.375, 18\], ?F11)

- md:eval\_args(\[24.375, 18\], \[24.375, 18\])

### md:apply(sub, \[24.375, 18\], ?G11)

- md:apply(sub, \[24.375, 18\], 6.375)

### md:calculate(sub, \[24.375, 18\], ?H11)

- md:calculate(sub, \[24.375, 18\], 6.375)

### md:shortest(6375, 3, ?I11)

- md:shortest(6375, 3, 6.375)

### md:apply(mul, \[3.2, 6.375\], ?J11)

- md:apply(mul, \[3.2, 6.375\], 20.4)

### md:calculate(mul, \[3.2, 6.375\], ?K11)

- md:calculate(mul, \[3.2, 6.375\], 20.4)

### md:shortest(204000, 4, ?L11)

- md:shortest(204000, 4, 20.4)

### md:shortest(20400, 3, ?M11)

- md:shortest(20400, 3, 20.4)

### md:shortest(2040, 2, ?N11)

- md:shortest(2040, 2, 20.4)

### md:order(20.4, 20.4, ?O11)

- md:order(20.4, 20.4, "=")

### md:srl\_compare(204, 204, ?P11)

- md:srl\_compare(204, 204, "=")

### supports(pasture, ?S9)

- supports(pasture, 11.5)

### md:number(11.5)

Yes.

### md:compare(eq, -8, `mul(decimal(32, 1), struct('md:native', sub(decimal(115, 1), 14), [decimal(115, 1), 14]))`)

Yes.

### md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(115, 1), 14), [decimal(115, 1), 14]))`, ?Q11)

- md:eval(`mul(decimal(32, 1), struct('md:native', sub(decimal(115, 1), 14), [decimal(115, 1), 14]))`, -8)

### md:eval\_args(\[3.2, md:native(`sub(decimal(115, 1), 14)`, \[11.5, 14\])\], ?R11)

- md:eval\_args(\[3.2, md:native(`sub(decimal(115, 1), 14)`, \[11.5, 14\])\], \[3.2, -2.5\])

### md:eval(md:native(`sub(decimal(115, 1), 14)`, \[11.5, 14\]), ?S11)

- md:eval(md:native(`sub(decimal(115, 1), 14)`, \[11.5, 14\]), -2.5)

### md:all\_native(\[11.5, 14\])

No.

### md:eval(`sub(decimal(115, 1), 14)`, ?T11)

- md:eval(`sub(decimal(115, 1), 14)`, -2.5)

### md:eval\_args(\[11.5, 14\], ?U11)

- md:eval\_args(\[11.5, 14\], \[11.5, 14\])

### md:apply(sub, \[11.5, 14\], ?V11)

- md:apply(sub, \[11.5, 14\], -2.5)

### md:calculate(sub, \[11.5, 14\], ?W11)

- md:calculate(sub, \[11.5, 14\], -2.5)

### md:shortest(-25, 1, ?X11)

- md:shortest(-25, 1, -2.5)

### md:apply(mul, \[3.2, -2.5\], ?Y11)

- md:apply(mul, \[3.2, -2.5\], -8)

### md:calculate(mul, \[3.2, -2.5\], ?Z11)

- md:calculate(mul, \[3.2, -2.5\], -8)

### md:shortest(-800, 2, ?A12)

- md:shortest(-800, 2, -8)

### md:order(-8, -8, ?B12)

- md:order(-8, -8, "=")

### md:srl\_compare(-8, -8, ?C12)

- md:srl\_compare(-8, -8, "=")

### check 1 fails(?D12, ?E12)

No answers.

### check 1 holds(early, -43.5)

Yes.

### check 1 holds(middle, 7.05)

Yes.

### check 1 holds(late, 20.4)

Yes.

### check 1 holds(pasture, -8)

Yes.

### check 2 holds(?F12, ?G12)

- check 2 holds(early, short)
- check 2 holds(middle, in balance)
- check 2 holds(pasture, in balance)
- check 2 holds(late, to spare)

### group(early, ?H12)

- group(early, short)

### md:count(\[short\], ?I12)

- md:count(\[short\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?J12)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?K12)

- md:srl\_compare(1, 1, "=")

### group(middle, ?H12)

- group(middle, in balance)

### md:count(\[in balance\], ?I12)

- md:count(\[in balance\], 1)

### group(pasture, ?H12)

- group(pasture, in balance)

### group(late, ?H12)

- group(late, to spare)

### md:count(\[to spare\], ?I12)

- md:count(\[to spare\], 1)

### check 2 fails(?L12, ?M12)

No answers.

### check 2 holds(early, short)

Yes.

### check 2 holds(middle, in balance)

Yes.

### check 2 holds(pasture, in balance)

Yes.

### check 2 holds(late, to spare)

Yes.

### balance(early, -43.5)

Yes.

### supports(pasture, 11.5)

Yes.

### group(early, short)

Yes.

### group(middle, in balance)

Yes.

### group(late, to spare)

Yes.

### group(pasture, in balance)

Yes.
