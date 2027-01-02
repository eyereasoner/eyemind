# Proof in Logic Markdown

## Answers

### level(good, ?step, ?alpha, ?beta, ?gamma)

- level(good, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### level(leaking, ?step, ?alpha, ?beta, ?gamma)

- level(leaking, 0, 0.6, 0.3, 0.1)

### refused(?plan, ?tank)

- refused(leaking, beta)

## Check results

### level(?plan, ?step, ?a, ?b, ?c)

- [x] level(good, 0, 0.6, 0.3, 0.1)
- [x] level(leaking, 0, 0.6, 0.3, 0.1)
- [x] level(good, 1, 0.535, 0.325, 0.14)
- [x] level(good, 2, 0.4955, 0.34275, 0.16175)
- [x] level(good, 3, 0.4711125, 0.3546875, 0.1742)

### refused(?plan, ?tank)

- [x] refused(leaking, beta)

## Steps

### question 1(0, 0.6, 0.3, 0.1)

Clause 14, line 59:

?step = 0, ?alpha = 0.6, ?beta = 0.3, ?gamma = 0.1

- level(good, 0, 0.6, 0.3, 0.1)

### level(good, 0, 0.6, 0.3, 0.1)

Clause 11, line 35:

?plan = good, ?a = 0.6, ?b = 0.3, ?c = 0.1

- start(good, 0.6, 0.3, 0.1)

### question 1(1, 0.535, 0.325, 0.14)

Clause 14, line 59:

?step = 1, ?alpha = 0.535, ?beta = 0.325, ?gamma = 0.14

- level(good, 1, 0.535, 0.325, 0.14)

### level(good, 1, 0.535, 0.325, 0.14)

Clause 12, line 39:

?plan = good, ?n = 0, ?u = 0.6, ?v = 0.3, ?w = 0.1, ?a = 0.8, ?b = 0.15, ?c = 0.05, ?d = 0.1, ?e = 0.7, ?f = 0.2, ?g = 0.25, ?h = 0.25, ?i = 0.5, ?most = 3, ?next = 1, ?x = 0.535, ?y = 0.325, ?z = 0.14

- level(good, 0, 0.6, 0.3, 0.1)
- valid(good, alpha, 0.8, 0.15, 0.05)
- valid(good, beta, 0.1, 0.7, 0.2)
- valid(good, gamma, 0.25, 0.25, 0.5)
- steps(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?u must be a number
- ?a must be a number
- ?v must be a number
- ?d must be a number
- ?w must be a number
- ?g must be a number
- 0.535 = 0.6 \* 0.8 + 0.3 \* 0.1 + 0.1 \* 0.25
- ?b must be a number
- ?e must be a number
- ?h must be a number
- 0.325 = 0.6 \* 0.15 + 0.3 \* 0.7 + 0.1 \* 0.25
- ?c must be a number
- ?f must be a number
- ?i must be a number
- 0.14 = 0.6 \* 0.05 + 0.3 \* 0.2 + 0.1 \* 0.5

### valid(good, alpha, 0.8, 0.15, 0.05)

Clause 10, line 29:

?plan = good, ?tank = alpha, ?a = 0.8, ?b = 0.15, ?c = 0.05

- row(good, alpha, 0.8, 0.15, 0.05)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0.8, min(0.15, 0.05)) \>= 0
- 0.8 + 0.15 + 0.05 = 1

### valid(good, beta, 0.1, 0.7, 0.2)

Clause 10, line 29:

?plan = good, ?tank = beta, ?a = 0.1, ?b = 0.7, ?c = 0.2

- row(good, beta, 0.1, 0.7, 0.2)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0.1, min(0.7, 0.2)) \>= 0
- 0.1 + 0.7 + 0.2 = 1

### valid(good, gamma, 0.25, 0.25, 0.5)

Clause 10, line 29:

?plan = good, ?tank = gamma, ?a = 0.25, ?b = 0.25, ?c = 0.5

- row(good, gamma, 0.25, 0.25, 0.5)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0.25, min(0.25, 0.5)) \>= 0
- 0.25 + 0.25 + 0.5 = 1

### question 1(2, 0.4955, 0.34275, 0.16175)

Clause 14, line 59:

?step = 2, ?alpha = 0.4955, ?beta = 0.34275, ?gamma = 0.16175

- level(good, 2, 0.4955, 0.34275, 0.16175)

### level(good, 2, 0.4955, 0.34275, 0.16175)

Clause 12, line 39:

?plan = good, ?n = 1, ?u = 0.535, ?v = 0.325, ?w = 0.14, ?a = 0.8, ?b = 0.15, ?c = 0.05, ?d = 0.1, ?e = 0.7, ?f = 0.2, ?g = 0.25, ?h = 0.25, ?i = 0.5, ?most = 3, ?next = 2, ?x = 0.4955, ?y = 0.34275, ?z = 0.16175

- level(good, 1, 0.535, 0.325, 0.14)
- valid(good, alpha, 0.8, 0.15, 0.05)
- valid(good, beta, 0.1, 0.7, 0.2)
- valid(good, gamma, 0.25, 0.25, 0.5)
- steps(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?u must be a number
- ?a must be a number
- ?v must be a number
- ?d must be a number
- ?w must be a number
- ?g must be a number
- 0.4955 = 0.535 \* 0.8 + 0.325 \* 0.1 + 0.14 \* 0.25
- ?b must be a number
- ?e must be a number
- ?h must be a number
- 0.34275 = 0.535 \* 0.15 + 0.325 \* 0.7 + 0.14 \* 0.25
- ?c must be a number
- ?f must be a number
- ?i must be a number
- 0.16175 = 0.535 \* 0.05 + 0.325 \* 0.2 + 0.14 \* 0.5

### question 1(3, 0.4711125, 0.3546875, 0.1742)

Clause 14, line 59:

?step = 3, ?alpha = 0.4711125, ?beta = 0.3546875, ?gamma = 0.1742

- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### level(good, 3, 0.4711125, 0.3546875, 0.1742)

Clause 12, line 39:

?plan = good, ?n = 2, ?u = 0.4955, ?v = 0.34275, ?w = 0.16175, ?a = 0.8, ?b = 0.15, ?c = 0.05, ?d = 0.1, ?e = 0.7, ?f = 0.2, ?g = 0.25, ?h = 0.25, ?i = 0.5, ?most = 3, ?next = 3, ?x = 0.4711125, ?y = 0.3546875, ?z = 0.1742

- level(good, 2, 0.4955, 0.34275, 0.16175)
- valid(good, alpha, 0.8, 0.15, 0.05)
- valid(good, beta, 0.1, 0.7, 0.2)
- valid(good, gamma, 0.25, 0.25, 0.5)
- steps(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?u must be a number
- ?a must be a number
- ?v must be a number
- ?d must be a number
- ?w must be a number
- ?g must be a number
- 0.4711125 = 0.4955 \* 0.8 + 0.34275 \* 0.1 + 0.16175 \* 0.25
- ?b must be a number
- ?e must be a number
- ?h must be a number
- 0.3546875 = 0.4955 \* 0.15 + 0.34275 \* 0.7 + 0.16175 \* 0.25
- ?c must be a number
- ?f must be a number
- ?i must be a number
- 0.1742 = 0.4955 \* 0.05 + 0.34275 \* 0.2 + 0.16175 \* 0.5

### level(leaking, 0, 0.6, 0.3, 0.1)

Clause 11, line 35:

?plan = leaking, ?a = 0.6, ?b = 0.3, ?c = 0.1

- start(leaking, 0.6, 0.3, 0.1)

### valid(leaking, alpha, 0.8, 0.15, 0.05)

Clause 10, line 29:

?plan = leaking, ?tank = alpha, ?a = 0.8, ?b = 0.15, ?c = 0.05

- row(leaking, alpha, 0.8, 0.15, 0.05)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0.8, min(0.15, 0.05)) \>= 0
- 0.8 + 0.15 + 0.05 = 1

### valid(leaking, gamma, 0.25, 0.25, 0.5)

Clause 10, line 29:

?plan = leaking, ?tank = gamma, ?a = 0.25, ?b = 0.25, ?c = 0.5

- row(leaking, gamma, 0.25, 0.25, 0.5)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0.25, min(0.25, 0.5)) \>= 0
- 0.25 + 0.25 + 0.5 = 1

### question 2(0, 0.6, 0.3, 0.1)

Clause 16, line 60:

?step = 0, ?alpha = 0.6, ?beta = 0.3, ?gamma = 0.1

- level(leaking, 0, 0.6, 0.3, 0.1)

### question 3(leaking, beta)

Clause 18, line 61:

?plan = leaking, ?tank = beta

- refused(leaking, beta)

### refused(leaking, beta)

Clause 13, line 52:

?plan = leaking, ?tank = beta, ?a = 0.1, ?b = 0.7, ?c = 0.19

- row(leaking, beta, 0.1, 0.7, 0.19)
- not valid(leaking, beta, 0.1, 0.7, 0.19)

### check 1 holds(good, 0, 0.6, 0.3, 0.1)

Clause 20, line 67:

?plan = good, ?step = 0, ?a = 0.6, ?b = 0.3, ?c = 0.1

