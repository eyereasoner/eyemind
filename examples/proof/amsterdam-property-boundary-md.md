# Proof in Logic Markdown

## Answers

### distance(?file, ?centimeters, ?article)

- distance(center tree, 100, local rule 2.75)
- distance(outer tree, 200, BW 5:42)

### meters(?file, ?meters)

- meters(center tree, 1)
- meters(outer tree, 2)

### lacks(?file, ?question, ?item)

- lacks(center tree, may it stay, consent of the neighbor)
- lacks(center tree, can they object, height of the wall)
- lacks(center tree, who pays for damage, day of the notice)
- lacks(outer tree, may it stay, consent of the neighbor)
- lacks(outer tree, can they object, height of the wall)
- lacks(outer tree, who pays for damage, day of the notice)

## Check results

### distance(?file, ?distance, ?article)

- [x] distance(center tree, 100, local rule 2.75)
- [x] distance(outer tree, 200, BW 5:42)

### meters(?file, ?meters)

- [x] meters(center tree, 1)
- [x] meters(outer tree, 2)

### lacks(?file, ?question, ?item)

- [x] lacks(center tree, may it stay, consent of the neighbor)
- [x] lacks(center tree, can they object, height of the wall)
- [x] lacks(center tree, who pays for damage, day of the notice)
- [x] lacks(outer tree, may it stay, consent of the neighbor)
- [x] lacks(outer tree, can they object, height of the wall)
- [x] lacks(outer tree, who pays for damage, day of the notice)

## Steps

### question 1(center tree, 100, local rule 2.75)

Clause 15, line 66:

?file = center tree, ?centimeters = 100, ?article = local rule 2.75

- distance(center tree, 100, local rule 2.75)

### distance(center tree, 100, local rule 2.75)

Clause 11, line 43:

?file = center tree, ?distance = 100, ?article = local rule 2.75

- nearby(center tree, 100, local rule 2.75)

### nearby(center tree, 100, local rule 2.75)

Clause 9, line 31:

?file = center tree, ?plant = tree, ?day = 2024-06-01, ?code = 1012, ?distance = 100, ?from = 1011, ?until = 1018, ?since = 2024-01-01, ?article = local rule 2.75

- file(center tree, tree, 2024-06-01, 1012)
- local(tree, 100, 1011, 1018, 2024-01-01, local rule 2.75)
- ?since must be a number or a date
- ?day must be a number or a date
- 2024-01-01 \<= 2024-06-01
- ?code must be a number or a date
- ?from must be a number or a date
- 1012 \>= 1011
- ?code must be a number or a date
- ?until must be a number or a date
- 1012 \<= 1018

### question 1(outer tree, 200, BW 5:42)

Clause 15, line 66:

?file = outer tree, ?centimeters = 200, ?article = BW 5:42

- distance(outer tree, 200, BW 5:42)

### distance(outer tree, 200, BW 5:42)

Clause 12, line 47:

?file = outer tree, ?plant = tree, ?day = 2024-06-01, ?code = 1019, ?distance = 200, ?article = BW 5:42

- file(outer tree, tree, 2024-06-01, 1019)
- general(tree, 200, BW 5:42)
- not special(outer tree)

### special(center tree)

Clause 10, line 39:

?file = center tree, ?distance = 100, ?article = local rule 2.75

- nearby(center tree, 100, local rule 2.75)

### question 2(center tree, 1)

Clause 17, line 67:

?file = center tree, ?meters = 1

- meters(center tree, 1)

### meters(center tree, 1)

Clause 13, line 53:

?file = center tree, ?distance = 100, ?article = local rule 2.75, ?meters = 1

- distance(center tree, 100, local rule 2.75)
- ?distance must be a number
- 1 = 100 / 100

### question 2(outer tree, 2)

Clause 17, line 67:

?file = outer tree, ?meters = 2

- meters(outer tree, 2)

### meters(outer tree, 2)

Clause 13, line 53:

?file = outer tree, ?distance = 200, ?article = BW 5:42, ?meters = 2

- distance(outer tree, 200, BW 5:42)
- ?distance must be a number
- 2 = 200 / 100

### question 3(center tree, may it stay, consent of the neighbor)

Clause 19, line 68:

?file = center tree, ?question = may it stay, ?item = consent of the neighbor

- lacks(center tree, may it stay, consent of the neighbor)

### lacks(center tree, may it stay, consent of the neighbor)

Clause 14, line 58:

?file = center tree, ?plant = tree, ?day = 2024-06-01, ?code = 1012, ?question = may it stay, ?item = consent of the neighbor

- file(center tree, tree, 2024-06-01, 1012)
- needs(may it stay, consent of the neighbor)
- not received(center tree, consent of the neighbor)

### question 3(center tree, can they object, height of the wall)

Clause 19, line 68:

?file = center tree, ?question = can they object, ?item = height of the wall

- lacks(center tree, can they object, height of the wall)

### lacks(center tree, can they object, height of the wall)

Clause 14, line 58:

?file = center tree, ?plant = tree, ?day = 2024-06-01, ?code = 1012, ?question = can they object, ?item = height of the wall

- file(center tree, tree, 2024-06-01, 1012)
- needs(can they object, height of the wall)
- not received(center tree, height of the wall)

### question 3(center tree, who pays for damage, day of the notice)

Clause 19, line 68:

?file = center tree, ?question = who pays for damage, ?item = day of the notice

- lacks(center tree, who pays for damage, day of the notice)

### lacks(center tree, who pays for damage, day of the notice)

Clause 14, line 58:

?file = center tree, ?plant = tree, ?day = 2024-06-01, ?code = 1012, ?question = who pays for damage, ?item = day of the notice

- file(center tree, tree, 2024-06-01, 1012)
- needs(who pays for damage, day of the notice)
- not received(center tree, day of the notice)

### question 3(outer tree, may it stay, consent of the neighbor)

Clause 19, line 68:

?file = outer tree, ?question = may it stay, ?item = consent of the neighbor

- lacks(outer tree, may it stay, consent of the neighbor)

### lacks(outer tree, may it stay, consent of the neighbor)

Clause 14, line 58:

?file = outer tree, ?plant = tree, ?day = 2024-06-01, ?code = 1019, ?question = may it stay, ?item = consent of the neighbor

- file(outer tree, tree, 2024-06-01, 1019)
- needs(may it stay, consent of the neighbor)
- not received(outer tree, consent of the neighbor)

### question 3(outer tree, can they object, height of the wall)

Clause 19, line 68:

?file = outer tree, ?question = can they object, ?item = height of the wall

- lacks(outer tree, can they object, height of the wall)

### lacks(outer tree, can they object, height of the wall)

Clause 14, line 58:

?file = outer tree, ?plant = tree, ?day = 2024-06-01, ?code = 1019, ?question = can they object, ?item = height of the wall

- file(outer tree, tree, 2024-06-01, 1019)
- needs(can they object, height of the wall)
- not received(outer tree, height of the wall)

### question 3(outer tree, who pays for damage, day of the notice)

Clause 19, line 68:

?file = outer tree, ?question = who pays for damage, ?item = day of the notice

- lacks(outer tree, who pays for damage, day of the notice)

### lacks(outer tree, who pays for damage, day of the notice)

Clause 14, line 58:

?file = outer tree, ?plant = tree, ?day = 2024-06-01, ?code = 1019, ?question = who pays for damage, ?item = day of the notice

- file(outer tree, tree, 2024-06-01, 1019)
- needs(who pays for damage, day of the notice)
- not received(outer tree, day of the notice)

### check 1 holds(center tree, 100, local rule 2.75)

Clause 21, line 74:

?file = center tree, ?distance = 100, ?article = local rule 2.75, ?most = 200, ?law = BW 5:42, ?any = ?A, ?some = ?B, `List0` = \[\[100, local rule 2.75\]\], `Total0` = 1

