# Proof in Logic Markdown

## Answers

### older(?who, ?date)

- older(Pat, 2024-08-21)

### birthday(?who, ?date)

- birthday(Pat, 2024-08-21)
- birthday(Kim, 2028-02-29)

## Check results

### birthday(?who, ?date)

- [x] birthday(Pat, 2024-08-21)
- [x] birthday(Kim, 2028-02-29)

## Steps

### question 1(Pat, 2024-08-21)

Clause 26, line 91:

?who = Pat, ?date = 2024-08-21

- older(Pat, 2024-08-21)

### older(Pat, 2024-08-21)

Clause 25, line 83:

?who = Pat, ?date = 2024-08-21, ?today = 2026-10-01

- birthday(Pat, 2024-08-21)
- today(2026-10-01)
- ?today must be a number or a date
- ?date must be a number or a date
- 2026-10-01 \> 2024-08-21

### birthday(Pat, 2024-08-21)

Clause 24, line 74:

?who = Pat, ?birth = 1944, ?month = 8, ?day = 21, ?year = 2024, ?leaps = 490, ?days = 212, `List0` = \["\[\]"\], `Total0` = 1, ?number = 739119, ?date = 2024-08-21

- born(Pat, 1944, 8, 21)
- year(Pat, 2024)
- leaps(Pat, 490)
- before(8, 212)
- every "\[\]" for longer(Pat): \["\[\]"\]
- 1 = count(\["\[\]"\])
- ?year must be a number or a date
- ?leaps must be a number or a date
- ?days must be a number or a date
- ?day must be a number or a date
- 739119 = 365 \* (2024 - 1) + 490 + 212 + 1 + 21
- 2024-08-21 = 0001-01-01 + 739119 - 1

### year(Pat, 2024)

Clause 19, line 38:

?who = Pat, ?birth = 1944, ?month = 8, ?day = 21, ?limit = 80, ?year = 2024

- born(Pat, 1944, 8, 21)
- limit(80)
- ?birth must be a number or a date
- ?limit must be a number or a date
- 2024 = 1944 + 80

### leaps(Pat, 490)

Clause 23, line 68:

?who = Pat, ?year = 2024, ?last = 2023, ?leaps = 490

- year(Pat, 2024)
- ?year must be a number or a date
- 2023 = 2024 - 1
- ?last must be a number
- 490 = floor(2023 / 4) - floor(2023 / 100) + floor(2023 / 400)

### birthday(Kim, 2028-02-29)

Clause 24, line 74:

?who = Kim, ?birth = 1948, ?month = 2, ?day = 29, ?year = 2028, ?leaps = 491, ?days = 31, `List0` = "\[\]", `Total0` = 0, ?number = 740406, ?date = 2028-02-29

- born(Kim, 1948, 2, 29)
- year(Kim, 2028)
- leaps(Kim, 491)
- before(2, 31)
- every "\[\]" for longer(Kim): \[\]
- 0 = count(\[\])
- ?year must be a number or a date
- ?leaps must be a number or a date
- ?days must be a number or a date
- ?day must be a number or a date
- 740406 = 365 \* (2028 - 1) + 491 + 31 + 0 + 29
- 2028-02-29 = 0001-01-01 + 740406 - 1

### year(Kim, 2028)

Clause 19, line 38:

?who = Kim, ?birth = 1948, ?month = 2, ?day = 29, ?limit = 80, ?year = 2028

- born(Kim, 1948, 2, 29)
- limit(80)
- ?birth must be a number or a date
- ?limit must be a number or a date
- 2028 = 1948 + 80

### leaps(Kim, 491)

Clause 23, line 68:

?who = Kim, ?year = 2028, ?last = 2027, ?leaps = 491

- year(Kim, 2028)
- ?year must be a number or a date
- 2027 = 2028 - 1
- ?last must be a number
- 491 = floor(2027 / 4) - floor(2027 / 100) + floor(2027 / 400)

### longer(Pat)

Clause 22, line 59:

?who = Pat, ?birth = 1944, ?month = 8, ?day = 21, ?year = 2024

- born(Pat, 1944, 8, 21)
- year(Pat, 2024)
- leap(2024)
- ?month must be a number or a date
- 8 \> 2

### leap(2024)

Clause 20, line 46:

?who = Pat, ?year = 2024

- year(Pat, 2024)
- ?year must be a number
- mod(2024, 4) = 0
- mod(2024, 100) \!= 0

### leap(2028)

Clause 20, line 46:

?who = Kim, ?year = 2028

- year(Kim, 2028)
- ?year must be a number
- mod(2028, 4) = 0
- mod(2028, 100) \!= 0

### question 2(Pat, 2024-08-21)

Clause 28, line 92:

?who = Pat, ?date = 2024-08-21

- birthday(Pat, 2024-08-21)

### question 2(Kim, 2028-02-29)

Clause 28, line 92:

?who = Kim, ?date = 2028-02-29

- birthday(Kim, 2028-02-29)

### check 1 holds(Pat, 2024-08-21)

Clause 30, line 98:

?who = Pat, ?date = 2024-08-21, ?birth = 1944-08-21

- birthday(Pat, 2024-08-21)
- birth\_date(Pat, 1944-08-21)
- ?date must be a number or a date
- ?birth must be a number or a date
- 2024-08-21 - 1944-08-21 \>= 29219
- 2024-08-21 - 1944-08-21 \<= 29220

