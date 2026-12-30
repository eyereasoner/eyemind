# Proof in Logic Markdown

## Answers

### banner(?product, ?sugar)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### suggest(?product, ?other, ?aisle)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### refused(?purpose)

- refused(marketing)

## Check results

### suggest(?product, ?other, ?aisle)

- [x] suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### banner(?product, ?sugar)

- [x] banner(Classic Tea Biscuits, 12)
- [x] banner(Dark Chocolate, 6)

### mayUse(?need, ?purpose)

- [x] mayUse(low sugar, shopping assistance)

### refused(?purpose)

- [x] refused(marketing)

### scanned(?product)

- [x] scanned(Classic Tea Biscuits)
- [x] scanned(Dark Chocolate)

### banner(?product, ?sugar)

- [x] banner(Classic Tea Biscuits, 12)
- [x] banner(Dark Chocolate, 6)

## Steps

### question 1(Classic Tea Biscuits, 12)

Clause 20, line 92:

?product = Classic Tea Biscuits, ?sugar = 12

- banner(Classic Tea Biscuits, 12)

### banner(Classic Tea Biscuits, 12)

Clause 17, line 66:

?product = Classic Tea Biscuits, ?kind = biscuits, ?sugar = 12, ?aisle = aisle 7

- mayUse(low sugar, shopping assistance)
- scanned(Classic Tea Biscuits)
- product(Classic Tea Biscuits, biscuits, 12, aisle 7)

### mayUse(low sugar, shopping assistance)

Clause 15, line 51:

?need = low sugar, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05, ?purpose = shopping assistance

- insight(low sugar, Delfour, 2025-10-05)
- shop(Delfour)
- today(2025-10-05)
- wants(shopping assistance)
- allows(low sugar, shopping assistance)
- ?today must be a number or a date
- ?until must be a number or a date
- 2025-10-05 \<= 2025-10-05

### question 1(Dark Chocolate, 6)

Clause 20, line 92:

?product = Dark Chocolate, ?sugar = 6

- banner(Dark Chocolate, 6)

### banner(Dark Chocolate, 6)

Clause 17, line 66:

?product = Dark Chocolate, ?kind = chocolate, ?sugar = 6, ?aisle = aisle 9

- mayUse(low sugar, shopping assistance)
- scanned(Dark Chocolate)
- product(Dark Chocolate, chocolate, 6, aisle 9)

### question 2(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

Clause 22, line 93:

?product = Classic Tea Biscuits, ?other = Low-Sugar Tea Biscuits, ?aisle = aisle 7

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

Clause 19, line 80:

?product = Classic Tea Biscuits, ?sugar = 12, ?limit = 10, ?kind = biscuits, ?place = aisle 7, ?other = Low-Sugar Tea Biscuits, ?less = 3, ?aisle = aisle 7

- banner(Classic Tea Biscuits, 12)
- high(10)
- product(Classic Tea Biscuits, biscuits, 12, aisle 7)
- product(Low-Sugar Tea Biscuits, biscuits, 3, aisle 7)
- ?sugar must be a number or a date
- ?limit must be a number or a date
- 12 \>= 10
- ?less must be a number or a date
- ?sugar must be a number or a date
- 3 \< 12
- not beaten(Low-Sugar Tea Biscuits)

### beaten(Classic Tea Biscuits)

Clause 18, line 74:

?product = Classic Tea Biscuits, ?kind = biscuits, ?sugar = 12, ?aisle = aisle 7, ?other = Low-Sugar Tea Biscuits, ?less = 3, ?place = aisle 7

- product(Classic Tea Biscuits, biscuits, 12, aisle 7)
- product(Low-Sugar Tea Biscuits, biscuits, 3, aisle 7)
- ?less must be a number or a date
- ?sugar must be a number or a date
- 3 \< 12

### beaten(Milk Chocolate Bar)

Clause 18, line 74:

?product = Milk Chocolate Bar, ?kind = chocolate, ?sugar = 15, ?aisle = aisle 9, ?other = Dark Chocolate, ?less = 6, ?place = aisle 9

- product(Milk Chocolate Bar, chocolate, 15, aisle 9)
- product(Dark Chocolate, chocolate, 6, aisle 9)
- ?less must be a number or a date
- ?sugar must be a number or a date
- 6 \< 15

### question 3(marketing)

Clause 24, line 94:

?purpose = marketing

