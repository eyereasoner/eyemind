# Proof in Logic Markdown

## Answers

### size(?n, ?size)

- size(-9007199254740993, 9007199254740993)

### quotient(?a, ?b, ?way, ?q, ?rest)

- quotient(-7, 3, toward zero, -2, -1)
- quotient(7, 3, toward zero, 2, 1)
- quotient(-7, 3, down, -3, 2)
- quotient(7, 3, down, 2, 1)

### rounded(?n, ?down, ?up, ?nearest)

- rounded(-2.5, -3, -2, -2)

### gcd(?a, ?b, ?divisor)

- gcd(-42, 30, 6)

### combined(?a, ?b, ?both, ?any, ?one)

- combined(13, 6, 4, 15, 11)

### shifted(?a, ?left, ?right)

- shifted(13, 104, 1)

### circle(?radius, ?around)

- circle(3, 18.849555922)

## Check results

### quotient(?a, ?b, ?way, ?q, ?rest)

- [x] quotient(-7, 3, toward zero, -2, -1)
- [x] quotient(7, 3, toward zero, 2, 1)
- [x] quotient(-7, 3, down, -3, 2)
- [x] quotient(7, 3, down, 2, 1)

### gcd(?a, ?b, ?divisor)

- [x] gcd(-42, 30, 6)

### combined(?a, ?b, ?both, ?any, ?one)

- [x] combined(13, 6, 4, 15, 11)

### circle(?radius, ?around)

- [x] circle(3, 18.849555922)

## Steps

### question 1(-9007199254740993, 9007199254740993)

Clause 22, line 124:

?n = -9007199254740993, ?size = 9007199254740993

- size(-9007199254740993, 9007199254740993)

### size(-9007199254740993, 9007199254740993)

Clause 9, line 26:

?n = -9007199254740993, ?size = 9007199254740993

- large(-9007199254740993)
- ?n must be a number
- 9007199254740993 = abs(-9007199254740993)

### question 2(-7, 3, toward zero, -2, -1)

Clause 24, line 125:

?a = -7, ?b = 3, ?way = toward zero, ?q = -2, ?rest = -1

- quotient(-7, 3, toward zero, -2, -1)

### quotient(-7, 3, toward zero, -2, -1)

Clause 10, line 33:

?a = -7, ?b = 3, ?rest = -1, ?q = -2

- divide(-7, 3)
- ?a must be a number or a date
- -7 \< 0
- ?a must be a number
- ?b must be a number
- -1 = 0 - mod(0 - -7, 3)
- -2 = (-7 - -1) / 3

### question 2(7, 3, toward zero, 2, 1)

Clause 24, line 125:

?a = 7, ?b = 3, ?way = toward zero, ?q = 2, ?rest = 1

- quotient(7, 3, toward zero, 2, 1)

### quotient(7, 3, toward zero, 2, 1)

Clause 11, line 40:

?a = 7, ?b = 3, ?rest = 1, ?q = 2

- divide(7, 3)
- ?a must be a number or a date
- 7 \>= 0
- ?a must be a number
- ?b must be a number
- 1 = mod(7, 3)
- 2 = (7 - 1) / 3

### question 2(-7, 3, down, -3, 2)

Clause 24, line 125:

?a = -7, ?b = 3, ?way = down, ?q = -3, ?rest = 2

- quotient(-7, 3, down, -3, 2)

### quotient(-7, 3, down, -3, 2)

Clause 12, line 47:

?a = -7, ?b = 3, ?rest = 2, ?q = -3

- divide(-7, 3)
- ?a must be a number
- ?b must be a number
- 2 = mod(-7, 3)
- -3 = (-7 - 2) / 3

### question 2(7, 3, down, 2, 1)

Clause 24, line 125:

?a = 7, ?b = 3, ?way = down, ?q = 2, ?rest = 1

- quotient(7, 3, down, 2, 1)

### quotient(7, 3, down, 2, 1)

Clause 12, line 47:

?a = 7, ?b = 3, ?rest = 1, ?q = 2

- divide(7, 3)
- ?a must be a number
- ?b must be a number
- 1 = mod(7, 3)
- 2 = (7 - 1) / 3

### question 3(-2.5, -3, -2, -2)

Clause 26, line 126:

?n = -2.5, ?down = -3, ?up = -2, ?nearest = -2

- rounded(-2.5, -3, -2, -2)

### rounded(-2.5, -3, -2, -2)

Clause 13, line 55:

?n = -2.5, ?down = -3, ?up = -2, ?nearest = -2

- half(-2.5)
- ?n must be a number
- -3 = floor(-2.5)
- -2 = ceiling(-2.5)
- -2 = round(-2.5)

### question 4(-42, 30, 6)

Clause 28, line 127:

?a = -42, ?b = 30, ?divisor = 6

- gcd(-42, 30, 6)

### gcd(-42, 30, 6)

Clause 16, line 79:

?n = 3, ?a = -42, ?b = 30, ?divisor = 6

- step(3, -42, 30, 6, 0)

### step(3, -42, 30, 6, 0)

Clause 15, line 70:

?n = 2, ?a = -42, ?b = 30, ?x = 12, ?y = 6, ?most = 20, ?next = 3, ?rest = 0

- step(2, -42, 30, 12, 6)
- rounds(20)
- ?n must be a whole number, because it counts
- ?y must be a number or a date
- 6 \> 0
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 20
- ?x must be a number
- ?y must be a number
- 0 = mod(12, 6)

### step(2, -42, 30, 12, 6)

Clause 15, line 70:

?n = 1, ?a = -42, ?b = 30, ?x = 30, ?y = 12, ?most = 20, ?next = 2, ?rest = 6

- step(1, -42, 30, 30, 12)
- rounds(20)
- ?n must be a whole number, because it counts
- ?y must be a number or a date
- 12 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 20
- ?x must be a number
- ?y must be a number
- 6 = mod(30, 12)

### step(1, -42, 30, 30, 12)

Clause 15, line 70:

?n = 0, ?a = -42, ?b = 30, ?x = 42, ?y = 30, ?most = 20, ?next = 1, ?rest = 12

- step(0, -42, 30, 42, 30)
- rounds(20)
- ?n must be a whole number, because it counts
- ?y must be a number or a date
- 30 \> 0
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 20
- ?x must be a number
- ?y must be a number
- 12 = mod(42, 30)

### step(0, -42, 30, 42, 30)

Clause 14, line 64:

?a = -42, ?b = 30, ?x = 42, ?y = 30

- pair(-42, 30)
- ?a must be a number
- 42 = abs(-42)
- ?b must be a number
- 30 = abs(30)

### question 5(13, 6, 4, 15, 11)

Clause 30, line 128:

?a = 13, ?b = 6, ?both = 4, ?any = 15, ?one = 11

- combined(13, 6, 4, 15, 11)

### combined(13, 6, 4, 15, 11)

Clause 19, line 106:

?n = 4, ?a = 13, ?b = 6, ?worth = 16, ?both = 4, ?any = 15, ?one = 11

- bit(4, 13, 6, 0, 0, 16, 4, 15)
- ?any must be a number
- ?both must be a number
- 11 = 15 - 4

### bit(4, 13, 6, 0, 0, 16, 4, 15)

Clause 18, line 89:

?n = 3, ?a = 13, ?b = 6, ?x = 1, ?y = 0, ?worth = 8, ?both = 4, ?any = 7, ?most = 20, ?next = 4, ?p = 1, ?q = 0, ?halfX = 0, ?halfY = 0, ?double = 16, ?newBoth = 4, ?newAny = 15

- bit(3, 13, 6, 1, 0, 8, 4, 7)
- rounds(20)
- ?n must be a whole number, because it counts
- ?x must be a number
- ?y must be a number
- 1 + 0 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 20
- 1 = mod(1, 2)
- 0 = mod(0, 2)
- 0 = (1 - 1) / 2
- 0 = (0 - 0) / 2
- ?worth must be a number
- 16 = 2 \* 8
- ?both must be a number
- 4 = 4 + 8 \* 1 \* 0
- ?any must be a number
- 15 = 7 + 8 \* max(1, 0)

### bit(3, 13, 6, 1, 0, 8, 4, 7)

Clause 18, line 89:

?n = 2, ?a = 13, ?b = 6, ?x = 3, ?y = 1, ?worth = 4, ?both = 0, ?any = 3, ?most = 20, ?next = 3, ?p = 1, ?q = 1, ?halfX = 1, ?halfY = 0, ?double = 8, ?newBoth = 4, ?newAny = 7

- bit(2, 13, 6, 3, 1, 4, 0, 3)
- rounds(20)
- ?n must be a whole number, because it counts
- ?x must be a number
- ?y must be a number
- 3 + 1 \> 0
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 20
- 1 = mod(3, 2)
- 1 = mod(1, 2)
- 1 = (3 - 1) / 2
- 0 = (1 - 1) / 2
- ?worth must be a number
- 8 = 2 \* 4
- ?both must be a number
- 4 = 0 + 4 \* 1 \* 1
- ?any must be a number
- 7 = 3 + 4 \* max(1, 1)

### bit(2, 13, 6, 3, 1, 4, 0, 3)

Clause 18, line 89:

?n = 1, ?a = 13, ?b = 6, ?x = 6, ?y = 3, ?worth = 2, ?both = 0, ?any = 1, ?most = 20, ?next = 2, ?p = 0, ?q = 1, ?halfX = 3, ?halfY = 1, ?double = 4, ?newBoth = 0, ?newAny = 3

- bit(1, 13, 6, 6, 3, 2, 0, 1)
- rounds(20)
- ?n must be a whole number, because it counts
- ?x must be a number
- ?y must be a number
- 6 + 3 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 20
- 0 = mod(6, 2)
- 1 = mod(3, 2)
- 3 = (6 - 0) / 2
- 1 = (3 - 1) / 2
- ?worth must be a number
- 4 = 2 \* 2
- ?both must be a number
- 0 = 0 + 2 \* 0 \* 1
- ?any must be a number
- 3 = 1 + 2 \* max(0, 1)

### bit(1, 13, 6, 6, 3, 2, 0, 1)

Clause 18, line 89:

?n = 0, ?a = 13, ?b = 6, ?x = 13, ?y = 6, ?worth = 1, ?both = 0, ?any = 0, ?most = 20, ?next = 1, ?p = 1, ?q = 0, ?halfX = 6, ?halfY = 3, ?double = 2, ?newBoth = 0, ?newAny = 1

- bit(0, 13, 6, 13, 6, 1, 0, 0)
- rounds(20)
- ?n must be a whole number, because it counts
- ?x must be a number
- ?y must be a number
- 13 + 6 \> 0
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 20
- 1 = mod(13, 2)
- 0 = mod(6, 2)
- 6 = (13 - 1) / 2
- 3 = (6 - 0) / 2
- ?worth must be a number
- 2 = 2 \* 1
- ?both must be a number
- 0 = 0 + 1 \* 1 \* 0
- ?any must be a number
- 1 = 0 + 1 \* max(1, 0)