- distance(center tree, 100, local rule 2.75)
- general(tree, 200, BW 5:42)
- every \[?A, ?B\] for distance(center tree, ?A, ?B): \[\[100, local rule 2.75\]\]
- 1 = count(\[\[100, local rule 2.75\]\])
- 1 = 1
- ?distance must be a number or a date
- ?most must be a number or a date
- 100 \<= 200

### check 1 holds(outer tree, 200, BW 5:42)

Clause 21, line 74:

?file = outer tree, ?distance = 200, ?article = BW 5:42, ?most = 200, ?law = BW 5:42, ?any = ?A, ?some = ?B, `List0` = \[\[200, BW 5:42\]\], `Total0` = 1

- distance(outer tree, 200, BW 5:42)
- general(tree, 200, BW 5:42)
- every \[?A, ?B\] for distance(outer tree, ?A, ?B): \[\[200, BW 5:42\]\]
- 1 = count(\[\[200, BW 5:42\]\])
- 1 = 1
- ?distance must be a number or a date
- ?most must be a number or a date
- 200 \<= 200

### check 2 holds(center tree, 1)

Clause 25, line 80:

?file = center tree, ?meters = 1, ?distance = 100, ?article = local rule 2.75

- meters(center tree, 1)
- distance(center tree, 100, local rule 2.75)
- ?meters must be a number
- ?distance must be a number or a date
- 1 \* 100 = 100

### check 2 holds(outer tree, 2)

Clause 25, line 80:

?file = outer tree, ?meters = 2, ?distance = 200, ?article = BW 5:42

- meters(outer tree, 2)
- distance(outer tree, 200, BW 5:42)
- ?meters must be a number
- ?distance must be a number or a date
- 2 \* 100 = 200

### check 3 holds(center tree, may it stay, consent of the neighbor)

Clause 29, line 85:

?file = center tree, ?question = may it stay, ?item = consent of the neighbor, `List0` = "\[\]", `Total0` = 0

- lacks(center tree, may it stay, consent of the neighbor)
- needs(may it stay, consent of the neighbor)
- every "\[\]" for received(center tree, consent of the neighbor): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(center tree, can they object, height of the wall)

Clause 29, line 85:

?file = center tree, ?question = can they object, ?item = height of the wall, `List0` = "\[\]", `Total0` = 0

- lacks(center tree, can they object, height of the wall)
- needs(can they object, height of the wall)
- every "\[\]" for received(center tree, height of the wall): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(center tree, who pays for damage, day of the notice)

Clause 29, line 85:

?file = center tree, ?question = who pays for damage, ?item = day of the notice, `List0` = "\[\]", `Total0` = 0

- lacks(center tree, who pays for damage, day of the notice)
- needs(who pays for damage, day of the notice)
- every "\[\]" for received(center tree, day of the notice): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(outer tree, may it stay, consent of the neighbor)

Clause 29, line 85:

?file = outer tree, ?question = may it stay, ?item = consent of the neighbor, `List0` = "\[\]", `Total0` = 0

- lacks(outer tree, may it stay, consent of the neighbor)
- needs(may it stay, consent of the neighbor)
- every "\[\]" for received(outer tree, consent of the neighbor): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(outer tree, can they object, height of the wall)

Clause 29, line 85:

?file = outer tree, ?question = can they object, ?item = height of the wall, `List0` = "\[\]", `Total0` = 0

- lacks(outer tree, can they object, height of the wall)
- needs(can they object, height of the wall)
- every "\[\]" for received(outer tree, height of the wall): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(outer tree, who pays for damage, day of the notice)

Clause 29, line 85:

?file = outer tree, ?question = who pays for damage, ?item = day of the notice, `List0` = "\[\]", `Total0` = 0