- level(good, 0, 0.6, 0.3, 0.1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.6 + 0.3 + 0.1 = 1
- min(0.6, min(0.3, 0.1)) \> 0

### check 1 holds(leaking, 0, 0.6, 0.3, 0.1)

Clause 20, line 67:

?plan = leaking, ?step = 0, ?a = 0.6, ?b = 0.3, ?c = 0.1

- level(leaking, 0, 0.6, 0.3, 0.1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.6 + 0.3 + 0.1 = 1
- min(0.6, min(0.3, 0.1)) \> 0

### check 1 holds(good, 1, 0.535, 0.325, 0.14)

Clause 20, line 67:

?plan = good, ?step = 1, ?a = 0.535, ?b = 0.325, ?c = 0.14

- level(good, 1, 0.535, 0.325, 0.14)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.535 + 0.325 + 0.14 = 1
- min(0.535, min(0.325, 0.14)) \> 0

### check 1 holds(good, 2, 0.4955, 0.34275, 0.16175)

Clause 20, line 67:

?plan = good, ?step = 2, ?a = 0.4955, ?b = 0.34275, ?c = 0.16175

- level(good, 2, 0.4955, 0.34275, 0.16175)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.4955 + 0.34275 + 0.16175 = 1
- min(0.4955, min(0.34275, 0.16175)) \> 0

### check 1 holds(good, 3, 0.4711125, 0.3546875, 0.1742)

Clause 20, line 67:

?plan = good, ?step = 3, ?a = 0.4711125, ?b = 0.3546875, ?c = 0.1742

- level(good, 3, 0.4711125, 0.3546875, 0.1742)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.4711125 + 0.3546875 + 0.1742 = 1
- min(0.4711125, min(0.3546875, 0.1742)) \> 0

### check 2 holds(leaking, beta)

Clause 24, line 72:

?plan = leaking, ?tank = beta, ?a = 0.1, ?b = 0.7, ?c = 0.19

- refused(leaking, beta)
- row(leaking, beta, 0.1, 0.7, 0.19)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0.1 + 0.7 + 0.19 \!= 1

## Derived facts

### question 1(?A, ?B, ?C, ?D)

- question 1(0, 0.6, 0.3, 0.1)
- question 1(1, 0.535, 0.325, 0.14)
- question 1(2, 0.4955, 0.34275, 0.16175)
- question 1(3, 0.4711125, 0.3546875, 0.1742)

### level(?A, ?B, ?C, ?D, ?E)

- level(good, 0, 0.6, 0.3, 0.1)
- level(leaking, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### valid(?A, ?B, ?C, ?D, ?E)

- valid(good, alpha, 0.8, 0.15, 0.05)
- valid(good, beta, 0.1, 0.7, 0.2)
- valid(good, gamma, 0.25, 0.25, 0.5)
- valid(leaking, alpha, 0.8, 0.15, 0.05)
- valid(leaking, gamma, 0.25, 0.25, 0.5)

### question 2(?A, ?B, ?C, ?D)

- question 2(0, 0.6, 0.3, 0.1)

### question 3(?A, ?B)

- question 3(leaking, beta)

### refused(?A, ?B)

- refused(leaking, beta)

### check 1 holds(?A, ?B, ?C, ?D, ?E)

- check 1 holds(good, 0, 0.6, 0.3, 0.1)
- check 1 holds(leaking, 0, 0.6, 0.3, 0.1)
- check 1 holds(good, 1, 0.535, 0.325, 0.14)
- check 1 holds(good, 2, 0.4955, 0.34275, 0.16175)
- check 1 holds(good, 3, 0.4711125, 0.3546875, 0.1742)

### check 1 fails(?A, ?B, ?C, ?D, ?E)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(leaking, beta)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(0, 0.6, 0.3, 0.1)
- question 1(1, 0.535, 0.325, 0.14)
- question 1(2, 0.4955, 0.34275, 0.16175)
- question 1(3, 0.4711125, 0.3546875, 0.1742)

### level(good, ?E, ?F, ?G, ?H)

- level(good, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### level(?I, ?J, ?K, ?L, ?M)

- level(good, 0, 0.6, 0.3, 0.1)
- level(leaking, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### valid(good, alpha, ?N, ?O, ?P)

- valid(good, alpha, 0.8, 0.15, 0.05)

### valid(good, beta, ?Q, ?R, ?S)

- valid(good, beta, 0.1, 0.7, 0.2)

### valid(good, gamma, ?T, ?U, ?V)

- valid(good, gamma, 0.25, 0.25, 0.5)

### md:number(0)

Yes.

### md:is(?W, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?X)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(le, 1, 3)

Yes.

### md:order(1, 3, ?Y)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?Z)

- md:srl\_compare(1, 3, "\<")

### md:number(0.6)

Yes.

### md:number(0.8)

Yes.

### md:number(0.3)

Yes.

### md:number(0.1)

Yes.

### md:number(0.25)

Yes.

### md:is(?A1, md:native(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.8, 0.3, 0.1, 0.1, 0.25\]))

- md:is(0.535, md:native(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.8, 0.3, 0.1, 0.1, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.8, 0.3, 0.1, 0.1, 0.25\]), ?B1)

- md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.8, 0.3, 0.1, 0.1, 0.25\]), 0.535)

### md:all\_native(\[0.6, 0.8, 0.3, 0.1, 0.1, 0.25\])

No.

### md:eval(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, ?C1)

- md:eval(`add(add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1))), mul(decimal(1, 1), decimal(25, 2)))`, 0.535)

### md:eval\_args(\[`add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1)))`, `mul(decimal(1, 1), decimal(25, 2))`\], ?D1)

- md:eval\_args(\[`add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1)))`, `mul(decimal(1, 1), decimal(25, 2))`\], \[0.51, 0.025\])

### md:eval(`add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1)))`, ?E1)

- md:eval(`add(mul(decimal(6, 1), decimal(8, 1)), mul(decimal(3, 1), decimal(1, 1)))`, 0.51)

### md:eval\_args(\[`mul(decimal(6, 1), decimal(8, 1))`, `mul(decimal(3, 1), decimal(1, 1))`\], ?F1)

- md:eval\_args(\[`mul(decimal(6, 1), decimal(8, 1))`, `mul(decimal(3, 1), decimal(1, 1))`\], \[0.48, 0.03\])

### md:eval(`mul(decimal(6, 1), decimal(8, 1))`, ?G1)

- md:eval(`mul(decimal(6, 1), decimal(8, 1))`, 0.48)

### md:eval\_args(\[0.6, 0.8\], ?H1)

- md:eval\_args(\[0.6, 0.8\], \[0.6, 0.8\])

### md:apply(mul, \[0.6, 0.8\], ?I1)

- md:apply(mul, \[0.6, 0.8\], 0.48)

### md:calculate(mul, \[0.6, 0.8\], ?J1)

- md:calculate(mul, \[0.6, 0.8\], 0.48)

### md:shortest(48, 2, ?K1)

- md:shortest(48, 2, 0.48)

### md:eval(`mul(decimal(3, 1), decimal(1, 1))`, ?L1)

- md:eval(`mul(decimal(3, 1), decimal(1, 1))`, 0.03)

### md:eval\_args(\[0.3, 0.1\], ?M1)

- md:eval\_args(\[0.3, 0.1\], \[0.3, 0.1\])

### md:apply(mul, \[0.3, 0.1\], ?N1)

- md:apply(mul, \[0.3, 0.1\], 0.03)

### md:calculate(mul, \[0.3, 0.1\], ?O1)

- md:calculate(mul, \[0.3, 0.1\], 0.03)

### md:shortest(3, 2, ?P1)

- md:shortest(3, 2, 0.03)

### md:apply(add, \[0.48, 0.03\], ?Q1)

- md:apply(add, \[0.48, 0.03\], 0.51)

### md:calculate(add, \[0.48, 0.03\], ?R1)

- md:calculate(add, \[0.48, 0.03\], 0.51)

### md:shortest(51, 2, ?S1)

- md:shortest(51, 2, 0.51)

### md:eval(`mul(decimal(1, 1), decimal(25, 2))`, ?T1)

- md:eval(`mul(decimal(1, 1), decimal(25, 2))`, 0.025)

### md:eval\_args(\[0.1, 0.25\], ?U1)

- md:eval\_args(\[0.1, 0.25\], \[0.1, 0.25\])

### md:apply(mul, \[0.1, 0.25\], ?V1)

- md:apply(mul, \[0.1, 0.25\], 0.025)

### md:calculate(mul, \[0.1, 0.25\], ?W1)

- md:calculate(mul, \[0.1, 0.25\], 0.025)

### md:shortest(25, 3, ?X1)

- md:shortest(25, 3, 0.025)

### md:apply(add, \[0.51, 0.025\], ?Y1)

- md:apply(add, \[0.51, 0.025\], 0.535)

### md:calculate(add, \[0.51, 0.025\], ?Z1)

- md:calculate(add, \[0.51, 0.025\], 0.535)

### md:shortest(535, 3, ?A2)

- md:shortest(535, 3, 0.535)

### md:number(0.15)

Yes.

### md:number(0.7)

Yes.

### md:is(?B2, md:native(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.15, 0.3, 0.7, 0.1, 0.25\]))

- md:is(0.325, md:native(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.15, 0.3, 0.7, 0.1, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.15, 0.3, 0.7, 0.1, 0.25\]), ?C2)

- md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, \[0.6, 0.15, 0.3, 0.7, 0.1, 0.25\]), 0.325)

### md:all\_native(\[0.6, 0.15, 0.3, 0.7, 0.1, 0.25\])

No.

### md:eval(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, ?D2)

- md:eval(`add(add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1))), mul(decimal(1, 1), decimal(25, 2)))`, 0.325)

### md:eval\_args(\[`add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1)))`, `mul(decimal(1, 1), decimal(25, 2))`\], ?E2)

- md:eval\_args(\[`add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1)))`, `mul(decimal(1, 1), decimal(25, 2))`\], \[0.3, 0.025\])

### md:eval(`add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1)))`, ?F2)

- md:eval(`add(mul(decimal(6, 1), decimal(15, 2)), mul(decimal(3, 1), decimal(7, 1)))`, 0.3)

### md:eval\_args(\[`mul(decimal(6, 1), decimal(15, 2))`, `mul(decimal(3, 1), decimal(7, 1))`\], ?G2)

- md:eval\_args(\[`mul(decimal(6, 1), decimal(15, 2))`, `mul(decimal(3, 1), decimal(7, 1))`\], \[0.09, 0.21\])

### md:eval(`mul(decimal(6, 1), decimal(15, 2))`, ?H2)

- md:eval(`mul(decimal(6, 1), decimal(15, 2))`, 0.09)

### md:eval\_args(\[0.6, 0.15\], ?I2)

- md:eval\_args(\[0.6, 0.15\], \[0.6, 0.15\])

### md:apply(mul, \[0.6, 0.15\], ?J2)

- md:apply(mul, \[0.6, 0.15\], 0.09)

### md:calculate(mul, \[0.6, 0.15\], ?K2)

- md:calculate(mul, \[0.6, 0.15\], 0.09)

### md:shortest(90, 3, ?L2)

- md:shortest(90, 3, 0.09)

### md:shortest(9, 2, ?M2)

- md:shortest(9, 2, 0.09)

### md:eval(`mul(decimal(3, 1), decimal(7, 1))`, ?N2)

- md:eval(`mul(decimal(3, 1), decimal(7, 1))`, 0.21)

### md:eval\_args(\[0.3, 0.7\], ?O2)

- md:eval\_args(\[0.3, 0.7\], \[0.3, 0.7\])

### md:apply(mul, \[0.3, 0.7\], ?P2)

- md:apply(mul, \[0.3, 0.7\], 0.21)

### md:calculate(mul, \[0.3, 0.7\], ?Q2)

- md:calculate(mul, \[0.3, 0.7\], 0.21)

### md:shortest(21, 2, ?R2)

- md:shortest(21, 2, 0.21)

### md:apply(add, \[0.09, 0.21\], ?S2)

- md:apply(add, \[0.09, 0.21\], 0.3)

### md:calculate(add, \[0.09, 0.21\], ?T2)

- md:calculate(add, \[0.09, 0.21\], 0.3)

### md:shortest(30, 2, ?U2)

- md:shortest(30, 2, 0.3)

### md:shortest(3, 1, ?V2)

- md:shortest(3, 1, 0.3)

### md:apply(add, \[0.3, 0.025\], ?W2)

- md:apply(add, \[0.3, 0.025\], 0.325)

### md:calculate(add, \[0.3, 0.025\], ?X2)

- md:calculate(add, \[0.3, 0.025\], 0.325)

### md:shortest(325, 3, ?Y2)

- md:shortest(325, 3, 0.325)

### md:number(0.05)