### bit(0, 13, 6, 13, 6, 1, 0, 0)

Clause 17, line 85:

?a = 13, ?b = 6

- bits(13, 6)

### question 6(13, 104, 1)

Clause 32, line 129:

?a = 13, ?left = 104, ?right = 1

- shifted(13, 104, 1)

### shifted(13, 104, 1)

Clause 20, line 111:

?a = 13, ?b = 6, ?left = 104, ?right = 1

- bits(13, 6)
- ?a must be a number
- 104 = 13 \* 2 ^ 3
- 1 = floor(13 / 2 ^ 3)

### question 7(3, 18.849555922)

Clause 34, line 130:

?radius = 3, ?around = 18.849555922

- circle(3, 18.849555922)

### circle(3, 18.849555922)

Clause 21, line 117:

?radius = 3, ?around = 18.849555922

- radius(3)
- ?radius must be a number
- 18.849555922 = round(2 \* pi \* 3 \* 1000000000) / 1000000000

### check 1 holds(-7, 3, toward zero, -2, -1)

Clause 36, line 136:

?a = -7, ?b = 3, ?way = toward zero, ?q = -2, ?rest = -1

- quotient(-7, 3, toward zero, -2, -1)
- divide(-7, 3)
- ?q must be a number
- ?b must be a number
- ?rest must be a number
- ?a must be a number
- -2 \* 3 + -1 = -7
- abs(-1) \< 3

### check 1 holds(7, 3, toward zero, 2, 1)

Clause 36, line 136:

?a = 7, ?b = 3, ?way = toward zero, ?q = 2, ?rest = 1

- quotient(7, 3, toward zero, 2, 1)
- divide(7, 3)
- ?q must be a number
- ?b must be a number
- ?rest must be a number
- ?a must be a number
- 2 \* 3 + 1 = 7
- abs(1) \< 3

### check 1 holds(-7, 3, down, -3, 2)

Clause 36, line 136:

?a = -7, ?b = 3, ?way = down, ?q = -3, ?rest = 2

- quotient(-7, 3, down, -3, 2)
- divide(-7, 3)
- ?q must be a number
- ?b must be a number
- ?rest must be a number
- ?a must be a number
- -3 \* 3 + 2 = -7
- abs(2) \< 3

### check 1 holds(7, 3, down, 2, 1)

Clause 36, line 136:

?a = 7, ?b = 3, ?way = down, ?q = 2, ?rest = 1

- quotient(7, 3, down, 2, 1)
- divide(7, 3)
- ?q must be a number
- ?b must be a number
- ?rest must be a number
- ?a must be a number
- 2 \* 3 + 1 = 7
- abs(1) \< 3

### check 2 holds(-42, 30, 6)

Clause 40, line 142:

?a = -42, ?b = 30, ?divisor = 6

- gcd(-42, 30, 6)
- pair(-42, 30)
- ?a must be a number
- ?divisor must be a number
- mod(-42, 6) = 0
- ?b must be a number
- mod(30, 6) = 0

### check 3 holds(13, 6, 4, 15, 11)

Clause 44, line 150:

?a = 13, ?b = 6, ?both = 4, ?any = 15, ?one = 11

- combined(13, 6, 4, 15, 11)
- bits(13, 6)
- ?both must be a number
- ?any must be a number
- ?a must be a number
- ?b must be a number
- 4 + 15 = 13 + 6

### check 4 holds(3, 18.849555922)

Clause 48, line 155:

?radius = 3, ?around = 18.849555922

- circle(3, 18.849555922)
- radius(3)
- ?around must be a number
- ?radius must be a number
- abs(18.849555922 / 3 - 2 \* pi) \< 0.00000001

## Derived facts

### question 1(?A, ?B)

- question 1(-9007199254740993, 9007199254740993)

### size(?A, ?B)

- size(-9007199254740993, 9007199254740993)

### question 2(?A, ?B, ?C, ?D, ?E)

- question 2(-7, 3, toward zero, -2, -1)
- question 2(7, 3, toward zero, 2, 1)
- question 2(-7, 3, down, -3, 2)
- question 2(7, 3, down, 2, 1)

### quotient(?A, ?B, ?C, ?D, ?E)

- quotient(-7, 3, toward zero, -2, -1)
- quotient(7, 3, toward zero, 2, 1)
- quotient(-7, 3, down, -3, 2)
- quotient(7, 3, down, 2, 1)

### question 3(?A, ?B, ?C, ?D)

- question 3(-2.5, -3, -2, -2)

### rounded(?A, ?B, ?C, ?D)

- rounded(-2.5, -3, -2, -2)

### question 4(?A, ?B, ?C)

- question 4(-42, 30, 6)

### gcd(?A, ?B, ?C)

- gcd(-42, 30, 6)

### step(?A, ?B, ?C, ?D, ?E)

- step(0, -42, 30, 42, 30)
- step(1, -42, 30, 30, 12)
- step(2, -42, 30, 12, 6)
- step(3, -42, 30, 6, 0)

### question 5(?A, ?B, ?C, ?D, ?E)

- question 5(13, 6, 4, 15, 11)

### combined(?A, ?B, ?C, ?D, ?E)

- combined(13, 6, 4, 15, 11)

### bit(?A, ?B, ?C, ?D, ?E, ?F, ?G, ?H)

- bit(0, 13, 6, 13, 6, 1, 0, 0)
- bit(1, 13, 6, 6, 3, 2, 0, 1)
- bit(2, 13, 6, 3, 1, 4, 0, 3)
- bit(3, 13, 6, 1, 0, 8, 4, 7)
- bit(4, 13, 6, 0, 0, 16, 4, 15)

### question 6(?A, ?B, ?C)

- question 6(13, 104, 1)

### shifted(?A, ?B, ?C)

- shifted(13, 104, 1)

### question 7(?A, ?B)

- question 7(3, 18.849555922)

### circle(?A, ?B)

- circle(3, 18.849555922)

### check 1 holds(?A, ?B, ?C, ?D, ?E)

- check 1 holds(-7, 3, toward zero, -2, -1)
- check 1 holds(7, 3, toward zero, 2, 1)
- check 1 holds(-7, 3, down, -3, 2)
- check 1 holds(7, 3, down, 2, 1)

### check 1 fails(?A, ?B, ?C, ?D, ?E)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(-42, 30, 6)

### check 2 fails(?A, ?B, ?C)

No answers.

### check 3 holds(?A, ?B, ?C, ?D, ?E)

- check 3 holds(13, 6, 4, 15, 11)

### check 3 fails(?A, ?B, ?C, ?D, ?E)

No answers.

### check 4 holds(?A, ?B)

- check 4 holds(3, 18.849555922)

### check 4 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(-9007199254740993, 9007199254740993)

### size(?C, ?D)

- size(-9007199254740993, 9007199254740993)

### md:number(-9007199254740993)

Yes.

### md:is(?E, md:native(`abs(-9007199254740993)`, \[-9007199254740993\]))

- md:is(9007199254740993, md:native(`abs(-9007199254740993)`, \[-9007199254740993\]))

### md:eval(md:native(`abs(-9007199254740993)`, \[-9007199254740993\]), ?F)

- md:eval(md:native(`abs(-9007199254740993)`, \[-9007199254740993\]), 9007199254740993)

### md:all\_native(\[-9007199254740993\])

Yes.

### question 2(?G, ?H, ?I, ?J, ?K)

- question 2(-7, 3, toward zero, -2, -1)
- question 2(7, 3, toward zero, 2, 1)
- question 2(-7, 3, down, -3, 2)
- question 2(7, 3, down, 2, 1)

### quotient(?L, ?M, ?N, ?O, ?P)

- quotient(-7, 3, toward zero, -2, -1)
- quotient(7, 3, toward zero, 2, 1)
- quotient(-7, 3, down, -3, 2)
- quotient(7, 3, down, 2, 1)

### md:ordered(-7)

Yes.

### md:number(-7)

Yes.

### md:compare(lt, -7, 0)

Yes.

### md:order(-7, 0, ?Q)

- md:order(-7, 0, "\<")

### md:srl\_compare(-7, 0, ?R)

- md:srl\_compare(-7, 0, "\<")

### md:number(3)

Yes.

### md:is(?S, md:native(`sub(0, mod(sub(0, -7), 3))`, \[-7, 3\]))

- md:is(-1, md:native(`sub(0, mod(sub(0, -7), 3))`, \[-7, 3\]))

### md:eval(md:native(`sub(0, mod(sub(0, -7), 3))`, \[-7, 3\]), ?T)

- md:eval(md:native(`sub(0, mod(sub(0, -7), 3))`, \[-7, 3\]), -1)

### md:all\_native(\[-7, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?U, `div(struct('md:native', sub(-7, -1), [-7, -1]), 3)`)

- md:is(-2, `div(struct('md:native', sub(-7, -1), [-7, -1]), 3)`)

### md:eval(`div(struct('md:native', sub(-7, -1), [-7, -1]), 3)`, ?V)

- md:eval(`div(struct('md:native', sub(-7, -1), [-7, -1]), 3)`, -2)

### md:eval\_args(\[md:native(`sub(-7, -1)`, \[-7, -1\]), 3\], ?W)

- md:eval\_args(\[md:native(`sub(-7, -1)`, \[-7, -1\]), 3\], \[-6, 3\])

### md:eval(md:native(`sub(-7, -1)`, \[-7, -1\]), ?X)

- md:eval(md:native(`sub(-7, -1)`, \[-7, -1\]), -6)

### md:all\_native(\[-7, -1\])

Yes.

### md:apply(div, \[-6, 3\], ?Y)

- md:apply(div, \[-6, 3\], -2)

### md:calculate(div, \[-6, 3\], ?Z)

- md:calculate(div, \[-6, 3\], -2)

### md:srl\_calculate(div, `decimal(-6, 0)`, `decimal(3, 0)`, `decimal(A1, B1)`)

- md:srl\_calculate(div, `decimal(-6, 0)`, `decimal(3, 0)`, `decimal(-2, 0)`)

### md:srl\_decimal\_places(1, 2, ?C1)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?D1, ?E1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?F1, ?G1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?H1, ?I1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?J1, ?K1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?L1)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?M1)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?N1)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(-6, 3, 2, ?O1)

- md:srl\_decimal\_quotient\_sign(-6, 3, 2, -2)

### md:srl\_float\_operand(`decimal(-6, 0)`)

No.

### md:shortest(-2, 0, ?P1)

- md:shortest(-2, 0, -2)

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(lt, 7, 0)

