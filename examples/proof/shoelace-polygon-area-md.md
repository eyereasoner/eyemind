# Proof in Logic Markdown

## Answers

### area(?land, ?area)

- area(sample, 7.5)

## Check results

### area(?land, ?area)

- [x] area(sample, 7.5)

## Steps

### question 1(sample, 7.5)

Clause 7, line 46:

?land = sample, ?area = 7.5

- area(sample, 7.5)

### area(sample, 7.5)

Clause 5, line 32:

?land = sample, ?n = 6, ?last = \[3, 2\], ?sum = 15, ?area = 7.5

- walk(sample, 6, \[\[3, 2\]\], 15)
- ?sum must be a number
- 7.5 = abs(15) / 2

### walk(sample, 6, \[\[3, 2\]\], 15)

Clause 4, line 24:

?land = sample, ?n = 5, ?a = 5, ?b = 3, ?c = 3, ?d = 2, ?rest = "\[\]", ?before = 14, ?most = 100, ?next = 6, ?sum = 15

- walk(sample, 5, \[\[5, 3\], \[3, 2\]\], 14)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- 15 = 14 + 5 \* 2 - 3 \* 3

### walk(sample, 5, \[\[5, 3\], \[3, 2\]\], 14)

Clause 4, line 24:

?land = sample, ?n = 4, ?a = 5, ?b = 5, ?c = 5, ?d = 3, ?rest = \[\[3, 2\]\], ?before = 24, ?most = 100, ?next = 5, ?sum = 14

- walk(sample, 4, \[\[5, 5\], \[5, 3\], \[3, 2\]\], 24)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- 14 = 24 + 5 \* 3 - 5 \* 5

### walk(sample, 4, \[\[5, 5\], \[5, 3\], \[3, 2\]\], 24)

Clause 4, line 24:

?land = sample, ?n = 3, ?a = 4, ?b = 6, ?c = 5, ?d = 5, ?rest = \[\[5, 3\], \[3, 2\]\], ?before = 34, ?most = 100, ?next = 4, ?sum = 24

- walk(sample, 3, \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 34)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- 24 = 34 + 4 \* 5 - 6 \* 5

### walk(sample, 3, \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 34)

Clause 4, line 24:

?land = sample, ?n = 2, ?a = 7, ?b = 6, ?c = 4, ?d = 6, ?rest = \[\[5, 5\], \[5, 3\], \[3, 2\]\], ?before = 16, ?most = 100, ?next = 3, ?sum = 34

- walk(sample, 2, \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 16)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- 34 = 16 + 7 \* 6 - 6 \* 4

### walk(sample, 2, \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 16)

Clause 4, line 24:

?land = sample, ?n = 1, ?a = 6, ?b = 2, ?c = 7, ?d = 6, ?rest = \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], ?before = -6, ?most = 100, ?next = 2, ?sum = 16

- walk(sample, 1, \[\[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], -6)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- 16 = -6 + 6 \* 6 - 2 \* 7

### walk(sample, 1, \[\[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], -6)

Clause 4, line 24:

?land = sample, ?n = 0, ?a = 3, ?b = 2, ?c = 6, ?d = 2, ?rest = \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], ?before = 0, ?most = 100, ?next = 1, ?sum = -6

- walk(sample, 0, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 0)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- -6 = 0 + 3 \* 2 - 2 \* 6

### walk(sample, 0, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 0)

Clause 3, line 18:

?land = sample, ?corners = \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\]

- land(sample, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\])

### check 1 holds(sample, 7.5)

Clause 9, line 52:

?land = sample, ?area = 7.5, ?corners = \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], ?part = ?A, ?n = ?B, `List0` = \[-20, -9, -8, 0, 0, 52\], `Total0` = 15

- area(sample, 7.5)
- land(sample, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\])
- every ?A for piece(sample, ?B, ?A), ?part must be a number: \[-20, -9, -8, 0, 0, 52\]
- 15 = sum(\[-20, -9, -8, 0, 0, 52\])
- ?area must be a number
- abs(15) = 2 \* 7.5

### 15 = sum(\[-20, -9, -8, 0, 0, 52\])