Yes.

### md:number(0.2)

Yes.

### md:number(0.5)

Yes.

### md:is(?Z2, md:native(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, \[0.6, 0.05, 0.3, 0.2, 0.1, 0.5\]))

- md:is(0.14, md:native(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, \[0.6, 0.05, 0.3, 0.2, 0.1, 0.5\]))

### md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, \[0.6, 0.05, 0.3, 0.2, 0.1, 0.5\]), ?A3)

- md:eval(md:native(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, \[0.6, 0.05, 0.3, 0.2, 0.1, 0.5\]), 0.14)

### md:all\_native(\[0.6, 0.05, 0.3, 0.2, 0.1, 0.5\])

No.

### md:eval(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, ?B3)

- md:eval(`add(add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1))), mul(decimal(1, 1), decimal(5, 1)))`, 0.14)

### md:eval\_args(\[`add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1)))`, `mul(decimal(1, 1), decimal(5, 1))`\], ?C3)

- md:eval\_args(\[`add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1)))`, `mul(decimal(1, 1), decimal(5, 1))`\], \[0.09, 0.05\])

### md:eval(`add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1)))`, ?D3)

- md:eval(`add(mul(decimal(6, 1), decimal(5, 2)), mul(decimal(3, 1), decimal(2, 1)))`, 0.09)

### md:eval\_args(\[`mul(decimal(6, 1), decimal(5, 2))`, `mul(decimal(3, 1), decimal(2, 1))`\], ?E3)

- md:eval\_args(\[`mul(decimal(6, 1), decimal(5, 2))`, `mul(decimal(3, 1), decimal(2, 1))`\], \[0.03, 0.06\])

### md:eval(`mul(decimal(6, 1), decimal(5, 2))`, ?F3)

- md:eval(`mul(decimal(6, 1), decimal(5, 2))`, 0.03)

### md:eval\_args(\[0.6, 0.05\], ?G3)

- md:eval\_args(\[0.6, 0.05\], \[0.6, 0.05\])

### md:apply(mul, \[0.6, 0.05\], ?H3)

- md:apply(mul, \[0.6, 0.05\], 0.03)

### md:calculate(mul, \[0.6, 0.05\], ?I3)

- md:calculate(mul, \[0.6, 0.05\], 0.03)

### md:shortest(30, 3, ?J3)

- md:shortest(30, 3, 0.03)

### md:eval(`mul(decimal(3, 1), decimal(2, 1))`, ?K3)

- md:eval(`mul(decimal(3, 1), decimal(2, 1))`, 0.06)

### md:eval\_args(\[0.3, 0.2\], ?L3)

- md:eval\_args(\[0.3, 0.2\], \[0.3, 0.2\])

### md:apply(mul, \[0.3, 0.2\], ?M3)

- md:apply(mul, \[0.3, 0.2\], 0.06)

### md:calculate(mul, \[0.3, 0.2\], ?N3)

- md:calculate(mul, \[0.3, 0.2\], 0.06)

### md:shortest(6, 2, ?O3)

- md:shortest(6, 2, 0.06)

### md:apply(add, \[0.03, 0.06\], ?P3)

- md:apply(add, \[0.03, 0.06\], 0.09)

### md:calculate(add, \[0.03, 0.06\], ?Q3)

- md:calculate(add, \[0.03, 0.06\], 0.09)

### md:eval(`mul(decimal(1, 1), decimal(5, 1))`, ?R3)

- md:eval(`mul(decimal(1, 1), decimal(5, 1))`, 0.05)

### md:eval\_args(\[0.1, 0.5\], ?S3)

- md:eval\_args(\[0.1, 0.5\], \[0.1, 0.5\])

### md:apply(mul, \[0.1, 0.5\], ?T3)

- md:apply(mul, \[0.1, 0.5\], 0.05)

### md:calculate(mul, \[0.1, 0.5\], ?U3)

- md:calculate(mul, \[0.1, 0.5\], 0.05)

### md:shortest(5, 2, ?V3)

- md:shortest(5, 2, 0.05)

### md:apply(add, \[0.09, 0.05\], ?W3)

- md:apply(add, \[0.09, 0.05\], 0.14)

### md:calculate(add, \[0.09, 0.05\], ?X3)

- md:calculate(add, \[0.09, 0.05\], 0.14)

### md:shortest(14, 2, ?Y3)

- md:shortest(14, 2, 0.14)

### valid(leaking, alpha, ?N, ?O, ?P)

- valid(leaking, alpha, 0.8, 0.15, 0.05)

### valid(leaking, beta, ?Q, ?R, ?S)

No answers.

### md:number(1)

Yes.

### md:is(?W, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?Z3)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 3)

Yes.

### md:order(2, 3, ?A4)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?B4)

- md:srl\_compare(2, 3, "\<")

### md:number(0.535)

Yes.

### md:number(0.325)

Yes.

### md:number(0.14)

Yes.

### md:is(?A1, md:native(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.8, 0.325, 0.1, 0.14, 0.25\]))

- md:is(0.4955, md:native(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.8, 0.325, 0.1, 0.14, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.8, 0.325, 0.1, 0.14, 0.25\]), ?C4)

- md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.8, 0.325, 0.1, 0.14, 0.25\]), 0.4955)

### md:all\_native(\[0.535, 0.8, 0.325, 0.1, 0.14, 0.25\])

No.

### md:eval(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, ?D4)

- md:eval(`add(add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1))), mul(decimal(14, 2), decimal(25, 2)))`, 0.4955)

### md:eval\_args(\[`add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1)))`, `mul(decimal(14, 2), decimal(25, 2))`\], ?E4)

- md:eval\_args(\[`add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1)))`, `mul(decimal(14, 2), decimal(25, 2))`\], \[0.4605, 0.035\])

### md:eval(`add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1)))`, ?F4)

- md:eval(`add(mul(decimal(535, 3), decimal(8, 1)), mul(decimal(325, 3), decimal(1, 1)))`, 0.4605)

### md:eval\_args(\[`mul(decimal(535, 3), decimal(8, 1))`, `mul(decimal(325, 3), decimal(1, 1))`\], ?G4)

- md:eval\_args(\[`mul(decimal(535, 3), decimal(8, 1))`, `mul(decimal(325, 3), decimal(1, 1))`\], \[0.428, 0.0325\])

### md:eval(`mul(decimal(535, 3), decimal(8, 1))`, ?H4)

- md:eval(`mul(decimal(535, 3), decimal(8, 1))`, 0.428)

### md:eval\_args(\[0.535, 0.8\], ?I4)

- md:eval\_args(\[0.535, 0.8\], \[0.535, 0.8\])

### md:apply(mul, \[0.535, 0.8\], ?J4)

- md:apply(mul, \[0.535, 0.8\], 0.428)

### md:calculate(mul, \[0.535, 0.8\], ?K4)

- md:calculate(mul, \[0.535, 0.8\], 0.428)

### md:shortest(4280, 4, ?L4)

- md:shortest(4280, 4, 0.428)

### md:shortest(428, 3, ?M4)

- md:shortest(428, 3, 0.428)

### md:eval(`mul(decimal(325, 3), decimal(1, 1))`, ?N4)

- md:eval(`mul(decimal(325, 3), decimal(1, 1))`, 0.0325)

### md:eval\_args(\[0.325, 0.1\], ?O4)

- md:eval\_args(\[0.325, 0.1\], \[0.325, 0.1\])

### md:apply(mul, \[0.325, 0.1\], ?P4)

- md:apply(mul, \[0.325, 0.1\], 0.0325)

### md:calculate(mul, \[0.325, 0.1\], ?Q4)

- md:calculate(mul, \[0.325, 0.1\], 0.0325)

### md:shortest(325, 4, ?R4)

- md:shortest(325, 4, 0.0325)

### md:apply(add, \[0.428, 0.0325\], ?S4)

- md:apply(add, \[0.428, 0.0325\], 0.4605)

### md:calculate(add, \[0.428, 0.0325\], ?T4)

- md:calculate(add, \[0.428, 0.0325\], 0.4605)

### md:shortest(4605, 4, ?U4)

- md:shortest(4605, 4, 0.4605)

### md:eval(`mul(decimal(14, 2), decimal(25, 2))`, ?V4)

- md:eval(`mul(decimal(14, 2), decimal(25, 2))`, 0.035)

### md:eval\_args(\[0.14, 0.25\], ?W4)

- md:eval\_args(\[0.14, 0.25\], \[0.14, 0.25\])

### md:apply(mul, \[0.14, 0.25\], ?X4)

- md:apply(mul, \[0.14, 0.25\], 0.035)

### md:calculate(mul, \[0.14, 0.25\], ?Y4)

- md:calculate(mul, \[0.14, 0.25\], 0.035)

### md:shortest(350, 4, ?Z4)

- md:shortest(350, 4, 0.035)

### md:shortest(35, 3, ?A5)

- md:shortest(35, 3, 0.035)

### md:apply(add, \[0.4605, 0.035\], ?B5)

- md:apply(add, \[0.4605, 0.035\], 0.4955)

### md:calculate(add, \[0.4605, 0.035\], ?C5)

- md:calculate(add, \[0.4605, 0.035\], 0.4955)

### md:shortest(4955, 4, ?D5)

- md:shortest(4955, 4, 0.4955)

### md:is(?B2, md:native(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.15, 0.325, 0.7, 0.14, 0.25\]))

- md:is(0.34275, md:native(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.15, 0.325, 0.7, 0.14, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.15, 0.325, 0.7, 0.14, 0.25\]), ?E5)

- md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, \[0.535, 0.15, 0.325, 0.7, 0.14, 0.25\]), 0.34275)

### md:all\_native(\[0.535, 0.15, 0.325, 0.7, 0.14, 0.25\])

No.

### md:eval(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, ?F5)

- md:eval(`add(add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1))), mul(decimal(14, 2), decimal(25, 2)))`, 0.34275)

### md:eval\_args(\[`add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1)))`, `mul(decimal(14, 2), decimal(25, 2))`\], ?G5)

- md:eval\_args(\[`add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1)))`, `mul(decimal(14, 2), decimal(25, 2))`\], \[0.30775, 0.035\])

### md:eval(`add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1)))`, ?H5)

- md:eval(`add(mul(decimal(535, 3), decimal(15, 2)), mul(decimal(325, 3), decimal(7, 1)))`, 0.30775)

### md:eval\_args(\[`mul(decimal(535, 3), decimal(15, 2))`, `mul(decimal(325, 3), decimal(7, 1))`\], ?I5)

- md:eval\_args(\[`mul(decimal(535, 3), decimal(15, 2))`, `mul(decimal(325, 3), decimal(7, 1))`\], \[0.08025, 0.2275\])

### md:eval(`mul(decimal(535, 3), decimal(15, 2))`, ?J5)

- md:eval(`mul(decimal(535, 3), decimal(15, 2))`, 0.08025)

### md:eval\_args(\[0.535, 0.15\], ?K5)