- lacks(outer tree, who pays for damage, day of the notice)
- needs(who pays for damage, day of the notice)
- every "\[\]" for received(outer tree, day of the notice): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(center tree, 100, local rule 2.75)
- question 1(outer tree, 200, BW 5:42)

### distance(?C, ?D, ?E)

- distance(center tree, 100, local rule 2.75)
- distance(outer tree, 200, BW 5:42)

### nearby(?C, ?D, ?E)

- nearby(center tree, 100, local rule 2.75)

### special(?C)

- special(center tree)

### question 2(?C, ?D)

- question 2(center tree, 1)
- question 2(outer tree, 2)

### meters(?C, ?D)

- meters(center tree, 1)
- meters(outer tree, 2)

### question 3(?C, ?D, ?E)

- question 3(center tree, may it stay, consent of the neighbor)
- question 3(center tree, can they object, height of the wall)
- question 3(center tree, who pays for damage, day of the notice)
- question 3(outer tree, may it stay, consent of the neighbor)
- question 3(outer tree, can they object, height of the wall)
- question 3(outer tree, who pays for damage, day of the notice)

### lacks(?C, ?D, ?E)

- lacks(center tree, may it stay, consent of the neighbor)
- lacks(center tree, can they object, height of the wall)
- lacks(center tree, who pays for damage, day of the notice)
- lacks(outer tree, may it stay, consent of the neighbor)
- lacks(outer tree, can they object, height of the wall)
- lacks(outer tree, who pays for damage, day of the notice)

### check 1 holds(?C, ?D, ?E)

- check 1 holds(center tree, 100, local rule 2.75)
- check 1 holds(outer tree, 200, BW 5:42)

### check 1 fails(?C, ?D, ?E)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(center tree, 1)
- check 2 holds(outer tree, 2)

### check 2 fails(?C, ?D)

No answers.

### check 3 holds(?C, ?D, ?E)

- check 3 holds(center tree, may it stay, consent of the neighbor)
- check 3 holds(center tree, can they object, height of the wall)
- check 3 holds(center tree, who pays for damage, day of the notice)
- check 3 holds(outer tree, may it stay, consent of the neighbor)
- check 3 holds(outer tree, can they object, height of the wall)
- check 3 holds(outer tree, who pays for damage, day of the notice)

### check 3 fails(?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(center tree, 100, local rule 2.75)
- question 1(outer tree, 200, BW 5:42)

### distance(?D, ?E, ?F)

- distance(center tree, 100, local rule 2.75)
- distance(outer tree, 200, BW 5:42)

### nearby(?G, ?H, ?I)

- nearby(center tree, 100, local rule 2.75)

### special(center tree)

Yes.

### special(outer tree)

No.

### md:ordered(2024-01-01)

Yes.

### md:number(2024-01-01)

No.

### md:ordered(2024-06-01)

Yes.

### md:number(2024-06-01)

No.

### md:compare(le, 2024-01-01, 2024-06-01)

Yes.

### md:order(2024-01-01, 2024-06-01, ?J)

- md:order(2024-01-01, 2024-06-01, "\<")

### md:srl\_compare(20240101, 20240601, ?K)

- md:srl\_compare(20240101, 20240601, "\<")

### md:ordered(1012)

Yes.

### md:number(1012)

Yes.

### md:ordered(1011)

Yes.

### md:number(1011)

Yes.

### md:compare(ge, 1012, 1011)

Yes.

### md:order(1012, 1011, ?L)

- md:order(1012, 1011, "\>")

### md:srl\_compare(1012, 1011, ?M)

- md:srl\_compare(1012, 1011, "\>")

### md:ordered(1018)

Yes.

### md:number(1018)

Yes.

### md:compare(le, 1012, 1018)

Yes.

### md:order(1012, 1018, ?N)

- md:order(1012, 1018, "\<")

### md:srl\_compare(1012, 1018, ?O)

- md:srl\_compare(1012, 1018, "\<")

### md:ordered(1019)

Yes.

### md:number(1019)

