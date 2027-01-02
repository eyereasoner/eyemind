# Proof in Logic Markdown

## Answers

### calculated(?route, ?km)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### distance(?route, ?km)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)

## Check results

### calculated(?route, ?km)

- [x] calculated([Ghent to Bruges], 48)
- [x] calculated([Ghent to Brussels], 56)

### distance(?route, ?km)

- [x] distance([Ghent to Antwerp], 60)
- [x] distance([Ghent to Bruges], 48)
- [x] distance([Ghent to Brussels], 56)

## Steps

### question 1([Ghent to Bruges], 48)

Clause 9, line 35:

?route = [Ghent to Bruges], ?km = 48

- calculated([Ghent to Bruges], 48)

### calculated([Ghent to Bruges], 48)

Clause 6, line 19:

?route = [Ghent to Bruges], ?miles = 30, ?km = 48

- miles([Ghent to Bruges], 30)
- ?miles must be a number
- 48 = floor(30 \* 1.609344)
- not signed([Ghent to Bruges])

### question 1([Ghent to Brussels], 56)

Clause 9, line 35:

?route = [Ghent to Brussels], ?km = 56

- calculated([Ghent to Brussels], 56)

### calculated([Ghent to Brussels], 56)

Clause 6, line 19:

?route = [Ghent to Brussels], ?miles = 35, ?km = 56

- miles([Ghent to Brussels], 35)
- ?miles must be a number
- 56 = floor(35 \* 1.609344)
- not signed([Ghent to Brussels])

### signed([Ghent to Antwerp])

Clause 5, line 15:

?route = [Ghent to Antwerp], ?km = 60

- given([Ghent to Antwerp], 60)

### question 2([Ghent to Antwerp], 60)

Clause 11, line 36:

?route = [Ghent to Antwerp], ?km = 60

- distance([Ghent to Antwerp], 60)

### distance([Ghent to Antwerp], 60)

Clause 7, line 25:

?route = [Ghent to Antwerp], ?km = 60

- given([Ghent to Antwerp], 60)

### question 2([Ghent to Bruges], 48)

Clause 11, line 36:

?route = [Ghent to Bruges], ?km = 48

- distance([Ghent to Bruges], 48)

### distance([Ghent to Bruges], 48)

Clause 8, line 29:

?route = [Ghent to Bruges], ?km = 48

- calculated([Ghent to Bruges], 48)

### question 2([Ghent to Brussels], 56)

Clause 11, line 36:

?route = [Ghent to Brussels], ?km = 56

- distance([Ghent to Brussels], 56)

### distance([Ghent to Brussels], 56)

Clause 8, line 29:

?route = [Ghent to Brussels], ?km = 56

- calculated([Ghent to Brussels], 56)

### check 1 holds([Ghent to Bruges], 48)

Clause 13, line 42:

?route = [Ghent to Bruges], ?km = 48, ?miles = 30

- calculated([Ghent to Bruges], 48)
- miles([Ghent to Bruges], 30)
- ?km must be a number
- ?miles must be a number
- 48 / 1.609344 \<= 30
- (48 + 1) / 1.609344 \> 30

### check 1 holds([Ghent to Brussels], 56)

Clause 13, line 42:

?route = [Ghent to Brussels], ?km = 56, ?miles = 35

- calculated([Ghent to Brussels], 56)
- miles([Ghent to Brussels], 35)
- ?km must be a number
- ?miles must be a number
- 56 / 1.609344 \<= 35
- (56 + 1) / 1.609344 \> 35

### check 2 holds([Ghent to Antwerp], 60)

Clause 17, line 50:

?route = [Ghent to Antwerp], ?km = 60, ?any = ?A, `List0` = \[60\], `Total0` = 1, ?r = ?B, ?k = ?C, `List1` = \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\], `Total1` = 3, ?s = ?D, ?m = ?E, `List2` = \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]

- distance([Ghent to Antwerp], 60)
- every ?A for distance([Ghent to Antwerp], ?A): \[60\]
- 1 = count(\[60\])
- 1 = 1
- every \[?B, ?C\] for distance(?B, ?C): \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\]
- 3 = count(\[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\])
- every \[?D, ?E\] for miles(?D, ?E): \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]
- 3 = count(\[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\])

### check 2 holds([Ghent to Bruges], 48)

Clause 17, line 50:

?route = [Ghent to Bruges], ?km = 48, ?any = ?A, `List0` = \[48\], `Total0` = 1, ?r = ?B, ?k = ?C, `List1` = \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\], `Total1` = 3, ?s = ?D, ?m = ?E, `List2` = \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]

