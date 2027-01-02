# Proof in Logic Markdown

## Answers

### window(?person, ?telescope, ?start, ?end)

- window(Mira, Ridge, 20, 20.5)
- window(Mira, Ridge, 21, 22)

### can(?person, ?time)

- can(Mira, 20)
- can(Mira, 21)

## Check results

### can(?person, ?time)

- [x] can(Mira, 20)
- [x] can(Mira, 21)

## Steps

### question 1(Mira, Ridge, 20, 20.5)

Clause 14, line 58:

?person = Mira, ?telescope = Ridge, ?start = 20, ?end = 20.5

- window(Mira, Ridge, 20, 20.5)

### window(Mira, Ridge, 20, 20.5)

Clause 12, line 39:

?person = Mira, ?telescope = Ridge, ?a = 20, ?b = 22, ?c = 19.5, ?d = 20.5, ?start = 20, ?end = 20.5

- access(Mira, Ridge, 20, 22)
- clear(Ridge, 19.5, 20.5)
- ?a must be a number
- ?c must be a number
- 20 = max(20, 19.5)
- ?b must be a number
- ?d must be a number
- 20.5 = min(22, 20.5)
- 20 \< 20.5

### access(Mira, Ridge, 20, 22)

Clause 11, line 31:

?person = Mira, ?team = Orion, ?a = 19, ?b = 22, ?telescope = Ridge, ?c = 20, ?d = 23, ?start = 20, ?end = 22

- member(Mira, Orion, 19, 22)
- booked(Orion, Ridge, 20, 23)
- ?a must be a number
- ?c must be a number
- 20 = max(19, 20)
- ?b must be a number
- ?d must be a number
- 22 = min(22, 23)
- 20 \< 22

### question 1(Mira, Ridge, 21, 22)

Clause 14, line 58:

?person = Mira, ?telescope = Ridge, ?start = 21, ?end = 22

- window(Mira, Ridge, 21, 22)

### window(Mira, Ridge, 21, 22)

Clause 12, line 39:

?person = Mira, ?telescope = Ridge, ?a = 20, ?b = 22, ?c = 21, ?d = 22.5, ?start = 21, ?end = 22

- access(Mira, Ridge, 20, 22)
- clear(Ridge, 21, 22.5)
- ?a must be a number
- ?c must be a number
- 21 = max(20, 21)
- ?b must be a number
- ?d must be a number
- 22 = min(22, 22.5)
- 21 \< 22

### question 2(Mira, 20)

Clause 16, line 59:

?person = Mira, ?time = 20

- can(Mira, 20)

### can(Mira, 20)

Clause 13, line 49:

?time = 20, ?person = Mira, ?telescope = Ridge, ?start = 20, ?end = 20.5

- moment(20)
- window(Mira, Ridge, 20, 20.5)
- ?start must be a number or a date
- ?time must be a number or a date
- 20 \<= 20
- ?time must be a number or a date
- ?end must be a number or a date
- 20 \< 20.5

### question 2(Mira, 21)

Clause 16, line 59:

?person = Mira, ?time = 21

- can(Mira, 21)

### can(Mira, 21)

Clause 13, line 49:

?time = 21, ?person = Mira, ?telescope = Ridge, ?start = 21, ?end = 22

- moment(21)
- window(Mira, Ridge, 21, 22)
- ?start must be a number or a date
- ?time must be a number or a date
- 21 \<= 21
- ?time must be a number or a date
- ?end must be a number or a date
- 21 \< 22

### check 1 holds(Mira, 20)

Clause 18, line 65:

?person = Mira, ?time = 20, ?team = Orion, ?a = 19, ?b = 22, ?telescope = Ridge, ?c = 20, ?d = 23

- can(Mira, 20)
- member(Mira, Orion, 19, 22)
- booked(Orion, Ridge, 20, 23)
- ?a must be a number or a date
- ?time must be a number or a date
- 19 \<= 20
- ?time must be a number or a date
- ?b must be a number or a date
- 20 \< 22
- ?c must be a number or a date
- ?time must be a number or a date
- 20 \<= 20
- ?time must be a number or a date
- ?d must be a number or a date
- 20 \< 23