Yes.

### md:compare(ge, 1019, 1011)

Yes.

### md:order(1019, 1011, ?P)

- md:order(1019, 1011, "\>")

### md:srl\_compare(1019, 1011, ?Q)

- md:srl\_compare(1019, 1011, "\>")

### md:compare(le, 1019, 1018)

No.

### md:order(1019, 1018, ?R)

- md:order(1019, 1018, "\>")

### md:srl\_compare(1019, 1018, ?S)

- md:srl\_compare(1019, 1018, "\>")

### question 2(?T, ?U)

- question 2(center tree, 1)
- question 2(outer tree, 2)

### meters(?V, ?W)

- meters(center tree, 1)
- meters(outer tree, 2)

### md:number(100)

Yes.

### md:is(?X, `div(100, 100)`)

- md:is(1, `div(100, 100)`)

### md:eval(`div(100, 100)`, ?Y)

- md:eval(`div(100, 100)`, 1)

### md:eval\_args(\[100, 100\], ?Z)

- md:eval\_args(\[100, 100\], \[100, 100\])

### md:apply(div, \[100, 100\], ?A1)

- md:apply(div, \[100, 100\], 1)

### md:calculate(div, \[100, 100\], ?B1)

- md:calculate(div, \[100, 100\], 1)

### md:srl\_calculate(div, `decimal(100, 0)`, `decimal(100, 0)`, `decimal(C1, D1)`)

- md:srl\_calculate(div, `decimal(100, 0)`, `decimal(100, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?E1)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?F1, ?G1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?J1, ?K1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?L1, ?M1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?N1)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?O1)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?P1)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(100, 100, 1, ?Q1)

- md:srl\_decimal\_quotient\_sign(100, 100, 1, 1)

### md:srl\_float\_operand(`decimal(100, 0)`)

No.

### md:shortest(1, 0, ?R1)

- md:shortest(1, 0, 1)

### md:number(200)

Yes.

### md:is(?X, `div(200, 100)`)

- md:is(2, `div(200, 100)`)

### md:eval(`div(200, 100)`, ?S1)

- md:eval(`div(200, 100)`, 2)

### md:eval\_args(\[200, 100\], ?T1)

- md:eval\_args(\[200, 100\], \[200, 100\])

### md:apply(div, \[200, 100\], ?U1)

- md:apply(div, \[200, 100\], 2)

### md:calculate(div, \[200, 100\], ?V1)

- md:calculate(div, \[200, 100\], 2)

### md:srl\_calculate(div, `decimal(200, 0)`, `decimal(100, 0)`, `decimal(W1, X1)`)

- md:srl\_calculate(div, `decimal(200, 0)`, `decimal(100, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?Y1)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?Z1)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?A2)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?B2)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(200, 100, 2, ?C2)

- md:srl\_decimal\_quotient\_sign(200, 100, 2, 2)

### md:srl\_float\_operand(`decimal(200, 0)`)

No.

### md:shortest(2, 0, ?D2)

- md:shortest(2, 0, 2)

### question 3(?E2, ?F2, ?G2)

- question 3(center tree, may it stay, consent of the neighbor)
- question 3(center tree, can they object, height of the wall)
- question 3(center tree, who pays for damage, day of the notice)
- question 3(outer tree, may it stay, consent of the neighbor)
- question 3(outer tree, can they object, height of the wall)
- question 3(outer tree, who pays for damage, day of the notice)

### lacks(?H2, ?I2, ?J2)

- lacks(center tree, may it stay, consent of the neighbor)
- lacks(center tree, can they object, height of the wall)
- lacks(center tree, who pays for damage, day of the notice)
- lacks(outer tree, may it stay, consent of the neighbor)
- lacks(outer tree, can they object, height of the wall)
- lacks(outer tree, who pays for damage, day of the notice)

### check 1 holds(?K2, ?L2, ?M2)

