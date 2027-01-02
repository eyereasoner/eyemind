# Proof in Logic Markdown

## Answers

### discriminant(?name, ?d)

- discriminant(first, 1)
- discriminant(second, 64)

### solution(?name, ?x)

- solution(first, 3)
- solution(second, 3)
- solution(first, 2)
- solution(second, -1)

## Check results

### solution(?name, ?x)

- [x] solution(first, 3)
- [x] solution(second, 3)
- [x] solution(first, 2)
- [x] solution(second, -1)

## Steps

### question 1(first, 1)

Clause 6, line 38:

?name = first, ?d = 1

- discriminant(first, 1)

### discriminant(first, 1)

Clause 3, line 17:

?name = first, ?a = 1, ?b = -5, ?c = 6, ?d = 1

- equation(first, 1, -5, 6)
- ?b must be a number
- ?a must be a number
- ?c must be a number
- 1 = (-5) ^ 2 - 4 \* 1 \* 6

### question 1(second, 64)

Clause 6, line 38:

?name = second, ?d = 64

- discriminant(second, 64)

### discriminant(second, 64)

Clause 3, line 17:

?name = second, ?a = 2, ?b = -4, ?c = -6, ?d = 64

- equation(second, 2, -4, -6)
- ?b must be a number
- ?a must be a number
- ?c must be a number
- 64 = (-4) ^ 2 - 4 \* 2 \* -6

### question 2(first, 3)

Clause 8, line 39:

?name = first, ?x = 3

- solution(first, 3)

### solution(first, 3)

Clause 4, line 22:

?name = first, ?d = 1, ?a = 1, ?b = -5, ?c = 6, ?x = 3

- discriminant(first, 1)
- equation(first, 1, -5, 6)
- ?d must be a number or a date
- 1 \>= 0
- ?d must be a number
- ?b must be a number
- ?a must be a number
- 3 = round(1000000000000 \* (sqrt(1) - -5) / (2 \* 1)) / 1000000000000

### question 2(second, 3)

Clause 8, line 39:

?name = second, ?x = 3

- solution(second, 3)

### solution(second, 3)

Clause 4, line 22:

?name = second, ?d = 64, ?a = 2, ?b = -4, ?c = -6, ?x = 3

- discriminant(second, 64)
- equation(second, 2, -4, -6)
- ?d must be a number or a date
- 64 \>= 0
- ?d must be a number
- ?b must be a number
- ?a must be a number
- 3 = round(1000000000000 \* (sqrt(64) - -4) / (2 \* 2)) / 1000000000000

### question 2(first, 2)

Clause 8, line 39:

?name = first, ?x = 2

- solution(first, 2)

### solution(first, 2)

Clause 5, line 29:

?name = first, ?d = 1, ?a = 1, ?b = -5, ?c = 6, ?x = 2

- discriminant(first, 1)
- equation(first, 1, -5, 6)
- ?d must be a number or a date
- 1 \>= 0
- ?d must be a number
- ?b must be a number
- ?a must be a number
- 2 = round(1000000000000 \* (0 - sqrt(1) - -5) / (2 \* 1)) / 1000000000000

### question 2(second, -1)

Clause 8, line 39:

?name = second, ?x = -1

- solution(second, -1)

### solution(second, -1)

Clause 5, line 29:

?name = second, ?d = 64, ?a = 2, ?b = -4, ?c = -6, ?x = -1

- discriminant(second, 64)
- equation(second, 2, -4, -6)
- ?d must be a number or a date
- 64 \>= 0
- ?d must be a number
- ?b must be a number
- ?a must be a number
- -1 = round(1000000000000 \* (0 - sqrt(64) - -4) / (2 \* 2)) / 1000000000000

### check 1 holds(first, 3)

Clause 10, line 45:

?name = first, ?x = 3, ?a = 1, ?b = -5, ?c = 6

- solution(first, 3)
- equation(first, 1, -5, 6)
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?c must be a number
- abs(1 \* 3 ^ 2 + -5 \* 3 + 6) \< 0.000000001

### check 1 holds(second, 3)

Clause 10, line 45:

?name = second, ?x = 3, ?a = 2, ?b = -4, ?c = -6

- solution(second, 3)
- equation(second, 2, -4, -6)
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?c must be a number
- abs(2 \* 3 ^ 2 + -4 \* 3 + -6) \< 0.000000001