### check 1 holds(Kim, 2028-02-29)

Clause 30, line 98:

?who = Kim, ?date = 2028-02-29, ?birth = 1948-02-29

- birthday(Kim, 2028-02-29)
- birth\_date(Kim, 1948-02-29)
- ?date must be a number or a date
- ?birth must be a number or a date
- 2028-02-29 - 1948-02-29 \>= 29219
- 2028-02-29 - 1948-02-29 \<= 29220

## Derived facts

### question 1(?A, ?B)

- question 1(Pat, 2024-08-21)

### older(?A, ?B)

- older(Pat, 2024-08-21)

### birthday(?A, ?B)

- birthday(Pat, 2024-08-21)
- birthday(Kim, 2028-02-29)

### year(?A, ?B)

- year(Pat, 2024)
- year(Kim, 2028)

### leaps(?A, ?B)

- leaps(Pat, 490)
- leaps(Kim, 491)

### longer(?A)

- longer(Pat)

### leap(?A)

- leap(2024)
- leap(2028)

### question 2(?A, ?B)

- question 2(Pat, 2024-08-21)
- question 2(Kim, 2028-02-29)

### check 1 holds(?A, ?B)

- check 1 holds(Pat, 2024-08-21)
- check 1 holds(Kim, 2028-02-29)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Pat, 2024-08-21)

### older(?C, ?D)

- older(Pat, 2024-08-21)

### birthday(?E, ?F)

- birthday(Pat, 2024-08-21)
- birthday(Kim, 2028-02-29)

### md:ordered(2026-10-01)

Yes.

### md:number(2026-10-01)

No.

### md:ordered(2024-08-21)

Yes.

### md:number(2024-08-21)

No.

### md:compare(gt, 2026-10-01, 2024-08-21)

Yes.

### md:order(2026-10-01, 2024-08-21, ?G)

- md:order(2026-10-01, 2024-08-21, "\>")

### md:srl\_compare(20261001, 20240821, ?H)

- md:srl\_compare(20261001, 20240821, "\>")

### md:ordered(2028-02-29)

Yes.

### md:number(2028-02-29)

No.

### md:compare(gt, 2026-10-01, 2028-02-29)

No.

### md:order(2026-10-01, 2028-02-29, ?I)

- md:order(2026-10-01, 2028-02-29, "\<")

### md:srl\_compare(20261001, 20280229, ?J)

- md:srl\_compare(20261001, 20280229, "\<")

### year(Pat, ?K)

- year(Pat, 2024)

### leaps(Pat, ?L)

- leaps(Pat, 490)

### longer(Pat)

Yes.

### md:count(\["\[\]"\], ?M)

- md:count(\["\[\]"\], 1)

### md:ordered(2024)

Yes.

### md:number(2024)

Yes.

### md:ordered(490)

Yes.

### md:number(490)

Yes.

### md:ordered(212)

Yes.

### md:number(212)

Yes.

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:is(?N, md:native(`add(add(add(add(mul(365, sub(2024, 1)), 490), 212), 1), 21)`, \[2024, 490, 212, 1, 21\]))

- md:is(739119, md:native(`add(add(add(add(mul(365, sub(2024, 1)), 490), 212), 1), 21)`, \[2024, 490, 212, 1, 21\]))

### md:eval(md:native(`add(add(add(add(mul(365, sub(2024, 1)), 490), 212), 1), 21)`, \[2024, 490, 212, 1, 21\]), ?O)

- md:eval(md:native(`add(add(add(add(mul(365, sub(2024, 1)), 490), 212), 1), 21)`, \[2024, 490, 212, 1, 21\]), 739119)

### md:all\_native(\[2024, 490, 212, 1, 21\])

Yes.

### md:all\_native(\[212, 1, 21\])

Yes.

### md:all\_native(\[21\])

Yes.

### md:is(?P, `sub(add(struct('$date', 1, 1, 1), 739119), 1)`)

- md:is(2024-08-21, `sub(add(struct('$date', 1, 1, 1), 739119), 1)`)

### md:eval(`sub(add(struct('$date', 1, 1, 1), 739119), 1)`, ?Q)

- md:eval(`sub(add(struct('$date', 1, 1, 1), 739119), 1)`, 2024-08-21)

### md:eval\_args(\[`add(struct('$date', 1, 1, 1), 739119)`, 1\], ?R)

- md:eval\_args(\[`add(struct('$date', 1, 1, 1), 739119)`, 1\], \[2024-08-22, 1\])

### md:eval(`add(struct('$date', 1, 1, 1), 739119)`, ?S)

- md:eval(`add(struct('$date', 1, 1, 1), 739119)`, 2024-08-22)

### md:eval\_args(\[0001-01-01, 739119\], ?T)

- md:eval\_args(\[0001-01-01, 739119\], \[0001-01-01, 739119\])

### md:apply(add, \[0001-01-01, 739119\], ?U)

- md:apply(add, \[0001-01-01, 739119\], 2024-08-22)

### md:calculate(add, \[0001-01-01, 739119\], ?V)

No answers.

### md:dated(add, 0001-01-01, 739119, ?W)

- md:dated(add, 0001-01-01, 739119, 2024-08-22)

### md:day\_number(0001-01-01, ?X)

- md:day\_number(0001-01-01, -719162)

### md:day\_of(19957, ?Y)

- md:day\_of(19957, 2024-08-22)

### md:date\_of(19957, ?Z)

- md:date\_of(19957, 2024-08-22)