### check 1 holds(Mira, 21)

Clause 18, line 65:

?person = Mira, ?time = 21, ?team = Orion, ?a = 19, ?b = 22, ?telescope = Ridge, ?c = 20, ?d = 23

- can(Mira, 21)
- member(Mira, Orion, 19, 22)
- booked(Orion, Ridge, 20, 23)
- ?a must be a number or a date
- ?time must be a number or a date
- 19 \<= 21
- ?time must be a number or a date
- ?b must be a number or a date
- 21 \< 22
- ?c must be a number or a date
- ?time must be a number or a date
- 20 \<= 21
- ?time must be a number or a date
- ?d must be a number or a date
- 21 \< 23

## Derived facts

### question 1(?A, ?B, ?C, ?D)

- question 1(Mira, Ridge, 20, 20.5)
- question 1(Mira, Ridge, 21, 22)

### window(?A, ?B, ?C, ?D)

- window(Mira, Ridge, 20, 20.5)
- window(Mira, Ridge, 21, 22)

### access(?A, ?B, ?C, ?D)

- access(Mira, Ridge, 20, 22)

### question 2(?A, ?B)

- question 2(Mira, 20)
- question 2(Mira, 21)

### can(?A, ?B)

- can(Mira, 20)
- can(Mira, 21)

### check 1 holds(?A, ?B)

- check 1 holds(Mira, 20)
- check 1 holds(Mira, 21)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(Mira, Ridge, 20, 20.5)
- question 1(Mira, Ridge, 21, 22)

### window(?E, ?F, ?G, ?H)

- window(Mira, Ridge, 20, 20.5)
- window(Mira, Ridge, 21, 22)

### access(?I, ?J, ?K, ?L)

- access(Mira, Ridge, 20, 22)

### md:number(20)

Yes.

### md:number(19.5)

Yes.

### md:is(?M, `max(20, decimal(195, 1))`)

- md:is(20, `max(20, decimal(195, 1))`)

### md:eval(`max(20, decimal(195, 1))`, ?N)

- md:eval(`max(20, decimal(195, 1))`, 20)

### md:eval\_args(\[20, 19.5\], ?O)

- md:eval\_args(\[20, 19.5\], \[20, 19.5\])

### md:apply(max, \[20, 19.5\], ?P)

- md:apply(max, \[20, 19.5\], 20)

### md:calculate(max, \[20, 19.5\], ?Q)

- md:calculate(max, \[20, 19.5\], 20)

### md:order(20, 19.5, ?R)

- md:order(20, 19.5, "\>")

### md:srl\_compare(200, 195, ?S)

- md:srl\_compare(200, 195, "\>")

### md:number(22)

Yes.

### md:number(20.5)

Yes.

### md:is(?T, `min(22, decimal(205, 1))`)

- md:is(20.5, `min(22, decimal(205, 1))`)

### md:eval(`min(22, decimal(205, 1))`, ?U)

- md:eval(`min(22, decimal(205, 1))`, 20.5)

### md:eval\_args(\[22, 20.5\], ?V)

- md:eval\_args(\[22, 20.5\], \[22, 20.5\])

### md:apply(min, \[22, 20.5\], ?W)

- md:apply(min, \[22, 20.5\], 20.5)

### md:calculate(min, \[22, 20.5\], ?X)

- md:calculate(min, \[22, 20.5\], 20.5)

### md:order(22, 20.5, ?Y)

- md:order(22, 20.5, "\>")

### md:srl\_compare(220, 205, ?Z)

- md:srl\_compare(220, 205, "\>")

### md:compare(lt, 20, 20.5)

Yes.

### md:order(20, 20.5, ?A1)

- md:order(20, 20.5, "\<")

### md:srl\_compare(200, 205, ?B1)

- md:srl\_compare(200, 205, "\<")

### md:number(21)

Yes.

### md:is(?M, `max(20, 21)`)

- md:is(21, `max(20, 21)`)

### md:eval(`max(20, 21)`, ?C1)

- md:eval(`max(20, 21)`, 21)

### md:eval\_args(\[20, 21\], ?D1)