### check 1 holds(first, 2)

Clause 10, line 45:

?name = first, ?x = 2, ?a = 1, ?b = -5, ?c = 6

- solution(first, 2)
- equation(first, 1, -5, 6)
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?c must be a number
- abs(1 \* 2 ^ 2 + -5 \* 2 + 6) \< 0.000000001

### check 1 holds(second, -1)

Clause 10, line 45:

?name = second, ?x = -1, ?a = 2, ?b = -4, ?c = -6

- solution(second, -1)
- equation(second, 2, -4, -6)
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?c must be a number
- abs(2 \* (-1) ^ 2 + -4 \* -1 + -6) \< 0.000000001

## Derived facts

### question 1(?A, ?B)

- question 1(first, 1)
- question 1(second, 64)

### discriminant(?A, ?B)

- discriminant(first, 1)
- discriminant(second, 64)

### question 2(?A, ?B)

- question 2(first, 3)
- question 2(second, 3)
- question 2(first, 2)
- question 2(second, -1)

### solution(?A, ?B)

- solution(first, 3)
- solution(second, 3)
- solution(first, 2)
- solution(second, -1)

### check 1 holds(?A, ?B)

- check 1 holds(first, 3)
- check 1 holds(second, 3)
- check 1 holds(first, 2)
- check 1 holds(second, -1)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(first, 1)
- question 1(second, 64)

### discriminant(?C, ?D)

- discriminant(first, 1)
- discriminant(second, 64)

### md:number(-5)

Yes.

### md:number(1)

Yes.

### md:number(6)

Yes.

### md:is(?E, md:native(`sub(pow(-5, 2), mul(mul(4, 1), 6))`, \[-5, 1, 6\]))

- md:is(1, md:native(`sub(pow(-5, 2), mul(mul(4, 1), 6))`, \[-5, 1, 6\]))

### md:eval(md:native(`sub(pow(-5, 2), mul(mul(4, 1), 6))`, \[-5, 1, 6\]), ?F)

- md:eval(md:native(`sub(pow(-5, 2), mul(mul(4, 1), 6))`, \[-5, 1, 6\]), 1)

### md:all\_native(\[-5, 1, 6\])

Yes.

### md:all\_native(\[6\])

Yes.

### md:number(-4)

Yes.

### md:number(2)

Yes.

### md:number(-6)

Yes.

### md:is(?E, md:native(`sub(pow(-4, 2), mul(mul(4, 2), -6))`, \[-4, 2, -6\]))

- md:is(64, md:native(`sub(pow(-4, 2), mul(mul(4, 2), -6))`, \[-4, 2, -6\]))

### md:eval(md:native(`sub(pow(-4, 2), mul(mul(4, 2), -6))`, \[-4, 2, -6\]), ?G)

- md:eval(md:native(`sub(pow(-4, 2), mul(mul(4, 2), -6))`, \[-4, 2, -6\]), 64)

### md:all\_native(\[-4, 2, -6\])

Yes.

### md:all\_native(\[-6\])

Yes.

### question 2(?H, ?I)

- question 2(first, 3)
- question 2(second, 3)
- question 2(first, 2)
- question 2(second, -1)

### solution(?J, ?K)

- solution(first, 3)
- solution(second, 3)
- solution(first, 2)
- solution(second, -1)

### md:ordered(1)

Yes.

### md:compare(ge, 1, 0)

Yes.

### md:order(1, 0, ?L)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?M)

- md:srl\_compare(1, 0, "\>")

### md:is(?N, `div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`)

- md:is(3, `div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`, ?O)

- md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`, 3)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 1000000000000\], ?P)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 1000000000000\], \[3000000000000, 1000000000000\])

### md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, ?Q)

- md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 3000000000000)

### md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`\], ?R)