- md:eval\_args(\[0.535, 0.15\], \[0.535, 0.15\])

### md:apply(mul, \[0.535, 0.15\], ?L5)

- md:apply(mul, \[0.535, 0.15\], 0.08025)

### md:calculate(mul, \[0.535, 0.15\], ?M5)

- md:calculate(mul, \[0.535, 0.15\], 0.08025)

### md:shortest(8025, 5, ?N5)

- md:shortest(8025, 5, 0.08025)

### md:eval(`mul(decimal(325, 3), decimal(7, 1))`, ?O5)

- md:eval(`mul(decimal(325, 3), decimal(7, 1))`, 0.2275)

### md:eval\_args(\[0.325, 0.7\], ?P5)

- md:eval\_args(\[0.325, 0.7\], \[0.325, 0.7\])

### md:apply(mul, \[0.325, 0.7\], ?Q5)

- md:apply(mul, \[0.325, 0.7\], 0.2275)

### md:calculate(mul, \[0.325, 0.7\], ?R5)

- md:calculate(mul, \[0.325, 0.7\], 0.2275)

### md:shortest(2275, 4, ?S5)

- md:shortest(2275, 4, 0.2275)

### md:apply(add, \[0.08025, 0.2275\], ?T5)

- md:apply(add, \[0.08025, 0.2275\], 0.30775)

### md:calculate(add, \[0.08025, 0.2275\], ?U5)

- md:calculate(add, \[0.08025, 0.2275\], 0.30775)

### md:shortest(30775, 5, ?V5)

- md:shortest(30775, 5, 0.30775)

### md:apply(add, \[0.30775, 0.035\], ?W5)

- md:apply(add, \[0.30775, 0.035\], 0.34275)

### md:calculate(add, \[0.30775, 0.035\], ?X5)

- md:calculate(add, \[0.30775, 0.035\], 0.34275)

### md:shortest(34275, 5, ?Y5)

- md:shortest(34275, 5, 0.34275)

### md:is(?Z2, md:native(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, \[0.535, 0.05, 0.325, 0.2, 0.14, 0.5\]))

- md:is(0.16175, md:native(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, \[0.535, 0.05, 0.325, 0.2, 0.14, 0.5\]))

### md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, \[0.535, 0.05, 0.325, 0.2, 0.14, 0.5\]), ?Z5)

- md:eval(md:native(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, \[0.535, 0.05, 0.325, 0.2, 0.14, 0.5\]), 0.16175)

### md:all\_native(\[0.535, 0.05, 0.325, 0.2, 0.14, 0.5\])

No.

### md:eval(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, ?A6)

- md:eval(`add(add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1))), mul(decimal(14, 2), decimal(5, 1)))`, 0.16175)

### md:eval\_args(\[`add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1)))`, `mul(decimal(14, 2), decimal(5, 1))`\], ?B6)

- md:eval\_args(\[`add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1)))`, `mul(decimal(14, 2), decimal(5, 1))`\], \[0.09175, 0.07\])

### md:eval(`add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1)))`, ?C6)

- md:eval(`add(mul(decimal(535, 3), decimal(5, 2)), mul(decimal(325, 3), decimal(2, 1)))`, 0.09175)

### md:eval\_args(\[`mul(decimal(535, 3), decimal(5, 2))`, `mul(decimal(325, 3), decimal(2, 1))`\], ?D6)

- md:eval\_args(\[`mul(decimal(535, 3), decimal(5, 2))`, `mul(decimal(325, 3), decimal(2, 1))`\], \[0.02675, 0.065\])

### md:eval(`mul(decimal(535, 3), decimal(5, 2))`, ?E6)

- md:eval(`mul(decimal(535, 3), decimal(5, 2))`, 0.02675)

### md:eval\_args(\[0.535, 0.05\], ?F6)

- md:eval\_args(\[0.535, 0.05\], \[0.535, 0.05\])

### md:apply(mul, \[0.535, 0.05\], ?G6)

- md:apply(mul, \[0.535, 0.05\], 0.02675)

### md:calculate(mul, \[0.535, 0.05\], ?H6)

- md:calculate(mul, \[0.535, 0.05\], 0.02675)

### md:shortest(2675, 5, ?I6)

- md:shortest(2675, 5, 0.02675)

### md:eval(`mul(decimal(325, 3), decimal(2, 1))`, ?J6)

- md:eval(`mul(decimal(325, 3), decimal(2, 1))`, 0.065)

### md:eval\_args(\[0.325, 0.2\], ?K6)

- md:eval\_args(\[0.325, 0.2\], \[0.325, 0.2\])

### md:apply(mul, \[0.325, 0.2\], ?L6)

- md:apply(mul, \[0.325, 0.2\], 0.065)

### md:calculate(mul, \[0.325, 0.2\], ?M6)

- md:calculate(mul, \[0.325, 0.2\], 0.065)

### md:shortest(650, 4, ?N6)

- md:shortest(650, 4, 0.065)

### md:shortest(65, 3, ?O6)

- md:shortest(65, 3, 0.065)

### md:apply(add, \[0.02675, 0.065\], ?P6)

- md:apply(add, \[0.02675, 0.065\], 0.09175)

### md:calculate(add, \[0.02675, 0.065\], ?Q6)

- md:calculate(add, \[0.02675, 0.065\], 0.09175)

### md:shortest(9175, 5, ?R6)

- md:shortest(9175, 5, 0.09175)

### md:eval(`mul(decimal(14, 2), decimal(5, 1))`, ?S6)

- md:eval(`mul(decimal(14, 2), decimal(5, 1))`, 0.07)

### md:eval\_args(\[0.14, 0.5\], ?T6)

- md:eval\_args(\[0.14, 0.5\], \[0.14, 0.5\])

### md:apply(mul, \[0.14, 0.5\], ?U6)

- md:apply(mul, \[0.14, 0.5\], 0.07)

### md:calculate(mul, \[0.14, 0.5\], ?V6)

- md:calculate(mul, \[0.14, 0.5\], 0.07)

### md:shortest(70, 3, ?W6)

- md:shortest(70, 3, 0.07)

### md:shortest(7, 2, ?X6)

- md:shortest(7, 2, 0.07)

### md:apply(add, \[0.09175, 0.07\], ?Y6)

- md:apply(add, \[0.09175, 0.07\], 0.16175)

### md:calculate(add, \[0.09175, 0.07\], ?Z6)

- md:calculate(add, \[0.09175, 0.07\], 0.16175)

### md:shortest(16175, 5, ?A7)

- md:shortest(16175, 5, 0.16175)

### md:number(2)

Yes.

### md:is(?W, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?B7)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 3)

Yes.

### md:order(3, 3, ?C7)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?D7)

- md:srl\_compare(3, 3, "=")

### md:number(0.4955)

Yes.

### md:number(0.34275)

Yes.

### md:number(0.16175)

Yes.

### md:is(?A1, md:native(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.8, 0.34275, 0.1, 0.16175, 0.25\]))

- md:is(0.4711125, md:native(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.8, 0.34275, 0.1, 0.16175, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.8, 0.34275, 0.1, 0.16175, 0.25\]), ?E7)

- md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.8, 0.34275, 0.1, 0.16175, 0.25\]), 0.4711125)

### md:all\_native(\[0.4955, 0.8, 0.34275, 0.1, 0.16175, 0.25\])

No.

### md:eval(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, ?F7)

- md:eval(`add(add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, 0.4711125)

### md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1)))`, `mul(decimal(16175, 5), decimal(25, 2))`\], ?G7)

- md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1)))`, `mul(decimal(16175, 5), decimal(25, 2))`\], \[0.430675, 0.0404375\])

### md:eval(`add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1)))`, ?H7)

- md:eval(`add(mul(decimal(4955, 4), decimal(8, 1)), mul(decimal(34275, 5), decimal(1, 1)))`, 0.430675)

### md:eval\_args(\[`mul(decimal(4955, 4), decimal(8, 1))`, `mul(decimal(34275, 5), decimal(1, 1))`\], ?I7)

- md:eval\_args(\[`mul(decimal(4955, 4), decimal(8, 1))`, `mul(decimal(34275, 5), decimal(1, 1))`\], \[0.3964, 0.034275\])

### md:eval(`mul(decimal(4955, 4), decimal(8, 1))`, ?J7)

- md:eval(`mul(decimal(4955, 4), decimal(8, 1))`, 0.3964)

### md:eval\_args(\[0.4955, 0.8\], ?K7)

- md:eval\_args(\[0.4955, 0.8\], \[0.4955, 0.8\])

### md:apply(mul, \[0.4955, 0.8\], ?L7)

- md:apply(mul, \[0.4955, 0.8\], 0.3964)

### md:calculate(mul, \[0.4955, 0.8\], ?M7)

- md:calculate(mul, \[0.4955, 0.8\], 0.3964)

### md:shortest(39640, 5, ?N7)

- md:shortest(39640, 5, 0.3964)

### md:shortest(3964, 4, ?O7)

- md:shortest(3964, 4, 0.3964)

### md:eval(`mul(decimal(34275, 5), decimal(1, 1))`, ?P7)

- md:eval(`mul(decimal(34275, 5), decimal(1, 1))`, 0.034275)

### md:eval\_args(\[0.34275, 0.1\], ?Q7)

- md:eval\_args(\[0.34275, 0.1\], \[0.34275, 0.1\])

### md:apply(mul, \[0.34275, 0.1\], ?R7)

- md:apply(mul, \[0.34275, 0.1\], 0.034275)

### md:calculate(mul, \[0.34275, 0.1\], ?S7)

- md:calculate(mul, \[0.34275, 0.1\], 0.034275)

### md:shortest(34275, 6, ?T7)

- md:shortest(34275, 6, 0.034275)

### md:apply(add, \[0.3964, 0.034275\], ?U7)

- md:apply(add, \[0.3964, 0.034275\], 0.430675)

### md:calculate(add, \[0.3964, 0.034275\], ?V7)

- md:calculate(add, \[0.3964, 0.034275\], 0.430675)

### md:shortest(430675, 6, ?W7)

- md:shortest(430675, 6, 0.430675)

### md:eval(`mul(decimal(16175, 5), decimal(25, 2))`, ?X7)

- md:eval(`mul(decimal(16175, 5), decimal(25, 2))`, 0.0404375)

### md:eval\_args(\[0.16175, 0.25\], ?Y7)

- md:eval\_args(\[0.16175, 0.25\], \[0.16175, 0.25\])

### md:apply(mul, \[0.16175, 0.25\], ?Z7)

- md:apply(mul, \[0.16175, 0.25\], 0.0404375)

### md:calculate(mul, \[0.16175, 0.25\], ?A8)

- md:calculate(mul, \[0.16175, 0.25\], 0.0404375)

### md:shortest(404375, 7, ?B8)

- md:shortest(404375, 7, 0.0404375)

### md:apply(add, \[0.430675, 0.0404375\], ?C8)

- md:apply(add, \[0.430675, 0.0404375\], 0.4711125)

### md:calculate(add, \[0.430675, 0.0404375\], ?D8)

- md:calculate(add, \[0.430675, 0.0404375\], 0.4711125)

### md:shortest(4711125, 7, ?E8)

- md:shortest(4711125, 7, 0.4711125)

### md:is(?B2, md:native(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.15, 0.34275, 0.7, 0.16175, 0.25\]))

- md:is(0.3546875, md:native(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.15, 0.34275, 0.7, 0.16175, 0.25\]))

### md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.15, 0.34275, 0.7, 0.16175, 0.25\]), ?F8)

- md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, \[0.4955, 0.15, 0.34275, 0.7, 0.16175, 0.25\]), 0.3546875)

### md:all\_native(\[0.4955, 0.15, 0.34275, 0.7, 0.16175, 0.25\])

No.

### md:eval(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, ?G8)

- md:eval(`add(add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1))), mul(decimal(16175, 5), decimal(25, 2)))`, 0.3546875)

### md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1)))`, `mul(decimal(16175, 5), decimal(25, 2))`\], ?H8)