No.

### md:order(7, 0, ?Q1)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?R1)

- md:srl\_compare(7, 0, "\>")

### md:compare(ge, -7, 0)

No.

### md:compare(ge, 7, 0)

Yes.

### md:is(?S1, md:native(`mod(7, 3)`, \[7, 3\]))

- md:is(1, md:native(`mod(7, 3)`, \[7, 3\]))

### md:eval(md:native(`mod(7, 3)`, \[7, 3\]), ?T1)

- md:eval(md:native(`mod(7, 3)`, \[7, 3\]), 1)

### md:all\_native(\[7, 3\])

Yes.

### md:is(?U1, `div(struct('md:native', sub(7, 1), [7, 1]), 3)`)

- md:is(2, `div(struct('md:native', sub(7, 1), [7, 1]), 3)`)

### md:eval(`div(struct('md:native', sub(7, 1), [7, 1]), 3)`, ?V1)

- md:eval(`div(struct('md:native', sub(7, 1), [7, 1]), 3)`, 2)

### md:eval\_args(\[md:native(`sub(7, 1)`, \[7, 1\]), 3\], ?W1)

- md:eval\_args(\[md:native(`sub(7, 1)`, \[7, 1\]), 3\], \[6, 3\])

### md:eval(md:native(`sub(7, 1)`, \[7, 1\]), ?X1)

- md:eval(md:native(`sub(7, 1)`, \[7, 1\]), 6)

### md:all\_native(\[7, 1\])

Yes.

### md:apply(div, \[6, 3\], ?Y1)

- md:apply(div, \[6, 3\], 2)

### md:calculate(div, \[6, 3\], ?Z1)

- md:calculate(div, \[6, 3\], 2)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(3, 0)`, `decimal(A2, B2)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(3, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(6, 3, 2, ?C2)

- md:srl\_decimal\_quotient\_sign(6, 3, 2, 2)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(2, 0, ?D2)

- md:shortest(2, 0, 2)

### md:is(?E2, md:native(`mod(-7, 3)`, \[-7, 3\]))

- md:is(2, md:native(`mod(-7, 3)`, \[-7, 3\]))

### md:eval(md:native(`mod(-7, 3)`, \[-7, 3\]), ?F2)

- md:eval(md:native(`mod(-7, 3)`, \[-7, 3\]), 2)

### md:is(?G2, `div(struct('md:native', sub(-7, 2), [-7, 2]), 3)`)

- md:is(-3, `div(struct('md:native', sub(-7, 2), [-7, 2]), 3)`)

### md:eval(`div(struct('md:native', sub(-7, 2), [-7, 2]), 3)`, ?H2)

- md:eval(`div(struct('md:native', sub(-7, 2), [-7, 2]), 3)`, -3)

### md:eval\_args(\[md:native(`sub(-7, 2)`, \[-7, 2\]), 3\], ?I2)

- md:eval\_args(\[md:native(`sub(-7, 2)`, \[-7, 2\]), 3\], \[-9, 3\])

### md:eval(md:native(`sub(-7, 2)`, \[-7, 2\]), ?J2)

- md:eval(md:native(`sub(-7, 2)`, \[-7, 2\]), -9)

### md:all\_native(\[-7, 2\])

Yes.

### md:apply(div, \[-9, 3\], ?K2)

- md:apply(div, \[-9, 3\], -3)

### md:calculate(div, \[-9, 3\], ?L2)

- md:calculate(div, \[-9, 3\], -3)

### md:srl\_calculate(div, `decimal(-9, 0)`, `decimal(3, 0)`, `decimal(M2, N2)`)

- md:srl\_calculate(div, `decimal(-9, 0)`, `decimal(3, 0)`, `decimal(-3, 0)`)

### md:srl\_decimal\_places(1, 3, ?O2)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?P2)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?Q2)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?R2)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(-9, 3, 3, ?S2)

- md:srl\_decimal\_quotient\_sign(-9, 3, 3, -3)

### md:srl\_float\_operand(`decimal(-9, 0)`)

No.

### md:shortest(-3, 0, ?T2)

- md:shortest(-3, 0, -3)

### question 3(?U2, ?V2, ?W2, ?X2)

- question 3(-2.5, -3, -2, -2)

### rounded(?Y2, ?Z2, ?A3, ?B3)

- rounded(-2.5, -3, -2, -2)

### md:number(-2.5)

Yes.

### md:is(?C3, md:native(`floor(decimal(-25, 1))`, \[-2.5\]))

- md:is(-3, md:native(`floor(decimal(-25, 1))`, \[-2.5\]))

### md:eval(md:native(`floor(decimal(-25, 1))`, \[-2.5\]), ?D3)

- md:eval(md:native(`floor(decimal(-25, 1))`, \[-2.5\]), -3)

### md:all\_native(\[-2.5\])

No.

### md:eval(`floor(decimal(-25, 1))`, ?E3)

- md:eval(`floor(decimal(-25, 1))`, -3)

### md:eval\_args(\[-2.5\], ?F3)

- md:eval\_args(\[-2.5\], \[-2.5\])

### md:apply(floor, \[-2.5\], ?G3)

- md:apply(floor, \[-2.5\], -3)

### md:calculate(floor, \[-2.5\], ?H3)

- md:calculate(floor, \[-2.5\], -3)

### md:srl\_unary(floor, -2.5, ?I3)

- md:srl\_unary(floor, -2.5, -3)

### md:srl\_float\_operand(-2.5)

No.

### md:is(?J3, md:native(`ceil(decimal(-25, 1))`, \[-2.5\]))

- md:is(-2, md:native(`ceil(decimal(-25, 1))`, \[-2.5\]))

### md:eval(md:native(`ceil(decimal(-25, 1))`, \[-2.5\]), ?K3)

- md:eval(md:native(`ceil(decimal(-25, 1))`, \[-2.5\]), -2)

### md:eval(`ceil(decimal(-25, 1))`, ?L3)

- md:eval(`ceil(decimal(-25, 1))`, -2)

### md:apply(ceil, \[-2.5\], ?M3)

- md:apply(ceil, \[-2.5\], -2)

### md:calculate(ceil, \[-2.5\], ?N3)

- md:calculate(ceil, \[-2.5\], -2)

### md:srl\_unary(ceil, -2.5, ?O3)

- md:srl\_unary(ceil, -2.5, -2)

### md:is(?P3, md:native(`round(decimal(-25, 1))`, \[-2.5\]))

- md:is(-2, md:native(`round(decimal(-25, 1))`, \[-2.5\]))

### md:eval(md:native(`round(decimal(-25, 1))`, \[-2.5\]), ?Q3)

- md:eval(md:native(`round(decimal(-25, 1))`, \[-2.5\]), -2)

### md:eval(`round(decimal(-25, 1))`, ?R3)

- md:eval(`round(decimal(-25, 1))`, -2)

### md:apply(round, \[-2.5\], ?S3)

- md:apply(round, \[-2.5\], -2)

### md:calculate(round, \[-2.5\], ?T3)

- md:calculate(round, \[-2.5\], -2)

### md:srl\_decimal\_round(-3, 5, 10, ?U3)

- md:srl\_decimal\_round(-3, 5, 10, -2)

### md:srl\_decimal\_round\_(0, -3, ?V3)

- md:srl\_decimal\_round\_(0, -3, -2)

### question 4(?W3, ?X3, ?Y3)

- question 4(-42, 30, 6)

### gcd(?Z3, ?A4, ?B4)

- gcd(-42, 30, 6)

### step(?C4, ?D4, ?E4, ?F4, 0)

- step(3, -42, 30, 6, 0)

### md:number(-42)

Yes.

### md:is(?G4, md:native(`abs(-42)`, \[-42\]))

- md:is(42, md:native(`abs(-42)`, \[-42\]))

### md:eval(md:native(`abs(-42)`, \[-42\]), ?H4)

- md:eval(md:native(`abs(-42)`, \[-42\]), 42)

### md:all\_native(\[-42\])

Yes.

### md:number(30)

Yes.

### md:is(?I4, md:native(`abs(30)`, \[30\]))

- md:is(30, md:native(`abs(30)`, \[30\]))

### md:eval(md:native(`abs(30)`, \[30\]), ?J4)

- md:eval(md:native(`abs(30)`, \[30\]), 30)

### md:all\_native(\[30\])

Yes.

### step(?K4, ?L4, ?M4, ?N4, ?O4)

- step(0, -42, 30, 42, 30)
- step(1, -42, 30, 30, 12)
- step(2, -42, 30, 12, 6)
- step(3, -42, 30, 6, 0)

### md:ordered(30)

Yes.

### md:compare(gt, 30, 0)

Yes.

### md:order(30, 0, ?P4)

- md:order(30, 0, "\>")

### md:srl\_compare(30, 0, ?Q4)

- md:srl\_compare(30, 0, "\>")

### md:number(0)

Yes.

### md:is(?R4, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?S4)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(20)

Yes.

### md:number(20)

Yes.

### md:compare(le, 1, 20)

Yes.

### md:order(1, 20, ?T4)

- md:order(1, 20, "\<")

### md:srl\_compare(1, 20, ?U4)

- md:srl\_compare(1, 20, "\<")

### md:number(42)

Yes.

### md:is(?V4, md:native(`mod(42, 30)`, \[42, 30\]))

- md:is(12, md:native(`mod(42, 30)`, \[42, 30\]))

### md:eval(md:native(`mod(42, 30)`, \[42, 30\]), ?W4)

- md:eval(md:native(`mod(42, 30)`, \[42, 30\]), 12)

### md:all\_native(\[42, 30\])

Yes.

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:compare(gt, 12, 0)

Yes.

### md:order(12, 0, ?X4)

- md:order(12, 0, "\>")

### md:srl\_compare(12, 0, ?Y4)

- md:srl\_compare(12, 0, "\>")

### md:number(1)

Yes.

### md:is(?R4, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?Z4)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 20)

Yes.

### md:order(2, 20, ?A5)

- md:order(2, 20, "\<")

### md:srl\_compare(2, 20, ?B5)

- md:srl\_compare(2, 20, "\<")

### md:is(?V4, md:native(`mod(30, 12)`, \[30, 12\]))

- md:is(6, md:native(`mod(30, 12)`, \[30, 12\]))

### md:eval(md:native(`mod(30, 12)`, \[30, 12\]), ?C5)

- md:eval(md:native(`mod(30, 12)`, \[30, 12\]), 6)

### md:all\_native(\[30, 12\])

Yes.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?D5)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?E5)

- md:srl\_compare(6, 0, "\>")

### md:number(2)

Yes.

### md:is(?R4, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?F5)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 20)

Yes.

### md:order(3, 20, ?G5)

- md:order(3, 20, "\<")