- refused(marketing)

### refused(marketing)

Clause 16, line 60:

?purpose = marketing, ?need = low sugar, ?shop = Delfour, ?until = 2025-10-05

- wants(marketing)
- insight(low sugar, Delfour, 2025-10-05)
- not mayUse(low sugar, marketing)

### check 1 holds(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

Clause 26, line 101:

?product = Classic Tea Biscuits, ?other = Low-Sugar Tea Biscuits, ?aisle = aisle 7, ?kind = biscuits, ?sugar = 12, ?place = aisle 7, ?less = 3, ?grams = ?A, ?any = ?B, ?anywhere = ?C, `List0` = \[3, 12\], `Total0` = 3

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)
- scanned(Classic Tea Biscuits)
- product(Classic Tea Biscuits, biscuits, 12, aisle 7)
- product(Low-Sugar Tea Biscuits, biscuits, 3, aisle 7)
- ?sugar must be a number or a date
- ?less must be a number or a date
- 12 - 3 \> 0
- every ?A for product(?B, biscuits, ?A, ?C), ?grams must be a number or a date: \[3, 12\]
- 3 = min(\[3, 12\])
- 3 = 3

### 3 = min(\[3, 12\])

Clause 247:

`A` = 3, `As` = \[12\], `V` = 3

- md:furthest(min, \[12\], 3, 3)

### check 2 holds(Classic Tea Biscuits, 12)

Clause 30, line 111:

?product = Classic Tea Biscuits, ?sugar = 12, ?limit = 10, ?other = ?D, ?aisle = ?E, `List0` = \[\[Low-Sugar Tea Biscuits, aisle 7\]\], `Total0` = 1

- banner(Classic Tea Biscuits, 12)
- high(10)
- every \[?D, ?E\] for suggest(Classic Tea Biscuits, ?D, ?E): \[\[Low-Sugar Tea Biscuits, aisle 7\]\]
- 1 = count(\[\[Low-Sugar Tea Biscuits, aisle 7\]\])
- ?sugar must be a number
- ?limit must be a number
- 1 = min(1, floor(12 / 10))

### check 2 holds(Dark Chocolate, 6)

Clause 30, line 111:

?product = Dark Chocolate, ?sugar = 6, ?limit = 10, ?other = ?D, ?aisle = ?E, `List0` = "\[\]", `Total0` = 0

- banner(Dark Chocolate, 6)
- high(10)
- every \[?D, ?E\] for suggest(Dark Chocolate, ?D, ?E): \[\]
- 0 = count(\[\])
- ?sugar must be a number
- ?limit must be a number
- 0 = min(1, floor(6 / 10))

### check 3 holds(low sugar, shopping assistance)

Clause 34, line 118:

?need = low sugar, ?purpose = shopping assistance, `List0` = "\[\]", `Total0` = 0

- mayUse(low sugar, shopping assistance)
- every "\[\]" for forbids(low sugar, shopping assistance): \[\]
- 0 = count(\[\])
- 0 = 0

### check 4 holds(marketing)

Clause 38, line 124:

?purpose = marketing, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05, `List0` = \["\[\]"\], `Total0` = 1

- refused(marketing)
- insight(low sugar, Delfour, 2025-10-05)
- today(2025-10-05)
- every "\[\]" for forbids(low sugar, marketing): \["\[\]"\]
- 1 = count(\["\[\]"\])
- ?today must be a number or a date
- ?until must be a number or a date
- 1 + max(0, 2025-10-05 - 2025-10-05) \> 0

### check 5 holds(Classic Tea Biscuits)

Clause 42, line 132:

?product = Classic Tea Biscuits, ?sugar = ?F, `List0` = \[12\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- scanned(Classic Tea Biscuits)
- every ?F for banner(Classic Tea Biscuits, ?F): \[12\]
- 1 = count(\[12\])
- every "\[\]" for refused(shopping assistance): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### check 5 holds(Dark Chocolate)

Clause 42, line 132:

?product = Dark Chocolate, ?sugar = ?F, `List0` = \[6\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- scanned(Dark Chocolate)
- every ?F for banner(Dark Chocolate, ?F): \[6\]
- 1 = count(\[6\])
- every "\[\]" for refused(shopping assistance): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### check 6 holds(Classic Tea Biscuits, 12)

Clause 46, line 138:

?product = Classic Tea Biscuits, ?sugar = 12, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05

- banner(Classic Tea Biscuits, 12)
- scanned(Classic Tea Biscuits)
- insight(low sugar, Delfour, 2025-10-05)
- shop(Delfour)
- today(2025-10-05)
- ?today must be a number or a date
- ?until must be a number or a date
- 2025-10-05 \<= 2025-10-05

### check 6 holds(Dark Chocolate, 6)

Clause 46, line 138:

?product = Dark Chocolate, ?sugar = 6, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05

- banner(Dark Chocolate, 6)
- scanned(Dark Chocolate)
- insight(low sugar, Delfour, 2025-10-05)
- shop(Delfour)
- today(2025-10-05)
- ?today must be a number or a date
- ?until must be a number or a date
- 2025-10-05 \<= 2025-10-05

## Derived facts

### question 1(?G, ?H)

- question 1(Classic Tea Biscuits, 12)
- question 1(Dark Chocolate, 6)

### banner(?G, ?H)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### mayUse(?G, ?H)

- mayUse(low sugar, shopping assistance)

### question 2(?G, ?H, ?I)

- question 2(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### suggest(?G, ?H, ?I)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### beaten(?G)

- beaten(Classic Tea Biscuits)
- beaten(Milk Chocolate Bar)

### question 3(?G)

- question 3(marketing)

### refused(?G)

- refused(marketing)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### check 1 fails(?G, ?H, ?I)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds(Classic Tea Biscuits, 12)
- check 2 holds(Dark Chocolate, 6)

### check 2 fails(?G, ?H)

No answers.

### check 3 holds(?G, ?H)

- check 3 holds(low sugar, shopping assistance)

### check 3 fails(?G, ?H)

No answers.

### check 4 holds(?G)

- check 4 holds(marketing)

### check 4 fails(?G)

No answers.

### check 5 holds(?G)

- check 5 holds(Classic Tea Biscuits)
- check 5 holds(Dark Chocolate)

### check 5 fails(?G)

No answers.

### check 6 holds(?G, ?H)

- check 6 holds(Classic Tea Biscuits, 12)
- check 6 holds(Dark Chocolate, 6)

### check 6 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Classic Tea Biscuits, 12)
- question 1(Dark Chocolate, 6)

### banner(?C, ?D)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### mayUse(low sugar, shopping assistance)

Yes.

### md:ordered(2025-10-05)

Yes.

### md:number(2025-10-05)

No.

### md:compare(le, 2025-10-05, 2025-10-05)

Yes.

### md:order(2025-10-05, 2025-10-05, ?E)

- md:order(2025-10-05, 2025-10-05, "=")

### md:srl\_compare(20251005, 20251005, ?F)

- md:srl\_compare(20251005, 20251005, "=")

### question 2(?G, ?H, ?I)

- question 2(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### suggest(?J, ?K, ?L)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:compare(ge, 12, 10)

Yes.

### md:order(12, 10, ?M)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?N)

- md:srl\_compare(12, 10, "\>")

### md:compare(lt, 12, 12)

No.

### md:order(12, 12, ?O)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?P)

- md:srl\_compare(12, 12, "=")

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(lt, 3, 12)

Yes.

### md:order(3, 12, ?Q)

- md:order(3, 12, "\<")

### md:srl\_compare(3, 12, ?R)

- md:srl\_compare(3, 12, "\<")

### beaten(Low-Sugar Tea Biscuits)

No.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(ge, 6, 10)

No.

### md:order(6, 10, ?S)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?T)

- md:srl\_compare(6, 10, "\<")

### md:compare(lt, 12, 3)

No.

### md:order(12, 3, ?U)

- md:order(12, 3, "\>")

### md:srl\_compare(12, 3, ?V)

- md:srl\_compare(12, 3, "\>")

### md:compare(lt, 3, 3)

No.

### md:order(3, 3, ?W)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?X)

- md:srl\_compare(3, 3, "=")

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:compare(lt, 15, 15)

No.

### md:order(15, 15, ?Y)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?Z)

- md:srl\_compare(15, 15, "=")

### md:compare(lt, 6, 15)

Yes.

### md:order(6, 15, ?A1)

- md:order(6, 15, "\<")

### md:srl\_compare(6, 15, ?B1)

- md:srl\_compare(6, 15, "\<")

### md:compare(lt, 15, 6)

No.

### md:order(15, 6, ?C1)

- md:order(15, 6, "\>")

### md:srl\_compare(15, 6, ?D1)

- md:srl\_compare(15, 6, "\>")

### md:compare(lt, 6, 6)

No.

### md:order(6, 6, ?E1)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?F1)

- md:srl\_compare(6, 6, "=")

### question 3(?G1)

- question 3(marketing)

### refused(?H1)

- refused(marketing)

### mayUse(low sugar, marketing)

No.

### check 1 holds(?I1, ?J1, ?K1)

- check 1 holds(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### md:compare(gt, md:native(`sub(12, 3)`, \[12, 3\]), 0)

Yes.

### md:eval(md:native(`sub(12, 3)`, \[12, 3\]), ?L1)

- md:eval(md:native(`sub(12, 3)`, \[12, 3\]), 9)

### md:all\_native(\[12, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(9, 0, ?M1)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?N1)

- md:srl\_compare(9, 0, "\>")

### md:min(\[3, 12\], ?O1)

- md:min(\[3, 12\], 3)

### md:compare(eq, 3, 3)

Yes.

### md:furthest(min, \[12\], 3, ?P1)

- md:furthest(min, \[12\], 3, 3)

### md:run(min, \[12\], ?Q1, ?R1)

No answers.

### md:further(min, 12, 3, ?S1)

- md:further(min, 12, 3, 3)

### md:apply(min, \[12, 3\], ?T1)

- md:apply(min, \[12, 3\], 3)

### md:calculate(min, \[12, 3\], ?U1)

- md:calculate(min, \[12, 3\], 3)

### md:furthest(min, "\[\]", 3, ?V1)

- md:furthest(min, "\[\]", 3, 3)

### check 1 fails(?W1, ?X1, ?Y1)

No answers.

### check 1 holds(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

Yes.

### check 2 holds(?Z1, ?A2)

- check 2 holds(Classic Tea Biscuits, 12)
- check 2 holds(Dark Chocolate, 6)

### suggest(Classic Tea Biscuits, ?B2, ?C2)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### md:count(\[\[Low-Sugar Tea Biscuits, aisle 7\]\], ?D2)

- md:count(\[\[Low-Sugar Tea Biscuits, aisle 7\]\], 1)

### md:is(1, `min(1, floor(div(12, 10)))`)

Yes.

### md:eval(`min(1, floor(div(12, 10)))`, 1)

Yes.

### md:eval\_args(\[1, `floor(div(12, 10))`\], ?E2)

- md:eval\_args(\[1, `floor(div(12, 10))`\], \[1, 1\])

### md:eval(`floor(div(12, 10))`, ?F2)

- md:eval(`floor(div(12, 10))`, 1)

### md:eval\_args(\[`div(12, 10)`\], ?G2)

- md:eval\_args(\[`div(12, 10)`\], \[1.2\])

### md:eval(`div(12, 10)`, ?H2)

- md:eval(`div(12, 10)`, 1.2)

### md:eval\_args(\[12, 10\], ?I2)

- md:eval\_args(\[12, 10\], \[12, 10\])

### md:apply(div, \[12, 10\], ?J2)

- md:apply(div, \[12, 10\], 1.2)

### md:calculate(div, \[12, 10\], ?K2)

- md:calculate(div, \[12, 10\], 1.2)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(10, 0)`, `decimal(L2, M2)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(10, 0)`, 1.2)

### md:srl\_decimal\_places(5, 6, ?N2)

- md:srl\_decimal\_places(5, 6, 1)

### md:srl\_decimal\_factors(5, 2, 0, ?O2, ?P2)

- md:srl\_decimal\_factors(5, 2, 0, 5, 0)

### md:srl\_decimal\_factors\_(5, 2, 0, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(5, 2, 0, 5, 0)

### md:srl\_decimal\_factors(5, 5, 0, ?S2, ?T2)

- md:srl\_decimal\_factors(5, 5, 0, 1, 1)

### md:srl\_decimal\_factors\_(5, 5, 0, ?U2, ?V2)

- md:srl\_decimal\_factors\_(5, 5, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 5, 1, ?W2, ?X2)

- md:srl\_decimal\_factors\_(1, 5, 1, 1, 1)

### md:srl\_decimal\_precision(1, 6, 5, 0, 1, ?Y2)

- md:srl\_decimal\_precision(1, 6, 5, 0, 1, 1)

### md:srl\_decimal\_round(12, 0, 5, ?Z2)

- md:srl\_decimal\_round(12, 0, 5, 12)

### md:srl\_decimal\_round\_(-5, 12, ?A3)

- md:srl\_decimal\_round\_(-5, 12, 12)

### md:srl\_decimal\_quotient\_sign(12, 10, 12, ?B3)

- md:srl\_decimal\_quotient\_sign(12, 10, 12, 12)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:shortest(12, 1, ?C3)

- md:shortest(12, 1, 1.2)

### md:apply(floor, \[1.2\], ?D3)

- md:apply(floor, \[1.2\], 1)

### md:calculate(floor, \[1.2\], ?E3)

- md:calculate(floor, \[1.2\], 1)

### md:srl\_unary(floor, 1.2, ?F3)

- md:srl\_unary(floor, 1.2, 1)

### md:srl\_float\_operand(1.2)

No.

### md:apply(min, \[1, 1\], 1)

Yes.

### md:calculate(min, \[1, 1\], 1)

Yes.

### md:order(1, 1, ?G3)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?H3)

- md:srl\_compare(1, 1, "=")

### suggest(Dark Chocolate, ?B2, ?C2)

No answers.

### md:count("\[\]", ?D2)

- md:count("\[\]", 0)

### md:is(0, `min(1, floor(div(6, 10)))`)

Yes.

### md:eval(`min(1, floor(div(6, 10)))`, 0)

Yes.

### md:eval\_args(\[1, `floor(div(6, 10))`\], ?I3)

- md:eval\_args(\[1, `floor(div(6, 10))`\], \[1, 0\])

### md:eval(`floor(div(6, 10))`, ?J3)

- md:eval(`floor(div(6, 10))`, 0)

### md:eval\_args(\[`div(6, 10)`\], ?K3)

- md:eval\_args(\[`div(6, 10)`\], \[0.6\])

### md:eval(`div(6, 10)`, ?L3)

- md:eval(`div(6, 10)`, 0.6)

### md:eval\_args(\[6, 10\], ?M3)

- md:eval\_args(\[6, 10\], \[6, 10\])

### md:apply(div, \[6, 10\], ?N3)

- md:apply(div, \[6, 10\], 0.6)

### md:calculate(div, \[6, 10\], ?O3)

- md:calculate(div, \[6, 10\], 0.6)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(10, 0)`, `decimal(P3, Q3)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(10, 0)`, 0.6)

### md:srl\_decimal\_places(5, 3, ?R3)

- md:srl\_decimal\_places(5, 3, 1)

### md:srl\_decimal\_precision(1, 3, 5, 0, 1, ?S3)

- md:srl\_decimal\_precision(1, 3, 5, 0, 1, 1)

### md:srl\_decimal\_round(6, 0, 5, ?T3)

- md:srl\_decimal\_round(6, 0, 5, 6)

### md:srl\_decimal\_round\_(-5, 6, ?U3)

- md:srl\_decimal\_round\_(-5, 6, 6)

### md:srl\_decimal\_quotient\_sign(6, 10, 6, ?V3)

- md:srl\_decimal\_quotient\_sign(6, 10, 6, 6)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(6, 1, ?W3)

- md:shortest(6, 1, 0.6)

### md:apply(floor, \[0.6\], ?X3)

- md:apply(floor, \[0.6\], 0)

### md:calculate(floor, \[0.6\], ?Y3)

- md:calculate(floor, \[0.6\], 0)

### md:srl\_unary(floor, 0.6, ?Z3)

- md:srl\_unary(floor, 0.6, 0)

### md:srl\_float\_operand(0.6)

No.

### md:apply(min, \[1, 0\], 0)

Yes.

### md:calculate(min, \[1, 0\], 0)

Yes.

### md:order(1, 0, ?A4)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?B4)

- md:srl\_compare(1, 0, "\>")

### check 2 fails(?C4, ?D4)

No answers.

### check 2 holds(Classic Tea Biscuits, 12)

Yes.

### check 2 holds(Dark Chocolate, 6)

Yes.

### check 3 holds(?E4, ?F4)

- check 3 holds(low sugar, shopping assistance)

### mayUse(?G4, ?H4)

- mayUse(low sugar, shopping assistance)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?I4)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?J4)

- md:srl\_compare(0, 0, "=")

### check 3 fails(?K4, ?L4)

No answers.

### check 3 holds(low sugar, shopping assistance)

Yes.

### check 4 holds(?M4)

- check 4 holds(marketing)

### md:count(\["\[\]"\], ?N4)

- md:count(\["\[\]"\], 1)

### md:compare(gt, `add(1, max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)])))`, 0)

Yes.

### md:eval(`add(1, max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)])))`, ?O4)

- md:eval(`add(1, max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)])))`, 1)

### md:eval\_args(\[1, `max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)]))`\], ?P4)

- md:eval\_args(\[1, `max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)]))`\], \[1, 0\])

### md:eval(`max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)]))`, ?Q4)

- md:eval(`max(0, struct('md:native', sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)), [struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5)]))`, 0)

### md:eval\_args(\[0, md:native(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, \[2025-10-05, 2025-10-05\])\], ?R4)

- md:eval\_args(\[0, md:native(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, \[2025-10-05, 2025-10-05\])\], \[0, 0\])

### md:eval(md:native(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, \[2025-10-05, 2025-10-05\]), ?S4)

- md:eval(md:native(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, \[2025-10-05, 2025-10-05\]), 0)

### md:all\_native(\[2025-10-05, 2025-10-05\])

No.

### md:eval(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, ?T4)

- md:eval(`sub(struct('$date', 2025, 10, 5), struct('$date', 2025, 10, 5))`, 0)

### md:eval\_args(\[2025-10-05, 2025-10-05\], ?U4)

- md:eval\_args(\[2025-10-05, 2025-10-05\], \[2025-10-05, 2025-10-05\])

### md:apply(sub, \[2025-10-05, 2025-10-05\], ?V4)

- md:apply(sub, \[2025-10-05, 2025-10-05\], 0)

### md:calculate(sub, \[2025-10-05, 2025-10-05\], ?W4)

No answers.

### md:dated(sub, 2025-10-05, 2025-10-05, ?X4)

- md:dated(sub, 2025-10-05, 2025-10-05, 0)

### md:day\_number(2025-10-05, ?Y4)

- md:day\_number(2025-10-05, 20366)

### md:day\_step(sub, 2025-10-05, 2025-10-05)

Yes.

### md:apply(max, \[0, 0\], ?Z4)

- md:apply(max, \[0, 0\], 0)

### md:calculate(max, \[0, 0\], ?A5)

- md:calculate(max, \[0, 0\], 0)

### md:apply(add, \[1, 0\], ?B5)

- md:apply(add, \[1, 0\], 1)

### md:calculate(add, \[1, 0\], ?C5)

- md:calculate(add, \[1, 0\], 1)

### md:shortest(1, 0, ?D5)

- md:shortest(1, 0, 1)

### check 4 fails(?E5)

No answers.

### check 4 holds(marketing)

Yes.

### check 5 holds(?F5)

- check 5 holds(Classic Tea Biscuits)
- check 5 holds(Dark Chocolate)

### banner(Classic Tea Biscuits, ?G5)

- banner(Classic Tea Biscuits, 12)

### md:count(\[12\], ?H5)

- md:count(\[12\], 1)

### refused(shopping assistance)

No.

### md:compare(eq, 1, md:native(`add(1, 0)`, \[1, 0\]))

Yes.

### md:eval(md:native(`add(1, 0)`, \[1, 0\]), ?I5)

- md:eval(md:native(`add(1, 0)`, \[1, 0\]), 1)

### md:all\_native(\[1, 0\])

Yes.

### banner(Dark Chocolate, ?G5)

- banner(Dark Chocolate, 6)

### md:count(\[6\], ?H5)

- md:count(\[6\], 1)

### check 5 fails(?J5)

No answers.

### check 5 holds(Classic Tea Biscuits)

Yes.

### check 5 holds(Dark Chocolate)

Yes.

### check 6 holds(?K5, ?L5)

- check 6 holds(Classic Tea Biscuits, 12)
- check 6 holds(Dark Chocolate, 6)

### check 6 fails(?M5, ?N5)

No answers.

### check 6 holds(Classic Tea Biscuits, 12)

Yes.

### check 6 holds(Dark Chocolate, 6)

Yes.

### refused(marketing)

Yes.

### suggest(Dark Chocolate, Milk Chocolate Bar, aisle 9)

No.

### md:furthest(min, \[12\], 3, 3)

Yes.

### md:furthest(min, "\[\]", 3, 3)

Yes.
