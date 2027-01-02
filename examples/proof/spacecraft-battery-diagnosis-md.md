# Proof in Logic Markdown

## Answers

### over(?pack, ?what, ?much)

- over(pack1, temperature, 18)
- over(pack1, rise, 2.7)
- over(pack1, imbalance, 0.11)

### heating(?pack, ?watts)

- heating(pack1, 16)

### danger(?pack)

- danger(pack1)

### isolate(?pack)

- isolate(pack1)

## Check results

### isolate(?pack)

- [x] isolate(pack1)

### danger(?pack)

- [x] danger(pack1)

## Steps

### question 1(pack1, temperature, 18)

Clause 15, line 61:

?pack = pack1, ?what = temperature, ?much = 18

- over(pack1, temperature, 18)

### over(pack1, temperature, 18)

Clause 11, line 26:

?pack = pack1, ?what = temperature, ?value = 78, ?most = 60, ?much = 18

- measured(pack1, temperature, 78)
- limit(temperature, 60)
- ?value must be a number or a date
- ?most must be a number or a date
- 78 \> 60
- ?value must be a number
- ?most must be a number
- 18 = 78 - 60

### question 1(pack1, rise, 2.7)

Clause 15, line 61:

?pack = pack1, ?what = rise, ?much = 2.7

- over(pack1, rise, 2.7)

### over(pack1, rise, 2.7)

Clause 11, line 26:

?pack = pack1, ?what = rise, ?value = 4.2, ?most = 1.5, ?much = 2.7

- measured(pack1, rise, 4.2)
- limit(rise, 1.5)
- ?value must be a number or a date
- ?most must be a number or a date
- 4.2 \> 1.5
- ?value must be a number
- ?most must be a number
- 2.7 = 4.2 - 1.5

### question 1(pack1, imbalance, 0.11)

Clause 15, line 61:

?pack = pack1, ?what = imbalance, ?much = 0.11

- over(pack1, imbalance, 0.11)

### over(pack1, imbalance, 0.11)

Clause 11, line 26:

?pack = pack1, ?what = imbalance, ?value = 0.19, ?most = 0.08, ?much = 0.11

- measured(pack1, imbalance, 0.19)
- limit(imbalance, 0.08)
- ?value must be a number or a date
- ?most must be a number or a date
- 0.19 \> 0.08
- ?value must be a number
- ?most must be a number
- 0.11 = 0.19 - 0.08

### question 2(pack1, 16)

Clause 17, line 62:

?pack = pack1, ?watts = 16

- heating(pack1, 16)

### heating(pack1, 16)

Clause 12, line 35:

?pack = pack1, ?amperes = 32, ?ohms = 0.015625, ?watts = 16

- measured(pack1, current, 32)
- measured(pack1, resistance, 0.015625)
- ?amperes must be a number
- ?ohms must be a number
- 16 = 32 ^ 2 \* 0.015625

### question 3(pack1)

Clause 19, line 63:

?pack = pack1

- danger(pack1)

### danger(pack1)

Clause 13, line 41:

?pack = pack1, ?a = 18, ?b = 2.7, ?c = 0.11, ?watts = 16, ?capacity = 12

- over(pack1, temperature, 18)
- over(pack1, rise, 2.7)
- over(pack1, imbalance, 0.11)
- heating(pack1, 16)
- cooling(pack1, 12)
- ?watts must be a number or a date
- ?capacity must be a number or a date
- 16 \> 12

### question 4(pack1)

Clause 21, line 64:

?pack = pack1

- isolate(pack1)

### isolate(pack1)

Clause 14, line 52:

?pack = pack1, ?temperature = 76, ?most = 60

- danger(pack1)
- backup(pack1, 76)
- limit(temperature, 60)
- ?temperature must be a number or a date
- ?most must be a number or a date
- 76 \> 60

### check 1 holds(pack1)

Clause 23, line 70:

?pack = pack1, ?first = 78, ?second = 76, ?watts = 16

- isolate(pack1)
- measured(pack1, temperature, 78)
- backup(pack1, 76)
- heating(pack1, 16)
- ?first must be a number
- ?second must be a number
- min(78, 76) \> 60
- ?watts must be a number or a date
- 16 \> 12

### check 2 holds(pack1)

Clause 27, line 80:

?pack = pack1, ?capacity = 12, ?what = ?A, ?much = ?B, `List0` = \[\[imbalance, 0.11\], \[rise, 2.7\], \[temperature, 18\]\], `Total0` = 3

- danger(pack1)
- cooling(pack1, 12)
- every \[?A, ?B\] for over(pack1, ?A, ?B): \[\[imbalance, 0.11\], \[rise, 2.7\], \[temperature, 18\]\]
- 3 = count(\[\[imbalance, 0.11\], \[rise, 2.7\], \[temperature, 18\]\])
- 3 = 3

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(pack1, temperature, 18)
- question 1(pack1, rise, 2.7)
- question 1(pack1, imbalance, 0.11)

### over(?C, ?D, ?E)

- over(pack1, temperature, 18)
- over(pack1, rise, 2.7)
- over(pack1, imbalance, 0.11)

### question 2(?C, ?D)