Clause 187:

`L` = \[-20, -9, -8, 0, 0, 52\], `N` = 15

- md:added(\[-20, -9, -8, 0, 0, 52\], 0, none, 15)

### piece(sample, 0, 0)

Clause 6, line 39:

?land = sample, ?n = 0, ?a = 3, ?b = 2, ?c = 6, ?d = 2, ?rest = \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], ?sum = 0, ?part = 0

- walk(sample, 0, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 0)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- 0 = (3 + 6) \* (2 - 2)

### piece(sample, 1, 52)

Clause 6, line 39:

?land = sample, ?n = 1, ?a = 6, ?b = 2, ?c = 7, ?d = 6, ?rest = \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], ?sum = -6, ?part = 52

- walk(sample, 1, \[\[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], -6)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- 52 = (6 + 7) \* (6 - 2)

### piece(sample, 2, 0)

Clause 6, line 39:

?land = sample, ?n = 2, ?a = 7, ?b = 6, ?c = 4, ?d = 6, ?rest = \[\[5, 5\], \[5, 3\], \[3, 2\]\], ?sum = 16, ?part = 0

- walk(sample, 2, \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 16)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- 0 = (7 + 4) \* (6 - 6)

### piece(sample, 3, -9)

Clause 6, line 39:

?land = sample, ?n = 3, ?a = 4, ?b = 6, ?c = 5, ?d = 5, ?rest = \[\[5, 3\], \[3, 2\]\], ?sum = 34, ?part = -9

- walk(sample, 3, \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 34)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- -9 = (4 + 5) \* (5 - 6)

### piece(sample, 4, -20)

Clause 6, line 39:

?land = sample, ?n = 4, ?a = 5, ?b = 5, ?c = 5, ?d = 3, ?rest = \[\[3, 2\]\], ?sum = 24, ?part = -20

- walk(sample, 4, \[\[5, 5\], \[5, 3\], \[3, 2\]\], 24)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- -20 = (5 + 5) \* (3 - 5)

### piece(sample, 5, -8)

Clause 6, line 39:

?land = sample, ?n = 5, ?a = 5, ?b = 3, ?c = 3, ?d = 2, ?rest = "\[\]", ?sum = 14, ?part = -8

- walk(sample, 5, \[\[5, 3\], \[3, 2\]\], 14)
- ?a must be a number
- ?c must be a number
- ?d must be a number
- ?b must be a number
- -8 = (5 + 3) \* (2 - 3)

## Derived facts

### question 1(?C, ?D)

- question 1(sample, 7.5)

### area(?C, ?D)

- area(sample, 7.5)

### walk(?C, ?D, ?E, ?F)

- walk(sample, 0, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 0)
- walk(sample, 1, \[\[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], -6)
- walk(sample, 2, \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 16)
- walk(sample, 3, \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 34)
- walk(sample, 4, \[\[5, 5\], \[5, 3\], \[3, 2\]\], 24)
- walk(sample, 5, \[\[5, 3\], \[3, 2\]\], 14)
- walk(sample, 6, \[\[3, 2\]\], 15)

### check 1 holds(?C, ?D)

- check 1 holds(sample, 7.5)

### piece(?C, ?D, ?E)

- piece(sample, 0, 0)
- piece(sample, 1, 52)
- piece(sample, 2, 0)
- piece(sample, 3, -9)
- piece(sample, 4, -20)
- piece(sample, 5, -8)

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(sample, 7.5)

### area(?C, ?D)

- area(sample, 7.5)

### walk(?E, ?F, \[?G\], ?H)

- walk(sample, 6, \[\[3, 2\]\], 15)

### md:number(15)

Yes.

### md:is(?I, `div(struct('md:native', abs(15), [15]), 2)`)

- md:is(7.5, `div(struct('md:native', abs(15), [15]), 2)`)

### md:eval(`div(struct('md:native', abs(15), [15]), 2)`, ?J)

- md:eval(`div(struct('md:native', abs(15), [15]), 2)`, 7.5)

### md:eval\_args(\[md:native(`abs(15)`, \[15\]), 2\], ?K)

- md:eval\_args(\[md:native(`abs(15)`, \[15\]), 2\], \[15, 2\])

### md:eval(md:native(`abs(15)`, \[15\]), ?L)

- md:eval(md:native(`abs(15)`, \[15\]), 15)

### md:all\_native(\[15\])

Yes.

### md:apply(div, \[15, 2\], ?M)

- md:apply(div, \[15, 2\], 7.5)

### md:calculate(div, \[15, 2\], ?N)

- md:calculate(div, \[15, 2\], 7.5)

### md:srl\_calculate(div, `decimal(15, 0)`, `decimal(2, 0)`, `decimal(O, P)`)

- md:srl\_calculate(div, `decimal(15, 0)`, `decimal(2, 0)`, 7.5)

### md:srl\_decimal\_places(2, 15, ?Q)

- md:srl\_decimal\_places(2, 15, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?R, ?S)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?T, ?U)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?V, ?W)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_factors(1, 5, 0, ?X, ?Y)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?Z, ?A1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 15, 2, 1, 0, ?B1)