### md:day\_step(add, 0001-01-01, 739119)

Yes.

### md:apply(sub, \[2024-08-22, 1\], ?A1)

- md:apply(sub, \[2024-08-22, 1\], 2024-08-21)

### md:calculate(sub, \[2024-08-22, 1\], ?B1)

No answers.

### md:dated(sub, 2024-08-22, 1, ?C1)

- md:dated(sub, 2024-08-22, 1, 2024-08-21)

### md:day\_number(2024-08-22, ?D1)

- md:day\_number(2024-08-22, 19957)

### md:day\_of(19956, ?E1)

- md:day\_of(19956, 2024-08-21)

### md:date\_of(19956, ?F1)

- md:date\_of(19956, 2024-08-21)

### md:day\_step(sub, 2024-08-22, 1)

Yes.

### year(Kim, ?K)

- year(Kim, 2028)

### leaps(Kim, ?L)

- leaps(Kim, 491)

### longer(Kim)

No.

### md:count("\[\]", ?M)

- md:count("\[\]", 0)

### md:ordered(2028)

Yes.

### md:number(2028)

Yes.

### md:ordered(491)

Yes.

### md:number(491)

Yes.

### md:ordered(31)

Yes.

### md:number(31)

Yes.

### md:ordered(29)

Yes.

### md:number(29)

Yes.

### md:is(?N, md:native(`add(add(add(add(mul(365, sub(2028, 1)), 491), 31), 0), 29)`, \[2028, 491, 31, 0, 29\]))

- md:is(740406, md:native(`add(add(add(add(mul(365, sub(2028, 1)), 491), 31), 0), 29)`, \[2028, 491, 31, 0, 29\]))

### md:eval(md:native(`add(add(add(add(mul(365, sub(2028, 1)), 491), 31), 0), 29)`, \[2028, 491, 31, 0, 29\]), ?G1)

- md:eval(md:native(`add(add(add(add(mul(365, sub(2028, 1)), 491), 31), 0), 29)`, \[2028, 491, 31, 0, 29\]), 740406)

### md:all\_native(\[2028, 491, 31, 0, 29\])

Yes.

### md:all\_native(\[31, 0, 29\])

Yes.

### md:all\_native(\[29\])

Yes.

### md:is(?P, `sub(add(struct('$date', 1, 1, 1), 740406), 1)`)

- md:is(2028-02-29, `sub(add(struct('$date', 1, 1, 1), 740406), 1)`)

### md:eval(`sub(add(struct('$date', 1, 1, 1), 740406), 1)`, ?H1)

- md:eval(`sub(add(struct('$date', 1, 1, 1), 740406), 1)`, 2028-02-29)

### md:eval\_args(\[`add(struct('$date', 1, 1, 1), 740406)`, 1\], ?I1)

- md:eval\_args(\[`add(struct('$date', 1, 1, 1), 740406)`, 1\], \[2028-03-01, 1\])

### md:eval(`add(struct('$date', 1, 1, 1), 740406)`, ?J1)

- md:eval(`add(struct('$date', 1, 1, 1), 740406)`, 2028-03-01)

### md:eval\_args(\[0001-01-01, 740406\], ?K1)

- md:eval\_args(\[0001-01-01, 740406\], \[0001-01-01, 740406\])

### md:apply(add, \[0001-01-01, 740406\], ?L1)

- md:apply(add, \[0001-01-01, 740406\], 2028-03-01)

### md:calculate(add, \[0001-01-01, 740406\], ?M1)

No answers.

### md:dated(add, 0001-01-01, 740406, ?N1)

- md:dated(add, 0001-01-01, 740406, 2028-03-01)

### md:day\_of(21244, ?O1)

- md:day\_of(21244, 2028-03-01)

### md:date\_of(21244, ?P1)

- md:date\_of(21244, 2028-03-01)

### md:day\_step(add, 0001-01-01, 740406)

Yes.

### md:apply(sub, \[2028-03-01, 1\], ?Q1)

- md:apply(sub, \[2028-03-01, 1\], 2028-02-29)

### md:calculate(sub, \[2028-03-01, 1\], ?R1)

No answers.

### md:dated(sub, 2028-03-01, 1, ?S1)

- md:dated(sub, 2028-03-01, 1, 2028-02-29)

### md:day\_number(2028-03-01, ?T1)

- md:day\_number(2028-03-01, 21244)

### md:day\_of(21243, ?U1)

- md:day\_of(21243, 2028-02-29)

### md:date\_of(21243, ?V1)

- md:date\_of(21243, 2028-02-29)

### md:day\_step(sub, 2028-03-01, 1)

Yes.

### md:ordered(1944)

Yes.

### md:number(1944)

Yes.

### md:ordered(80)

Yes.

### md:number(80)

Yes.

### md:is(?W1, md:native(`add(1944, 80)`, \[1944, 80\]))

- md:is(2024, md:native(`add(1944, 80)`, \[1944, 80\]))

### md:eval(md:native(`add(1944, 80)`, \[1944, 80\]), ?X1)

- md:eval(md:native(`add(1944, 80)`, \[1944, 80\]), 2024)

### md:all\_native(\[1944, 80\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:ordered(1948)

Yes.

### md:number(1948)

Yes.

### md:is(?W1, md:native(`add(1948, 80)`, \[1948, 80\]))

- md:is(2028, md:native(`add(1948, 80)`, \[1948, 80\]))