- check 1 holds(center tree, 100, local rule 2.75)
- check 1 holds(outer tree, 200, BW 5:42)

### distance(center tree, ?N2, ?O2)

- distance(center tree, 100, local rule 2.75)

### md:count(\[\[100, local rule 2.75\]\], ?P2)

- md:count(\[\[100, local rule 2.75\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?Q2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?R2)

- md:srl\_compare(1, 1, "=")

### md:ordered(100)

Yes.

### md:ordered(200)

Yes.

### md:compare(le, 100, 200)

Yes.

### md:order(100, 200, ?S2)

- md:order(100, 200, "\<")

### md:srl\_compare(100, 200, ?T2)

- md:srl\_compare(100, 200, "\<")

### distance(outer tree, ?N2, ?O2)

- distance(outer tree, 200, BW 5:42)

### md:count(\[\[200, BW 5:42\]\], ?P2)

- md:count(\[\[200, BW 5:42\]\], 1)

### md:compare(le, 200, 200)

Yes.

### md:order(200, 200, ?U2)

- md:order(200, 200, "=")

### md:srl\_compare(200, 200, ?V2)

- md:srl\_compare(200, 200, "=")

### check 1 fails(?W2, ?X2, ?Y2)

No answers.

### check 1 holds(center tree, 100, local rule 2.75)

Yes.

### check 1 holds(outer tree, 200, BW 5:42)

Yes.

### check 2 holds(?Z2, ?A3)

- check 2 holds(center tree, 1)
- check 2 holds(outer tree, 2)

### md:number(1)

Yes.

### md:compare(eq, md:native(`mul(1, 100)`, \[1\]), 100)

Yes.

### md:eval(md:native(`mul(1, 100)`, \[1\]), ?B3)

- md:eval(md:native(`mul(1, 100)`, \[1\]), 100)

### md:all\_native(\[1\])

Yes.

### md:order(100, 100, ?C3)

- md:order(100, 100, "=")

### md:srl\_compare(100, 100, ?D3)

- md:srl\_compare(100, 100, "=")

### md:number(2)

Yes.

### md:compare(eq, md:native(`mul(2, 100)`, \[2\]), 200)

Yes.

### md:eval(md:native(`mul(2, 100)`, \[2\]), ?E3)

- md:eval(md:native(`mul(2, 100)`, \[2\]), 200)

### md:all\_native(\[2\])

Yes.

### check 2 fails(?F3, ?G3)

No answers.

### check 2 holds(center tree, 1)

Yes.

### check 2 holds(outer tree, 2)

Yes.

### check 3 holds(?H3, ?I3, ?J3)

- check 3 holds(center tree, may it stay, consent of the neighbor)
- check 3 holds(center tree, can they object, height of the wall)
- check 3 holds(center tree, who pays for damage, day of the notice)
- check 3 holds(outer tree, may it stay, consent of the neighbor)
- check 3 holds(outer tree, can they object, height of the wall)
- check 3 holds(outer tree, who pays for damage, day of the notice)

### md:count("\[\]", ?K3)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?L3)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?M3)

- md:srl\_compare(0, 0, "=")

### check 3 fails(?N3, ?O3, ?P3)

No answers.

### check 3 holds(center tree, may it stay, consent of the neighbor)

Yes.

### check 3 holds(center tree, can they object, height of the wall)

Yes.

### check 3 holds(center tree, who pays for damage, day of the notice)

Yes.

### check 3 holds(outer tree, may it stay, consent of the neighbor)

Yes.

### check 3 holds(outer tree, can they object, height of the wall)

Yes.

### check 3 holds(outer tree, who pays for damage, day of the notice)

Yes.

### distance(center tree, 100, local rule 2.75)

Yes.

### distance(outer tree, 200, BW 5:42)

Yes.

### meters(center tree, 1)

Yes.

### lacks(center tree, may it stay, consent of the neighbor)

Yes.

### lacks(outer tree, who pays for damage, day of the notice)

Yes.