- md:eval\_args(\[20, 21\], \[20, 21\])

### md:apply(max, \[20, 21\], ?E1)

- md:apply(max, \[20, 21\], 21)

### md:calculate(max, \[20, 21\], ?F1)

- md:calculate(max, \[20, 21\], 21)

### md:order(20, 21, ?G1)

- md:order(20, 21, "\<")

### md:srl\_compare(20, 21, ?H1)

- md:srl\_compare(20, 21, "\<")

### md:number(22.5)

Yes.

### md:is(?T, `min(22, decimal(225, 1))`)

- md:is(22, `min(22, decimal(225, 1))`)

### md:eval(`min(22, decimal(225, 1))`, ?I1)

- md:eval(`min(22, decimal(225, 1))`, 22)

### md:eval\_args(\[22, 22.5\], ?J1)

- md:eval\_args(\[22, 22.5\], \[22, 22.5\])

### md:apply(min, \[22, 22.5\], ?K1)

- md:apply(min, \[22, 22.5\], 22)

### md:calculate(min, \[22, 22.5\], ?L1)

- md:calculate(min, \[22, 22.5\], 22)

### md:order(22, 22.5, ?M1)

- md:order(22, 22.5, "\<")

### md:srl\_compare(220, 225, ?N1)

- md:srl\_compare(220, 225, "\<")

### md:compare(lt, 21, 22)

Yes.

### md:order(21, 22, ?O1)

- md:order(21, 22, "\<")

### md:srl\_compare(21, 22, ?P1)

- md:srl\_compare(21, 22, "\<")

### md:is(?M, `max(20, 22)`)

- md:is(22, `max(20, 22)`)

### md:eval(`max(20, 22)`, ?Q1)

- md:eval(`max(20, 22)`, 22)

### md:eval\_args(\[20, 22\], ?R1)

- md:eval\_args(\[20, 22\], \[20, 22\])

### md:apply(max, \[20, 22\], ?S1)

- md:apply(max, \[20, 22\], 22)

### md:calculate(max, \[20, 22\], ?T1)

- md:calculate(max, \[20, 22\], 22)

### md:order(20, 22, ?U1)

- md:order(20, 22, "\<")

### md:srl\_compare(20, 22, ?V1)

- md:srl\_compare(20, 22, "\<")

### md:number(23)

Yes.

### md:is(?T, `min(22, 23)`)

- md:is(22, `min(22, 23)`)

### md:eval(`min(22, 23)`, ?W1)

- md:eval(`min(22, 23)`, 22)

### md:eval\_args(\[22, 23\], ?X1)

- md:eval\_args(\[22, 23\], \[22, 23\])

### md:apply(min, \[22, 23\], ?Y1)

- md:apply(min, \[22, 23\], 22)

### md:calculate(min, \[22, 23\], ?Z1)

- md:calculate(min, \[22, 23\], 22)

### md:order(22, 23, ?A2)

- md:order(22, 23, "\<")

### md:srl\_compare(22, 23, ?B2)

- md:srl\_compare(22, 23, "\<")

### md:compare(lt, 22, 22)

No.

### md:order(22, 22, ?C2)

- md:order(22, 22, "=")

### md:srl\_compare(22, 22, ?D2)

- md:srl\_compare(22, 22, "=")

### md:number(19)

Yes.

### md:is(?E2, `max(19, 20)`)

- md:is(20, `max(19, 20)`)

### md:eval(`max(19, 20)`, ?F2)

- md:eval(`max(19, 20)`, 20)

### md:eval\_args(\[19, 20\], ?G2)

- md:eval\_args(\[19, 20\], \[19, 20\])

### md:apply(max, \[19, 20\], ?H2)

- md:apply(max, \[19, 20\], 20)

### md:calculate(max, \[19, 20\], ?I2)

- md:calculate(max, \[19, 20\], 20)

### md:order(19, 20, ?J2)

- md:order(19, 20, "\<")

### md:srl\_compare(19, 20, ?K2)

- md:srl\_compare(19, 20, "\<")

### md:compare(lt, 20, 22)

Yes.

### question 2(?L2, ?M2)