- question 2(pack1, 16)

### heating(?C, ?D)

- heating(pack1, 16)

### question 3(?C)

- question 3(pack1)

### danger(?C)

- danger(pack1)

### question 4(?C)

- question 4(pack1)

### isolate(?C)

- isolate(pack1)

### check 1 holds(?C)

- check 1 holds(pack1)

### check 1 fails(?C)

No answers.

### check 2 holds(?C)

- check 2 holds(pack1)

### check 2 fails(?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(pack1, temperature, 18)
- question 1(pack1, rise, 2.7)
- question 1(pack1, imbalance, 0.11)

### over(?D, ?E, ?F)

- over(pack1, temperature, 18)
- over(pack1, rise, 2.7)
- over(pack1, imbalance, 0.11)

### md:ordered(78)

Yes.

### md:number(78)

Yes.

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(gt, 78, 60)

Yes.

### md:order(78, 60, ?G)

- md:order(78, 60, "\>")

### md:srl\_compare(78, 60, ?H)

- md:srl\_compare(78, 60, "\>")

### md:is(?I, md:native(`sub(78, 60)`, \[78, 60\]))

- md:is(18, md:native(`sub(78, 60)`, \[78, 60\]))

### md:eval(md:native(`sub(78, 60)`, \[78, 60\]), ?J)

- md:eval(md:native(`sub(78, 60)`, \[78, 60\]), 18)

### md:all\_native(\[78, 60\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:ordered(4.2)

Yes.

### md:number(4.2)

Yes.

### md:ordered(1.5)

Yes.

### md:number(1.5)

Yes.

### md:compare(gt, 4.2, 1.5)

Yes.

### md:order(4.2, 1.5, ?K)

- md:order(4.2, 1.5, "\>")

### md:srl\_compare(42, 15, ?L)

- md:srl\_compare(42, 15, "\>")

### md:is(?I, md:native(`sub(decimal(42, 1), decimal(15, 1))`, \[4.2, 1.5\]))

- md:is(2.7, md:native(`sub(decimal(42, 1), decimal(15, 1))`, \[4.2, 1.5\]))

### md:eval(md:native(`sub(decimal(42, 1), decimal(15, 1))`, \[4.2, 1.5\]), ?M)

- md:eval(md:native(`sub(decimal(42, 1), decimal(15, 1))`, \[4.2, 1.5\]), 2.7)

### md:all\_native(\[4.2, 1.5\])

No.

### md:eval(`sub(decimal(42, 1), decimal(15, 1))`, ?N)

- md:eval(`sub(decimal(42, 1), decimal(15, 1))`, 2.7)

### md:eval\_args(\[4.2, 1.5\], ?O)

- md:eval\_args(\[4.2, 1.5\], \[4.2, 1.5\])

### md:apply(sub, \[4.2, 1.5\], ?P)

- md:apply(sub, \[4.2, 1.5\], 2.7)

### md:calculate(sub, \[4.2, 1.5\], ?Q)

- md:calculate(sub, \[4.2, 1.5\], 2.7)

### md:shortest(27, 1, ?R)

- md:shortest(27, 1, 2.7)

### md:ordered(0.19)

Yes.

### md:number(0.19)

Yes.

### md:ordered(0.08)

Yes.

### md:number(0.08)

Yes.

### md:compare(gt, 0.19, 0.08)

Yes.

### md:order(0.19, 0.08, ?S)

- md:order(0.19, 0.08, "\>")

### md:srl\_compare(19, 8, ?T)

- md:srl\_compare(19, 8, "\>")

### md:is(?I, md:native(`sub(decimal(19, 2), decimal(8, 2))`, \[0.19, 0.08\]))

- md:is(0.11, md:native(`sub(decimal(19, 2), decimal(8, 2))`, \[0.19, 0.08\]))

### md:eval(md:native(`sub(decimal(19, 2), decimal(8, 2))`, \[0.19, 0.08\]), ?U)

- md:eval(md:native(`sub(decimal(19, 2), decimal(8, 2))`, \[0.19, 0.08\]), 0.11)

### md:all\_native(\[0.19, 0.08\])

No.

### md:eval(`sub(decimal(19, 2), decimal(8, 2))`, ?V)

- md:eval(`sub(decimal(19, 2), decimal(8, 2))`, 0.11)

### md:eval\_args(\[0.19, 0.08\], ?W)

- md:eval\_args(\[0.19, 0.08\], \[0.19, 0.08\])

### md:apply(sub, \[0.19, 0.08\], ?X)

- md:apply(sub, \[0.19, 0.08\], 0.11)

### md:calculate(sub, \[0.19, 0.08\], ?Y)

- md:calculate(sub, \[0.19, 0.08\], 0.11)

### md:shortest(11, 2, ?Z)

- md:shortest(11, 2, 0.11)

### question 2(?A1, ?B1)

- question 2(pack1, 16)

### heating(?C1, ?D1)

- heating(pack1, 16)

### md:number(32)

Yes.

### md:number(0.015625)

Yes.

### md:is(?E1, md:native(`mul(pow(32, 2), decimal(15625, 6))`, \[32, 0.015625\]))