### md:eval(md:native(`add(1948, 80)`, \[1948, 80\]), ?Y1)

- md:eval(md:native(`add(1948, 80)`, \[1948, 80\]), 2028)

### md:all\_native(\[1948, 80\])

Yes.

### year(?Z1, ?A2)

- year(Pat, 2024)
- year(Kim, 2028)

### md:is(?B2, md:native(`sub(2024, 1)`, \[2024\]))

- md:is(2023, md:native(`sub(2024, 1)`, \[2024\]))

### md:eval(md:native(`sub(2024, 1)`, \[2024\]), ?C2)

- md:eval(md:native(`sub(2024, 1)`, \[2024\]), 2023)

### md:all\_native(\[2024\])

Yes.

### md:number(2023)

Yes.

### md:is(?D2, `add(sub(floor(div(2023, 4)), floor(div(2023, 100))), floor(div(2023, 400)))`)

- md:is(490, `add(sub(floor(div(2023, 4)), floor(div(2023, 100))), floor(div(2023, 400)))`)

### md:eval(`add(sub(floor(div(2023, 4)), floor(div(2023, 100))), floor(div(2023, 400)))`, ?E2)

- md:eval(`add(sub(floor(div(2023, 4)), floor(div(2023, 100))), floor(div(2023, 400)))`, 490)

### md:eval\_args(\[`sub(floor(div(2023, 4)), floor(div(2023, 100)))`, `floor(div(2023, 400))`\], ?F2)

- md:eval\_args(\[`sub(floor(div(2023, 4)), floor(div(2023, 100)))`, `floor(div(2023, 400))`\], \[485, 5\])

### md:eval(`sub(floor(div(2023, 4)), floor(div(2023, 100)))`, ?G2)

- md:eval(`sub(floor(div(2023, 4)), floor(div(2023, 100)))`, 485)

### md:eval\_args(\[`floor(div(2023, 4))`, `floor(div(2023, 100))`\], ?H2)

- md:eval\_args(\[`floor(div(2023, 4))`, `floor(div(2023, 100))`\], \[505, 20\])

### md:eval(`floor(div(2023, 4))`, ?I2)

- md:eval(`floor(div(2023, 4))`, 505)

### md:eval\_args(\[`div(2023, 4)`\], ?J2)

- md:eval\_args(\[`div(2023, 4)`\], \[505.75\])

### md:eval(`div(2023, 4)`, ?K2)

- md:eval(`div(2023, 4)`, 505.75)

### md:eval\_args(\[2023, 4\], ?L2)

- md:eval\_args(\[2023, 4\], \[2023, 4\])

### md:apply(div, \[2023, 4\], ?M2)

- md:apply(div, \[2023, 4\], 505.75)

### md:calculate(div, \[2023, 4\], ?N2)

- md:calculate(div, \[2023, 4\], 505.75)

### md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(4, 0)`, `decimal(O2, P2)`)

- md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(4, 0)`, 505.75)

### md:srl\_decimal\_places(4, 2023, ?Q2)

- md:srl\_decimal\_places(4, 2023, 2)

### md:srl\_decimal\_factors(4, 2, 0, ?R2, ?S2)

- md:srl\_decimal\_factors(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(4, 2, 0, ?T2, ?U2)

- md:srl\_decimal\_factors\_(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(2, 2, 1, ?V2, ?W2)

- md:srl\_decimal\_factors\_(2, 2, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 2, 2, ?X2, ?Y2)

- md:srl\_decimal\_factors\_(1, 2, 2, 1, 2)

### md:srl\_decimal\_factors(1, 5, 0, ?Z2, ?A3)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?B3, ?C3)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2023, 4, 2, 0, ?D3)

- md:srl\_decimal\_precision(1, 2023, 4, 2, 0, 2)

### md:srl\_decimal\_round(50575, 0, 4, ?E3)

- md:srl\_decimal\_round(50575, 0, 4, 50575)

### md:srl\_decimal\_round\_(-4, 50575, ?F3)

- md:srl\_decimal\_round\_(-4, 50575, 50575)

### md:srl\_decimal\_quotient\_sign(2023, 4, 50575, ?G3)

- md:srl\_decimal\_quotient\_sign(2023, 4, 50575, 50575)

### md:srl\_float\_operand(`decimal(2023, 0)`)

No.

### md:shortest(50575, 2, ?H3)

- md:shortest(50575, 2, 505.75)

### md:apply(floor, \[505.75\], ?I3)

- md:apply(floor, \[505.75\], 505)

### md:calculate(floor, \[505.75\], ?J3)

- md:calculate(floor, \[505.75\], 505)

### md:srl\_unary(floor, 505.75, ?K3)

- md:srl\_unary(floor, 505.75, 505)

### md:srl\_float\_operand(505.75)

No.

### md:eval(`floor(div(2023, 100))`, ?L3)

- md:eval(`floor(div(2023, 100))`, 20)

### md:eval\_args(\[`div(2023, 100)`\], ?M3)

- md:eval\_args(\[`div(2023, 100)`\], \[20.23\])

### md:eval(`div(2023, 100)`, ?N3)

- md:eval(`div(2023, 100)`, 20.23)

### md:eval\_args(\[2023, 100\], ?O3)

- md:eval\_args(\[2023, 100\], \[2023, 100\])

### md:apply(div, \[2023, 100\], ?P3)

- md:apply(div, \[2023, 100\], 20.23)

### md:calculate(div, \[2023, 100\], ?Q3)

- md:calculate(div, \[2023, 100\], 20.23)

### md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(100, 0)`, `decimal(R3, S3)`)