- question 2(Mira, 20)
- question 2(Mira, 21)

### can(?N2, ?O2)

- can(Mira, 20)
- can(Mira, 21)

### md:ordered(20)

Yes.

### md:compare(le, 20, 20)

Yes.

### md:order(20, 20, ?P2)

- md:order(20, 20, "=")

### md:srl\_compare(20, 20, ?Q2)

- md:srl\_compare(20, 20, "=")

### md:ordered(20.5)

Yes.

### md:ordered(21)

Yes.

### md:compare(le, 21, 20)

No.

### md:order(21, 20, ?R2)

- md:order(21, 20, "\>")

### md:srl\_compare(21, 20, ?S2)

- md:srl\_compare(21, 20, "\>")

### md:compare(le, 20, 20.5)

Yes.

### md:compare(lt, 20.5, 20.5)

No.

### md:order(20.5, 20.5, ?T2)

- md:order(20.5, 20.5, "=")

### md:srl\_compare(205, 205, ?U2)

- md:srl\_compare(205, 205, "=")

### md:compare(le, 21, 20.5)

No.

### md:order(21, 20.5, ?V2)

- md:order(21, 20.5, "\>")

### md:srl\_compare(210, 205, ?W2)

- md:srl\_compare(210, 205, "\>")

### md:ordered(20.75)

Yes.

### md:number(20.75)

Yes.

### md:compare(le, 20, 20.75)

Yes.

### md:order(20, 20.75, ?X2)

- md:order(20, 20.75, "\<")

### md:srl\_compare(2000, 2075, ?Y2)

- md:srl\_compare(2000, 2075, "\<")

### md:compare(lt, 20.75, 20.5)

No.

### md:order(20.75, 20.5, ?Z2)

- md:order(20.75, 20.5, "\>")

### md:srl\_compare(2075, 2050, ?A3)

- md:srl\_compare(2075, 2050, "\>")

### md:compare(le, 21, 20.75)

No.

### md:order(21, 20.75, ?B3)

- md:order(21, 20.75, "\>")

### md:srl\_compare(2100, 2075, ?C3)

- md:srl\_compare(2100, 2075, "\>")

### md:compare(le, 20, 21)

Yes.

### md:compare(lt, 21, 20.5)

No.

### md:compare(le, 21, 21)

Yes.

### md:order(21, 21, ?D3)

- md:order(21, 21, "=")

### md:srl\_compare(21, 21, ?E3)

- md:srl\_compare(21, 21, "=")

### md:ordered(22)

Yes.

### md:compare(le, 20, 22)

Yes.

### md:compare(lt, 22, 20.5)

No.

### md:compare(le, 21, 22)

Yes.

### check 1 holds(?F3, ?G3)

- check 1 holds(Mira, 20)
- check 1 holds(Mira, 21)

### md:ordered(19)

Yes.

### md:compare(le, 19, 20)

Yes.

### md:ordered(23)

Yes.

### md:compare(lt, 20, 23)

Yes.

### md:order(20, 23, ?H3)

- md:order(20, 23, "\<")

### md:srl\_compare(20, 23, ?I3)

- md:srl\_compare(20, 23, "\<")

### md:compare(le, 19, 21)

Yes.

### md:order(19, 21, ?J3)

- md:order(19, 21, "\<")

### md:srl\_compare(19, 21, ?K3)

- md:srl\_compare(19, 21, "\<")

### md:compare(lt, 21, 23)

Yes.

### md:order(21, 23, ?L3)

- md:order(21, 23, "\<")

### md:srl\_compare(21, 23, ?M3)

- md:srl\_compare(21, 23, "\<")

### check 1 fails(?N3, ?O3)

No answers.

### check 1 holds(Mira, 20)

Yes.

### check 1 holds(Mira, 21)

Yes.

### window(Mira, Ridge, 20, 20.5)

Yes.

### window(Mira, Ridge, 21, 22)

Yes.

### can(Mira, 20)

Yes.

### can(Mira, 21)

Yes.

### can(Mira, 20.5)

No.

### can(Mira, 20.75)

No.

### can(Mira, 22)

No.

### window(Mira, Ridge, 22, 22)

No.