- md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1)))`, `mul(decimal(16175, 5), decimal(25, 2))`\], \[0.31425, 0.0404375\])

### md:eval(`add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1)))`, ?I8)

- md:eval(`add(mul(decimal(4955, 4), decimal(15, 2)), mul(decimal(34275, 5), decimal(7, 1)))`, 0.31425)

### md:eval\_args(\[`mul(decimal(4955, 4), decimal(15, 2))`, `mul(decimal(34275, 5), decimal(7, 1))`\], ?J8)

- md:eval\_args(\[`mul(decimal(4955, 4), decimal(15, 2))`, `mul(decimal(34275, 5), decimal(7, 1))`\], \[0.074325, 0.239925\])

### md:eval(`mul(decimal(4955, 4), decimal(15, 2))`, ?K8)

- md:eval(`mul(decimal(4955, 4), decimal(15, 2))`, 0.074325)

### md:eval\_args(\[0.4955, 0.15\], ?L8)

- md:eval\_args(\[0.4955, 0.15\], \[0.4955, 0.15\])

### md:apply(mul, \[0.4955, 0.15\], ?M8)

- md:apply(mul, \[0.4955, 0.15\], 0.074325)

### md:calculate(mul, \[0.4955, 0.15\], ?N8)

- md:calculate(mul, \[0.4955, 0.15\], 0.074325)

### md:shortest(74325, 6, ?O8)

- md:shortest(74325, 6, 0.074325)

### md:eval(`mul(decimal(34275, 5), decimal(7, 1))`, ?P8)

- md:eval(`mul(decimal(34275, 5), decimal(7, 1))`, 0.239925)

### md:eval\_args(\[0.34275, 0.7\], ?Q8)

- md:eval\_args(\[0.34275, 0.7\], \[0.34275, 0.7\])

### md:apply(mul, \[0.34275, 0.7\], ?R8)

- md:apply(mul, \[0.34275, 0.7\], 0.239925)

### md:calculate(mul, \[0.34275, 0.7\], ?S8)

- md:calculate(mul, \[0.34275, 0.7\], 0.239925)

### md:shortest(239925, 6, ?T8)

- md:shortest(239925, 6, 0.239925)

### md:apply(add, \[0.074325, 0.239925\], ?U8)

- md:apply(add, \[0.074325, 0.239925\], 0.31425)

### md:calculate(add, \[0.074325, 0.239925\], ?V8)

- md:calculate(add, \[0.074325, 0.239925\], 0.31425)

### md:shortest(314250, 6, ?W8)

- md:shortest(314250, 6, 0.31425)

### md:shortest(31425, 5, ?X8)

- md:shortest(31425, 5, 0.31425)

### md:apply(add, \[0.31425, 0.0404375\], ?Y8)

- md:apply(add, \[0.31425, 0.0404375\], 0.3546875)

### md:calculate(add, \[0.31425, 0.0404375\], ?Z8)

- md:calculate(add, \[0.31425, 0.0404375\], 0.3546875)

### md:shortest(3546875, 7, ?A9)

- md:shortest(3546875, 7, 0.3546875)

### md:is(?Z2, md:native(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, \[0.4955, 0.05, 0.34275, 0.2, 0.16175, 0.5\]))

- md:is(0.1742, md:native(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, \[0.4955, 0.05, 0.34275, 0.2, 0.16175, 0.5\]))

### md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, \[0.4955, 0.05, 0.34275, 0.2, 0.16175, 0.5\]), ?B9)

- md:eval(md:native(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, \[0.4955, 0.05, 0.34275, 0.2, 0.16175, 0.5\]), 0.1742)

### md:all\_native(\[0.4955, 0.05, 0.34275, 0.2, 0.16175, 0.5\])

No.

### md:eval(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, ?C9)

- md:eval(`add(add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1))), mul(decimal(16175, 5), decimal(5, 1)))`, 0.1742)

### md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1)))`, `mul(decimal(16175, 5), decimal(5, 1))`\], ?D9)

- md:eval\_args(\[`add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1)))`, `mul(decimal(16175, 5), decimal(5, 1))`\], \[0.093325, 0.080875\])

### md:eval(`add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1)))`, ?E9)

- md:eval(`add(mul(decimal(4955, 4), decimal(5, 2)), mul(decimal(34275, 5), decimal(2, 1)))`, 0.093325)

### md:eval\_args(\[`mul(decimal(4955, 4), decimal(5, 2))`, `mul(decimal(34275, 5), decimal(2, 1))`\], ?F9)

- md:eval\_args(\[`mul(decimal(4955, 4), decimal(5, 2))`, `mul(decimal(34275, 5), decimal(2, 1))`\], \[0.024775, 0.06855\])

### md:eval(`mul(decimal(4955, 4), decimal(5, 2))`, ?G9)

- md:eval(`mul(decimal(4955, 4), decimal(5, 2))`, 0.024775)

### md:eval\_args(\[0.4955, 0.05\], ?H9)

- md:eval\_args(\[0.4955, 0.05\], \[0.4955, 0.05\])

### md:apply(mul, \[0.4955, 0.05\], ?I9)

- md:apply(mul, \[0.4955, 0.05\], 0.024775)

### md:calculate(mul, \[0.4955, 0.05\], ?J9)

- md:calculate(mul, \[0.4955, 0.05\], 0.024775)

### md:shortest(24775, 6, ?K9)

- md:shortest(24775, 6, 0.024775)

### md:eval(`mul(decimal(34275, 5), decimal(2, 1))`, ?L9)

- md:eval(`mul(decimal(34275, 5), decimal(2, 1))`, 0.06855)

### md:eval\_args(\[0.34275, 0.2\], ?M9)

- md:eval\_args(\[0.34275, 0.2\], \[0.34275, 0.2\])

### md:apply(mul, \[0.34275, 0.2\], ?N9)

- md:apply(mul, \[0.34275, 0.2\], 0.06855)

### md:calculate(mul, \[0.34275, 0.2\], ?O9)

- md:calculate(mul, \[0.34275, 0.2\], 0.06855)

### md:shortest(68550, 6, ?P9)

- md:shortest(68550, 6, 0.06855)

### md:shortest(6855, 5, ?Q9)

- md:shortest(6855, 5, 0.06855)

### md:apply(add, \[0.024775, 0.06855\], ?R9)

- md:apply(add, \[0.024775, 0.06855\], 0.093325)

### md:calculate(add, \[0.024775, 0.06855\], ?S9)

- md:calculate(add, \[0.024775, 0.06855\], 0.093325)

### md:shortest(93325, 6, ?T9)

- md:shortest(93325, 6, 0.093325)

### md:eval(`mul(decimal(16175, 5), decimal(5, 1))`, ?U9)

- md:eval(`mul(decimal(16175, 5), decimal(5, 1))`, 0.080875)

### md:eval\_args(\[0.16175, 0.5\], ?V9)

- md:eval\_args(\[0.16175, 0.5\], \[0.16175, 0.5\])

### md:apply(mul, \[0.16175, 0.5\], ?W9)

- md:apply(mul, \[0.16175, 0.5\], 0.080875)

### md:calculate(mul, \[0.16175, 0.5\], ?X9)

- md:calculate(mul, \[0.16175, 0.5\], 0.080875)

### md:shortest(80875, 6, ?Y9)

- md:shortest(80875, 6, 0.080875)

### md:apply(add, \[0.093325, 0.080875\], ?Z9)

- md:apply(add, \[0.093325, 0.080875\], 0.1742)

### md:calculate(add, \[0.093325, 0.080875\], ?A10)

- md:calculate(add, \[0.093325, 0.080875\], 0.1742)

### md:shortest(174200, 6, ?B10)

- md:shortest(174200, 6, 0.1742)

### md:shortest(17420, 5, ?C10)

- md:shortest(17420, 5, 0.1742)

### md:shortest(1742, 4, ?D10)

- md:shortest(1742, 4, 0.1742)

### md:is(?W, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?E10)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 3)

No.

### md:order(4, 3, ?F10)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?G10)

- md:srl\_compare(4, 3, "\>")

### md:compare(ge, `min(decimal(8, 1), min(decimal(15, 2), decimal(5, 2)))`, 0)

Yes.

### md:eval(`min(decimal(8, 1), min(decimal(15, 2), decimal(5, 2)))`, ?H10)

- md:eval(`min(decimal(8, 1), min(decimal(15, 2), decimal(5, 2)))`, 0.05)

### md:eval\_args(\[0.8, `min(decimal(15, 2), decimal(5, 2))`\], ?I10)

- md:eval\_args(\[0.8, `min(decimal(15, 2), decimal(5, 2))`\], \[0.8, 0.05\])

### md:eval(`min(decimal(15, 2), decimal(5, 2))`, ?J10)

- md:eval(`min(decimal(15, 2), decimal(5, 2))`, 0.05)

### md:eval\_args(\[0.15, 0.05\], ?K10)

- md:eval\_args(\[0.15, 0.05\], \[0.15, 0.05\])

### md:apply(min, \[0.15, 0.05\], ?L10)

- md:apply(min, \[0.15, 0.05\], 0.05)

### md:calculate(min, \[0.15, 0.05\], ?M10)

- md:calculate(min, \[0.15, 0.05\], 0.05)

### md:order(0.15, 0.05, ?N10)

- md:order(0.15, 0.05, "\>")

### md:srl\_compare(15, 5, ?O10)

- md:srl\_compare(15, 5, "\>")

### md:apply(min, \[0.8, 0.05\], ?P10)

- md:apply(min, \[0.8, 0.05\], 0.05)

### md:calculate(min, \[0.8, 0.05\], ?Q10)

- md:calculate(min, \[0.8, 0.05\], 0.05)

### md:order(0.8, 0.05, ?R10)

- md:order(0.8, 0.05, "\>")

### md:srl\_compare(80, 5, ?S10)

- md:srl\_compare(80, 5, "\>")

### md:order(0.05, 0, ?T10)

- md:order(0.05, 0, "\>")