- md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(100, 0)`, 20.23)

### md:srl\_decimal\_places(100, 2023, ?T3)

- md:srl\_decimal\_places(100, 2023, 2)

### md:srl\_decimal\_factors(100, 2, 0, ?U3, ?V3)

- md:srl\_decimal\_factors(100, 2, 0, 25, 2)

### md:srl\_decimal\_factors\_(100, 2, 0, ?W3, ?X3)

- md:srl\_decimal\_factors\_(100, 2, 0, 25, 2)

### md:srl\_decimal\_factors\_(50, 2, 1, ?Y3, ?Z3)

- md:srl\_decimal\_factors\_(50, 2, 1, 25, 2)

### md:srl\_decimal\_factors\_(25, 2, 2, ?A4, ?B4)

- md:srl\_decimal\_factors\_(25, 2, 2, 25, 2)

### md:srl\_decimal\_factors(25, 5, 0, ?C4, ?D4)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?E4, ?F4)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?G4, ?H4)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?I4, ?J4)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 2023, 100, 2, 2, ?K4)

- md:srl\_decimal\_precision(1, 2023, 100, 2, 2, 2)

### md:srl\_decimal\_round(2023, 0, 100, ?L4)

- md:srl\_decimal\_round(2023, 0, 100, 2023)

### md:srl\_decimal\_round\_(-100, 2023, ?M4)

- md:srl\_decimal\_round\_(-100, 2023, 2023)

### md:srl\_decimal\_quotient\_sign(2023, 100, 2023, ?N4)

- md:srl\_decimal\_quotient\_sign(2023, 100, 2023, 2023)

### md:shortest(2023, 2, ?O4)

- md:shortest(2023, 2, 20.23)

### md:apply(floor, \[20.23\], ?P4)

- md:apply(floor, \[20.23\], 20)

### md:calculate(floor, \[20.23\], ?Q4)

- md:calculate(floor, \[20.23\], 20)

### md:srl\_unary(floor, 20.23, ?R4)

- md:srl\_unary(floor, 20.23, 20)

### md:srl\_float\_operand(20.23)

No.

### md:apply(sub, \[505, 20\], ?S4)

- md:apply(sub, \[505, 20\], 485)

### md:calculate(sub, \[505, 20\], ?T4)

- md:calculate(sub, \[505, 20\], 485)

### md:shortest(485, 0, ?U4)

- md:shortest(485, 0, 485)

### md:eval(`floor(div(2023, 400))`, ?V4)

- md:eval(`floor(div(2023, 400))`, 5)

### md:eval\_args(\[`div(2023, 400)`\], ?W4)

- md:eval\_args(\[`div(2023, 400)`\], \[5.0575\])

### md:eval(`div(2023, 400)`, ?X4)

- md:eval(`div(2023, 400)`, 5.0575)

### md:eval\_args(\[2023, 400\], ?Y4)

- md:eval\_args(\[2023, 400\], \[2023, 400\])

### md:apply(div, \[2023, 400\], ?Z4)

- md:apply(div, \[2023, 400\], 5.0575)

### md:calculate(div, \[2023, 400\], ?A5)

- md:calculate(div, \[2023, 400\], 5.0575)

### md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(400, 0)`, `decimal(B5, C5)`)

- md:srl\_calculate(div, `decimal(2023, 0)`, `decimal(400, 0)`, 5.0575)

### md:srl\_decimal\_places(400, 2023, ?D5)

- md:srl\_decimal\_places(400, 2023, 4)

### md:srl\_decimal\_factors(400, 2, 0, ?E5, ?F5)

- md:srl\_decimal\_factors(400, 2, 0, 25, 4)

### md:srl\_decimal\_factors\_(400, 2, 0, ?G5, ?H5)

- md:srl\_decimal\_factors\_(400, 2, 0, 25, 4)

### md:srl\_decimal\_factors\_(200, 2, 1, ?I5, ?J5)

- md:srl\_decimal\_factors\_(200, 2, 1, 25, 4)

### md:srl\_decimal\_factors\_(100, 2, 2, ?K5, ?L5)

- md:srl\_decimal\_factors\_(100, 2, 2, 25, 4)

### md:srl\_decimal\_factors\_(50, 2, 3, ?M5, ?N5)

- md:srl\_decimal\_factors\_(50, 2, 3, 25, 4)

### md:srl\_decimal\_factors\_(25, 2, 4, ?O5, ?P5)

- md:srl\_decimal\_factors\_(25, 2, 4, 25, 4)

### md:srl\_decimal\_precision(1, 2023, 400, 4, 2, ?Q5)

- md:srl\_decimal\_precision(1, 2023, 400, 4, 2, 4)

### md:srl\_decimal\_round(50575, 0, 400, ?R5)

- md:srl\_decimal\_round(50575, 0, 400, 50575)

### md:srl\_decimal\_round\_(-400, 50575, ?S5)

- md:srl\_decimal\_round\_(-400, 50575, 50575)

### md:srl\_decimal\_quotient\_sign(2023, 400, 50575, ?T5)

- md:srl\_decimal\_quotient\_sign(2023, 400, 50575, 50575)

### md:shortest(50575, 4, ?U5)

- md:shortest(50575, 4, 5.0575)

### md:apply(floor, \[5.0575\], ?V5)