- distance([Ghent to Bruges], 48)
- every ?A for distance([Ghent to Bruges], ?A): \[48\]
- 1 = count(\[48\])
- 1 = 1
- every \[?B, ?C\] for distance(?B, ?C): \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\]
- 3 = count(\[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\])
- every \[?D, ?E\] for miles(?D, ?E): \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]
- 3 = count(\[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\])

### check 2 holds([Ghent to Brussels], 56)

Clause 17, line 50:

?route = [Ghent to Brussels], ?km = 56, ?any = ?A, `List0` = \[56\], `Total0` = 1, ?r = ?B, ?k = ?C, `List1` = \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\], `Total1` = 3, ?s = ?D, ?m = ?E, `List2` = \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]

- distance([Ghent to Brussels], 56)
- every ?A for distance([Ghent to Brussels], ?A): \[56\]
- 1 = count(\[56\])
- 1 = 1
- every \[?B, ?C\] for distance(?B, ?C): \[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\]
- 3 = count(\[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\])
- every \[?D, ?E\] for miles(?D, ?E): \[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\]
- 3 = count(\[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\])

## Derived facts

### question 1(?F, ?G)

- question 1([Ghent to Bruges], 48)
- question 1([Ghent to Brussels], 56)

### calculated(?F, ?G)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### signed(?F)

- signed([Ghent to Antwerp])

### question 2(?F, ?G)

- question 2([Ghent to Antwerp], 60)
- question 2([Ghent to Bruges], 48)
- question 2([Ghent to Brussels], 56)

### distance(?F, ?G)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)

### check 1 holds(?F, ?G)

- check 1 holds([Ghent to Bruges], 48)
- check 1 holds([Ghent to Brussels], 56)

### check 1 fails(?F, ?G)

No answers.

### check 2 holds(?F, ?G)

- check 2 holds([Ghent to Antwerp], 60)
- check 2 holds([Ghent to Bruges], 48)
- check 2 holds([Ghent to Brussels], 56)

### check 2 fails(?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Ghent to Bruges], 48)
- question 1([Ghent to Brussels], 56)

### calculated(?C, ?D)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### md:number(30)

Yes.

### md:is(?E, `floor(mul(30, decimal(1609344, 6)))`)

- md:is(48, `floor(mul(30, decimal(1609344, 6)))`)

### md:eval(`floor(mul(30, decimal(1609344, 6)))`, ?F)

- md:eval(`floor(mul(30, decimal(1609344, 6)))`, 48)

### md:eval\_args(\[`mul(30, decimal(1609344, 6))`\], ?G)

- md:eval\_args(\[`mul(30, decimal(1609344, 6))`\], \[48.28032\])

### md:eval(`mul(30, decimal(1609344, 6))`, ?H)

- md:eval(`mul(30, decimal(1609344, 6))`, 48.28032)

### md:eval\_args(\[30, 1.609344\], ?I)

- md:eval\_args(\[30, 1.609344\], \[30, 1.609344\])

### md:apply(mul, \[30, 1.609344\], ?J)

- md:apply(mul, \[30, 1.609344\], 48.28032)

### md:calculate(mul, \[30, 1.609344\], ?K)

- md:calculate(mul, \[30, 1.609344\], 48.28032)

### md:shortest(48280320, 6, ?L)

- md:shortest(48280320, 6, 48.28032)

### md:shortest(4828032, 5, ?M)

- md:shortest(4828032, 5, 48.28032)

### md:apply(floor, \[48.28032\], ?N)

- md:apply(floor, \[48.28032\], 48)

### md:calculate(floor, \[48.28032\], ?O)

- md:calculate(floor, \[48.28032\], 48)

### md:srl\_unary(floor, 48.28032, ?P)

- md:srl\_unary(floor, 48.28032, 48)

### md:srl\_float\_operand(48.28032)

No.

### signed([Ghent to Bruges])

No.

### md:number(37)

Yes.

### md:is(?E, `floor(mul(37, decimal(1609344, 6)))`)

- md:is(59, `floor(mul(37, decimal(1609344, 6)))`)

### md:eval(`floor(mul(37, decimal(1609344, 6)))`, ?Q)

- md:eval(`floor(mul(37, decimal(1609344, 6)))`, 59)

### md:eval\_args(\[`mul(37, decimal(1609344, 6))`\], ?R)

- md:eval\_args(\[`mul(37, decimal(1609344, 6))`\], \[59.545728\])

### md:eval(`mul(37, decimal(1609344, 6))`, ?S)