- md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`\], \[3000000000000.0e0\])

### md:eval(`div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`, ?S)

- md:eval(`div(struct('md:native', mul(1000000000000, sub(sqrt(1), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`, 3000000000000.0e0)

### md:eval\_args(\[md:native(`mul(1000000000000, sub(sqrt(1), -5))`, \[1, -5\]), md:native(`mul(2, 1)`, \[1\])\], ?T)

- md:eval\_args(\[md:native(`mul(1000000000000, sub(sqrt(1), -5))`, \[1, -5\]), md:native(`mul(2, 1)`, \[1\])\], \[6000000000000.0e0, 2\])

### md:eval(md:native(`mul(1000000000000, sub(sqrt(1), -5))`, \[1, -5\]), ?U)

- md:eval(md:native(`mul(1000000000000, sub(sqrt(1), -5))`, \[1, -5\]), 6000000000000.0e0)

### md:all\_native(\[1, -5\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:eval(md:native(`mul(2, 1)`, \[1\]), ?V)

- md:eval(md:native(`mul(2, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:apply(div, \[6000000000000.0e0, 2\], ?W)

- md:apply(div, \[6000000000000.0e0, 2\], 3000000000000.0e0)

### md:floats(\[6000000000000.0e0, 2\], \[?X, ?Y\])

- md:floats(\[6000000000000.0e0, 2\], \[6000000000000.0e0, 2.0e0\])

### md:floats(\[2\], \[?Z\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?A1)

- md:float(2, 2.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(round, \[3000000000000.0e0\], ?B1)

- md:apply(round, \[3000000000000.0e0\], 3000000000000)

### md:apply(div, \[3000000000000, 1000000000000\], ?C1)

- md:apply(div, \[3000000000000, 1000000000000\], 3)

### md:calculate(div, \[3000000000000, 1000000000000\], ?D1)

- md:calculate(div, \[3000000000000, 1000000000000\], 3)

### md:srl\_calculate(div, `decimal(3000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(E1, F1)`)

- md:srl\_calculate(div, `decimal(3000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?G1)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?J1, ?K1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?L1, ?M1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?N1, ?O1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?P1)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?Q1)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?R1)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(3000000000000, 1000000000000, 3, ?S1)

- md:srl\_decimal\_quotient\_sign(3000000000000, 1000000000000, 3, 3)

### md:srl\_float\_operand(`decimal(3000000000000, 0)`)

No.

### md:shortest(3, 0, ?T1)

- md:shortest(3, 0, 3)

### md:ordered(64)

Yes.

### md:number(64)

Yes.

### md:compare(ge, 64, 0)

Yes.

### md:order(64, 0, ?U1)

- md:order(64, 0, "\>")

### md:srl\_compare(64, 0, ?V1)

- md:srl\_compare(64, 0, "\>")

### md:is(?N, `div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`)

- md:is(3, `div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`, ?W1)

- md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`, 3)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, 1000000000000\], ?X1)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, 1000000000000\], \[3000000000000, 1000000000000\])

### md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, ?Y1)

- md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, 3000000000000)

### md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`\], ?Z1)

- md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`\], \[3000000000000.0e0\])

### md:eval(`div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`, ?A2)

- md:eval(`div(struct('md:native', mul(1000000000000, sub(sqrt(64), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`, 3000000000000.0e0)

### md:eval\_args(\[md:native(`mul(1000000000000, sub(sqrt(64), -4))`, \[64, -4\]), md:native(`mul(2, 2)`, \[2\])\], ?B2)

- md:eval\_args(\[md:native(`mul(1000000000000, sub(sqrt(64), -4))`, \[64, -4\]), md:native(`mul(2, 2)`, \[2\])\], \[12000000000000.0e0, 4\])

### md:eval(md:native(`mul(1000000000000, sub(sqrt(64), -4))`, \[64, -4\]), ?C2)

- md:eval(md:native(`mul(1000000000000, sub(sqrt(64), -4))`, \[64, -4\]), 12000000000000.0e0)

### md:all\_native(\[64, -4\])

Yes.

### md:eval(md:native(`mul(2, 2)`, \[2\]), ?D2)

- md:eval(md:native(`mul(2, 2)`, \[2\]), 4)

### md:all\_native(\[2\])

Yes.

### md:apply(div, \[12000000000000.0e0, 4\], ?E2)

- md:apply(div, \[12000000000000.0e0, 4\], 3000000000000.0e0)

### md:floats(\[12000000000000.0e0, 4\], \[?F2, ?G2\])

- md:floats(\[12000000000000.0e0, 4\], \[12000000000000.0e0, 4.0e0\])

### md:floats(\[4\], \[?H2\])

- md:floats(\[4\], \[4.0e0\])

### md:float(4, ?I2)

- md:float(4, 4.0e0)

### md:is(?J2, `div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`)

- md:is(2, `div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`, ?K2)

- md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))), 1000000000000)`, 2)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 1000000000000\], ?L2)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 1000000000000\], \[2000000000000, 1000000000000\])