- md:apply(floor, \[5.0575\], 5)

### md:calculate(floor, \[5.0575\], ?W5)

- md:calculate(floor, \[5.0575\], 5)

### md:srl\_unary(floor, 5.0575, ?X5)

- md:srl\_unary(floor, 5.0575, 5)

### md:srl\_float\_operand(5.0575)

No.

### md:apply(add, \[485, 5\], ?Y5)

- md:apply(add, \[485, 5\], 490)

### md:calculate(add, \[485, 5\], ?Z5)

- md:calculate(add, \[485, 5\], 490)

### md:shortest(490, 0, ?A6)

- md:shortest(490, 0, 490)

### md:is(?B2, md:native(`sub(2028, 1)`, \[2028\]))

- md:is(2027, md:native(`sub(2028, 1)`, \[2028\]))

### md:eval(md:native(`sub(2028, 1)`, \[2028\]), ?B6)

- md:eval(md:native(`sub(2028, 1)`, \[2028\]), 2027)

### md:all\_native(\[2028\])

Yes.

### md:number(2027)

Yes.

### md:is(?D2, `add(sub(floor(div(2027, 4)), floor(div(2027, 100))), floor(div(2027, 400)))`)

- md:is(491, `add(sub(floor(div(2027, 4)), floor(div(2027, 100))), floor(div(2027, 400)))`)

### md:eval(`add(sub(floor(div(2027, 4)), floor(div(2027, 100))), floor(div(2027, 400)))`, ?C6)

- md:eval(`add(sub(floor(div(2027, 4)), floor(div(2027, 100))), floor(div(2027, 400)))`, 491)

### md:eval\_args(\[`sub(floor(div(2027, 4)), floor(div(2027, 100)))`, `floor(div(2027, 400))`\], ?D6)

- md:eval\_args(\[`sub(floor(div(2027, 4)), floor(div(2027, 100)))`, `floor(div(2027, 400))`\], \[486, 5\])

### md:eval(`sub(floor(div(2027, 4)), floor(div(2027, 100)))`, ?E6)

- md:eval(`sub(floor(div(2027, 4)), floor(div(2027, 100)))`, 486)

### md:eval\_args(\[`floor(div(2027, 4))`, `floor(div(2027, 100))`\], ?F6)

- md:eval\_args(\[`floor(div(2027, 4))`, `floor(div(2027, 100))`\], \[506, 20\])

### md:eval(`floor(div(2027, 4))`, ?G6)

- md:eval(`floor(div(2027, 4))`, 506)

### md:eval\_args(\[`div(2027, 4)`\], ?H6)

- md:eval\_args(\[`div(2027, 4)`\], \[506.75\])

### md:eval(`div(2027, 4)`, ?I6)

- md:eval(`div(2027, 4)`, 506.75)

### md:eval\_args(\[2027, 4\], ?J6)

- md:eval\_args(\[2027, 4\], \[2027, 4\])

### md:apply(div, \[2027, 4\], ?K6)

- md:apply(div, \[2027, 4\], 506.75)

### md:calculate(div, \[2027, 4\], ?L6)

- md:calculate(div, \[2027, 4\], 506.75)

### md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(4, 0)`, `decimal(M6, N6)`)

- md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(4, 0)`, 506.75)

### md:srl\_decimal\_places(4, 2027, ?O6)

- md:srl\_decimal\_places(4, 2027, 2)

### md:srl\_decimal\_precision(1, 2027, 4, 2, 0, ?P6)

- md:srl\_decimal\_precision(1, 2027, 4, 2, 0, 2)

### md:srl\_decimal\_round(50675, 0, 4, ?Q6)

- md:srl\_decimal\_round(50675, 0, 4, 50675)

### md:srl\_decimal\_round\_(-4, 50675, ?R6)

- md:srl\_decimal\_round\_(-4, 50675, 50675)

### md:srl\_decimal\_quotient\_sign(2027, 4, 50675, ?S6)

- md:srl\_decimal\_quotient\_sign(2027, 4, 50675, 50675)

### md:srl\_float\_operand(`decimal(2027, 0)`)

No.

### md:shortest(50675, 2, ?T6)

- md:shortest(50675, 2, 506.75)

### md:apply(floor, \[506.75\], ?U6)

- md:apply(floor, \[506.75\], 506)

### md:calculate(floor, \[506.75\], ?V6)

- md:calculate(floor, \[506.75\], 506)

### md:srl\_unary(floor, 506.75, ?W6)

- md:srl\_unary(floor, 506.75, 506)

### md:srl\_float\_operand(506.75)

No.

### md:eval(`floor(div(2027, 100))`, ?X6)

- md:eval(`floor(div(2027, 100))`, 20)

### md:eval\_args(\[`div(2027, 100)`\], ?Y6)

- md:eval\_args(\[`div(2027, 100)`\], \[20.27\])

### md:eval(`div(2027, 100)`, ?Z6)

- md:eval(`div(2027, 100)`, 20.27)

### md:eval\_args(\[2027, 100\], ?A7)

- md:eval\_args(\[2027, 100\], \[2027, 100\])

### md:apply(div, \[2027, 100\], ?B7)

- md:apply(div, \[2027, 100\], 20.27)

### md:calculate(div, \[2027, 100\], ?C7)

- md:calculate(div, \[2027, 100\], 20.27)

### md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(100, 0)`, `decimal(D7, E7)`)