### md:srl\_compare(5, 0, ?U10)

- md:srl\_compare(5, 0, "\>")

### md:compare(eq, md:native(`add(add(decimal(8, 1), decimal(15, 2)), decimal(5, 2))`, \[0.8, 0.15, 0.05\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(8, 1), decimal(15, 2)), decimal(5, 2))`, \[0.8, 0.15, 0.05\]), ?V10)

- md:eval(md:native(`add(add(decimal(8, 1), decimal(15, 2)), decimal(5, 2))`, \[0.8, 0.15, 0.05\]), 1)

### md:all\_native(\[0.8, 0.15, 0.05\])

No.

### md:eval(`add(add(decimal(8, 1), decimal(15, 2)), decimal(5, 2))`, ?W10)

- md:eval(`add(add(decimal(8, 1), decimal(15, 2)), decimal(5, 2))`, 1)

### md:eval\_args(\[`add(decimal(8, 1), decimal(15, 2))`, 0.05\], ?X10)

- md:eval\_args(\[`add(decimal(8, 1), decimal(15, 2))`, 0.05\], \[0.95, 0.05\])

### md:eval(`add(decimal(8, 1), decimal(15, 2))`, ?Y10)

- md:eval(`add(decimal(8, 1), decimal(15, 2))`, 0.95)

### md:eval\_args(\[0.8, 0.15\], ?Z10)

- md:eval\_args(\[0.8, 0.15\], \[0.8, 0.15\])

### md:apply(add, \[0.8, 0.15\], ?A11)

- md:apply(add, \[0.8, 0.15\], 0.95)

### md:calculate(add, \[0.8, 0.15\], ?B11)

- md:calculate(add, \[0.8, 0.15\], 0.95)

### md:shortest(95, 2, ?C11)

- md:shortest(95, 2, 0.95)

### md:apply(add, \[0.95, 0.05\], ?D11)

- md:apply(add, \[0.95, 0.05\], 1)

### md:calculate(add, \[0.95, 0.05\], ?E11)

- md:calculate(add, \[0.95, 0.05\], 1)

### md:shortest(100, 2, ?F11)

- md:shortest(100, 2, 1)

### md:shortest(10, 1, ?G11)

- md:shortest(10, 1, 1)

### md:shortest(1, 0, ?H11)

- md:shortest(1, 0, 1)

### md:order(1, 1, ?I11)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?J11)

- md:srl\_compare(1, 1, "=")

### md:compare(ge, `min(decimal(1, 1), min(decimal(7, 1), decimal(2, 1)))`, 0)

Yes.

### md:eval(`min(decimal(1, 1), min(decimal(7, 1), decimal(2, 1)))`, ?K11)

- md:eval(`min(decimal(1, 1), min(decimal(7, 1), decimal(2, 1)))`, 0.1)

### md:eval\_args(\[0.1, `min(decimal(7, 1), decimal(2, 1))`\], ?L11)

- md:eval\_args(\[0.1, `min(decimal(7, 1), decimal(2, 1))`\], \[0.1, 0.2\])

### md:eval(`min(decimal(7, 1), decimal(2, 1))`, ?M11)

- md:eval(`min(decimal(7, 1), decimal(2, 1))`, 0.2)

### md:eval\_args(\[0.7, 0.2\], ?N11)

- md:eval\_args(\[0.7, 0.2\], \[0.7, 0.2\])

### md:apply(min, \[0.7, 0.2\], ?O11)

- md:apply(min, \[0.7, 0.2\], 0.2)

### md:calculate(min, \[0.7, 0.2\], ?P11)

- md:calculate(min, \[0.7, 0.2\], 0.2)

### md:order(0.7, 0.2, ?Q11)

- md:order(0.7, 0.2, "\>")

### md:srl\_compare(7, 2, ?R11)

- md:srl\_compare(7, 2, "\>")

### md:apply(min, \[0.1, 0.2\], ?S11)

- md:apply(min, \[0.1, 0.2\], 0.1)

### md:calculate(min, \[0.1, 0.2\], ?T11)

- md:calculate(min, \[0.1, 0.2\], 0.1)

### md:order(0.1, 0.2, ?U11)

- md:order(0.1, 0.2, "\<")

### md:srl\_compare(1, 2, ?V11)

- md:srl\_compare(1, 2, "\<")

### md:order(0.1, 0, ?W11)

- md:order(0.1, 0, "\>")

### md:srl\_compare(1, 0, ?X11)

- md:srl\_compare(1, 0, "\>")

### md:compare(eq, md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(2, 1))`, \[0.1, 0.7, 0.2\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(2, 1))`, \[0.1, 0.7, 0.2\]), ?Y11)

- md:eval(md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(2, 1))`, \[0.1, 0.7, 0.2\]), 1)

### md:all\_native(\[0.1, 0.7, 0.2\])

No.

### md:eval(`add(add(decimal(1, 1), decimal(7, 1)), decimal(2, 1))`, ?Z11)

- md:eval(`add(add(decimal(1, 1), decimal(7, 1)), decimal(2, 1))`, 1)

### md:eval\_args(\[`add(decimal(1, 1), decimal(7, 1))`, 0.2\], ?A12)

- md:eval\_args(\[`add(decimal(1, 1), decimal(7, 1))`, 0.2\], \[0.8, 0.2\])

### md:eval(`add(decimal(1, 1), decimal(7, 1))`, ?B12)

- md:eval(`add(decimal(1, 1), decimal(7, 1))`, 0.8)

### md:eval\_args(\[0.1, 0.7\], ?C12)

- md:eval\_args(\[0.1, 0.7\], \[0.1, 0.7\])

### md:apply(add, \[0.1, 0.7\], ?D12)

- md:apply(add, \[0.1, 0.7\], 0.8)

### md:calculate(add, \[0.1, 0.7\], ?E12)

- md:calculate(add, \[0.1, 0.7\], 0.8)

### md:shortest(8, 1, ?F12)

- md:shortest(8, 1, 0.8)

### md:apply(add, \[0.8, 0.2\], ?G12)

- md:apply(add, \[0.8, 0.2\], 1)

### md:calculate(add, \[0.8, 0.2\], ?H12)

- md:calculate(add, \[0.8, 0.2\], 1)

### md:compare(ge, `min(decimal(25, 2), min(decimal(25, 2), decimal(5, 1)))`, 0)

Yes.

### md:eval(`min(decimal(25, 2), min(decimal(25, 2), decimal(5, 1)))`, ?I12)

- md:eval(`min(decimal(25, 2), min(decimal(25, 2), decimal(5, 1)))`, 0.25)

### md:eval\_args(\[0.25, `min(decimal(25, 2), decimal(5, 1))`\], ?J12)

- md:eval\_args(\[0.25, `min(decimal(25, 2), decimal(5, 1))`\], \[0.25, 0.25\])

### md:eval(`min(decimal(25, 2), decimal(5, 1))`, ?K12)

- md:eval(`min(decimal(25, 2), decimal(5, 1))`, 0.25)

### md:eval\_args(\[0.25, 0.5\], ?L12)

- md:eval\_args(\[0.25, 0.5\], \[0.25, 0.5\])

### md:apply(min, \[0.25, 0.5\], ?M12)

- md:apply(min, \[0.25, 0.5\], 0.25)

### md:calculate(min, \[0.25, 0.5\], ?N12)

- md:calculate(min, \[0.25, 0.5\], 0.25)

### md:order(0.25, 0.5, ?O12)

- md:order(0.25, 0.5, "\<")

### md:srl\_compare(25, 50, ?P12)

- md:srl\_compare(25, 50, "\<")

### md:apply(min, \[0.25, 0.25\], ?Q12)

- md:apply(min, \[0.25, 0.25\], 0.25)

### md:calculate(min, \[0.25, 0.25\], ?R12)

- md:calculate(min, \[0.25, 0.25\], 0.25)

### md:order(0.25, 0.25, ?S12)

- md:order(0.25, 0.25, "=")

### md:srl\_compare(25, 25, ?T12)

- md:srl\_compare(25, 25, "=")

### md:order(0.25, 0, ?U12)

- md:order(0.25, 0, "\>")

### md:srl\_compare(25, 0, ?V12)

- md:srl\_compare(25, 0, "\>")

### md:compare(eq, md:native(`add(add(decimal(25, 2), decimal(25, 2)), decimal(5, 1))`, \[0.25, 0.25, 0.5\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(25, 2), decimal(25, 2)), decimal(5, 1))`, \[0.25, 0.25, 0.5\]), ?W12)

- md:eval(md:native(`add(add(decimal(25, 2), decimal(25, 2)), decimal(5, 1))`, \[0.25, 0.25, 0.5\]), 1)

### md:all\_native(\[0.25, 0.25, 0.5\])

No.

### md:eval(`add(add(decimal(25, 2), decimal(25, 2)), decimal(5, 1))`, ?X12)

- md:eval(`add(add(decimal(25, 2), decimal(25, 2)), decimal(5, 1))`, 1)

### md:eval\_args(\[`add(decimal(25, 2), decimal(25, 2))`, 0.5\], ?Y12)

- md:eval\_args(\[`add(decimal(25, 2), decimal(25, 2))`, 0.5\], \[0.5, 0.5\])

### md:eval(`add(decimal(25, 2), decimal(25, 2))`, ?Z12)

- md:eval(`add(decimal(25, 2), decimal(25, 2))`, 0.5)

### md:eval\_args(\[0.25, 0.25\], ?A13)

- md:eval\_args(\[0.25, 0.25\], \[0.25, 0.25\])

### md:apply(add, \[0.25, 0.25\], ?B13)

- md:apply(add, \[0.25, 0.25\], 0.5)

### md:calculate(add, \[0.25, 0.25\], ?C13)

- md:calculate(add, \[0.25, 0.25\], 0.5)

### md:shortest(50, 2, ?D13)

- md:shortest(50, 2, 0.5)

### md:shortest(5, 1, ?E13)

- md:shortest(5, 1, 0.5)

### md:apply(add, \[0.5, 0.5\], ?F13)

- md:apply(add, \[0.5, 0.5\], 1)

### md:calculate(add, \[0.5, 0.5\], ?G13)

- md:calculate(add, \[0.5, 0.5\], 1)

### md:number(0.19)

Yes.

### md:compare(ge, `min(decimal(1, 1), min(decimal(7, 1), decimal(19, 2)))`, 0)

Yes.

### md:eval(`min(decimal(1, 1), min(decimal(7, 1), decimal(19, 2)))`, ?H13)

- md:eval(`min(decimal(1, 1), min(decimal(7, 1), decimal(19, 2)))`, 0.1)

### md:eval\_args(\[0.1, `min(decimal(7, 1), decimal(19, 2))`\], ?I13)

- md:eval\_args(\[0.1, `min(decimal(7, 1), decimal(19, 2))`\], \[0.1, 0.19\])

### md:eval(`min(decimal(7, 1), decimal(19, 2))`, ?J13)

- md:eval(`min(decimal(7, 1), decimal(19, 2))`, 0.19)