### md:srl\_compare(3, 20, ?H5)

- md:srl\_compare(3, 20, "\<")

### md:is(?V4, md:native(`mod(12, 6)`, \[12, 6\]))

- md:is(0, md:native(`mod(12, 6)`, \[12, 6\]))

### md:eval(md:native(`mod(12, 6)`, \[12, 6\]), ?I5)

- md:eval(md:native(`mod(12, 6)`, \[12, 6\]), 0)

### md:all\_native(\[12, 6\])

Yes.

### md:ordered(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?J5)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?K5)

- md:srl\_compare(0, 0, "=")

### question 5(?L5, ?M5, ?N5, ?O5, ?P5)

- question 5(13, 6, 4, 15, 11)

### combined(?Q5, ?R5, ?S5, ?T5, ?U5)

- combined(13, 6, 4, 15, 11)

### bit(?V5, ?W5, ?X5, 0, 0, ?Y5, ?Z5, ?A6)

- bit(4, 13, 6, 0, 0, 16, 4, 15)

### md:number(15)

Yes.

### md:number(4)

Yes.

### md:is(?B6, md:native(`sub(15, 4)`, \[15, 4\]))

- md:is(11, md:native(`sub(15, 4)`, \[15, 4\]))

### md:eval(md:native(`sub(15, 4)`, \[15, 4\]), ?C6)

- md:eval(md:native(`sub(15, 4)`, \[15, 4\]), 11)

### md:all\_native(\[15, 4\])

Yes.

### bit(?D6, ?E6, ?F6, ?G6, ?H6, ?I6, ?J6, ?K6)

- bit(0, 13, 6, 13, 6, 1, 0, 0)
- bit(1, 13, 6, 6, 3, 2, 0, 1)
- bit(2, 13, 6, 3, 1, 4, 0, 3)
- bit(3, 13, 6, 1, 0, 8, 4, 7)
- bit(4, 13, 6, 0, 0, 16, 4, 15)

### md:number(13)

Yes.

### md:compare(gt, md:native(`add(13, 6)`, \[13, 6\]), 0)

Yes.

### md:eval(md:native(`add(13, 6)`, \[13, 6\]), ?L6)

- md:eval(md:native(`add(13, 6)`, \[13, 6\]), 19)

### md:all\_native(\[13, 6\])

Yes.

### md:order(19, 0, ?M6)

- md:order(19, 0, "\>")

### md:srl\_compare(19, 0, ?N6)

- md:srl\_compare(19, 0, "\>")

### md:is(?O6, md:native(`mod(13, 2)`, \[13\]))

- md:is(1, md:native(`mod(13, 2)`, \[13\]))

### md:eval(md:native(`mod(13, 2)`, \[13\]), ?P6)

- md:eval(md:native(`mod(13, 2)`, \[13\]), 1)

### md:all\_native(\[13\])

Yes.

### md:is(?Q6, md:native(`mod(6, 2)`, \[6\]))

- md:is(0, md:native(`mod(6, 2)`, \[6\]))

### md:eval(md:native(`mod(6, 2)`, \[6\]), ?R6)

- md:eval(md:native(`mod(6, 2)`, \[6\]), 0)

### md:all\_native(\[6\])

Yes.

### md:is(?S6, `div(struct('md:native', sub(13, 1), [13, 1]), 2)`)

- md:is(6, `div(struct('md:native', sub(13, 1), [13, 1]), 2)`)

### md:eval(`div(struct('md:native', sub(13, 1), [13, 1]), 2)`, ?T6)

- md:eval(`div(struct('md:native', sub(13, 1), [13, 1]), 2)`, 6)

### md:eval\_args(\[md:native(`sub(13, 1)`, \[13, 1\]), 2\], ?U6)

- md:eval\_args(\[md:native(`sub(13, 1)`, \[13, 1\]), 2\], \[12, 2\])

### md:eval(md:native(`sub(13, 1)`, \[13, 1\]), ?V6)

- md:eval(md:native(`sub(13, 1)`, \[13, 1\]), 12)

### md:all\_native(\[13, 1\])

Yes.

### md:apply(div, \[12, 2\], ?W6)

- md:apply(div, \[12, 2\], 6)

### md:calculate(div, \[12, 2\], ?X6)

- md:calculate(div, \[12, 2\], 6)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(Y6, Z6)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?A7)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?B7)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?C7)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?D7)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(12, 2, 6, ?E7)

- md:srl\_decimal\_quotient\_sign(12, 2, 6, 6)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:shortest(6, 0, ?F7)

- md:shortest(6, 0, 6)

### md:is(?G7, `div(struct('md:native', sub(6, 0), [6, 0]), 2)`)

- md:is(3, `div(struct('md:native', sub(6, 0), [6, 0]), 2)`)

### md:eval(`div(struct('md:native', sub(6, 0), [6, 0]), 2)`, ?H7)

- md:eval(`div(struct('md:native', sub(6, 0), [6, 0]), 2)`, 3)

### md:eval\_args(\[md:native(`sub(6, 0)`, \[6, 0\]), 2\], ?I7)

- md:eval\_args(\[md:native(`sub(6, 0)`, \[6, 0\]), 2\], \[6, 2\])

### md:eval(md:native(`sub(6, 0)`, \[6, 0\]), ?J7)

- md:eval(md:native(`sub(6, 0)`, \[6, 0\]), 6)

### md:all\_native(\[6, 0\])

Yes.

### md:apply(div, \[6, 2\], ?K7)

- md:apply(div, \[6, 2\], 3)

### md:calculate(div, \[6, 2\], ?L7)

- md:calculate(div, \[6, 2\], 3)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(M7, N7)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_quotient\_sign(6, 2, 3, ?O7)

- md:srl\_decimal\_quotient\_sign(6, 2, 3, 3)

### md:shortest(3, 0, ?P7)

- md:shortest(3, 0, 3)

### md:is(?Q7, md:native(`mul(2, 1)`, \[1\]))

- md:is(2, md:native(`mul(2, 1)`, \[1\]))

### md:eval(md:native(`mul(2, 1)`, \[1\]), ?R7)

- md:eval(md:native(`mul(2, 1)`, \[1\]), 2)

### md:is(?S7, md:native(`add(0, mul(mul(1, 1), 0))`, \[0, 1, 1, 0\]))

- md:is(0, md:native(`add(0, mul(mul(1, 1), 0))`, \[0, 1, 1, 0\]))

### md:eval(md:native(`add(0, mul(mul(1, 1), 0))`, \[0, 1, 1, 0\]), ?T7)

- md:eval(md:native(`add(0, mul(mul(1, 1), 0))`, \[0, 1, 1, 0\]), 0)

### md:all\_native(\[0, 1, 1, 0\])

Yes.

### md:all\_native(\[1, 0\])

Yes.

### md:is(?U7, `add(0, mul(1, max(1, 0)))`)

- md:is(1, `add(0, mul(1, max(1, 0)))`)

### md:eval(`add(0, mul(1, max(1, 0)))`, ?V7)

- md:eval(`add(0, mul(1, max(1, 0)))`, 1)

### md:eval\_args(\[0, `mul(1, max(1, 0))`\], ?W7)

- md:eval\_args(\[0, `mul(1, max(1, 0))`\], \[0, 1\])

### md:eval(`mul(1, max(1, 0))`, ?X7)

- md:eval(`mul(1, max(1, 0))`, 1)

### md:eval\_args(\[1, `max(1, 0)`\], ?Y7)

- md:eval\_args(\[1, `max(1, 0)`\], \[1, 1\])

### md:eval(`max(1, 0)`, ?Z7)

- md:eval(`max(1, 0)`, 1)

### md:eval\_args(\[1, 0\], ?A8)

- md:eval\_args(\[1, 0\], \[1, 0\])

### md:apply(max, \[1, 0\], ?B8)

- md:apply(max, \[1, 0\], 1)

### md:calculate(max, \[1, 0\], ?C8)

- md:calculate(max, \[1, 0\], 1)

### md:order(1, 0, ?D8)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?E8)

- md:srl\_compare(1, 0, "\>")

### md:apply(mul, \[1, 1\], ?F8)

- md:apply(mul, \[1, 1\], 1)

### md:calculate(mul, \[1, 1\], ?G8)

- md:calculate(mul, \[1, 1\], 1)

### md:shortest(1, 0, ?H8)

- md:shortest(1, 0, 1)

### md:apply(add, \[0, 1\], ?I8)

- md:apply(add, \[0, 1\], 1)

### md:calculate(add, \[0, 1\], ?J8)

- md:calculate(add, \[0, 1\], 1)

### md:compare(gt, md:native(`add(6, 3)`, \[6, 3\]), 0)

Yes.

### md:eval(md:native(`add(6, 3)`, \[6, 3\]), ?K8)

- md:eval(md:native(`add(6, 3)`, \[6, 3\]), 9)

### md:all\_native(\[6, 3\])

Yes.

### md:order(9, 0, ?L8)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?M8)

- md:srl\_compare(9, 0, "\>")

### md:is(?Q6, md:native(`mod(3, 2)`, \[3\]))

- md:is(1, md:native(`mod(3, 2)`, \[3\]))

### md:eval(md:native(`mod(3, 2)`, \[3\]), ?N8)

- md:eval(md:native(`mod(3, 2)`, \[3\]), 1)

### md:all\_native(\[3\])

Yes.

### md:is(?G7, `div(struct('md:native', sub(3, 1), [3, 1]), 2)`)

- md:is(1, `div(struct('md:native', sub(3, 1), [3, 1]), 2)`)

### md:eval(`div(struct('md:native', sub(3, 1), [3, 1]), 2)`, ?O8)

- md:eval(`div(struct('md:native', sub(3, 1), [3, 1]), 2)`, 1)

### md:eval\_args(\[md:native(`sub(3, 1)`, \[3, 1\]), 2\], ?P8)

- md:eval\_args(\[md:native(`sub(3, 1)`, \[3, 1\]), 2\], \[2, 2\])

### md:eval(md:native(`sub(3, 1)`, \[3, 1\]), ?Q8)

- md:eval(md:native(`sub(3, 1)`, \[3, 1\]), 2)

### md:all\_native(\[3, 1\])

Yes.

### md:apply(div, \[2, 2\], ?R8)

- md:apply(div, \[2, 2\], 1)

### md:calculate(div, \[2, 2\], ?S8)

- md:calculate(div, \[2, 2\], 1)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(T8, U8)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?V8)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?W8)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?X8)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?Y8)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(2, 2, 1, ?Z8)

- md:srl\_decimal\_quotient\_sign(2, 2, 1, 1)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:is(?Q7, md:native(`mul(2, 2)`, \[2\]))

- md:is(4, md:native(`mul(2, 2)`, \[2\]))