- md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(100, 0)`, 20.27)

### md:srl\_decimal\_places(100, 2027, ?F7)

- md:srl\_decimal\_places(100, 2027, 2)

### md:srl\_decimal\_precision(1, 2027, 100, 2, 2, ?G7)

- md:srl\_decimal\_precision(1, 2027, 100, 2, 2, 2)

### md:srl\_decimal\_round(2027, 0, 100, ?H7)

- md:srl\_decimal\_round(2027, 0, 100, 2027)

### md:srl\_decimal\_round\_(-100, 2027, ?I7)

- md:srl\_decimal\_round\_(-100, 2027, 2027)

### md:srl\_decimal\_quotient\_sign(2027, 100, 2027, ?J7)

- md:srl\_decimal\_quotient\_sign(2027, 100, 2027, 2027)

### md:shortest(2027, 2, ?K7)

- md:shortest(2027, 2, 20.27)

### md:apply(floor, \[20.27\], ?L7)

- md:apply(floor, \[20.27\], 20)

### md:calculate(floor, \[20.27\], ?M7)

- md:calculate(floor, \[20.27\], 20)

### md:srl\_unary(floor, 20.27, ?N7)

- md:srl\_unary(floor, 20.27, 20)

### md:srl\_float\_operand(20.27)

No.

### md:apply(sub, \[506, 20\], ?O7)

- md:apply(sub, \[506, 20\], 486)

### md:calculate(sub, \[506, 20\], ?P7)

- md:calculate(sub, \[506, 20\], 486)

### md:shortest(486, 0, ?Q7)

- md:shortest(486, 0, 486)

### md:eval(`floor(div(2027, 400))`, ?R7)

- md:eval(`floor(div(2027, 400))`, 5)

### md:eval\_args(\[`div(2027, 400)`\], ?S7)

- md:eval\_args(\[`div(2027, 400)`\], \[5.0675\])

### md:eval(`div(2027, 400)`, ?T7)

- md:eval(`div(2027, 400)`, 5.0675)

### md:eval\_args(\[2027, 400\], ?U7)

- md:eval\_args(\[2027, 400\], \[2027, 400\])

### md:apply(div, \[2027, 400\], ?V7)

- md:apply(div, \[2027, 400\], 5.0675)

### md:calculate(div, \[2027, 400\], ?W7)

- md:calculate(div, \[2027, 400\], 5.0675)

### md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(400, 0)`, `decimal(X7, Y7)`)

- md:srl\_calculate(div, `decimal(2027, 0)`, `decimal(400, 0)`, 5.0675)

### md:srl\_decimal\_places(400, 2027, ?Z7)

- md:srl\_decimal\_places(400, 2027, 4)

### md:srl\_decimal\_precision(1, 2027, 400, 4, 2, ?A8)

- md:srl\_decimal\_precision(1, 2027, 400, 4, 2, 4)

### md:srl\_decimal\_round(50675, 0, 400, ?B8)

- md:srl\_decimal\_round(50675, 0, 400, 50675)

### md:srl\_decimal\_round\_(-400, 50675, ?C8)

- md:srl\_decimal\_round\_(-400, 50675, 50675)

### md:srl\_decimal\_quotient\_sign(2027, 400, 50675, ?D8)

- md:srl\_decimal\_quotient\_sign(2027, 400, 50675, 50675)

### md:shortest(50675, 4, ?E8)

- md:shortest(50675, 4, 5.0675)

### md:apply(floor, \[5.0675\], ?F8)

- md:apply(floor, \[5.0675\], 5)

### md:calculate(floor, \[5.0675\], ?G8)

- md:calculate(floor, \[5.0675\], 5)

### md:srl\_unary(floor, 5.0675, ?H8)

- md:srl\_unary(floor, 5.0675, 5)

### md:srl\_float\_operand(5.0675)

No.

### md:apply(add, \[486, 5\], ?I8)

- md:apply(add, \[486, 5\], 491)

### md:calculate(add, \[486, 5\], ?J8)

- md:calculate(add, \[486, 5\], 491)

### md:shortest(491, 0, ?K8)

- md:shortest(491, 0, 491)

### leap(2024)

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(gt, 8, 2)

Yes.

### md:order(8, 2, ?L8)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?M8)

- md:srl\_compare(8, 2, "\>")

### leap(2028)

Yes.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 2)

No.

### md:order(2, 2, ?N8)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?O8)

- md:srl\_compare(2, 2, "=")

### md:compare(eq, md:native(`mod(2024, 4)`, \[2024\]), 0)

Yes.

### md:eval(md:native(`mod(2024, 4)`, \[2024\]), ?P8)

- md:eval(md:native(`mod(2024, 4)`, \[2024\]), 0)

### md:order(0, 0, ?Q8)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?R8)

- md:srl\_compare(0, 0, "=")

### md:compare(ne, md:native(`mod(2024, 100)`, \[2024\]), 0)

Yes.

### md:eval(md:native(`mod(2024, 100)`, \[2024\]), ?S8)

- md:eval(md:native(`mod(2024, 100)`, \[2024\]), 24)

### md:order(24, 0, ?T8)

- md:order(24, 0, "\>")

### md:srl\_compare(24, 0, ?U8)

- md:srl\_compare(24, 0, "\>")

### md:compare(eq, md:native(`mod(2028, 4)`, \[2028\]), 0)

Yes.

### md:eval(md:native(`mod(2028, 4)`, \[2028\]), ?V8)