- md:srl\_decimal\_precision(1, 15, 2, 1, 0, 1)

### md:srl\_decimal\_round(75, 0, 2, ?C1)

- md:srl\_decimal\_round(75, 0, 2, 75)

### md:srl\_decimal\_round\_(-2, 75, ?D1)

- md:srl\_decimal\_round\_(-2, 75, 75)

### md:srl\_decimal\_quotient\_sign(15, 2, 75, ?E1)

- md:srl\_decimal\_quotient\_sign(15, 2, 75, 75)

### md:srl\_float\_operand(`decimal(15, 0)`)

No.

### md:shortest(75, 1, ?F1)

- md:shortest(75, 1, 7.5)

### walk(?G1, ?H1, `[[I1, J1], [K1, L1], ...M1]`, ?N1)

- walk(sample, 0, \[\[3, 2\], \[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 0)
- walk(sample, 1, \[\[6, 2\], \[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], -6)
- walk(sample, 2, \[\[7, 6\], \[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 16)
- walk(sample, 3, \[\[4, 6\], \[5, 5\], \[5, 3\], \[3, 2\]\], 34)
- walk(sample, 4, \[\[5, 5\], \[5, 3\], \[3, 2\]\], 24)
- walk(sample, 5, \[\[5, 3\], \[3, 2\]\], 14)

### md:number(0)

Yes.

### md:is(?O1, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?P1)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?Q1)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?R1)

- md:srl\_compare(1, 100, "\<")

### md:number(3)

Yes.

### md:number(2)

Yes.

### md:number(6)

Yes.

### md:is(?S1, md:native(`sub(add(0, mul(3, 2)), mul(2, 6))`, \[0, 3, 2, 2, 6\]))

- md:is(-6, md:native(`sub(add(0, mul(3, 2)), mul(2, 6))`, \[0, 3, 2, 2, 6\]))

### md:eval(md:native(`sub(add(0, mul(3, 2)), mul(2, 6))`, \[0, 3, 2, 2, 6\]), ?T1)

- md:eval(md:native(`sub(add(0, mul(3, 2)), mul(2, 6))`, \[0, 3, 2, 2, 6\]), -6)

### md:all\_native(\[0, 3, 2, 2, 6\])

Yes.

### md:all\_native(\[2, 2, 6\])

Yes.

### md:all\_native(\[6\])

Yes.

### md:number(1)

Yes.

### md:is(?O1, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?U1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?V1)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?W1)

- md:srl\_compare(2, 100, "\<")

### md:number(-6)

Yes.

### md:number(7)

Yes.

### md:is(?S1, md:native(`sub(add(-6, mul(6, 6)), mul(2, 7))`, \[-6, 6, 6, 2, 7\]))

- md:is(16, md:native(`sub(add(-6, mul(6, 6)), mul(2, 7))`, \[-6, 6, 6, 2, 7\]))

### md:eval(md:native(`sub(add(-6, mul(6, 6)), mul(2, 7))`, \[-6, 6, 6, 2, 7\]), ?X1)

- md:eval(md:native(`sub(add(-6, mul(6, 6)), mul(2, 7))`, \[-6, 6, 6, 2, 7\]), 16)

### md:all\_native(\[-6, 6, 6, 2, 7\])

Yes.

### md:all\_native(\[6, 2, 7\])

Yes.

### md:all\_native(\[7\])

Yes.

### md:is(?O1, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?Y1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?Z1)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?A2)

- md:srl\_compare(3, 100, "\<")

### md:number(16)

Yes.

### md:number(4)

Yes.

### md:is(?S1, md:native(`sub(add(16, mul(7, 6)), mul(6, 4))`, \[16, 7, 6, 6, 4\]))

- md:is(34, md:native(`sub(add(16, mul(7, 6)), mul(6, 4))`, \[16, 7, 6, 6, 4\]))

### md:eval(md:native(`sub(add(16, mul(7, 6)), mul(6, 4))`, \[16, 7, 6, 6, 4\]), ?B2)

- md:eval(md:native(`sub(add(16, mul(7, 6)), mul(6, 4))`, \[16, 7, 6, 6, 4\]), 34)

### md:all\_native(\[16, 7, 6, 6, 4\])

Yes.

### md:all\_native(\[6, 6, 4\])

Yes.

### md:all\_native(\[4\])

Yes.

### md:is(?O1, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?C2)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?D2)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?E2)

- md:srl\_compare(4, 100, "\<")

### md:number(34)

Yes.

### md:number(5)

Yes.

### md:is(?S1, md:native(`sub(add(34, mul(4, 5)), mul(6, 5))`, \[34, 4, 5, 6, 5\]))

- md:is(24, md:native(`sub(add(34, mul(4, 5)), mul(6, 5))`, \[34, 4, 5, 6, 5\]))

### md:eval(md:native(`sub(add(34, mul(4, 5)), mul(6, 5))`, \[34, 4, 5, 6, 5\]), ?F2)

- md:eval(md:native(`sub(add(34, mul(4, 5)), mul(6, 5))`, \[34, 4, 5, 6, 5\]), 24)

### md:all\_native(\[34, 4, 5, 6, 5\])

Yes.

### md:all\_native(\[5, 6, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### md:is(?O1, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?G2)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?H2)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?I2)

- md:srl\_compare(5, 100, "\<")

### md:number(24)

Yes.

### md:is(?S1, md:native(`sub(add(24, mul(5, 3)), mul(5, 5))`, \[24, 5, 3, 5, 5\]))

- md:is(14, md:native(`sub(add(24, mul(5, 3)), mul(5, 5))`, \[24, 5, 3, 5, 5\]))

### md:eval(md:native(`sub(add(24, mul(5, 3)), mul(5, 5))`, \[24, 5, 3, 5, 5\]), ?J2)

- md:eval(md:native(`sub(add(24, mul(5, 3)), mul(5, 5))`, \[24, 5, 3, 5, 5\]), 14)

### md:all\_native(\[24, 5, 3, 5, 5\])

Yes.

### md:all\_native(\[3, 5, 5\])

Yes.

### md:is(?O1, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?K2)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:compare(le, 6, 100)

Yes.

### md:order(6, 100, ?L2)

- md:order(6, 100, "\<")

### md:srl\_compare(6, 100, ?M2)

- md:srl\_compare(6, 100, "\<")

### md:number(14)

Yes.

### md:is(?S1, md:native(`sub(add(14, mul(5, 2)), mul(3, 3))`, \[14, 5, 2, 3, 3\]))

- md:is(15, md:native(`sub(add(14, mul(5, 2)), mul(3, 3))`, \[14, 5, 2, 3, 3\]))

### md:eval(md:native(`sub(add(14, mul(5, 2)), mul(3, 3))`, \[14, 5, 2, 3, 3\]), ?N2)

- md:eval(md:native(`sub(add(14, mul(5, 2)), mul(3, 3))`, \[14, 5, 2, 3, 3\]), 15)

### md:all\_native(\[14, 5, 2, 3, 3\])

Yes.

### md:all\_native(\[2, 3, 3\])

Yes.

### check 1 holds(?O2, ?P2)

- check 1 holds(sample, 7.5)

### piece(sample, ?Q2, ?R2)

- piece(sample, 0, 0)
- piece(sample, 1, 52)
- piece(sample, 2, 0)
- piece(sample, 3, -9)
- piece(sample, 4, -20)
- piece(sample, 5, -8)

### md:number(52)

Yes.

### md:number(-9)

Yes.

### md:number(-20)

Yes.

### md:number(-8)

Yes.

### md:sum(\[-20, -9, -8, 0, 0, 52\], ?S2)

- md:sum(\[-20, -9, -8, 0, 0, 52\], 15)

### md:number(7.5)

Yes.

### md:compare(eq, md:native(`abs(15)`, \[15\]), md:native(`mul(2, decimal(75, 1))`, \[7.5\]))

Yes.

### md:eval(md:native(`mul(2, decimal(75, 1))`, \[7.5\]), ?T2)

- md:eval(md:native(`mul(2, decimal(75, 1))`, \[7.5\]), 15)

### md:all\_native(\[7.5\])

No.

### md:eval(`mul(2, decimal(75, 1))`, ?U2)

- md:eval(`mul(2, decimal(75, 1))`, 15)

### md:eval\_args(\[2, 7.5\], ?V2)

- md:eval\_args(\[2, 7.5\], \[2, 7.5\])

### md:apply(mul, \[2, 7.5\], ?W2)

- md:apply(mul, \[2, 7.5\], 15)

### md:calculate(mul, \[2, 7.5\], ?X2)

- md:calculate(mul, \[2, 7.5\], 15)

### md:shortest(150, 1, ?Y2)

- md:shortest(150, 1, 15)

### md:shortest(15, 0, ?Z2)

- md:shortest(15, 0, 15)

### md:order(15, 15, ?A3)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?B3)

- md:srl\_compare(15, 15, "=")

### md:added(\[-20, -9, -8, 0, 0, 52\], 0, none, ?C3)

- md:added(\[-20, -9, -8, 0, 0, 52\], 0, none, 15)

### md:run(sum, \[-20, -9, -8, 0, 0, 52\], ?D3, ?E3)

No answers.

### md:exactly(0, -20, ?F3)

- md:exactly(0, -20, -20)

### md:added(\[-9, -8, 0, 0, 52\], -20, none, ?G3)

- md:added(\[-9, -8, 0, 0, 52\], -20, none, 15)

### md:run(sum, \[-9, -8, 0, 0, 52\], ?H3, ?I3)

No answers.

### md:exactly(-20, -9, ?J3)

- md:exactly(-20, -9, -29)

### md:added(\[-8, 0, 0, 52\], -29, none, ?K3)

- md:added(\[-8, 0, 0, 52\], -29, none, 15)

### md:run(sum, \[-8, 0, 0, 52\], ?L3, ?M3)

No answers.

### md:exactly(-29, -8, ?N3)

- md:exactly(-29, -8, -37)

### md:added(\[0, 0, 52\], -37, none, ?O3)

- md:added(\[0, 0, 52\], -37, none, 15)

### md:run(sum, \[0, 0, 52\], ?P3, ?Q3)

No answers.

### md:exactly(-37, 0, ?R3)

- md:exactly(-37, 0, -37)

### md:added(\[0, 52\], -37, none, ?S3)

- md:added(\[0, 52\], -37, none, 15)

### md:run(sum, \[0, 52\], ?T3, ?U3)

No answers.

### md:added(\[52\], -37, none, ?V3)

- md:added(\[52\], -37, none, 15)

### md:run(sum, \[52\], ?W3, ?X3)

No answers.

### md:exactly(-37, 52, ?Y3)

- md:exactly(-37, 52, 15)

### md:added("\[\]", 15, none, ?Z3)

- md:added("\[\]", 15, none, 15)

### md:is(?A4, md:native(`mul(add(3, 6), sub(2, 2))`, \[3, 6, 2, 2\]))

- md:is(0, md:native(`mul(add(3, 6), sub(2, 2))`, \[3, 6, 2, 2\]))

### md:eval(md:native(`mul(add(3, 6), sub(2, 2))`, \[3, 6, 2, 2\]), ?B4)

- md:eval(md:native(`mul(add(3, 6), sub(2, 2))`, \[3, 6, 2, 2\]), 0)

### md:all\_native(\[3, 6, 2, 2\])

Yes.

### md:all\_native(\[2, 2\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?A4, md:native(`mul(add(6, 7), sub(6, 2))`, \[6, 7, 6, 2\]))

- md:is(52, md:native(`mul(add(6, 7), sub(6, 2))`, \[6, 7, 6, 2\]))

### md:eval(md:native(`mul(add(6, 7), sub(6, 2))`, \[6, 7, 6, 2\]), ?C4)

- md:eval(md:native(`mul(add(6, 7), sub(6, 2))`, \[6, 7, 6, 2\]), 52)

### md:all\_native(\[6, 7, 6, 2\])

Yes.

### md:all\_native(\[6, 2\])

Yes.

### md:is(?A4, md:native(`mul(add(7, 4), sub(6, 6))`, \[7, 4, 6, 6\]))

- md:is(0, md:native(`mul(add(7, 4), sub(6, 6))`, \[7, 4, 6, 6\]))

### md:eval(md:native(`mul(add(7, 4), sub(6, 6))`, \[7, 4, 6, 6\]), ?D4)

- md:eval(md:native(`mul(add(7, 4), sub(6, 6))`, \[7, 4, 6, 6\]), 0)

### md:all\_native(\[7, 4, 6, 6\])

Yes.

### md:all\_native(\[6, 6\])

Yes.

### md:is(?A4, md:native(`mul(add(4, 5), sub(5, 6))`, \[4, 5, 5, 6\]))

- md:is(-9, md:native(`mul(add(4, 5), sub(5, 6))`, \[4, 5, 5, 6\]))

### md:eval(md:native(`mul(add(4, 5), sub(5, 6))`, \[4, 5, 5, 6\]), ?E4)

- md:eval(md:native(`mul(add(4, 5), sub(5, 6))`, \[4, 5, 5, 6\]), -9)

### md:all\_native(\[4, 5, 5, 6\])

Yes.

### md:all\_native(\[5, 6\])

Yes.

### md:is(?A4, md:native(`mul(add(5, 5), sub(3, 5))`, \[5, 5, 3, 5\]))

- md:is(-20, md:native(`mul(add(5, 5), sub(3, 5))`, \[5, 5, 3, 5\]))

### md:eval(md:native(`mul(add(5, 5), sub(3, 5))`, \[5, 5, 3, 5\]), ?F4)

- md:eval(md:native(`mul(add(5, 5), sub(3, 5))`, \[5, 5, 3, 5\]), -20)

### md:all\_native(\[5, 5, 3, 5\])

Yes.

### md:all\_native(\[3, 5\])

Yes.

### md:is(?A4, md:native(`mul(add(5, 3), sub(2, 3))`, \[5, 3, 2, 3\]))

- md:is(-8, md:native(`mul(add(5, 3), sub(2, 3))`, \[5, 3, 2, 3\]))

### md:eval(md:native(`mul(add(5, 3), sub(2, 3))`, \[5, 3, 2, 3\]), ?G4)

- md:eval(md:native(`mul(add(5, 3), sub(2, 3))`, \[5, 3, 2, 3\]), -8)

### md:all\_native(\[5, 3, 2, 3\])

Yes.

### md:all\_native(\[2, 3\])

Yes.

### check 1 fails(?H4, ?I4)

No answers.

### check 1 holds(sample, 7.5)

Yes.

### area(sample, 7.5)

Yes.

### md:added(\[-20, -9, -8, 0, 0, 52\], 0, none, 15)

Yes.

### md:added(\[-9, -8, 0, 0, 52\], -20, none, 15)

Yes.

### md:added(\[-8, 0, 0, 52\], -29, none, 15)

Yes.

### md:added(\[0, 0, 52\], -37, none, 15)

Yes.

### md:added(\[0, 52\], -37, none, 15)

Yes.

### md:added(\[52\], -37, none, 15)

Yes.

### md:added("\[\]", 15, none, 15)

Yes.