### md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, ?M2)

- md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1])))`, 2000000000000)

### md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`\], ?N2)

- md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`\], \[2000000000000.0e0\])

### md:eval(`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`, ?O2)

- md:eval(`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(1)), -5)), [1, -5]), struct('md:native', mul(2, 1), [1]))`, 2000000000000.0e0)

### md:eval\_args(\[md:native(`mul(1000000000000, sub(sub(0, sqrt(1)), -5))`, \[1, -5\]), md:native(`mul(2, 1)`, \[1\])\], ?P2)

- md:eval\_args(\[md:native(`mul(1000000000000, sub(sub(0, sqrt(1)), -5))`, \[1, -5\]), md:native(`mul(2, 1)`, \[1\])\], \[4000000000000.0e0, 2\])

### md:eval(md:native(`mul(1000000000000, sub(sub(0, sqrt(1)), -5))`, \[1, -5\]), ?Q2)

- md:eval(md:native(`mul(1000000000000, sub(sub(0, sqrt(1)), -5))`, \[1, -5\]), 4000000000000.0e0)

### md:apply(div, \[4000000000000.0e0, 2\], ?R2)

- md:apply(div, \[4000000000000.0e0, 2\], 2000000000000.0e0)

### md:floats(\[4000000000000.0e0, 2\], \[?S2, ?T2\])

- md:floats(\[4000000000000.0e0, 2\], \[4000000000000.0e0, 2.0e0\])

### md:apply(round, \[2000000000000.0e0\], ?U2)

- md:apply(round, \[2000000000000.0e0\], 2000000000000)

### md:apply(div, \[2000000000000, 1000000000000\], ?V2)

- md:apply(div, \[2000000000000, 1000000000000\], 2)

### md:calculate(div, \[2000000000000, 1000000000000\], ?W2)

- md:calculate(div, \[2000000000000, 1000000000000\], 2)

### md:srl\_calculate(div, `decimal(2000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(X2, Y2)`)

- md:srl\_calculate(div, `decimal(2000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?Z2)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?A3)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?B3)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?C3)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(2000000000000, 1000000000000, 2, ?D3)

- md:srl\_decimal\_quotient\_sign(2000000000000, 1000000000000, 2, 2)

### md:srl\_float\_operand(`decimal(2000000000000, 0)`)

No.

### md:shortest(2, 0, ?E3)

- md:shortest(2, 0, 2)

### md:is(?J2, `div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`)

- md:is(-1, `div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`)

### md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`, ?F3)

- md:eval(`div(round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))), 1000000000000)`, -1)

### md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, 1000000000000\], ?G3)

- md:eval\_args(\[`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, 1000000000000\], \[-1000000000000, 1000000000000\])

### md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, ?H3)

- md:eval(`round(div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2])))`, -1000000000000)

### md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`\], ?I3)

- md:eval\_args(\[`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`\], \[-1000000000000.0e0\])

### md:eval(`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`, ?J3)

- md:eval(`div(struct('md:native', mul(1000000000000, sub(sub(0, sqrt(64)), -4)), [64, -4]), struct('md:native', mul(2, 2), [2]))`, -1000000000000.0e0)

### md:eval\_args(\[md:native(`mul(1000000000000, sub(sub(0, sqrt(64)), -4))`, \[64, -4\]), md:native(`mul(2, 2)`, \[2\])\], ?K3)

- md:eval\_args(\[md:native(`mul(1000000000000, sub(sub(0, sqrt(64)), -4))`, \[64, -4\]), md:native(`mul(2, 2)`, \[2\])\], \[-4000000000000.0e0, 4\])

### md:eval(md:native(`mul(1000000000000, sub(sub(0, sqrt(64)), -4))`, \[64, -4\]), ?L3)

- md:eval(md:native(`mul(1000000000000, sub(sub(0, sqrt(64)), -4))`, \[64, -4\]), -4000000000000.0e0)

### md:apply(div, \[-4000000000000.0e0, 4\], ?M3)

- md:apply(div, \[-4000000000000.0e0, 4\], -1000000000000.0e0)

### md:floats(\[-4000000000000.0e0, 4\], \[?N3, ?O3\])

- md:floats(\[-4000000000000.0e0, 4\], \[-4000000000000.0e0, 4.0e0\])