### md:eval\_args(\[0.7, 0.19\], ?K13)

- md:eval\_args(\[0.7, 0.19\], \[0.7, 0.19\])

### md:apply(min, \[0.7, 0.19\], ?L13)

- md:apply(min, \[0.7, 0.19\], 0.19)

### md:calculate(min, \[0.7, 0.19\], ?M13)

- md:calculate(min, \[0.7, 0.19\], 0.19)

### md:order(0.7, 0.19, ?N13)

- md:order(0.7, 0.19, "\>")

### md:srl\_compare(70, 19, ?O13)

- md:srl\_compare(70, 19, "\>")

### md:apply(min, \[0.1, 0.19\], ?P13)

- md:apply(min, \[0.1, 0.19\], 0.1)

### md:calculate(min, \[0.1, 0.19\], ?Q13)

- md:calculate(min, \[0.1, 0.19\], 0.1)

### md:order(0.1, 0.19, ?R13)

- md:order(0.1, 0.19, "\<")

### md:srl\_compare(10, 19, ?S13)

- md:srl\_compare(10, 19, "\<")

### md:compare(eq, md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, \[0.1, 0.7, 0.19\]), 1)

No.

### md:eval(md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, \[0.1, 0.7, 0.19\]), ?T13)

- md:eval(md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, \[0.1, 0.7, 0.19\]), 0.99)

### md:all\_native(\[0.1, 0.7, 0.19\])

No.

### md:eval(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, ?U13)

- md:eval(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, 0.99)

### md:eval\_args(\[`add(decimal(1, 1), decimal(7, 1))`, 0.19\], ?V13)

- md:eval\_args(\[`add(decimal(1, 1), decimal(7, 1))`, 0.19\], \[0.8, 0.19\])

### md:apply(add, \[0.8, 0.19\], ?W13)

- md:apply(add, \[0.8, 0.19\], 0.99)

### md:calculate(add, \[0.8, 0.19\], ?X13)

- md:calculate(add, \[0.8, 0.19\], 0.99)

### md:shortest(99, 2, ?Y13)

- md:shortest(99, 2, 0.99)

### md:order(0.99, 1, ?Z13)

- md:order(0.99, 1, "\<")

### md:srl\_compare(99, 100, ?A14)

- md:srl\_compare(99, 100, "\<")

### question 2(?B14, ?C14, ?D14, ?E14)

- question 2(0, 0.6, 0.3, 0.1)

### level(leaking, ?F14, ?G14, ?H14, ?I14)

- level(leaking, 0, 0.6, 0.3, 0.1)

### question 3(?J14, ?K14)

- question 3(leaking, beta)

### refused(?L14, ?M14)

- refused(leaking, beta)

### valid(good, alpha, 0.8, 0.15, 0.05)

Yes.

### valid(good, beta, 0.1, 0.7, 0.2)

Yes.

### valid(good, gamma, 0.25, 0.25, 0.5)

Yes.

### valid(leaking, alpha, 0.8, 0.15, 0.05)

Yes.

### valid(leaking, beta, 0.1, 0.7, 0.19)

No.

### valid(leaking, gamma, 0.25, 0.25, 0.5)

Yes.

### check 1 holds(?N14, ?O14, ?P14, ?Q14, ?R14)

- check 1 holds(good, 0, 0.6, 0.3, 0.1)
- check 1 holds(leaking, 0, 0.6, 0.3, 0.1)
- check 1 holds(good, 1, 0.535, 0.325, 0.14)
- check 1 holds(good, 2, 0.4955, 0.34275, 0.16175)
- check 1 holds(good, 3, 0.4711125, 0.3546875, 0.1742)

### md:compare(eq, md:native(`add(add(decimal(6, 1), decimal(3, 1)), decimal(1, 1))`, \[0.6, 0.3, 0.1\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(6, 1), decimal(3, 1)), decimal(1, 1))`, \[0.6, 0.3, 0.1\]), ?S14)

- md:eval(md:native(`add(add(decimal(6, 1), decimal(3, 1)), decimal(1, 1))`, \[0.6, 0.3, 0.1\]), 1)

### md:all\_native(\[0.6, 0.3, 0.1\])

No.

### md:eval(`add(add(decimal(6, 1), decimal(3, 1)), decimal(1, 1))`, ?T14)

- md:eval(`add(add(decimal(6, 1), decimal(3, 1)), decimal(1, 1))`, 1)

### md:eval\_args(\[`add(decimal(6, 1), decimal(3, 1))`, 0.1\], ?U14)

- md:eval\_args(\[`add(decimal(6, 1), decimal(3, 1))`, 0.1\], \[0.9, 0.1\])

### md:eval(`add(decimal(6, 1), decimal(3, 1))`, ?V14)

- md:eval(`add(decimal(6, 1), decimal(3, 1))`, 0.9)

### md:eval\_args(\[0.6, 0.3\], ?W14)

- md:eval\_args(\[0.6, 0.3\], \[0.6, 0.3\])

### md:apply(add, \[0.6, 0.3\], ?X14)

- md:apply(add, \[0.6, 0.3\], 0.9)

### md:calculate(add, \[0.6, 0.3\], ?Y14)

- md:calculate(add, \[0.6, 0.3\], 0.9)

### md:shortest(9, 1, ?Z14)

- md:shortest(9, 1, 0.9)

### md:apply(add, \[0.9, 0.1\], ?A15)

- md:apply(add, \[0.9, 0.1\], 1)

### md:calculate(add, \[0.9, 0.1\], ?B15)

- md:calculate(add, \[0.9, 0.1\], 1)

### md:compare(gt, `min(decimal(6, 1), min(decimal(3, 1), decimal(1, 1)))`, 0)

Yes.

### md:eval(`min(decimal(6, 1), min(decimal(3, 1), decimal(1, 1)))`, ?C15)

- md:eval(`min(decimal(6, 1), min(decimal(3, 1), decimal(1, 1)))`, 0.1)

### md:eval\_args(\[0.6, `min(decimal(3, 1), decimal(1, 1))`\], ?D15)

- md:eval\_args(\[0.6, `min(decimal(3, 1), decimal(1, 1))`\], \[0.6, 0.1\])

### md:eval(`min(decimal(3, 1), decimal(1, 1))`, ?E15)

- md:eval(`min(decimal(3, 1), decimal(1, 1))`, 0.1)

### md:apply(min, \[0.3, 0.1\], ?F15)

- md:apply(min, \[0.3, 0.1\], 0.1)

### md:calculate(min, \[0.3, 0.1\], ?G15)

- md:calculate(min, \[0.3, 0.1\], 0.1)

### md:order(0.3, 0.1, ?H15)

- md:order(0.3, 0.1, "\>")

### md:srl\_compare(3, 1, ?I15)

- md:srl\_compare(3, 1, "\>")

### md:apply(min, \[0.6, 0.1\], ?J15)

- md:apply(min, \[0.6, 0.1\], 0.1)

### md:calculate(min, \[0.6, 0.1\], ?K15)

- md:calculate(min, \[0.6, 0.1\], 0.1)

### md:order(0.6, 0.1, ?L15)

- md:order(0.6, 0.1, "\>")

### md:srl\_compare(6, 1, ?M15)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, md:native(`add(add(decimal(535, 3), decimal(325, 3)), decimal(14, 2))`, \[0.535, 0.325, 0.14\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(535, 3), decimal(325, 3)), decimal(14, 2))`, \[0.535, 0.325, 0.14\]), ?N15)

- md:eval(md:native(`add(add(decimal(535, 3), decimal(325, 3)), decimal(14, 2))`, \[0.535, 0.325, 0.14\]), 1)

### md:all\_native(\[0.535, 0.325, 0.14\])

No.

### md:eval(`add(add(decimal(535, 3), decimal(325, 3)), decimal(14, 2))`, ?O15)

- md:eval(`add(add(decimal(535, 3), decimal(325, 3)), decimal(14, 2))`, 1)

### md:eval\_args(\[`add(decimal(535, 3), decimal(325, 3))`, 0.14\], ?P15)

- md:eval\_args(\[`add(decimal(535, 3), decimal(325, 3))`, 0.14\], \[0.86, 0.14\])

### md:eval(`add(decimal(535, 3), decimal(325, 3))`, ?Q15)

- md:eval(`add(decimal(535, 3), decimal(325, 3))`, 0.86)

### md:eval\_args(\[0.535, 0.325\], ?R15)

- md:eval\_args(\[0.535, 0.325\], \[0.535, 0.325\])

### md:apply(add, \[0.535, 0.325\], ?S15)

- md:apply(add, \[0.535, 0.325\], 0.86)

### md:calculate(add, \[0.535, 0.325\], ?T15)

- md:calculate(add, \[0.535, 0.325\], 0.86)

### md:shortest(860, 3, ?U15)

- md:shortest(860, 3, 0.86)

### md:shortest(86, 2, ?V15)

- md:shortest(86, 2, 0.86)

### md:apply(add, \[0.86, 0.14\], ?W15)

- md:apply(add, \[0.86, 0.14\], 1)

### md:calculate(add, \[0.86, 0.14\], ?X15)

- md:calculate(add, \[0.86, 0.14\], 1)

### md:compare(gt, `min(decimal(535, 3), min(decimal(325, 3), decimal(14, 2)))`, 0)

Yes.

### md:eval(`min(decimal(535, 3), min(decimal(325, 3), decimal(14, 2)))`, ?Y15)

- md:eval(`min(decimal(535, 3), min(decimal(325, 3), decimal(14, 2)))`, 0.14)

### md:eval\_args(\[0.535, `min(decimal(325, 3), decimal(14, 2))`\], ?Z15)

- md:eval\_args(\[0.535, `min(decimal(325, 3), decimal(14, 2))`\], \[0.535, 0.14\])

### md:eval(`min(decimal(325, 3), decimal(14, 2))`, ?A16)

- md:eval(`min(decimal(325, 3), decimal(14, 2))`, 0.14)

### md:eval\_args(\[0.325, 0.14\], ?B16)

- md:eval\_args(\[0.325, 0.14\], \[0.325, 0.14\])

### md:apply(min, \[0.325, 0.14\], ?C16)

- md:apply(min, \[0.325, 0.14\], 0.14)

### md:calculate(min, \[0.325, 0.14\], ?D16)

- md:calculate(min, \[0.325, 0.14\], 0.14)

### md:order(0.325, 0.14, ?E16)

- md:order(0.325, 0.14, "\>")

### md:srl\_compare(325, 140, ?F16)

- md:srl\_compare(325, 140, "\>")

### md:apply(min, \[0.535, 0.14\], ?G16)

- md:apply(min, \[0.535, 0.14\], 0.14)

### md:calculate(min, \[0.535, 0.14\], ?H16)

- md:calculate(min, \[0.535, 0.14\], 0.14)

### md:order(0.535, 0.14, ?I16)

- md:order(0.535, 0.14, "\>")

### md:srl\_compare(535, 140, ?J16)