- md:eval(`mul(37, decimal(1609344, 6))`, 59.545728)

### md:eval\_args(\[37, 1.609344\], ?T)

- md:eval\_args(\[37, 1.609344\], \[37, 1.609344\])

### md:apply(mul, \[37, 1.609344\], ?U)

- md:apply(mul, \[37, 1.609344\], 59.545728)

### md:calculate(mul, \[37, 1.609344\], ?V)

- md:calculate(mul, \[37, 1.609344\], 59.545728)

### md:shortest(59545728, 6, ?W)

- md:shortest(59545728, 6, 59.545728)

### md:apply(floor, \[59.545728\], ?X)

- md:apply(floor, \[59.545728\], 59)

### md:calculate(floor, \[59.545728\], ?Y)

- md:calculate(floor, \[59.545728\], 59)

### md:srl\_unary(floor, 59.545728, ?Z)

- md:srl\_unary(floor, 59.545728, 59)

### md:srl\_float\_operand(59.545728)

No.

### signed([Ghent to Antwerp])

Yes.

### md:number(35)

Yes.

### md:is(?E, `floor(mul(35, decimal(1609344, 6)))`)

- md:is(56, `floor(mul(35, decimal(1609344, 6)))`)

### md:eval(`floor(mul(35, decimal(1609344, 6)))`, ?A1)

- md:eval(`floor(mul(35, decimal(1609344, 6)))`, 56)

### md:eval\_args(\[`mul(35, decimal(1609344, 6))`\], ?B1)

- md:eval\_args(\[`mul(35, decimal(1609344, 6))`\], \[56.32704\])

### md:eval(`mul(35, decimal(1609344, 6))`, ?C1)

- md:eval(`mul(35, decimal(1609344, 6))`, 56.32704)

### md:eval\_args(\[35, 1.609344\], ?D1)

- md:eval\_args(\[35, 1.609344\], \[35, 1.609344\])

### md:apply(mul, \[35, 1.609344\], ?E1)

- md:apply(mul, \[35, 1.609344\], 56.32704)

### md:calculate(mul, \[35, 1.609344\], ?F1)

- md:calculate(mul, \[35, 1.609344\], 56.32704)

### md:shortest(56327040, 6, ?G1)

- md:shortest(56327040, 6, 56.32704)

### md:shortest(5632704, 5, ?H1)

- md:shortest(5632704, 5, 56.32704)

### md:apply(floor, \[56.32704\], ?I1)

- md:apply(floor, \[56.32704\], 56)

### md:calculate(floor, \[56.32704\], ?J1)

- md:calculate(floor, \[56.32704\], 56)

### md:srl\_unary(floor, 56.32704, ?K1)

- md:srl\_unary(floor, 56.32704, 56)

### md:srl\_float\_operand(56.32704)

No.

### signed([Ghent to Brussels])

No.

### question 2(?L1, ?M1)

- question 2([Ghent to Antwerp], 60)
- question 2([Ghent to Bruges], 48)
- question 2([Ghent to Brussels], 56)

### distance(?N1, ?O1)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)

### check 1 holds(?P1, ?Q1)

- check 1 holds([Ghent to Bruges], 48)
- check 1 holds([Ghent to Brussels], 56)

### md:number(48)

Yes.

### md:compare(le, `div(48, decimal(1609344, 6))`, 30)

Yes.

### md:eval(`div(48, decimal(1609344, 6))`, ?R1)

- md:eval(`div(48, decimal(1609344, 6))`, 29.82581722739203054163684084943927)

### md:eval\_args(\[48, 1.609344\], ?S1)

- md:eval\_args(\[48, 1.609344\], \[48, 1.609344\])

### md:apply(div, \[48, 1.609344\], ?T1)

- md:apply(div, \[48, 1.609344\], 29.82581722739203054163684084943927)

### md:calculate(div, \[48, 1.609344\], ?U1)

- md:calculate(div, \[48, 1.609344\], 29.82581722739203054163684084943927)

### md:srl\_calculate(div, `decimal(48, 0)`, 1.609344, `decimal(V1, W1)`)

- md:srl\_calculate(div, `decimal(48, 0)`, 1.609344, 29.82581722739203054163684084943927)

### md:srl\_decimal\_places(4191, 125000, ?X1)

- md:srl\_decimal\_places(4191, 125000, 32)

### md:srl\_decimal\_factors(4191, 2, 0, ?Y1, ?Z1)

- md:srl\_decimal\_factors(4191, 2, 0, 4191, 0)

