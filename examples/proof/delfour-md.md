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

### mayUse(?need, ?purpose)

- [x] mayUse(low sugar, shopping assistance)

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

Clause 26, line 100:

?product = Classic Tea Biscuits, ?other = Low-Sugar Tea Biscuits, ?aisle = aisle 7, ?kind = biscuits, ?sugar = 12, ?place = aisle 7, ?less = 3, ?grams = ?A, ?any = ?B, ?anywhere = ?C, `List0` = \[3, 12\], `Total0` = 3

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)
- product(Classic Tea Biscuits, biscuits, 12, aisle 7)
- product(Low-Sugar Tea Biscuits, biscuits, 3, aisle 7)
- ?sugar must be a number or a date
- ?less must be a number or a date
- 12 - 3 \> 0
- every ?A for product(?B, biscuits, ?A, ?C), ?grams must be a number or a date: \[3, 12\]
- 3 = min(\[3, 12\])
- 3 = 3

### 3 = min(\[3, 12\])

Clause 235:

`A` = 3, `As` = \[12\], `V` = 3

- md:furthest(min, \[12\], 3, 3)

### check 2 holds(low sugar, shopping assistance)

Clause 30, line 109:

?need = low sugar, ?purpose = shopping assistance, `List0` = "\[\]", `Total0` = 0

- mayUse(low sugar, shopping assistance)
- every "\[\]" for forbids(low sugar, shopping assistance): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(Classic Tea Biscuits, 12)

Clause 34, line 115:

?product = Classic Tea Biscuits, ?sugar = 12, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05

- banner(Classic Tea Biscuits, 12)
- insight(low sugar, Delfour, 2025-10-05)
- shop(Delfour)
- today(2025-10-05)
- ?today must be a number or a date
- ?until must be a number or a date
- 2025-10-05 \<= 2025-10-05

### check 3 holds(Dark Chocolate, 6)

Clause 34, line 115:

?product = Dark Chocolate, ?sugar = 6, ?shop = Delfour, ?until = 2025-10-05, ?today = 2025-10-05

- banner(Dark Chocolate, 6)
- insight(low sugar, Delfour, 2025-10-05)
- shop(Delfour)
- today(2025-10-05)
- ?today must be a number or a date
- ?until must be a number or a date
- 2025-10-05 \<= 2025-10-05

## Derived facts

### question 1(?D, ?E)

- question 1(Classic Tea Biscuits, 12)
- question 1(Dark Chocolate, 6)

### banner(?D, ?E)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### mayUse(?D, ?E)

- mayUse(low sugar, shopping assistance)

### question 2(?D, ?E, ?F)

- question 2(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### suggest(?D, ?E, ?F)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### beaten(?D)

- beaten(Classic Tea Biscuits)
- beaten(Milk Chocolate Bar)

### question 3(?D)

- question 3(marketing)

### refused(?D)

- refused(marketing)

### check 1 holds(?D, ?E, ?F)

- check 1 holds(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### check 1 fails(?D, ?E, ?F)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(low sugar, shopping assistance)

### check 2 fails(?D, ?E)

No answers.

### check 3 holds(?D, ?E)

- check 3 holds(Classic Tea Biscuits, 12)
- check 3 holds(Dark Chocolate, 6)

### check 3 fails(?D, ?E)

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

- check 2 holds(low sugar, shopping assistance)

### mayUse(?B2, ?C2)

- mayUse(low sugar, shopping assistance)

### md:count("\[\]", ?D2)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?E2)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?F2)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?G2, ?H2)

No answers.

### check 2 holds(low sugar, shopping assistance)

Yes.

### check 3 holds(?I2, ?J2)

- check 3 holds(Classic Tea Biscuits, 12)
- check 3 holds(Dark Chocolate, 6)

### check 3 fails(?K2, ?L2)

No answers.

### check 3 holds(Classic Tea Biscuits, 12)

Yes.

### check 3 holds(Dark Chocolate, 6)

Yes.

### refused(marketing)

Yes.

### suggest(Dark Chocolate, Milk Chocolate Bar, aisle 9)

No.

### md:furthest(min, \[12\], 3, 3)

Yes.

### md:furthest(min, "\[\]", 3, 3)

Yes.