- md:eval(md:native(`mod(2028, 4)`, \[2028\]), 0)

### md:compare(ne, md:native(`mod(2028, 100)`, \[2028\]), 0)

Yes.

### md:eval(md:native(`mod(2028, 100)`, \[2028\]), ?W8)

- md:eval(md:native(`mod(2028, 100)`, \[2028\]), 28)

### md:order(28, 0, ?X8)

- md:order(28, 0, "\>")

### md:srl\_compare(28, 0, ?Y8)

- md:srl\_compare(28, 0, "\>")

### md:compare(eq, md:native(`mod(2024, 400)`, \[2024\]), 0)

No.

### md:eval(md:native(`mod(2024, 400)`, \[2024\]), ?Z8)

- md:eval(md:native(`mod(2024, 400)`, \[2024\]), 24)

### md:compare(eq, md:native(`mod(2028, 400)`, \[2028\]), 0)

No.

### md:eval(md:native(`mod(2028, 400)`, \[2028\]), ?A9)

- md:eval(md:native(`mod(2028, 400)`, \[2028\]), 28)

### question 2(?B9, ?C9)

- question 2(Pat, 2024-08-21)
- question 2(Kim, 2028-02-29)

### check 1 holds(?D9, ?E9)

- check 1 holds(Pat, 2024-08-21)
- check 1 holds(Kim, 2028-02-29)

### md:ordered(1944-08-21)

Yes.

### md:number(1944-08-21)

No.

### md:compare(ge, md:native(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, \[2024-08-21, 1944-08-21\]), 29219)

Yes.

### md:eval(md:native(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, \[2024-08-21, 1944-08-21\]), ?F9)

- md:eval(md:native(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, \[2024-08-21, 1944-08-21\]), 29220)

### md:all\_native(\[2024-08-21, 1944-08-21\])

No.

### md:eval(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, ?G9)

- md:eval(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, 29220)

### md:eval\_args(\[2024-08-21, 1944-08-21\], ?H9)

- md:eval\_args(\[2024-08-21, 1944-08-21\], \[2024-08-21, 1944-08-21\])

### md:apply(sub, \[2024-08-21, 1944-08-21\], ?I9)

- md:apply(sub, \[2024-08-21, 1944-08-21\], 29220)

### md:calculate(sub, \[2024-08-21, 1944-08-21\], ?J9)

No answers.

### md:dated(sub, 2024-08-21, 1944-08-21, ?K9)

- md:dated(sub, 2024-08-21, 1944-08-21, 29220)

### md:day\_number(2024-08-21, ?L9)

- md:day\_number(2024-08-21, 19956)

### md:day\_number(1944-08-21, ?M9)

- md:day\_number(1944-08-21, -9264)

### md:day\_step(sub, 2024-08-21, 1944-08-21)

Yes.

### md:order(29220, 29219, ?N9)

- md:order(29220, 29219, "\>")

### md:srl\_compare(29220, 29219, ?O9)

- md:srl\_compare(29220, 29219, "\>")

### md:compare(le, md:native(`sub(struct('$date', 2024, 8, 21), struct('$date', 1944, 8, 21))`, \[2024-08-21, 1944-08-21\]), 29220)

Yes.

### md:order(29220, 29220, ?P9)

- md:order(29220, 29220, "=")

### md:srl\_compare(29220, 29220, ?Q9)

- md:srl\_compare(29220, 29220, "=")

### md:ordered(1948-02-29)

Yes.

### md:number(1948-02-29)

No.

### md:compare(ge, md:native(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, \[2028-02-29, 1948-02-29\]), 29219)

Yes.

### md:eval(md:native(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, \[2028-02-29, 1948-02-29\]), ?R9)

- md:eval(md:native(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, \[2028-02-29, 1948-02-29\]), 29220)

### md:all\_native(\[2028-02-29, 1948-02-29\])

No.

### md:eval(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, ?S9)

- md:eval(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, 29220)

### md:eval\_args(\[2028-02-29, 1948-02-29\], ?T9)

- md:eval\_args(\[2028-02-29, 1948-02-29\], \[2028-02-29, 1948-02-29\])

### md:apply(sub, \[2028-02-29, 1948-02-29\], ?U9)

- md:apply(sub, \[2028-02-29, 1948-02-29\], 29220)

### md:calculate(sub, \[2028-02-29, 1948-02-29\], ?V9)

No answers.

### md:dated(sub, 2028-02-29, 1948-02-29, ?W9)

- md:dated(sub, 2028-02-29, 1948-02-29, 29220)

### md:day\_number(2028-02-29, ?X9)

- md:day\_number(2028-02-29, 21243)

### md:day\_number(1948-02-29, ?Y9)

- md:day\_number(1948-02-29, -7977)

### md:day\_step(sub, 2028-02-29, 1948-02-29)

Yes.

### md:compare(le, md:native(`sub(struct('$date', 2028, 2, 29), struct('$date', 1948, 2, 29))`, \[2028-02-29, 1948-02-29\]), 29220)

Yes.

### check 1 fails(?Z9, ?A10)

No answers.

### check 1 holds(Pat, 2024-08-21)

Yes.

### check 1 holds(Kim, 2028-02-29)

Yes.

### birthday(Pat, 2024-08-21)

Yes.

### birthday(Kim, 2028-02-29)

Yes.

### older(Pat, 2024-08-21)

Yes.

### older(Kim, 2028-02-29)

No.