### md:srl\_decimal\_factors\_(4191, 2, 0, ?A2, ?B2)

- md:srl\_decimal\_factors\_(4191, 2, 0, 4191, 0)

### md:srl\_decimal\_factors(4191, 5, 0, ?C2, ?D2)

- md:srl\_decimal\_factors(4191, 5, 0, 4191, 0)

### md:srl\_decimal\_factors\_(4191, 5, 0, ?E2, ?F2)

- md:srl\_decimal\_factors\_(4191, 5, 0, 4191, 0)

### md:srl\_decimal\_precision(4191, 125000, 4191, 0, 0, ?G2)

- md:srl\_decimal\_precision(4191, 125000, 4191, 0, 0, 32)

### md:srl\_length(\["1", "2", "5", "0", "0", "0"\], ?H2)

- md:srl\_length(\["1", "2", "5", "0", "0", "0"\], 6)

### md:srl\_length\_(\["1", "2", "5", "0", "0", "0"\], 0, ?I2)

- md:srl\_length\_(\["1", "2", "5", "0", "0", "0"\], 0, 6)

### md:srl\_length\_(\["2", "5", "0", "0", "0"\], 1, ?J2)

- md:srl\_length\_(\["2", "5", "0", "0", "0"\], 1, 6)

### md:srl\_length\_(\["5", "0", "0", "0"\], 2, ?K2)

- md:srl\_length\_(\["5", "0", "0", "0"\], 2, 6)

### md:srl\_length\_(\["0", "0", "0"\], 3, ?L2)

- md:srl\_length\_(\["0", "0", "0"\], 3, 6)

### md:srl\_length\_(\["0", "0"\], 4, ?M2)

- md:srl\_length\_(\["0", "0"\], 4, 6)

### md:srl\_length\_(\["0"\], 5, ?N2)

- md:srl\_length\_(\["0"\], 5, 6)

### md:srl\_length\_("\[\]", 6, ?O2)

- md:srl\_length\_("\[\]", 6, 6)

### md:srl\_length(\["4", "1", "9", "1"\], ?P2)

- md:srl\_length(\["4", "1", "9", "1"\], 4)

### md:srl\_length\_(\["4", "1", "9", "1"\], 0, ?Q2)

- md:srl\_length\_(\["4", "1", "9", "1"\], 0, 4)

### md:srl\_length\_(\["1", "9", "1"\], 1, ?R2)

- md:srl\_length\_(\["1", "9", "1"\], 1, 4)

### md:srl\_length\_(\["9", "1"\], 2, ?S2)

- md:srl\_length\_(\["9", "1"\], 2, 4)

### md:srl\_length\_(\["1"\], 3, ?T2)

- md:srl\_length\_(\["1"\], 3, 4)

### md:srl\_length\_("\[\]", 4, ?U2)

- md:srl\_length\_("\[\]", 4, 4)

### md:srl\_decimal\_round(2982581722739203054163684084943927, 1943, 4191, ?V2)

- md:srl\_decimal\_round(2982581722739203054163684084943927, 1943, 4191, 2982581722739203054163684084943927)

### md:srl\_decimal\_round\_(-305, 2982581722739203054163684084943927, ?W2)

- md:srl\_decimal\_round\_(-305, 2982581722739203054163684084943927, 2982581722739203054163684084943927)

### md:srl\_decimal\_quotient\_sign(48000000, 1609344, 2982581722739203054163684084943927, ?X2)

- md:srl\_decimal\_quotient\_sign(48000000, 1609344, 2982581722739203054163684084943927, 2982581722739203054163684084943927)

### md:srl\_float\_operand(`decimal(48, 0)`)

No.

### md:shortest(2982581722739203054163684084943927, 32, ?Y2)

- md:shortest(2982581722739203054163684084943927, 32, 29.82581722739203054163684084943927)

### md:order(29.82581722739203054163684084943927, 30, ?Z2)

- md:order(29.82581722739203054163684084943927, 30, "\<")

### md:srl\_compare(2982581722739203054163684084943927, 3000000000000000000000000000000000, ?A3)

- md:srl\_compare(2982581722739203054163684084943927, 3000000000000000000000000000000000, "\<")

### md:compare(gt, `div(struct('md:native', add(48, 1), [48]), decimal(1609344, 6))`, 30)

Yes.

### md:eval(`div(struct('md:native', add(48, 1), [48]), decimal(1609344, 6))`, ?B3)

- md:eval(`div(struct('md:native', add(48, 1), [48]), decimal(1609344, 6))`, 30.447188419629364511254275033802593)