- md:is(16, md:native(`mul(pow(32, 2), decimal(15625, 6))`, \[32, 0.015625\]))

### md:eval(md:native(`mul(pow(32, 2), decimal(15625, 6))`, \[32, 0.015625\]), ?F1)

- md:eval(md:native(`mul(pow(32, 2), decimal(15625, 6))`, \[32, 0.015625\]), 16)

### md:all\_native(\[32, 0.015625\])

No.

### md:eval(`mul(pow(32, 2), decimal(15625, 6))`, ?G1)

- md:eval(`mul(pow(32, 2), decimal(15625, 6))`, 16)

### md:eval\_args(\[`pow(32, 2)`, 0.015625\], ?H1)

- md:eval\_args(\[`pow(32, 2)`, 0.015625\], \[1024, 0.015625\])

### md:eval(`pow(32, 2)`, ?I1)

- md:eval(`pow(32, 2)`, 1024)

### md:eval\_args(\[32, 2\], ?J1)

- md:eval\_args(\[32, 2\], \[32, 2\])

### md:apply(pow, \[32, 2\], ?K1)

- md:apply(pow, \[32, 2\], 1024)

### md:calculate(pow, \[32, 2\], ?L1)

- md:calculate(pow, \[32, 2\], 1024)

### md:shortest(1024, 0, ?M1)

- md:shortest(1024, 0, 1024)

### md:apply(mul, \[1024, 0.015625\], ?N1)

- md:apply(mul, \[1024, 0.015625\], 16)

### md:calculate(mul, \[1024, 0.015625\], ?O1)

- md:calculate(mul, \[1024, 0.015625\], 16)

### md:shortest(16000000, 6, ?P1)

- md:shortest(16000000, 6, 16)

### md:shortest(1600000, 5, ?Q1)

- md:shortest(1600000, 5, 16)

### md:shortest(160000, 4, ?R1)

- md:shortest(160000, 4, 16)

### md:shortest(16000, 3, ?S1)

- md:shortest(16000, 3, 16)

### md:shortest(1600, 2, ?T1)

- md:shortest(1600, 2, 16)

### md:shortest(160, 1, ?U1)

- md:shortest(160, 1, 16)

### md:shortest(16, 0, ?V1)

- md:shortest(16, 0, 16)

### question 3(?W1)

- question 3(pack1)

### danger(?X1)

- danger(pack1)

### over(?Y1, temperature, ?Z1)

- over(pack1, temperature, 18)

### over(pack1, rise, ?A2)

- over(pack1, rise, 2.7)

### over(pack1, imbalance, ?B2)

- over(pack1, imbalance, 0.11)

### heating(pack1, ?C2)

- heating(pack1, 16)

### md:ordered(16)

Yes.

### md:number(16)

Yes.

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:compare(gt, 16, 12)

Yes.

### md:order(16, 12, ?D2)

- md:order(16, 12, "\>")

### md:srl\_compare(16, 12, ?E2)

- md:srl\_compare(16, 12, "\>")

### question 4(?F2)

- question 4(pack1)

### isolate(?G2)

- isolate(pack1)

### md:ordered(76)

Yes.

### md:number(76)

Yes.

### md:compare(gt, 76, 60)

Yes.

### md:order(76, 60, ?H2)

- md:order(76, 60, "\>")

### md:srl\_compare(76, 60, ?I2)

- md:srl\_compare(76, 60, "\>")

### check 1 holds(?J2)

- check 1 holds(pack1)

### md:compare(gt, `min(78, 76)`, 60)

Yes.

### md:eval(`min(78, 76)`, ?K2)

- md:eval(`min(78, 76)`, 76)

### md:eval\_args(\[78, 76\], ?L2)

- md:eval\_args(\[78, 76\], \[78, 76\])

### md:apply(min, \[78, 76\], ?M2)

- md:apply(min, \[78, 76\], 76)

### md:calculate(min, \[78, 76\], ?N2)

- md:calculate(min, \[78, 76\], 76)

### md:order(78, 76, ?O2)

- md:order(78, 76, "\>")

### md:srl\_compare(78, 76, ?P2)

- md:srl\_compare(78, 76, "\>")

### check 1 fails(?Q2)

No answers.

### check 1 holds(pack1)

Yes.

### check 2 holds(?R2)

- check 2 holds(pack1)

### over(pack1, ?S2, ?T2)

- over(pack1, temperature, 18)
- over(pack1, rise, 2.7)
- over(pack1, imbalance, 0.11)

### md:count(\[\[imbalance, 0.11\], \[rise, 2.7\], \[temperature, 18\]\], ?U2)

- md:count(\[\[imbalance, 0.11\], \[rise, 2.7\], \[temperature, 18\]\], 3)

### md:compare(eq, 3, 3)

Yes.

### md:order(3, 3, ?V2)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?W2)

- md:srl\_compare(3, 3, "=")

### check 2 fails(?X2)

No answers.

### check 2 holds(pack1)

Yes.

### over(pack1, temperature, 18)

Yes.

### heating(pack1, 16)

Yes.

### danger(pack1)

Yes.

### isolate(pack1)

Yes.