### md:apply(round, \[-1000000000000.0e0\], ?P3)

- md:apply(round, \[-1000000000000.0e0\], -1000000000000)

### md:apply(div, \[-1000000000000, 1000000000000\], ?Q3)

- md:apply(div, \[-1000000000000, 1000000000000\], -1)

### md:calculate(div, \[-1000000000000, 1000000000000\], ?R3)

- md:calculate(div, \[-1000000000000, 1000000000000\], -1)

### md:srl\_calculate(div, `decimal(-1000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(S3, T3)`)

- md:srl\_calculate(div, `decimal(-1000000000000, 0)`, `decimal(1000000000000, 0)`, `decimal(-1, 0)`)

### md:srl\_decimal\_places(1, 1, ?U3)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?V3)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?W3)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?X3)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(-1000000000000, 1000000000000, 1, ?Y3)

- md:srl\_decimal\_quotient\_sign(-1000000000000, 1000000000000, 1, -1)

### md:srl\_float\_operand(`decimal(-1000000000000, 0)`)

No.

### md:shortest(-1, 0, ?Z3)

- md:shortest(-1, 0, -1)

### check 1 holds(?A4, ?B4)

- check 1 holds(first, 3)
- check 1 holds(second, 3)
- check 1 holds(first, 2)
- check 1 holds(second, -1)

### md:number(3)

Yes.

### md:compare(lt, md:native(`abs(add(add(mul(1, pow(3, 2)), mul(-5, 3)), 6))`, \[1, 3, -5, 6\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(add(add(mul(1, pow(3, 2)), mul(-5, 3)), 6))`, \[1, 3, -5, 6\]), ?C4)

- md:eval(md:native(`abs(add(add(mul(1, pow(3, 2)), mul(-5, 3)), 6))`, \[1, 3, -5, 6\]), 0)

### md:all\_native(\[1, 3, -5, 6\])

Yes.

### md:all\_native(\[-5, 6\])

Yes.

### md:order(0, 0.000000001, ?D4)

- md:order(0, 0.000000001, "\<")

### md:srl\_compare(0, 1, ?E4)

- md:srl\_compare(0, 1, "\<")

### md:compare(lt, md:native(`abs(add(add(mul(2, pow(3, 2)), mul(-4, 3)), -6))`, \[2, 3, -4, -6\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(add(add(mul(2, pow(3, 2)), mul(-4, 3)), -6))`, \[2, 3, -4, -6\]), ?F4)

- md:eval(md:native(`abs(add(add(mul(2, pow(3, 2)), mul(-4, 3)), -6))`, \[2, 3, -4, -6\]), 0)

### md:all\_native(\[2, 3, -4, -6\])

Yes.

### md:all\_native(\[-4, -6\])

Yes.

### md:compare(lt, md:native(`abs(add(add(mul(1, pow(2, 2)), mul(-5, 2)), 6))`, \[1, 2, -5, 6\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(add(add(mul(1, pow(2, 2)), mul(-5, 2)), 6))`, \[1, 2, -5, 6\]), ?G4)

- md:eval(md:native(`abs(add(add(mul(1, pow(2, 2)), mul(-5, 2)), 6))`, \[1, 2, -5, 6\]), 0)

### md:all\_native(\[1, 2, -5, 6\])

Yes.

### md:number(-1)

Yes.

### md:compare(lt, md:native(`abs(add(add(mul(2, pow(-1, 2)), mul(-4, -1)), -6))`, \[2, -1, -4, -6\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(add(add(mul(2, pow(-1, 2)), mul(-4, -1)), -6))`, \[2, -1, -4, -6\]), ?H4)

- md:eval(md:native(`abs(add(add(mul(2, pow(-1, 2)), mul(-4, -1)), -6))`, \[2, -1, -4, -6\]), 0)

### md:all\_native(\[2, -1, -4, -6\])

Yes.

### check 1 fails(?I4, ?J4)

No answers.

### check 1 holds(first, 3)

Yes.

### check 1 holds(second, 3)

Yes.

### check 1 holds(first, 2)

Yes.

### check 1 holds(second, -1)

Yes.

### discriminant(first, 1)

Yes.

### discriminant(second, 64)

Yes.

### solution(first, 2)

Yes.

### solution(first, 3)

Yes.

### solution(second, -1)

Yes.

### solution(second, 3)

Yes.