### md:eval\_args(\[md:native(`add(48, 1)`, \[48\]), 1.609344\], ?C3)

- md:eval\_args(\[md:native(`add(48, 1)`, \[48\]), 1.609344\], \[49, 1.609344\])

### md:eval(md:native(`add(48, 1)`, \[48\]), ?D3)

- md:eval(md:native(`add(48, 1)`, \[48\]), 49)

### md:all\_native(\[48\])

Yes.

### md:apply(div, \[49, 1.609344\], ?E3)

- md:apply(div, \[49, 1.609344\], 30.447188419629364511254275033802593)

### md:calculate(div, \[49, 1.609344\], ?F3)

- md:calculate(div, \[49, 1.609344\], 30.447188419629364511254275033802593)

### md:srl\_calculate(div, `decimal(49, 0)`, 1.609344, `decimal(G3, H3)`)

- md:srl\_calculate(div, `decimal(49, 0)`, 1.609344, 30.447188419629364511254275033802593)

### md:srl\_decimal\_places(25146, 765625, ?I3)

- md:srl\_decimal\_places(25146, 765625, 33)

### md:srl\_decimal\_factors(25146, 2, 0, ?J3, ?K3)

- md:srl\_decimal\_factors(25146, 2, 0, 12573, 1)

### md:srl\_decimal\_factors\_(25146, 2, 0, ?L3, ?M3)

- md:srl\_decimal\_factors\_(25146, 2, 0, 12573, 1)

### md:srl\_decimal\_factors\_(12573, 2, 1, ?N3, ?O3)

- md:srl\_decimal\_factors\_(12573, 2, 1, 12573, 1)

### md:srl\_decimal\_factors(12573, 5, 0, ?P3, ?Q3)

- md:srl\_decimal\_factors(12573, 5, 0, 12573, 0)

### md:srl\_decimal\_factors\_(12573, 5, 0, ?R3, ?S3)

- md:srl\_decimal\_factors\_(12573, 5, 0, 12573, 0)

### md:srl\_decimal\_precision(12573, 765625, 25146, 1, 0, ?T3)

- md:srl\_decimal\_precision(12573, 765625, 25146, 1, 0, 33)

### md:srl\_length(\["7", "6", "5", "6", "2", "5"\], ?U3)

- md:srl\_length(\["7", "6", "5", "6", "2", "5"\], 6)

### md:srl\_length\_(\["7", "6", "5", "6", "2", "5"\], 0, ?V3)

- md:srl\_length\_(\["7", "6", "5", "6", "2", "5"\], 0, 6)

### md:srl\_length\_(\["6", "5", "6", "2", "5"\], 1, ?W3)

- md:srl\_length\_(\["6", "5", "6", "2", "5"\], 1, 6)

### md:srl\_length\_(\["5", "6", "2", "5"\], 2, ?X3)

- md:srl\_length\_(\["5", "6", "2", "5"\], 2, 6)

### md:srl\_length\_(\["6", "2", "5"\], 3, ?Y3)

- md:srl\_length\_(\["6", "2", "5"\], 3, 6)

### md:srl\_length\_(\["2", "5"\], 4, ?Z3)

- md:srl\_length\_(\["2", "5"\], 4, 6)

### md:srl\_length\_(\["5"\], 5, ?A4)

- md:srl\_length\_(\["5"\], 5, 6)

### md:srl\_length(\["2", "5", "1", "4", "6"\], ?B4)

- md:srl\_length(\["2", "5", "1", "4", "6"\], 5)

### md:srl\_length\_(\["2", "5", "1", "4", "6"\], 0, ?C4)

- md:srl\_length\_(\["2", "5", "1", "4", "6"\], 0, 5)

### md:srl\_length\_(\["5", "1", "4", "6"\], 1, ?D4)

- md:srl\_length\_(\["5", "1", "4", "6"\], 1, 5)

### md:srl\_length\_(\["1", "4", "6"\], 2, ?E4)

- md:srl\_length\_(\["1", "4", "6"\], 2, 5)

### md:srl\_length\_(\["4", "6"\], 3, ?F4)

- md:srl\_length\_(\["4", "6"\], 3, 5)

### md:srl\_length\_(\["6"\], 4, ?G4)

- md:srl\_length\_(\["6"\], 4, 5)

### md:srl\_length\_("\[\]", 5, ?H4)

- md:srl\_length\_("\[\]", 5, 5)

### md:srl\_decimal\_round(30447188419629364511254275033802592, 21568, 25146, ?I4)