### md:eval(md:native(`mul(2, 2)`, \[2\]), ?A9)

- md:eval(md:native(`mul(2, 2)`, \[2\]), 4)

### md:is(?S7, md:native(`add(0, mul(mul(2, 0), 1))`, \[0, 2, 0, 1\]))

- md:is(0, md:native(`add(0, mul(mul(2, 0), 1))`, \[0, 2, 0, 1\]))

### md:eval(md:native(`add(0, mul(mul(2, 0), 1))`, \[0, 2, 0, 1\]), ?B9)

- md:eval(md:native(`add(0, mul(mul(2, 0), 1))`, \[0, 2, 0, 1\]), 0)

### md:all\_native(\[0, 2, 0, 1\])

Yes.

### md:all\_native(\[0, 1\])

Yes.

### md:is(?U7, `add(1, mul(2, max(0, 1)))`)

- md:is(3, `add(1, mul(2, max(0, 1)))`)

### md:eval(`add(1, mul(2, max(0, 1)))`, ?C9)

- md:eval(`add(1, mul(2, max(0, 1)))`, 3)

### md:eval\_args(\[1, `mul(2, max(0, 1))`\], ?D9)

- md:eval\_args(\[1, `mul(2, max(0, 1))`\], \[1, 2\])

### md:eval(`mul(2, max(0, 1))`, ?E9)

- md:eval(`mul(2, max(0, 1))`, 2)

### md:eval\_args(\[2, `max(0, 1)`\], ?F9)

- md:eval\_args(\[2, `max(0, 1)`\], \[2, 1\])

### md:eval(`max(0, 1)`, ?G9)

- md:eval(`max(0, 1)`, 1)

### md:eval\_args(\[0, 1\], ?H9)

- md:eval\_args(\[0, 1\], \[0, 1\])

### md:apply(max, \[0, 1\], ?I9)

- md:apply(max, \[0, 1\], 1)

### md:calculate(max, \[0, 1\], ?J9)

- md:calculate(max, \[0, 1\], 1)

### md:order(0, 1, ?K9)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?L9)

- md:srl\_compare(0, 1, "\<")

### md:apply(mul, \[2, 1\], ?M9)

- md:apply(mul, \[2, 1\], 2)

### md:calculate(mul, \[2, 1\], ?N9)

- md:calculate(mul, \[2, 1\], 2)

### md:apply(add, \[1, 2\], ?O9)

- md:apply(add, \[1, 2\], 3)

### md:calculate(add, \[1, 2\], ?P9)

- md:calculate(add, \[1, 2\], 3)

### md:compare(gt, md:native(`add(3, 1)`, \[3, 1\]), 0)

Yes.

### md:eval(md:native(`add(3, 1)`, \[3, 1\]), ?Q9)

- md:eval(md:native(`add(3, 1)`, \[3, 1\]), 4)

### md:order(4, 0, ?R9)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?S9)

- md:srl\_compare(4, 0, "\>")

### md:is(?Q6, md:native(`mod(1, 2)`, \[1\]))

- md:is(1, md:native(`mod(1, 2)`, \[1\]))

### md:eval(md:native(`mod(1, 2)`, \[1\]), ?T9)

- md:eval(md:native(`mod(1, 2)`, \[1\]), 1)

### md:is(?G7, `div(struct('md:native', sub(1, 1), [1, 1]), 2)`)

- md:is(0, `div(struct('md:native', sub(1, 1), [1, 1]), 2)`)

### md:eval(`div(struct('md:native', sub(1, 1), [1, 1]), 2)`, ?U9)

- md:eval(`div(struct('md:native', sub(1, 1), [1, 1]), 2)`, 0)

### md:eval\_args(\[md:native(`sub(1, 1)`, \[1, 1\]), 2\], ?V9)

- md:eval\_args(\[md:native(`sub(1, 1)`, \[1, 1\]), 2\], \[0, 2\])

### md:eval(md:native(`sub(1, 1)`, \[1, 1\]), ?W9)

- md:eval(md:native(`sub(1, 1)`, \[1, 1\]), 0)

### md:all\_native(\[1, 1\])

Yes.

### md:apply(div, \[0, 2\], ?X9)

- md:apply(div, \[0, 2\], 0)

### md:calculate(div, \[0, 2\], ?Y9)

- md:calculate(div, \[0, 2\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(Z9, A10)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?B10)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?C10)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?D10)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?E10)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 2, 0, ?F10)

- md:srl\_decimal\_quotient\_sign(0, 2, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?G10)

- md:shortest(0, 0, 0)

### md:is(?Q7, md:native(`mul(2, 4)`, \[4\]))

- md:is(8, md:native(`mul(2, 4)`, \[4\]))

### md:eval(md:native(`mul(2, 4)`, \[4\]), ?H10)

- md:eval(md:native(`mul(2, 4)`, \[4\]), 8)

### md:all\_native(\[4\])

Yes.

### md:is(?S7, md:native(`add(0, mul(mul(4, 1), 1))`, \[0, 4, 1, 1\]))

- md:is(4, md:native(`add(0, mul(mul(4, 1), 1))`, \[0, 4, 1, 1\]))

### md:eval(md:native(`add(0, mul(mul(4, 1), 1))`, \[0, 4, 1, 1\]), ?I10)

- md:eval(md:native(`add(0, mul(mul(4, 1), 1))`, \[0, 4, 1, 1\]), 4)

### md:all\_native(\[0, 4, 1, 1\])

Yes.

### md:is(?U7, `add(3, mul(4, max(1, 1)))`)

- md:is(7, `add(3, mul(4, max(1, 1)))`)

### md:eval(`add(3, mul(4, max(1, 1)))`, ?J10)

- md:eval(`add(3, mul(4, max(1, 1)))`, 7)

### md:eval\_args(\[3, `mul(4, max(1, 1))`\], ?K10)

- md:eval\_args(\[3, `mul(4, max(1, 1))`\], \[3, 4\])

### md:eval(`mul(4, max(1, 1))`, ?L10)

- md:eval(`mul(4, max(1, 1))`, 4)

### md:eval\_args(\[4, `max(1, 1)`\], ?M10)

- md:eval\_args(\[4, `max(1, 1)`\], \[4, 1\])

### md:eval(`max(1, 1)`, ?N10)

- md:eval(`max(1, 1)`, 1)

### md:eval\_args(\[1, 1\], ?O10)

- md:eval\_args(\[1, 1\], \[1, 1\])

### md:apply(max, \[1, 1\], ?P10)

- md:apply(max, \[1, 1\], 1)

### md:calculate(max, \[1, 1\], ?Q10)

- md:calculate(max, \[1, 1\], 1)

### md:order(1, 1, ?R10)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?S10)

- md:srl\_compare(1, 1, "=")

### md:apply(mul, \[4, 1\], ?T10)

- md:apply(mul, \[4, 1\], 4)

### md:calculate(mul, \[4, 1\], ?U10)

- md:calculate(mul, \[4, 1\], 4)

### md:shortest(4, 0, ?V10)

- md:shortest(4, 0, 4)

### md:apply(add, \[3, 4\], ?W10)

- md:apply(add, \[3, 4\], 7)

### md:calculate(add, \[3, 4\], ?X10)

- md:calculate(add, \[3, 4\], 7)

### md:shortest(7, 0, ?Y10)

- md:shortest(7, 0, 7)

### md:compare(gt, md:native(`add(1, 0)`, \[1, 0\]), 0)

Yes.

### md:eval(md:native(`add(1, 0)`, \[1, 0\]), ?Z10)

- md:eval(md:native(`add(1, 0)`, \[1, 0\]), 1)

### md:is(?A11, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?B11)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:compare(le, 4, 20)

Yes.

### md:order(4, 20, ?C11)

- md:order(4, 20, "\<")

### md:srl\_compare(4, 20, ?D11)

- md:srl\_compare(4, 20, "\<")

### md:is(?Q6, md:native(`mod(0, 2)`, \[0\]))

- md:is(0, md:native(`mod(0, 2)`, \[0\]))

### md:eval(md:native(`mod(0, 2)`, \[0\]), ?E11)

- md:eval(md:native(`mod(0, 2)`, \[0\]), 0)

### md:is(?G7, `div(struct('md:native', sub(0, 0), [0, 0]), 2)`)

- md:is(0, `div(struct('md:native', sub(0, 0), [0, 0]), 2)`)

### md:eval(`div(struct('md:native', sub(0, 0), [0, 0]), 2)`, ?F11)

- md:eval(`div(struct('md:native', sub(0, 0), [0, 0]), 2)`, 0)

### md:eval\_args(\[md:native(`sub(0, 0)`, \[0, 0\]), 2\], ?G11)

- md:eval\_args(\[md:native(`sub(0, 0)`, \[0, 0\]), 2\], \[0, 2\])

### md:eval(md:native(`sub(0, 0)`, \[0, 0\]), ?H11)