- md:srl\_compare(535, 140, "\>")

### md:order(0.14, 0, ?K16)

- md:order(0.14, 0, "\>")

### md:srl\_compare(14, 0, ?L16)

- md:srl\_compare(14, 0, "\>")

### md:compare(eq, md:native(`add(add(decimal(4955, 4), decimal(34275, 5)), decimal(16175, 5))`, \[0.4955, 0.34275, 0.16175\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(4955, 4), decimal(34275, 5)), decimal(16175, 5))`, \[0.4955, 0.34275, 0.16175\]), ?M16)

- md:eval(md:native(`add(add(decimal(4955, 4), decimal(34275, 5)), decimal(16175, 5))`, \[0.4955, 0.34275, 0.16175\]), 1)

### md:all\_native(\[0.4955, 0.34275, 0.16175\])

No.

### md:eval(`add(add(decimal(4955, 4), decimal(34275, 5)), decimal(16175, 5))`, ?N16)

- md:eval(`add(add(decimal(4955, 4), decimal(34275, 5)), decimal(16175, 5))`, 1)

### md:eval\_args(\[`add(decimal(4955, 4), decimal(34275, 5))`, 0.16175\], ?O16)

- md:eval\_args(\[`add(decimal(4955, 4), decimal(34275, 5))`, 0.16175\], \[0.83825, 0.16175\])

### md:eval(`add(decimal(4955, 4), decimal(34275, 5))`, ?P16)

- md:eval(`add(decimal(4955, 4), decimal(34275, 5))`, 0.83825)

### md:eval\_args(\[0.4955, 0.34275\], ?Q16)

- md:eval\_args(\[0.4955, 0.34275\], \[0.4955, 0.34275\])

### md:apply(add, \[0.4955, 0.34275\], ?R16)

- md:apply(add, \[0.4955, 0.34275\], 0.83825)

### md:calculate(add, \[0.4955, 0.34275\], ?S16)

- md:calculate(add, \[0.4955, 0.34275\], 0.83825)

### md:shortest(83825, 5, ?T16)

- md:shortest(83825, 5, 0.83825)

### md:apply(add, \[0.83825, 0.16175\], ?U16)

- md:apply(add, \[0.83825, 0.16175\], 1)

### md:calculate(add, \[0.83825, 0.16175\], ?V16)

- md:calculate(add, \[0.83825, 0.16175\], 1)

### md:shortest(100000, 5, ?W16)

- md:shortest(100000, 5, 1)

### md:shortest(10000, 4, ?X16)

- md:shortest(10000, 4, 1)

### md:shortest(1000, 3, ?Y16)

- md:shortest(1000, 3, 1)

### md:compare(gt, `min(decimal(4955, 4), min(decimal(34275, 5), decimal(16175, 5)))`, 0)

Yes.

### md:eval(`min(decimal(4955, 4), min(decimal(34275, 5), decimal(16175, 5)))`, ?Z16)

- md:eval(`min(decimal(4955, 4), min(decimal(34275, 5), decimal(16175, 5)))`, 0.16175)

### md:eval\_args(\[0.4955, `min(decimal(34275, 5), decimal(16175, 5))`\], ?A17)

- md:eval\_args(\[0.4955, `min(decimal(34275, 5), decimal(16175, 5))`\], \[0.4955, 0.16175\])

### md:eval(`min(decimal(34275, 5), decimal(16175, 5))`, ?B17)

- md:eval(`min(decimal(34275, 5), decimal(16175, 5))`, 0.16175)

### md:eval\_args(\[0.34275, 0.16175\], ?C17)

- md:eval\_args(\[0.34275, 0.16175\], \[0.34275, 0.16175\])

### md:apply(min, \[0.34275, 0.16175\], ?D17)

- md:apply(min, \[0.34275, 0.16175\], 0.16175)

### md:calculate(min, \[0.34275, 0.16175\], ?E17)

- md:calculate(min, \[0.34275, 0.16175\], 0.16175)

### md:order(0.34275, 0.16175, ?F17)

- md:order(0.34275, 0.16175, "\>")

### md:srl\_compare(34275, 16175, ?G17)

- md:srl\_compare(34275, 16175, "\>")

### md:apply(min, \[0.4955, 0.16175\], ?H17)

- md:apply(min, \[0.4955, 0.16175\], 0.16175)

### md:calculate(min, \[0.4955, 0.16175\], ?I17)

- md:calculate(min, \[0.4955, 0.16175\], 0.16175)

### md:order(0.4955, 0.16175, ?J17)

- md:order(0.4955, 0.16175, "\>")

### md:srl\_compare(49550, 16175, ?K17)

- md:srl\_compare(49550, 16175, "\>")

### md:order(0.16175, 0, ?L17)

- md:order(0.16175, 0, "\>")

### md:srl\_compare(16175, 0, ?M17)

- md:srl\_compare(16175, 0, "\>")

### md:number(0.4711125)

Yes.

### md:number(0.3546875)

Yes.

### md:number(0.1742)

Yes.

### md:compare(eq, md:native(`add(add(decimal(4711125, 7), decimal(3546875, 7)), decimal(1742, 4))`, \[0.4711125, 0.3546875, 0.1742\]), 1)

Yes.

### md:eval(md:native(`add(add(decimal(4711125, 7), decimal(3546875, 7)), decimal(1742, 4))`, \[0.4711125, 0.3546875, 0.1742\]), ?N17)

- md:eval(md:native(`add(add(decimal(4711125, 7), decimal(3546875, 7)), decimal(1742, 4))`, \[0.4711125, 0.3546875, 0.1742\]), 1)

### md:all\_native(\[0.4711125, 0.3546875, 0.1742\])

No.

### md:eval(`add(add(decimal(4711125, 7), decimal(3546875, 7)), decimal(1742, 4))`, ?O17)

- md:eval(`add(add(decimal(4711125, 7), decimal(3546875, 7)), decimal(1742, 4))`, 1)

### md:eval\_args(\[`add(decimal(4711125, 7), decimal(3546875, 7))`, 0.1742\], ?P17)

- md:eval\_args(\[`add(decimal(4711125, 7), decimal(3546875, 7))`, 0.1742\], \[0.8258, 0.1742\])

### md:eval(`add(decimal(4711125, 7), decimal(3546875, 7))`, ?Q17)

- md:eval(`add(decimal(4711125, 7), decimal(3546875, 7))`, 0.8258)

### md:eval\_args(\[0.4711125, 0.3546875\], ?R17)

- md:eval\_args(\[0.4711125, 0.3546875\], \[0.4711125, 0.3546875\])

### md:apply(add, \[0.4711125, 0.3546875\], ?S17)

- md:apply(add, \[0.4711125, 0.3546875\], 0.8258)

### md:calculate(add, \[0.4711125, 0.3546875\], ?T17)

- md:calculate(add, \[0.4711125, 0.3546875\], 0.8258)

### md:shortest(8258000, 7, ?U17)

- md:shortest(8258000, 7, 0.8258)

### md:shortest(825800, 6, ?V17)

- md:shortest(825800, 6, 0.8258)

### md:shortest(82580, 5, ?W17)

- md:shortest(82580, 5, 0.8258)

### md:shortest(8258, 4, ?X17)

- md:shortest(8258, 4, 0.8258)

### md:apply(add, \[0.8258, 0.1742\], ?Y17)

- md:apply(add, \[0.8258, 0.1742\], 1)

### md:calculate(add, \[0.8258, 0.1742\], ?Z17)

- md:calculate(add, \[0.8258, 0.1742\], 1)

### md:compare(gt, `min(decimal(4711125, 7), min(decimal(3546875, 7), decimal(1742, 4)))`, 0)

Yes.

### md:eval(`min(decimal(4711125, 7), min(decimal(3546875, 7), decimal(1742, 4)))`, ?A18)

- md:eval(`min(decimal(4711125, 7), min(decimal(3546875, 7), decimal(1742, 4)))`, 0.1742)

### md:eval\_args(\[0.4711125, `min(decimal(3546875, 7), decimal(1742, 4))`\], ?B18)

- md:eval\_args(\[0.4711125, `min(decimal(3546875, 7), decimal(1742, 4))`\], \[0.4711125, 0.1742\])

### md:eval(`min(decimal(3546875, 7), decimal(1742, 4))`, ?C18)

- md:eval(`min(decimal(3546875, 7), decimal(1742, 4))`, 0.1742)

### md:eval\_args(\[0.3546875, 0.1742\], ?D18)

- md:eval\_args(\[0.3546875, 0.1742\], \[0.3546875, 0.1742\])

### md:apply(min, \[0.3546875, 0.1742\], ?E18)

- md:apply(min, \[0.3546875, 0.1742\], 0.1742)

### md:calculate(min, \[0.3546875, 0.1742\], ?F18)

- md:calculate(min, \[0.3546875, 0.1742\], 0.1742)

### md:order(0.3546875, 0.1742, ?G18)

- md:order(0.3546875, 0.1742, "\>")

### md:srl\_compare(3546875, 1742000, ?H18)

- md:srl\_compare(3546875, 1742000, "\>")

### md:apply(min, \[0.4711125, 0.1742\], ?I18)

- md:apply(min, \[0.4711125, 0.1742\], 0.1742)

### md:calculate(min, \[0.4711125, 0.1742\], ?J18)

- md:calculate(min, \[0.4711125, 0.1742\], 0.1742)

### md:order(0.4711125, 0.1742, ?K18)

- md:order(0.4711125, 0.1742, "\>")

### md:srl\_compare(4711125, 1742000, ?L18)

- md:srl\_compare(4711125, 1742000, "\>")

### md:order(0.1742, 0, ?M18)

- md:order(0.1742, 0, "\>")

### md:srl\_compare(1742, 0, ?N18)

- md:srl\_compare(1742, 0, "\>")

### check 1 fails(?O18, ?P18, ?Q18, ?R18, ?S18)

No answers.

### check 1 holds(good, 0, 0.6, 0.3, 0.1)

Yes.

### check 1 holds(leaking, 0, 0.6, 0.3, 0.1)

Yes.

### check 1 holds(good, 1, 0.535, 0.325, 0.14)

Yes.

### check 1 holds(good, 2, 0.4955, 0.34275, 0.16175)

Yes.

### check 1 holds(good, 3, 0.4711125, 0.3546875, 0.1742)

Yes.

### check 2 holds(?T18, ?U18)

- check 2 holds(leaking, beta)

### md:compare(ne, md:native(`add(add(decimal(1, 1), decimal(7, 1)), decimal(19, 2))`, \[0.1, 0.7, 0.19\]), 1)

Yes.

### check 2 fails(?V18, ?W18)

No answers.

### check 2 holds(leaking, beta)

Yes.

### level(good, 1, 0.535, 0.325, 0.14)

Yes.

### level(good, 2, 0.4955, 0.34275, 0.16175)

Yes.

### level(good, 3, 0.4711125, 0.3546875, 0.1742)

Yes.

### refused(leaking, beta)

Yes.