- md:srl\_decimal\_round(30447188419629364511254275033802592, 21568, 25146, 30447188419629364511254275033802593)

### md:srl\_decimal\_round\_(17990, 30447188419629364511254275033802592, ?J4)

- md:srl\_decimal\_round\_(17990, 30447188419629364511254275033802592, 30447188419629364511254275033802593)

### md:srl\_decimal\_quotient\_sign(49000000, 1609344, 30447188419629364511254275033802593, ?K4)

- md:srl\_decimal\_quotient\_sign(49000000, 1609344, 30447188419629364511254275033802593, 30447188419629364511254275033802593)

### md:srl\_float\_operand(`decimal(49, 0)`)

No.

### md:shortest(30447188419629364511254275033802593, 33, ?L4)

- md:shortest(30447188419629364511254275033802593, 33, 30.447188419629364511254275033802593)

### md:order(30.447188419629364511254275033802593, 30, ?M4)

- md:order(30.447188419629364511254275033802593, 30, "\>")

### md:srl\_compare(30447188419629364511254275033802593, 30000000000000000000000000000000000, ?N4)

- md:srl\_compare(30447188419629364511254275033802593, 30000000000000000000000000000000000, "\>")

### md:number(56)

Yes.

### md:compare(le, `div(56, decimal(1609344, 6))`, 35)

Yes.

### md:eval(`div(56, decimal(1609344, 6))`, ?O4)

- md:eval(`div(56, decimal(1609344, 6))`, 34.79678676529070229857631432434582)

### md:eval\_args(\[56, 1.609344\], ?P4)

- md:eval\_args(\[56, 1.609344\], \[56, 1.609344\])

### md:apply(div, \[56, 1.609344\], ?Q4)

- md:apply(div, \[56, 1.609344\], 34.79678676529070229857631432434582)

### md:calculate(div, \[56, 1.609344\], ?R4)

- md:calculate(div, \[56, 1.609344\], 34.79678676529070229857631432434582)

### md:srl\_calculate(div, `decimal(56, 0)`, 1.609344, `decimal(S4, T4)`)

- md:srl\_calculate(div, `decimal(56, 0)`, 1.609344, `decimal(34796786765290702298576314324345820, 33)`)

### md:srl\_decimal\_places(12573, 437500, ?U4)

- md:srl\_decimal\_places(12573, 437500, 33)

### md:srl\_decimal\_factors(12573, 2, 0, ?V4, ?W4)

- md:srl\_decimal\_factors(12573, 2, 0, 12573, 0)

### md:srl\_decimal\_factors\_(12573, 2, 0, ?X4, ?Y4)

- md:srl\_decimal\_factors\_(12573, 2, 0, 12573, 0)

### md:srl\_decimal\_precision(12573, 437500, 12573, 0, 0, ?Z4)

- md:srl\_decimal\_precision(12573, 437500, 12573, 0, 0, 33)

### md:srl\_length(\["4", "3", "7", "5", "0", "0"\], ?A5)

- md:srl\_length(\["4", "3", "7", "5", "0", "0"\], 6)

### md:srl\_length\_(\["4", "3", "7", "5", "0", "0"\], 0, ?B5)

- md:srl\_length\_(\["4", "3", "7", "5", "0", "0"\], 0, 6)

### md:srl\_length\_(\["3", "7", "5", "0", "0"\], 1, ?C5)

- md:srl\_length\_(\["3", "7", "5", "0", "0"\], 1, 6)

### md:srl\_length\_(\["7", "5", "0", "0"\], 2, ?D5)

- md:srl\_length\_(\["7", "5", "0", "0"\], 2, 6)

### md:srl\_length\_(\["5", "0", "0"\], 3, ?E5)

- md:srl\_length\_(\["5", "0", "0"\], 3, 6)

### md:srl\_length(\["1", "2", "5", "7", "3"\], ?F5)

- md:srl\_length(\["1", "2", "5", "7", "3"\], 5)

### md:srl\_length\_(\["1", "2", "5", "7", "3"\], 0, ?G5)

- md:srl\_length\_(\["1", "2", "5", "7", "3"\], 0, 5)

### md:srl\_length\_(\["2", "5", "7", "3"\], 1, ?H5)

- md:srl\_length\_(\["2", "5", "7", "3"\], 1, 5)

### md:srl\_length\_(\["5", "7", "3"\], 2, ?I5)

- md:srl\_length\_(\["5", "7", "3"\], 2, 5)

### md:srl\_length\_(\["7", "3"\], 3, ?J5)

- md:srl\_length\_(\["7", "3"\], 3, 5)