- md:eval(md:native(`sub(0, 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:number(8)

Yes.

### md:is(?Q7, md:native(`mul(2, 8)`, \[8\]))

- md:is(16, md:native(`mul(2, 8)`, \[8\]))

### md:eval(md:native(`mul(2, 8)`, \[8\]), ?I11)

- md:eval(md:native(`mul(2, 8)`, \[8\]), 16)

### md:all\_native(\[8\])

Yes.

### md:is(?S7, md:native(`add(4, mul(mul(8, 1), 0))`, \[4, 8, 1, 0\]))

- md:is(4, md:native(`add(4, mul(mul(8, 1), 0))`, \[4, 8, 1, 0\]))

### md:eval(md:native(`add(4, mul(mul(8, 1), 0))`, \[4, 8, 1, 0\]), ?J11)

- md:eval(md:native(`add(4, mul(mul(8, 1), 0))`, \[4, 8, 1, 0\]), 4)

### md:all\_native(\[4, 8, 1, 0\])

Yes.

### md:is(?U7, `add(7, mul(8, max(1, 0)))`)

- md:is(15, `add(7, mul(8, max(1, 0)))`)

### md:eval(`add(7, mul(8, max(1, 0)))`, ?K11)

- md:eval(`add(7, mul(8, max(1, 0)))`, 15)

### md:eval\_args(\[7, `mul(8, max(1, 0))`\], ?L11)

- md:eval\_args(\[7, `mul(8, max(1, 0))`\], \[7, 8\])

### md:eval(`mul(8, max(1, 0))`, ?M11)

- md:eval(`mul(8, max(1, 0))`, 8)

### md:eval\_args(\[8, `max(1, 0)`\], ?N11)

- md:eval\_args(\[8, `max(1, 0)`\], \[8, 1\])

### md:apply(mul, \[8, 1\], ?O11)

- md:apply(mul, \[8, 1\], 8)

### md:calculate(mul, \[8, 1\], ?P11)

- md:calculate(mul, \[8, 1\], 8)

### md:shortest(8, 0, ?Q11)

- md:shortest(8, 0, 8)

### md:apply(add, \[7, 8\], ?R11)

- md:apply(add, \[7, 8\], 15)

### md:calculate(add, \[7, 8\], ?S11)

- md:calculate(add, \[7, 8\], 15)

### md:shortest(15, 0, ?T11)

- md:shortest(15, 0, 15)

### md:compare(gt, md:native(`add(0, 0)`, \[0, 0\]), 0)

No.

### md:eval(md:native(`add(0, 0)`, \[0, 0\]), ?U11)

- md:eval(md:native(`add(0, 0)`, \[0, 0\]), 0)

### question 6(?V11, ?W11, ?X11)

- question 6(13, 104, 1)

### shifted(?Y11, ?Z11, ?A12)

- shifted(13, 104, 1)

### md:is(?B12, md:native(`mul(13, pow(2, 3))`, \[13\]))

- md:is(104, md:native(`mul(13, pow(2, 3))`, \[13\]))

### md:eval(md:native(`mul(13, pow(2, 3))`, \[13\]), ?C12)

- md:eval(md:native(`mul(13, pow(2, 3))`, \[13\]), 104)

### md:is(?D12, `floor(div(13, struct('md:native', pow(2, 3), [])))`)

- md:is(1, `floor(div(13, struct('md:native', pow(2, 3), [])))`)

### md:eval(`floor(div(13, struct('md:native', pow(2, 3), [])))`, ?E12)

- md:eval(`floor(div(13, struct('md:native', pow(2, 3), [])))`, 1)

### md:eval\_args(\[`div(13, struct('md:native', pow(2, 3), []))`\], ?F12)

- md:eval\_args(\[`div(13, struct('md:native', pow(2, 3), []))`\], \[1.625\])

### md:eval(`div(13, struct('md:native', pow(2, 3), []))`, ?G12)

- md:eval(`div(13, struct('md:native', pow(2, 3), []))`, 1.625)

### md:eval\_args(\[13, md:native(`pow(2, 3)`, "\[\]")\], ?H12)

- md:eval\_args(\[13, md:native(`pow(2, 3)`, "\[\]")\], \[13, 8\])

### md:eval(md:native(`pow(2, 3)`, "\[\]"), ?I12)

- md:eval(md:native(`pow(2, 3)`, "\[\]"), 8)

### md:apply(div, \[13, 8\], ?J12)

- md:apply(div, \[13, 8\], 1.625)

### md:calculate(div, \[13, 8\], ?K12)

- md:calculate(div, \[13, 8\], 1.625)

### md:srl\_calculate(div, `decimal(13, 0)`, `decimal(8, 0)`, `decimal(L12, M12)`)

- md:srl\_calculate(div, `decimal(13, 0)`, `decimal(8, 0)`, 1.625)

### md:srl\_decimal\_places(8, 13, ?N12)

- md:srl\_decimal\_places(8, 13, 3)

### md:srl\_decimal\_factors(8, 2, 0, ?O12, ?P12)

- md:srl\_decimal\_factors(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(8, 2, 0, ?Q12, ?R12)

- md:srl\_decimal\_factors\_(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(4, 2, 1, ?S12, ?T12)

- md:srl\_decimal\_factors\_(4, 2, 1, 1, 3)

### md:srl\_decimal\_factors\_(2, 2, 2, ?U12, ?V12)

- md:srl\_decimal\_factors\_(2, 2, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 2, 3, ?W12, ?X12)

- md:srl\_decimal\_factors\_(1, 2, 3, 1, 3)

### md:srl\_decimal\_precision(1, 13, 8, 3, 0, ?Y12)

- md:srl\_decimal\_precision(1, 13, 8, 3, 0, 3)

### md:srl\_decimal\_round(1625, 0, 8, ?Z12)

- md:srl\_decimal\_round(1625, 0, 8, 1625)

### md:srl\_decimal\_round\_(-8, 1625, ?A13)

- md:srl\_decimal\_round\_(-8, 1625, 1625)

### md:srl\_decimal\_quotient\_sign(13, 8, 1625, ?B13)

- md:srl\_decimal\_quotient\_sign(13, 8, 1625, 1625)

### md:srl\_float\_operand(`decimal(13, 0)`)

No.

### md:shortest(1625, 3, ?C13)

- md:shortest(1625, 3, 1.625)

### md:apply(floor, \[1.625\], ?D13)

- md:apply(floor, \[1.625\], 1)

### md:calculate(floor, \[1.625\], ?E13)

- md:calculate(floor, \[1.625\], 1)

### md:srl\_unary(floor, 1.625, ?F13)

- md:srl\_unary(floor, 1.625, 1)

### md:srl\_float\_operand(1.625)

No.

### question 7(?G13, ?H13)

- question 7(3, 18.849555922)

### circle(?I13, ?J13)

- circle(3, 18.849555922)

### md:is(?K13, `div(struct('md:native', round(mul(mul(mul(2, 'pi'), 3), 1000000000)), [3]), 1000000000)`)

- md:is(18.849555922, `div(struct('md:native', round(mul(mul(mul(2, 'pi'), 3), 1000000000)), [3]), 1000000000)`)

### md:eval(`div(struct('md:native', round(mul(mul(mul(2, 'pi'), 3), 1000000000)), [3]), 1000000000)`, ?L13)

- md:eval(`div(struct('md:native', round(mul(mul(mul(2, 'pi'), 3), 1000000000)), [3]), 1000000000)`, 18.849555922)

### md:eval\_args(\[md:native(`round(mul(mul(mul(2, 'pi'), 3), 1000000000))`, \[3\]), 1000000000\], ?M13)

- md:eval\_args(\[md:native(`round(mul(mul(mul(2, 'pi'), 3), 1000000000))`, \[3\]), 1000000000\], \[18849555922, 1000000000\])

### md:eval(md:native(`round(mul(mul(mul(2, 'pi'), 3), 1000000000))`, \[3\]), ?N13)

- md:eval(md:native(`round(mul(mul(mul(2, 'pi'), 3), 1000000000))`, \[3\]), 18849555922)

### md:apply(div, \[18849555922, 1000000000\], ?O13)

- md:apply(div, \[18849555922, 1000000000\], 18.849555922)

### md:calculate(div, \[18849555922, 1000000000\], ?P13)

- md:calculate(div, \[18849555922, 1000000000\], 18.849555922)

### md:srl\_calculate(div, `decimal(18849555922, 0)`, `decimal(1000000000, 0)`, `decimal(Q13, R13)`)

- md:srl\_calculate(div, `decimal(18849555922, 0)`, `decimal(1000000000, 0)`, 18.849555922)

### md:srl\_decimal\_places(500000000, 9424777961, ?S13)

- md:srl\_decimal\_places(500000000, 9424777961, 9)

### md:srl\_decimal\_factors(500000000, 2, 0, ?T13, ?U13)

- md:srl\_decimal\_factors(500000000, 2, 0, 1953125, 8)

### md:srl\_decimal\_factors\_(500000000, 2, 0, ?V13, ?W13)

- md:srl\_decimal\_factors\_(500000000, 2, 0, 1953125, 8)

### md:srl\_decimal\_factors\_(250000000, 2, 1, ?X13, ?Y13)

- md:srl\_decimal\_factors\_(250000000, 2, 1, 1953125, 8)

### md:srl\_decimal\_factors\_(125000000, 2, 2, ?Z13, ?A14)

- md:srl\_decimal\_factors\_(125000000, 2, 2, 1953125, 8)

### md:srl\_decimal\_factors\_(62500000, 2, 3, ?B14, ?C14)

- md:srl\_decimal\_factors\_(62500000, 2, 3, 1953125, 8)

### md:srl\_decimal\_factors\_(31250000, 2, 4, ?D14, ?E14)

- md:srl\_decimal\_factors\_(31250000, 2, 4, 1953125, 8)

### md:srl\_decimal\_factors\_(15625000, 2, 5, ?F14, ?G14)

- md:srl\_decimal\_factors\_(15625000, 2, 5, 1953125, 8)

### md:srl\_decimal\_factors\_(7812500, 2, 6, ?H14, ?I14)

- md:srl\_decimal\_factors\_(7812500, 2, 6, 1953125, 8)

### md:srl\_decimal\_factors\_(3906250, 2, 7, ?J14, ?K14)

- md:srl\_decimal\_factors\_(3906250, 2, 7, 1953125, 8)

### md:srl\_decimal\_factors\_(1953125, 2, 8, ?L14, ?M14)

- md:srl\_decimal\_factors\_(1953125, 2, 8, 1953125, 8)

### md:srl\_decimal\_factors(1953125, 5, 0, ?N14, ?O14)

- md:srl\_decimal\_factors(1953125, 5, 0, 1, 9)

### md:srl\_decimal\_factors\_(1953125, 5, 0, ?P14, ?Q14)

- md:srl\_decimal\_factors\_(1953125, 5, 0, 1, 9)

### md:srl\_decimal\_factors\_(390625, 5, 1, ?R14, ?S14)

- md:srl\_decimal\_factors\_(390625, 5, 1, 1, 9)

### md:srl\_decimal\_factors\_(78125, 5, 2, ?T14, ?U14)

- md:srl\_decimal\_factors\_(78125, 5, 2, 1, 9)

### md:srl\_decimal\_factors\_(15625, 5, 3, ?V14, ?W14)

- md:srl\_decimal\_factors\_(15625, 5, 3, 1, 9)

### md:srl\_decimal\_factors\_(3125, 5, 4, ?X14, ?Y14)

- md:srl\_decimal\_factors\_(3125, 5, 4, 1, 9)

### md:srl\_decimal\_factors\_(625, 5, 5, ?Z14, ?A15)

- md:srl\_decimal\_factors\_(625, 5, 5, 1, 9)

### md:srl\_decimal\_factors\_(125, 5, 6, ?B15, ?C15)

- md:srl\_decimal\_factors\_(125, 5, 6, 1, 9)

### md:srl\_decimal\_factors\_(25, 5, 7, ?D15, ?E15)

- md:srl\_decimal\_factors\_(25, 5, 7, 1, 9)

### md:srl\_decimal\_factors\_(5, 5, 8, ?F15, ?G15)

- md:srl\_decimal\_factors\_(5, 5, 8, 1, 9)

### md:srl\_decimal\_factors\_(1, 5, 9, ?H15, ?I15)

- md:srl\_decimal\_factors\_(1, 5, 9, 1, 9)

### md:srl\_decimal\_precision(1, 9424777961, 500000000, 8, 9, ?J15)

- md:srl\_decimal\_precision(1, 9424777961, 500000000, 8, 9, 9)

### md:srl\_decimal\_round(18849555922, 0, 500000000, ?K15)

- md:srl\_decimal\_round(18849555922, 0, 500000000, 18849555922)

### md:srl\_decimal\_round\_(-500000000, 18849555922, ?L15)

- md:srl\_decimal\_round\_(-500000000, 18849555922, 18849555922)

### md:srl\_decimal\_quotient\_sign(18849555922, 1000000000, 18849555922, ?M15)

- md:srl\_decimal\_quotient\_sign(18849555922, 1000000000, 18849555922, 18849555922)

### md:srl\_float\_operand(`decimal(18849555922, 0)`)

No.

### md:shortest(18849555922, 9, ?N15)

- md:shortest(18849555922, 9, 18.849555922)

### check 1 holds(?O15, ?P15, ?Q15, ?R15, ?S15)

- check 1 holds(-7, 3, toward zero, -2, -1)
- check 1 holds(7, 3, toward zero, 2, 1)
- check 1 holds(-7, 3, down, -3, 2)
- check 1 holds(7, 3, down, 2, 1)

### md:number(-2)

Yes.

### md:number(-1)

Yes.

### md:compare(eq, md:native(`add(mul(-2, 3), -1)`, \[-2, 3, -1\]), -7)

Yes.

### md:eval(md:native(`add(mul(-2, 3), -1)`, \[-2, 3, -1\]), ?T15)

- md:eval(md:native(`add(mul(-2, 3), -1)`, \[-2, 3, -1\]), -7)

### md:all\_native(\[-2, 3, -1\])

Yes.

### md:all\_native(\[-1\])

Yes.

### md:order(-7, -7, ?U15)

- md:order(-7, -7, "=")

### md:srl\_compare(-7, -7, ?V15)

- md:srl\_compare(-7, -7, "=")

### md:compare(lt, md:native(`abs(-1)`, \[-1\]), 3)

Yes.

### md:eval(md:native(`abs(-1)`, \[-1\]), ?W15)

- md:eval(md:native(`abs(-1)`, \[-1\]), 1)

### md:order(1, 3, ?X15)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?Y15)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]), 7)

Yes.

### md:eval(md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]), ?Z15)

- md:eval(md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]), 7)

### md:all\_native(\[2, 3, 1\])

Yes.

### md:order(7, 7, ?A16)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?B16)

- md:srl\_compare(7, 7, "=")

### md:compare(lt, md:native(`abs(1)`, \[1\]), 3)

Yes.

### md:eval(md:native(`abs(1)`, \[1\]), ?C16)

- md:eval(md:native(`abs(1)`, \[1\]), 1)

### md:number(-3)

Yes.

### md:compare(eq, md:native(`add(mul(-3, 3), 2)`, \[-3, 3, 2\]), -7)

Yes.

### md:eval(md:native(`add(mul(-3, 3), 2)`, \[-3, 3, 2\]), ?D16)

- md:eval(md:native(`add(mul(-3, 3), 2)`, \[-3, 3, 2\]), -7)

### md:all\_native(\[-3, 3, 2\])

Yes.

### md:compare(lt, md:native(`abs(2)`, \[2\]), 3)

Yes.

### md:eval(md:native(`abs(2)`, \[2\]), ?E16)

- md:eval(md:native(`abs(2)`, \[2\]), 2)

### md:order(2, 3, ?F16)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?G16)

- md:srl\_compare(2, 3, "\<")

### check 1 fails(?H16, ?I16, ?J16, ?K16, ?L16)

No answers.

### check 1 holds(-7, 3, toward zero, -2, -1)

Yes.

### check 1 holds(7, 3, toward zero, 2, 1)

Yes.

### check 1 holds(-7, 3, down, -3, 2)

Yes.

### check 1 holds(7, 3, down, 2, 1)

Yes.

### check 2 holds(?M16, ?N16, ?O16)

- check 2 holds(-42, 30, 6)

### md:compare(eq, md:native(`mod(-42, 6)`, \[-42, 6\]), 0)

Yes.

### md:eval(md:native(`mod(-42, 6)`, \[-42, 6\]), ?P16)

- md:eval(md:native(`mod(-42, 6)`, \[-42, 6\]), 0)

### md:all\_native(\[-42, 6\])

Yes.

### md:compare(eq, md:native(`mod(30, 6)`, \[30, 6\]), 0)

Yes.

### md:eval(md:native(`mod(30, 6)`, \[30, 6\]), ?Q16)

- md:eval(md:native(`mod(30, 6)`, \[30, 6\]), 0)

### md:all\_native(\[30, 6\])

Yes.

### check 2 fails(?R16, ?S16, ?T16)

No answers.

### check 2 holds(-42, 30, 6)

Yes.

### check 3 holds(?U16, ?V16, ?W16, ?X16, ?Y16)

- check 3 holds(13, 6, 4, 15, 11)

### md:compare(eq, md:native(`add(4, 15)`, \[4, 15\]), md:native(`add(13, 6)`, \[13, 6\]))

Yes.

### md:eval(md:native(`add(4, 15)`, \[4, 15\]), ?Z16)

- md:eval(md:native(`add(4, 15)`, \[4, 15\]), 19)

### md:all\_native(\[4, 15\])

Yes.

### md:order(19, 19, ?A17)

- md:order(19, 19, "=")

### md:srl\_compare(19, 19, ?B17)

- md:srl\_compare(19, 19, "=")

### check 3 fails(?C17, ?D17, ?E17, ?F17, ?G17)

No answers.

### check 3 holds(13, 6, 4, 15, 11)

Yes.

### check 4 holds(?H17, ?I17)

- check 4 holds(3, 18.849555922)

### md:number(18.849555922)

Yes.

### md:compare(lt, `abs(sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), [])))`, 0.00000001)

Yes.

### md:eval(`abs(sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), [])))`, ?J17)

- md:eval(`abs(sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), [])))`, 1.5374723716377048e-10)

### md:eval\_args(\[`sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), []))`\], ?K17)

- md:eval\_args(\[`sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), []))`\], \[1.5374723716377048e-10\])

### md:eval(`sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), []))`, ?L17)

- md:eval(`sub(div(decimal(18849555922, 9), 3), struct('md:native', mul(2, 'pi'), []))`, 1.5374723716377048e-10)

### md:eval\_args(\[`div(decimal(18849555922, 9), 3)`, md:native(`mul(2, 'pi')`, "\[\]")\], ?M17)

- md:eval\_args(\[`div(decimal(18849555922, 9), 3)`, md:native(`mul(2, 'pi')`, "\[\]")\], \[6.2831853073333333333333333333333333, 6.283185307179586e0\])

### md:eval(`div(decimal(18849555922, 9), 3)`, ?N17)

- md:eval(`div(decimal(18849555922, 9), 3)`, 6.2831853073333333333333333333333333)

### md:eval\_args(\[18.849555922, 3\], ?O17)

- md:eval\_args(\[18.849555922, 3\], \[18.849555922, 3\])

### md:apply(div, \[18.849555922, 3\], ?P17)

- md:apply(div, \[18.849555922, 3\], 6.2831853073333333333333333333333333)

### md:calculate(div, \[18.849555922, 3\], ?Q17)

- md:calculate(div, \[18.849555922, 3\], 6.2831853073333333333333333333333333)

### md:srl\_calculate(div, 18.849555922, `decimal(3, 0)`, `decimal(R17, S17)`)

- md:srl\_calculate(div, 18.849555922, `decimal(3, 0)`, 6.2831853073333333333333333333333333)

### md:srl\_decimal\_places(1500000000, 9424777961, ?T17)

- md:srl\_decimal\_places(1500000000, 9424777961, 34)

### md:srl\_decimal\_factors(1500000000, 2, 0, ?U17, ?V17)

- md:srl\_decimal\_factors(1500000000, 2, 0, 5859375, 8)

### md:srl\_decimal\_factors\_(1500000000, 2, 0, ?W17, ?X17)

- md:srl\_decimal\_factors\_(1500000000, 2, 0, 5859375, 8)

### md:srl\_decimal\_factors\_(750000000, 2, 1, ?Y17, ?Z17)

- md:srl\_decimal\_factors\_(750000000, 2, 1, 5859375, 8)

### md:srl\_decimal\_factors\_(375000000, 2, 2, ?A18, ?B18)

- md:srl\_decimal\_factors\_(375000000, 2, 2, 5859375, 8)

### md:srl\_decimal\_factors\_(187500000, 2, 3, ?C18, ?D18)

- md:srl\_decimal\_factors\_(187500000, 2, 3, 5859375, 8)

### md:srl\_decimal\_factors\_(93750000, 2, 4, ?E18, ?F18)

- md:srl\_decimal\_factors\_(93750000, 2, 4, 5859375, 8)

### md:srl\_decimal\_factors\_(46875000, 2, 5, ?G18, ?H18)

- md:srl\_decimal\_factors\_(46875000, 2, 5, 5859375, 8)

### md:srl\_decimal\_factors\_(23437500, 2, 6, ?I18, ?J18)

- md:srl\_decimal\_factors\_(23437500, 2, 6, 5859375, 8)

### md:srl\_decimal\_factors\_(11718750, 2, 7, ?K18, ?L18)

- md:srl\_decimal\_factors\_(11718750, 2, 7, 5859375, 8)

### md:srl\_decimal\_factors\_(5859375, 2, 8, ?M18, ?N18)

- md:srl\_decimal\_factors\_(5859375, 2, 8, 5859375, 8)

### md:srl\_decimal\_factors(5859375, 5, 0, ?O18, ?P18)

- md:srl\_decimal\_factors(5859375, 5, 0, 3, 9)

### md:srl\_decimal\_factors\_(5859375, 5, 0, ?Q18, ?R18)

- md:srl\_decimal\_factors\_(5859375, 5, 0, 3, 9)

### md:srl\_decimal\_factors\_(1171875, 5, 1, ?S18, ?T18)

- md:srl\_decimal\_factors\_(1171875, 5, 1, 3, 9)

### md:srl\_decimal\_factors\_(234375, 5, 2, ?U18, ?V18)

- md:srl\_decimal\_factors\_(234375, 5, 2, 3, 9)

### md:srl\_decimal\_factors\_(46875, 5, 3, ?W18, ?X18)

- md:srl\_decimal\_factors\_(46875, 5, 3, 3, 9)

### md:srl\_decimal\_factors\_(9375, 5, 4, ?Y18, ?Z18)

- md:srl\_decimal\_factors\_(9375, 5, 4, 3, 9)

### md:srl\_decimal\_factors\_(1875, 5, 5, ?A19, ?B19)

- md:srl\_decimal\_factors\_(1875, 5, 5, 3, 9)

### md:srl\_decimal\_factors\_(375, 5, 6, ?C19, ?D19)

- md:srl\_decimal\_factors\_(375, 5, 6, 3, 9)

### md:srl\_decimal\_factors\_(75, 5, 7, ?E19, ?F19)

- md:srl\_decimal\_factors\_(75, 5, 7, 3, 9)

### md:srl\_decimal\_factors\_(15, 5, 8, ?G19, ?H19)

- md:srl\_decimal\_factors\_(15, 5, 8, 3, 9)

### md:srl\_decimal\_factors\_(3, 5, 9, ?I19, ?J19)

- md:srl\_decimal\_factors\_(3, 5, 9, 3, 9)

### md:srl\_decimal\_precision(3, 9424777961, 1500000000, 8, 9, ?K19)

- md:srl\_decimal\_precision(3, 9424777961, 1500000000, 8, 9, 34)

### md:srl\_length(\["9", "4", "2", "4", "7", "7", "7", "9", "6", "1"\], ?L19)

- md:srl\_length(\["9", "4", "2", "4", "7", "7", "7", "9", "6", "1"\], 10)

### md:srl\_length\_(\["9", "4", "2", "4", "7", "7", "7", "9", "6", "1"\], 0, ?M19)

- md:srl\_length\_(\["9", "4", "2", "4", "7", "7", "7", "9", "6", "1"\], 0, 10)

### md:srl\_length\_(\["4", "2", "4", "7", "7", "7", "9", "6", "1"\], 1, ?N19)

- md:srl\_length\_(\["4", "2", "4", "7", "7", "7", "9", "6", "1"\], 1, 10)

### md:srl\_length\_(\["2", "4", "7", "7", "7", "9", "6", "1"\], 2, ?O19)

- md:srl\_length\_(\["2", "4", "7", "7", "7", "9", "6", "1"\], 2, 10)

### md:srl\_length\_(\["4", "7", "7", "7", "9", "6", "1"\], 3, ?P19)

- md:srl\_length\_(\["4", "7", "7", "7", "9", "6", "1"\], 3, 10)

### md:srl\_length\_(\["7", "7", "7", "9", "6", "1"\], 4, ?Q19)

- md:srl\_length\_(\["7", "7", "7", "9", "6", "1"\], 4, 10)

### md:srl\_length\_(\["7", "7", "9", "6", "1"\], 5, ?R19)

- md:srl\_length\_(\["7", "7", "9", "6", "1"\], 5, 10)

### md:srl\_length\_(\["7", "9", "6", "1"\], 6, ?S19)

- md:srl\_length\_(\["7", "9", "6", "1"\], 6, 10)

### md:srl\_length\_(\["9", "6", "1"\], 7, ?T19)

- md:srl\_length\_(\["9", "6", "1"\], 7, 10)

### md:srl\_length\_(\["6", "1"\], 8, ?U19)

- md:srl\_length\_(\["6", "1"\], 8, 10)

### md:srl\_length\_(\["1"\], 9, ?V19)

- md:srl\_length\_(\["1"\], 9, 10)

### md:srl\_length\_("\[\]", 10, ?W19)

- md:srl\_length\_("\[\]", 10, 10)

### md:srl\_length(\["1", "5", "0", "0", "0", "0", "0", "0", "0", "0"\], ?X19)

- md:srl\_length(\["1", "5", "0", "0", "0", "0", "0", "0", "0", "0"\], 10)

### md:srl\_length\_(\["1", "5", "0", "0", "0", "0", "0", "0", "0", "0"\], 0, ?Y19)

- md:srl\_length\_(\["1", "5", "0", "0", "0", "0", "0", "0", "0", "0"\], 0, 10)

### md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0", "0", "0"\], 1, ?Z19)

- md:srl\_length\_(\["5", "0", "0", "0", "0", "0", "0", "0", "0"\], 1, 10)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0"\], 2, ?A20)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0", "0"\], 2, 10)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0"\], 3, ?B20)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0", "0"\], 3, 10)

### md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 4, ?C20)

- md:srl\_length\_(\["0", "0", "0", "0", "0", "0"\], 4, 10)

### md:srl\_length\_(\["0", "0", "0", "0", "0"\], 5, ?D20)

- md:srl\_length\_(\["0", "0", "0", "0", "0"\], 5, 10)

### md:srl\_length\_(\["0", "0", "0", "0"\], 6, ?E20)

- md:srl\_length\_(\["0", "0", "0", "0"\], 6, 10)

### md:srl\_length\_(\["0", "0", "0"\], 7, ?F20)

- md:srl\_length\_(\["0", "0", "0"\], 7, 10)

### md:srl\_length\_(\["0", "0"\], 8, ?G20)

- md:srl\_length\_(\["0", "0"\], 8, 10)

### md:srl\_length\_(\["0"\], 9, ?H20)

- md:srl\_length\_(\["0"\], 9, 10)

### md:srl\_decimal\_round(62831853073333333333333333333333333, 500000000, 1500000000, ?I20)

- md:srl\_decimal\_round(62831853073333333333333333333333333, 500000000, 1500000000, 62831853073333333333333333333333333)

### md:srl\_decimal\_round\_(-500000000, 62831853073333333333333333333333333, ?J20)

- md:srl\_decimal\_round\_(-500000000, 62831853073333333333333333333333333, 62831853073333333333333333333333333)

### md:srl\_decimal\_quotient\_sign(18849555922, 3000000000, 62831853073333333333333333333333333, ?K20)

- md:srl\_decimal\_quotient\_sign(18849555922, 3000000000, 62831853073333333333333333333333333, 62831853073333333333333333333333333)

### md:srl\_float\_operand(18.849555922)

No.

### md:shortest(62831853073333333333333333333333333, 34, ?L20)

- md:shortest(62831853073333333333333333333333333, 34, 6.2831853073333333333333333333333333)

### md:eval(md:native(`mul(2, 'pi')`, "\[\]"), ?M20)

- md:eval(md:native(`mul(2, 'pi')`, "\[\]"), 6.283185307179586e0)

### md:apply(sub, \[6.2831853073333333333333333333333333, 6.283185307179586e0\], ?N20)

- md:apply(sub, \[6.2831853073333333333333333333333333, 6.283185307179586e0\], 1.5374723716377048e-10)

### md:floats(\[6.2831853073333333333333333333333333, 6.283185307179586e0\], \[?O20, ?P20\])

- md:floats(\[6.2831853073333333333333333333333333, 6.283185307179586e0\], \[6.2831853073333335e0, 6.283185307179586e0\])

### md:float(6.2831853073333333333333333333333333, ?Q20)

- md:float(6.2831853073333333333333333333333333, 6.2831853073333335e0)

### md:srl\_float\_value(6.2831853073333333333333333333333333, ?R20)

- md:srl\_float\_value(6.2831853073333333333333333333333333, 6.2831853073333335e0)

### md:srl\_float\_operand(6.2831853073333333333333333333333333)

No.

### md:srl\_decimal\_lexical(6.2831853073333333333333333333333333, ?S20)

- md:srl\_decimal\_lexical(6.2831853073333333333333333333333333, "6.2831853073333333333333333333333333")

### md:srl\_decimal\_normal(6.2831853073333333333333333333333333, `decimal(T20, U20)`)

- md:srl\_decimal\_normal(6.2831853073333333333333333333333333, 6.2831853073333333333333333333333333)

### md:srl\_decimal\_normal\_(62831853073333333333333333333333333, 34, ?V20, ?W20)

- md:srl\_decimal\_normal\_(62831853073333333333333333333333333, 34, 62831853073333333333333333333333333, 34)

### md:srl\_point("62831853073333333333333333333333333", 35, 1, ?X20)

- md:srl\_point("62831853073333333333333333333333333", 35, 1, "6.2831853073333333333333333333333333")

### md:srl\_decimal\_prefix(62831853073333333333333333333333333, ?Y20)

- md:srl\_decimal\_prefix(62831853073333333333333333333333333, "")

### md:floats(\[6.283185307179586e0\], \[?Z20\])

- md:floats(\[6.283185307179586e0\], \[6.283185307179586e0\])

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(abs, \[1.5374723716377048e-10\], ?A21)

- md:apply(abs, \[1.5374723716377048e-10\], 1.5374723716377048e-10)

### md:order(1.5374723716377048e-10, 0.00000001, ?B21)

- md:order(1.5374723716377048e-10, 0.00000001, "\<")

### md:floats(\[1.5374723716377048e-10, 0.00000001\], \[?C21, ?D21\])

- md:floats(\[1.5374723716377048e-10, 0.00000001\], \[1.5374723716377048e-10, 1e-08\])

### md:floats(\[0.00000001\], \[?E21\])

- md:floats(\[0.00000001\], \[1e-08\])

### md:float(0.00000001, ?F21)

- md:float(0.00000001, 1e-08)

### md:srl\_float\_value(0.00000001, ?G21)

- md:srl\_float\_value(0.00000001, 1e-08)

### md:srl\_float\_operand(0.00000001)

No.

### md:srl\_decimal\_lexical(0.00000001, ?H21)

- md:srl\_decimal\_lexical(0.00000001, "0.00000001")

### md:srl\_decimal\_normal(0.00000001, `decimal(I21, J21)`)

- md:srl\_decimal\_normal(0.00000001, 0.00000001)

### md:srl\_decimal\_normal\_(1, 8, ?K21, ?L21)

- md:srl\_decimal\_normal\_(1, 8, 1, 8)

### md:srl\_point("1", 1, -7, ?M21)

- md:srl\_point("1", 1, -7, "0.00000001")

### md:srl\_zeros(7, ?N21)

- md:srl\_zeros(7, "0000000")

### md:srl\_zeros(6, ?O21)

- md:srl\_zeros(6, "000000")

### md:srl\_zeros(5, ?P21)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?Q21)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?R21)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?S21)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?T21)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?U21)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?V21)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(1.5374723716377048e-10, 1e-08, ?W21)

- md:srl\_compare(1.5374723716377048e-10, 1e-08, "\<")

### check 4 fails(?X21, ?Y21)

No answers.

### check 4 holds(3, 18.849555922)

Yes.

### size(-9007199254740993, 9007199254740993)

Yes.

### quotient(-7, 3, toward zero, -2, -1)

Yes.

### quotient(-7, 3, down, -3, 2)

Yes.

### quotient(7, 3, toward zero, 2, 1)

Yes.

### quotient(7, 3, down, 2, 1)

Yes.

### quotient(7, 3, toward zero, 3, -2)

No.

### quotient(-7, 3, toward zero, -3, 2)

No.

### rounded(-2.5, -3, -2, -2)

Yes.

### gcd(-42, 30, 6)

Yes.

### combined(13, 6, 4, 15, 11)

Yes.

### shifted(13, 104, 1)

Yes.

### circle(3, 18.849555922)

Yes.