### md:srl\_length\_(\["3"\], 4, ?K5)

- md:srl\_length\_(\["3"\], 4, 5)

### md:srl\_decimal\_round(34796786765290702298576314324345820, 5140, 12573, ?L5)

- md:srl\_decimal\_round(34796786765290702298576314324345820, 5140, 12573, 34796786765290702298576314324345820)

### md:srl\_decimal\_round\_(-2293, 34796786765290702298576314324345820, ?M5)

- md:srl\_decimal\_round\_(-2293, 34796786765290702298576314324345820, 34796786765290702298576314324345820)

### md:srl\_decimal\_quotient\_sign(56000000, 1609344, 34796786765290702298576314324345820, ?N5)

- md:srl\_decimal\_quotient\_sign(56000000, 1609344, 34796786765290702298576314324345820, 34796786765290702298576314324345820)

### md:srl\_float\_operand(`decimal(56, 0)`)

No.

### md:shortest(34796786765290702298576314324345820, 33, ?O5)

- md:shortest(34796786765290702298576314324345820, 33, 34.79678676529070229857631432434582)

### md:shortest(3479678676529070229857631432434582, 32, ?P5)

- md:shortest(3479678676529070229857631432434582, 32, 34.79678676529070229857631432434582)

### md:order(34.79678676529070229857631432434582, 35, ?Q5)

- md:order(34.79678676529070229857631432434582, 35, "\<")

### md:srl\_compare(3479678676529070229857631432434582, 3500000000000000000000000000000000, ?R5)

- md:srl\_compare(3479678676529070229857631432434582, 3500000000000000000000000000000000, "\<")

### md:compare(gt, `div(struct('md:native', add(56, 1), [56]), decimal(1609344, 6))`, 35)

Yes.

### md:eval(`div(struct('md:native', add(56, 1), [56]), decimal(1609344, 6))`, ?S5)

- md:eval(`div(struct('md:native', add(56, 1), [56]), decimal(1609344, 6))`, 35.41815795752803626819374850870914)

### md:eval\_args(\[md:native(`add(56, 1)`, \[56\]), 1.609344\], ?T5)

- md:eval\_args(\[md:native(`add(56, 1)`, \[56\]), 1.609344\], \[57, 1.609344\])

### md:eval(md:native(`add(56, 1)`, \[56\]), ?U5)

- md:eval(md:native(`add(56, 1)`, \[56\]), 57)

### md:all\_native(\[56\])

Yes.

### md:apply(div, \[57, 1.609344\], ?V5)

- md:apply(div, \[57, 1.609344\], 35.41815795752803626819374850870914)

### md:calculate(div, \[57, 1.609344\], ?W5)

- md:calculate(div, \[57, 1.609344\], 35.41815795752803626819374850870914)

### md:srl\_calculate(div, `decimal(57, 0)`, 1.609344, `decimal(X5, Y5)`)

- md:srl\_calculate(div, `decimal(57, 0)`, 1.609344, 35.41815795752803626819374850870914)

### md:srl\_decimal\_places(8382, 296875, ?Z5)

- md:srl\_decimal\_places(8382, 296875, 32)

### md:srl\_decimal\_factors(8382, 2, 0, ?A6, ?B6)

- md:srl\_decimal\_factors(8382, 2, 0, 4191, 1)

### md:srl\_decimal\_factors\_(8382, 2, 0, ?C6, ?D6)

- md:srl\_decimal\_factors\_(8382, 2, 0, 4191, 1)

### md:srl\_decimal\_factors\_(4191, 2, 1, ?E6, ?F6)

- md:srl\_decimal\_factors\_(4191, 2, 1, 4191, 1)

### md:srl\_decimal\_precision(4191, 296875, 8382, 1, 0, ?G6)

- md:srl\_decimal\_precision(4191, 296875, 8382, 1, 0, 32)

### md:srl\_length(\["2", "9", "6", "8", "7", "5"\], ?H6)

- md:srl\_length(\["2", "9", "6", "8", "7", "5"\], 6)

### md:srl\_length\_(\["2", "9", "6", "8", "7", "5"\], 0, ?I6)

- md:srl\_length\_(\["2", "9", "6", "8", "7", "5"\], 0, 6)

### md:srl\_length\_(\["9", "6", "8", "7", "5"\], 1, ?J6)

- md:srl\_length\_(\["9", "6", "8", "7", "5"\], 1, 6)

### md:srl\_length\_(\["6", "8", "7", "5"\], 2, ?K6)

- md:srl\_length\_(\["6", "8", "7", "5"\], 2, 6)

### md:srl\_length\_(\["8", "7", "5"\], 3, ?L6)

- md:srl\_length\_(\["8", "7", "5"\], 3, 6)

### md:srl\_length\_(\["7", "5"\], 4, ?M6)

- md:srl\_length\_(\["7", "5"\], 4, 6)

### md:srl\_length(\["8", "3", "8", "2"\], ?N6)

- md:srl\_length(\["8", "3", "8", "2"\], 4)

### md:srl\_length\_(\["8", "3", "8", "2"\], 0, ?O6)

- md:srl\_length\_(\["8", "3", "8", "2"\], 0, 4)

### md:srl\_length\_(\["3", "8", "2"\], 1, ?P6)

- md:srl\_length\_(\["3", "8", "2"\], 1, 4)

### md:srl\_length\_(\["8", "2"\], 2, ?Q6)

- md:srl\_length\_(\["8", "2"\], 2, 4)

### md:srl\_length\_(\["2"\], 3, ?R6)

- md:srl\_length\_(\["2"\], 3, 4)

### md:srl\_decimal\_round(3541815795752803626819374850870913, 7234, 8382, ?S6)

- md:srl\_decimal\_round(3541815795752803626819374850870913, 7234, 8382, 3541815795752803626819374850870914)

### md:srl\_decimal\_round\_(6086, 3541815795752803626819374850870913, ?T6)

- md:srl\_decimal\_round\_(6086, 3541815795752803626819374850870913, 3541815795752803626819374850870914)

### md:srl\_decimal\_quotient\_sign(57000000, 1609344, 3541815795752803626819374850870914, ?U6)

- md:srl\_decimal\_quotient\_sign(57000000, 1609344, 3541815795752803626819374850870914, 3541815795752803626819374850870914)

### md:srl\_float\_operand(`decimal(57, 0)`)

No.

### md:shortest(3541815795752803626819374850870914, 32, ?V6)

- md:shortest(3541815795752803626819374850870914, 32, 35.41815795752803626819374850870914)

### md:order(35.41815795752803626819374850870914, 35, ?W6)

- md:order(35.41815795752803626819374850870914, 35, "\>")

### md:srl\_compare(3541815795752803626819374850870914, 3500000000000000000000000000000000, ?X6)

- md:srl\_compare(3541815795752803626819374850870914, 3500000000000000000000000000000000, "\>")

### check 1 fails(?Y6, ?Z6)

No answers.

### check 1 holds([Ghent to Bruges], 48)

Yes.

### check 1 holds([Ghent to Brussels], 56)

Yes.

### check 2 holds(?A7, ?B7)

- check 2 holds([Ghent to Antwerp], 60)
- check 2 holds([Ghent to Bruges], 48)
- check 2 holds([Ghent to Brussels], 56)

### distance([Ghent to Antwerp], ?C7)

- distance([Ghent to Antwerp], 60)

### md:count(\[60\], ?D7)

- md:count(\[60\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?E7)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?F7)

- md:srl\_compare(1, 1, "=")

### md:count(\[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\], ?G7)

- md:count(\[\[[Ghent to Antwerp], 60\], \[[Ghent to Bruges], 48\], \[[Ghent to Brussels], 56\]\], 3)

### md:count(\[\[[Ghent to Antwerp], 37\], \[[Ghent to Bruges], 30\], \[[Ghent to Brussels], 35\]\], 3)

Yes.

### distance([Ghent to Bruges], ?C7)

- distance([Ghent to Bruges], 48)

### md:count(\[48\], ?D7)

- md:count(\[48\], 1)

### distance([Ghent to Brussels], ?C7)

- distance([Ghent to Brussels], 56)

### md:count(\[56\], ?D7)

- md:count(\[56\], 1)

### check 2 fails(?H7, ?I7)

No answers.

### check 2 holds([Ghent to Antwerp], 60)

Yes.

### check 2 holds([Ghent to Bruges], 48)

Yes.

### check 2 holds([Ghent to Brussels], 56)

Yes.

### distance([Ghent to Bruges], 48)

Yes.

### calculated([Ghent to Bruges], 48)

Yes.

### calculated([Ghent to Brussels], 56)

Yes.

### distance([Ghent to Antwerp], 60)

Yes.

### distance([Ghent to Antwerp], 59)

No.

[Ghent to Bruges]: http://example.org/routes#ghent-bruges
[Ghent to Brussels]: http://example.org/routes#ghent-brussels
[Ghent to Antwerp]: http://example.org/routes#ghent-antwerp
