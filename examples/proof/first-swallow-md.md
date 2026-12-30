# Proof in Logic Markdown

## Answers

### arrival(?year, ?first)

- arrival(2025, 2025-04-09)
- arrival(2026, 2026-04-03)

### firstSeenBy(?year, ?observer)

- firstSeenBy(2025, Bo)
- firstSeenBy(2026, Ada)

### stay(?year, ?days)

- stay(2025, 165)
- stay(2026, 178)

## Check results

### seen(?observer, ?year, ?day)

- [x] seen(Ada, 2025, 2025-04-14)
- [x] seen(Bo, 2025, 2025-04-09)
- [x] seen(Cleo, 2025, 2025-09-21)
- [x] seen(Ada, 2026, 2026-04-03)
- [x] seen(Bo, 2026, 2026-04-11)
- [x] seen(Cleo, 2026, 2026-09-28)

### stay(?year, ?days)

- [x] stay(2025, 165)
- [x] stay(2026, 178)

### firstSeenBy(?year, ?observer)

- [x] firstSeenBy(2025, Bo)
- [x] firstSeenBy(2026, Ada)

## Steps

### question 1(2025, 2025-04-09)

Clause 10, line 41:

?year = 2025, ?first = 2025-04-09

- arrival(2025, 2025-04-09)

### arrival(2025, 2025-04-09)

Clause 7, line 22:

?someone = Ada, ?year = 2025, ?day = 2025-04-14, ?date = ?A, ?observer = ?B, `List0` = \[2025-04-09, 2025-04-14, 2025-09-21\], ?first = 2025-04-09

- seen(Ada, 2025, 2025-04-14)
- every ?A for seen(?B, 2025, ?A), ?date must be a number or a date: \[2025-04-09, 2025-04-14, 2025-09-21\]
- 2025-04-09 = min(\[2025-04-09, 2025-04-14, 2025-09-21\])

### 2025-04-09 = min(\[2025-04-09, 2025-04-14, 2025-09-21\])

Clause 226:

`A` = 2025-04-09, `As` = \[2025-04-14, 2025-09-21\], `V` = 2025-04-09

- md:furthest(min, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-04-09)

### question 1(2026, 2026-04-03)

Clause 10, line 41:

?year = 2026, ?first = 2026-04-03

- arrival(2026, 2026-04-03)

### arrival(2026, 2026-04-03)

Clause 7, line 22:

?someone = Ada, ?year = 2026, ?day = 2026-04-03, ?date = ?A, ?observer = ?B, `List0` = \[2026-04-03, 2026-04-11, 2026-09-28\], ?first = 2026-04-03

- seen(Ada, 2026, 2026-04-03)
- every ?A for seen(?B, 2026, ?A), ?date must be a number or a date: \[2026-04-03, 2026-04-11, 2026-09-28\]
- 2026-04-03 = min(\[2026-04-03, 2026-04-11, 2026-09-28\])

### 2026-04-03 = min(\[2026-04-03, 2026-04-11, 2026-09-28\])

Clause 226:

`A` = 2026-04-03, `As` = \[2026-04-11, 2026-09-28\], `V` = 2026-04-03

- md:furthest(min, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-04-03)

### question 2(2025, Bo)

Clause 12, line 42:

?year = 2025, ?observer = Bo

- firstSeenBy(2025, Bo)

### firstSeenBy(2025, Bo)

Clause 8, line 27:

?year = 2025, ?first = 2025-04-09, ?observer = Bo

- arrival(2025, 2025-04-09)
- seen(Bo, 2025, 2025-04-09)

### question 2(2026, Ada)

Clause 12, line 42:

?year = 2026, ?observer = Ada

- firstSeenBy(2026, Ada)

### firstSeenBy(2026, Ada)

Clause 8, line 27:

?year = 2026, ?first = 2026-04-03, ?observer = Ada

- arrival(2026, 2026-04-03)
- seen(Ada, 2026, 2026-04-03)

### question 3(2025, 165)

Clause 14, line 43:

?year = 2025, ?days = 165

- stay(2025, 165)

### stay(2025, 165)

Clause 9, line 34:

?year = 2025, ?first = 2025-04-09, ?date = ?C, ?observer = ?D, `List0` = \[2025-04-09, 2025-04-14, 2025-09-21\], `Total0` = 2025-09-21, ?days = 165

- arrival(2025, 2025-04-09)
- every ?C for seen(?D, 2025, ?C), ?date must be a number or a date: \[2025-04-09, 2025-04-14, 2025-09-21\]
- 2025-09-21 = max(\[2025-04-09, 2025-04-14, 2025-09-21\])
- ?first must be a number or a date
- 165 = 2025-09-21 - 2025-04-09

### 2025-09-21 = max(\[2025-04-09, 2025-04-14, 2025-09-21\])

Clause 227:

`A` = 2025-04-09, `As` = \[2025-04-14, 2025-09-21\], `V` = 2025-09-21

- md:furthest(max, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-09-21)

### question 3(2026, 178)

Clause 14, line 43:

?year = 2026, ?days = 178

- stay(2026, 178)

### stay(2026, 178)

Clause 9, line 34:

?year = 2026, ?first = 2026-04-03, ?date = ?C, ?observer = ?D, `List0` = \[2026-04-03, 2026-04-11, 2026-09-28\], `Total0` = 2026-09-28, ?days = 178

- arrival(2026, 2026-04-03)
- every ?C for seen(?D, 2026, ?C), ?date must be a number or a date: \[2026-04-03, 2026-04-11, 2026-09-28\]
- 2026-09-28 = max(\[2026-04-03, 2026-04-11, 2026-09-28\])
- ?first must be a number or a date
- 178 = 2026-09-28 - 2026-04-03

### 2026-09-28 = max(\[2026-04-03, 2026-04-11, 2026-09-28\])

Clause 227:

`A` = 2026-04-03, `As` = \[2026-04-11, 2026-09-28\], `V` = 2026-09-28

- md:furthest(max, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-09-28)

### check 1 holds(Ada, 2025, 2025-04-14)

Clause 16, line 49:

?observer = Ada, ?year = 2025, ?day = 2025-04-14, ?first = 2025-04-09

- seen(Ada, 2025, 2025-04-14)
- arrival(2025, 2025-04-09)
- ?day must be a number or a date
- ?first must be a number or a date
- 2025-04-14 \>= 2025-04-09

### check 1 holds(Bo, 2025, 2025-04-09)

Clause 16, line 49:

?observer = Bo, ?year = 2025, ?day = 2025-04-09, ?first = 2025-04-09

- seen(Bo, 2025, 2025-04-09)
- arrival(2025, 2025-04-09)
- ?day must be a number or a date
- ?first must be a number or a date
- 2025-04-09 \>= 2025-04-09

### check 1 holds(Cleo, 2025, 2025-09-21)

Clause 16, line 49:

?observer = Cleo, ?year = 2025, ?day = 2025-09-21, ?first = 2025-04-09

- seen(Cleo, 2025, 2025-09-21)
- arrival(2025, 2025-04-09)
- ?day must be a number or a date
- ?first must be a number or a date
- 2025-09-21 \>= 2025-04-09

### check 1 holds(Ada, 2026, 2026-04-03)

Clause 16, line 49:

?observer = Ada, ?year = 2026, ?day = 2026-04-03, ?first = 2026-04-03

- seen(Ada, 2026, 2026-04-03)
- arrival(2026, 2026-04-03)
- ?day must be a number or a date
- ?first must be a number or a date
- 2026-04-03 \>= 2026-04-03

### check 1 holds(Bo, 2026, 2026-04-11)

Clause 16, line 49:

?observer = Bo, ?year = 2026, ?day = 2026-04-11, ?first = 2026-04-03

- seen(Bo, 2026, 2026-04-11)
- arrival(2026, 2026-04-03)
- ?day must be a number or a date
- ?first must be a number or a date
- 2026-04-11 \>= 2026-04-03

### check 1 holds(Cleo, 2026, 2026-09-28)

Clause 16, line 49:

?observer = Cleo, ?year = 2026, ?day = 2026-09-28, ?first = 2026-04-03

- seen(Cleo, 2026, 2026-09-28)
- arrival(2026, 2026-04-03)
- ?day must be a number or a date
- ?first must be a number or a date
- 2026-09-28 \>= 2026-04-03

### check 2 holds(2025, 165)

Clause 20, line 56:

?year = 2025, ?days = 165, ?first = 2025-04-09, ?observer = Cleo, ?last = 2025-09-21

- stay(2025, 165)
- arrival(2025, 2025-04-09)
- seen(Cleo, 2025, 2025-09-21)
- ?first must be a number or a date
- ?days must be a number or a date
- ?last must be a number or a date
- 2025-04-09 + 165 = 2025-09-21

### check 2 holds(2026, 178)

Clause 20, line 56:

?year = 2026, ?days = 178, ?first = 2026-04-03, ?observer = Cleo, ?last = 2026-09-28

- stay(2026, 178)
- arrival(2026, 2026-04-03)
- seen(Cleo, 2026, 2026-09-28)
- ?first must be a number or a date
- ?days must be a number or a date
- ?last must be a number or a date
- 2026-04-03 + 178 = 2026-09-28

### check 3 holds(2025, Bo)

Clause 24, line 64:

?year = 2025, ?observer = Bo, ?date = ?E, `List0` = \[2025-04-09\], ?own = 2025-04-09, ?date_1 = ?F, ?anybody = ?G, `List1` = \[2025-04-09, 2025-04-14, 2025-09-21\], `Total1` = 2025-04-09

- firstSeenBy(2025, Bo)
- every ?E for seen(Bo, 2025, ?E), ?date must be a number or a date: \[2025-04-09\]
- 2025-04-09 = min(\[2025-04-09\])
- every ?F for seen(?G, 2025, ?F), ?date must be a number or a date: \[2025-04-09, 2025-04-14, 2025-09-21\]
- 2025-04-09 = min(\[2025-04-09, 2025-04-14, 2025-09-21\])
- 2025-04-09 = 2025-04-09

### 2025-04-09 = min(\[2025-04-09\])

Clause 226:

`A` = 2025-04-09, `As` = "\[\]", `V` = 2025-04-09

- md:furthest(min, "\[\]", 2025-04-09, 2025-04-09)

### check 3 holds(2026, Ada)

Clause 24, line 64:

?year = 2026, ?observer = Ada, ?date = ?E, `List0` = \[2026-04-03\], ?own = 2026-04-03, ?date_1 = ?F, ?anybody = ?G, `List1` = \[2026-04-03, 2026-04-11, 2026-09-28\], `Total1` = 2026-04-03

- firstSeenBy(2026, Ada)
- every ?E for seen(Ada, 2026, ?E), ?date must be a number or a date: \[2026-04-03\]
- 2026-04-03 = min(\[2026-04-03\])
- every ?F for seen(?G, 2026, ?F), ?date must be a number or a date: \[2026-04-03, 2026-04-11, 2026-09-28\]
- 2026-04-03 = min(\[2026-04-03, 2026-04-11, 2026-09-28\])
- 2026-04-03 = 2026-04-03

### 2026-04-03 = min(\[2026-04-03\])

Clause 226:

`A` = 2026-04-03, `As` = "\[\]", `V` = 2026-04-03

- md:furthest(min, "\[\]", 2026-04-03, 2026-04-03)

## Derived facts

### question 1(?H, ?I)

- question 1(2025, 2025-04-09)
- question 1(2026, 2026-04-03)

### arrival(?H, ?I)

- arrival(2025, 2025-04-09)
- arrival(2026, 2026-04-03)

### question 2(?H, ?I)

- question 2(2025, Bo)
- question 2(2026, Ada)

### firstSeenBy(?H, ?I)

- firstSeenBy(2025, Bo)
- firstSeenBy(2026, Ada)

### question 3(?H, ?I)

- question 3(2025, 165)
- question 3(2026, 178)

### stay(?H, ?I)

- stay(2025, 165)
- stay(2026, 178)

### check 1 holds(?H, ?I, ?J)

- check 1 holds(Ada, 2025, 2025-04-14)
- check 1 holds(Bo, 2025, 2025-04-09)
- check 1 holds(Cleo, 2025, 2025-09-21)
- check 1 holds(Ada, 2026, 2026-04-03)
- check 1 holds(Bo, 2026, 2026-04-11)
- check 1 holds(Cleo, 2026, 2026-09-28)

### check 1 fails(?H, ?I, ?J)

No answers.

### check 2 holds(?H, ?I)

- check 2 holds(2025, 165)
- check 2 holds(2026, 178)

### check 2 fails(?H, ?I)

No answers.

### check 3 holds(?H, ?I)

- check 3 holds(2025, Bo)
- check 3 holds(2026, Ada)

### check 3 fails(?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(2025, 2025-04-09)
- question 1(2026, 2026-04-03)

### arrival(?C, ?D)

- arrival(2025, 2025-04-09)
- arrival(2026, 2026-04-03)

### md:ordered(2025-04-14)

Yes.

### md:number(2025-04-14)

No.

### md:ordered(2025-04-09)

Yes.

### md:number(2025-04-09)

No.

### md:ordered(2025-09-21)

Yes.

### md:number(2025-09-21)

No.

### md:min(\[2025-04-09, 2025-04-14, 2025-09-21\], ?E)

- md:min(\[2025-04-09, 2025-04-14, 2025-09-21\], 2025-04-09)

### md:ordered(2026-04-03)

Yes.

### md:number(2026-04-03)

No.

### md:ordered(2026-04-11)

Yes.

### md:number(2026-04-11)

No.

### md:ordered(2026-09-28)

Yes.

### md:number(2026-09-28)

No.

### md:min(\[2026-04-03, 2026-04-11, 2026-09-28\], ?E)

- md:min(\[2026-04-03, 2026-04-11, 2026-09-28\], 2026-04-03)

### md:furthest(min, \[2026-04-11, 2026-09-28\], 2026-04-03, ?F)

- md:furthest(min, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-04-03)

### md:run(min, \[2026-04-11, 2026-09-28\], ?G, ?H)

No answers.

### md:further(min, 2026-04-11, 2026-04-03, ?I)

- md:further(min, 2026-04-11, 2026-04-03, 2026-04-03)

### md:order(2026-04-11, 2026-04-03, ?J)

- md:order(2026-04-11, 2026-04-03, "\>")

### md:srl\_compare(20260411, 20260403, ?K)

- md:srl\_compare(20260411, 20260403, "\>")

### md:furthest(min, \[2026-09-28\], 2026-04-03, ?L)

- md:furthest(min, \[2026-09-28\], 2026-04-03, 2026-04-03)

### md:run(min, \[2026-09-28\], ?M, ?N)

No answers.

### md:further(min, 2026-09-28, 2026-04-03, ?O)

- md:further(min, 2026-09-28, 2026-04-03, 2026-04-03)

### md:order(2026-09-28, 2026-04-03, ?P)

- md:order(2026-09-28, 2026-04-03, "\>")

### md:srl\_compare(20260928, 20260403, ?Q)

- md:srl\_compare(20260928, 20260403, "\>")

### md:furthest(min, "\[\]", 2026-04-03, ?R)

- md:furthest(min, "\[\]", 2026-04-03, 2026-04-03)

### md:furthest(min, \[2025-04-14, 2025-09-21\], 2025-04-09, ?S)

- md:furthest(min, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-04-09)

### md:run(min, \[2025-04-14, 2025-09-21\], ?T, ?U)

No answers.

### md:further(min, 2025-04-14, 2025-04-09, ?V)

- md:further(min, 2025-04-14, 2025-04-09, 2025-04-09)

### md:order(2025-04-14, 2025-04-09, ?W)

- md:order(2025-04-14, 2025-04-09, "\>")

### md:srl\_compare(20250414, 20250409, ?X)

- md:srl\_compare(20250414, 20250409, "\>")

### md:furthest(min, \[2025-09-21\], 2025-04-09, ?Y)

- md:furthest(min, \[2025-09-21\], 2025-04-09, 2025-04-09)

### md:run(min, \[2025-09-21\], ?Z, ?A1)

No answers.

### md:further(min, 2025-09-21, 2025-04-09, ?B1)

- md:further(min, 2025-09-21, 2025-04-09, 2025-04-09)

### md:order(2025-09-21, 2025-04-09, ?C1)

- md:order(2025-09-21, 2025-04-09, "\>")

### md:srl\_compare(20250921, 20250409, ?D1)

- md:srl\_compare(20250921, 20250409, "\>")

### md:furthest(min, "\[\]", 2025-04-09, ?E1)

- md:furthest(min, "\[\]", 2025-04-09, 2025-04-09)

### question 2(?F1, ?G1)

- question 2(2025, Bo)
- question 2(2026, Ada)

### firstSeenBy(?H1, ?I1)

- firstSeenBy(2025, Bo)
- firstSeenBy(2026, Ada)

### question 3(?J1, ?K1)

- question 3(2025, 165)
- question 3(2026, 178)

### stay(?L1, ?M1)

- stay(2025, 165)
- stay(2026, 178)

### md:max(\[2025-04-09, 2025-04-14, 2025-09-21\], ?N1)

- md:max(\[2025-04-09, 2025-04-14, 2025-09-21\], 2025-09-21)

### md:is(?O1, md:native(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, \[2025-09-21, 2025-04-09\]))

- md:is(165, md:native(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, \[2025-09-21, 2025-04-09\]))

### md:eval(md:native(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, \[2025-09-21, 2025-04-09\]), ?P1)

- md:eval(md:native(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, \[2025-09-21, 2025-04-09\]), 165)

### md:all\_native(\[2025-09-21, 2025-04-09\])

No.

### md:eval(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, ?Q1)

- md:eval(`sub(struct('$date', 2025, 9, 21), struct('$date', 2025, 4, 9))`, 165)

### md:eval\_args(\[2025-09-21, 2025-04-09\], ?R1)

- md:eval\_args(\[2025-09-21, 2025-04-09\], \[2025-09-21, 2025-04-09\])

### md:apply(sub, \[2025-09-21, 2025-04-09\], ?S1)

- md:apply(sub, \[2025-09-21, 2025-04-09\], 165)

### md:calculate(sub, \[2025-09-21, 2025-04-09\], ?T1)

No answers.

### md:dated(sub, 2025-09-21, 2025-04-09, ?U1)

- md:dated(sub, 2025-09-21, 2025-04-09, 165)

### md:day\_number(2025-09-21, ?V1)

- md:day\_number(2025-09-21, 20352)

### md:day\_number(2025-04-09, ?W1)

- md:day\_number(2025-04-09, 20187)

### md:day\_step(sub, 2025-09-21, 2025-04-09)

Yes.

### md:max(\[2026-04-03, 2026-04-11, 2026-09-28\], ?N1)

- md:max(\[2026-04-03, 2026-04-11, 2026-09-28\], 2026-09-28)

### md:is(?O1, md:native(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, \[2026-09-28, 2026-04-03\]))

- md:is(178, md:native(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, \[2026-09-28, 2026-04-03\]))

### md:eval(md:native(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, \[2026-09-28, 2026-04-03\]), ?X1)

- md:eval(md:native(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, \[2026-09-28, 2026-04-03\]), 178)

### md:all\_native(\[2026-09-28, 2026-04-03\])

No.

### md:eval(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, ?Y1)

- md:eval(`sub(struct('$date', 2026, 9, 28), struct('$date', 2026, 4, 3))`, 178)

### md:eval\_args(\[2026-09-28, 2026-04-03\], ?Z1)

- md:eval\_args(\[2026-09-28, 2026-04-03\], \[2026-09-28, 2026-04-03\])

### md:apply(sub, \[2026-09-28, 2026-04-03\], ?A2)

- md:apply(sub, \[2026-09-28, 2026-04-03\], 178)

### md:calculate(sub, \[2026-09-28, 2026-04-03\], ?B2)

No answers.

### md:dated(sub, 2026-09-28, 2026-04-03, ?C2)

- md:dated(sub, 2026-09-28, 2026-04-03, 178)

### md:day\_number(2026-09-28, ?D2)

- md:day\_number(2026-09-28, 20724)

### md:day\_number(2026-04-03, ?E2)

- md:day\_number(2026-04-03, 20546)

### md:day\_step(sub, 2026-09-28, 2026-04-03)

Yes.

### md:furthest(max, \[2026-04-11, 2026-09-28\], 2026-04-03, ?F2)

- md:furthest(max, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-09-28)

### md:run(max, \[2026-04-11, 2026-09-28\], ?G2, ?H2)

No answers.

### md:further(max, 2026-04-11, 2026-04-03, ?I2)

- md:further(max, 2026-04-11, 2026-04-03, 2026-04-11)

### md:furthest(max, \[2026-09-28\], 2026-04-11, ?J2)

- md:furthest(max, \[2026-09-28\], 2026-04-11, 2026-09-28)

### md:run(max, \[2026-09-28\], ?K2, ?L2)

No answers.

### md:further(max, 2026-09-28, 2026-04-11, ?M2)

- md:further(max, 2026-09-28, 2026-04-11, 2026-09-28)

### md:order(2026-09-28, 2026-04-11, ?N2)

- md:order(2026-09-28, 2026-04-11, "\>")

### md:srl\_compare(20260928, 20260411, ?O2)

- md:srl\_compare(20260928, 20260411, "\>")

### md:furthest(max, "\[\]", 2026-09-28, ?P2)

- md:furthest(max, "\[\]", 2026-09-28, 2026-09-28)

### md:furthest(max, \[2025-04-14, 2025-09-21\], 2025-04-09, ?Q2)

- md:furthest(max, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-09-21)

### md:run(max, \[2025-04-14, 2025-09-21\], ?R2, ?S2)

No answers.

### md:further(max, 2025-04-14, 2025-04-09, ?T2)

- md:further(max, 2025-04-14, 2025-04-09, 2025-04-14)

### md:furthest(max, \[2025-09-21\], 2025-04-14, ?U2)

- md:furthest(max, \[2025-09-21\], 2025-04-14, 2025-09-21)

### md:run(max, \[2025-09-21\], ?V2, ?W2)

No answers.

### md:further(max, 2025-09-21, 2025-04-14, ?X2)

- md:further(max, 2025-09-21, 2025-04-14, 2025-09-21)

### md:order(2025-09-21, 2025-04-14, ?Y2)

- md:order(2025-09-21, 2025-04-14, "\>")

### md:srl\_compare(20250921, 20250414, ?Z2)

- md:srl\_compare(20250921, 20250414, "\>")

### md:furthest(max, "\[\]", 2025-09-21, ?A3)

- md:furthest(max, "\[\]", 2025-09-21, 2025-09-21)

### check 1 holds(?B3, ?C3, ?D3)

- check 1 holds(Ada, 2025, 2025-04-14)
- check 1 holds(Bo, 2025, 2025-04-09)
- check 1 holds(Cleo, 2025, 2025-09-21)
- check 1 holds(Ada, 2026, 2026-04-03)
- check 1 holds(Bo, 2026, 2026-04-11)
- check 1 holds(Cleo, 2026, 2026-09-28)

### arrival(2025, ?E3)

- arrival(2025, 2025-04-09)

### md:compare(ge, 2025-04-14, 2025-04-09)

Yes.

### md:compare(ge, 2025-04-09, 2025-04-09)

Yes.

### md:order(2025-04-09, 2025-04-09, ?F3)

- md:order(2025-04-09, 2025-04-09, "=")

### md:srl\_compare(20250409, 20250409, ?G3)

- md:srl\_compare(20250409, 20250409, "=")

### md:compare(ge, 2025-09-21, 2025-04-09)

Yes.

### arrival(2026, ?E3)

- arrival(2026, 2026-04-03)

### md:compare(ge, 2026-04-03, 2026-04-03)

Yes.

### md:order(2026-04-03, 2026-04-03, ?H3)

- md:order(2026-04-03, 2026-04-03, "=")

### md:srl\_compare(20260403, 20260403, ?I3)

- md:srl\_compare(20260403, 20260403, "=")

### md:compare(ge, 2026-04-11, 2026-04-03)

Yes.

### md:compare(ge, 2026-09-28, 2026-04-03)

Yes.

### check 1 fails(?J3, ?K3, ?L3)

No answers.

### check 1 holds(Ada, 2025, 2025-04-14)

Yes.

### check 1 holds(Bo, 2025, 2025-04-09)

Yes.

### check 1 holds(Cleo, 2025, 2025-09-21)

Yes.

### check 1 holds(Ada, 2026, 2026-04-03)

Yes.

### check 1 holds(Bo, 2026, 2026-04-11)

Yes.

### check 1 holds(Cleo, 2026, 2026-09-28)

Yes.

### check 2 holds(?M3, ?N3)

- check 2 holds(2025, 165)
- check 2 holds(2026, 178)

### md:ordered(165)

Yes.

### md:number(165)

Yes.

### md:compare(eq, md:native(`add(struct('$date', 2025, 4, 9), 165)`, \[2025-04-09, 165\]), 2025-04-14)

No.

### md:eval(md:native(`add(struct('$date', 2025, 4, 9), 165)`, \[2025-04-09, 165\]), ?O3)

- md:eval(md:native(`add(struct('$date', 2025, 4, 9), 165)`, \[2025-04-09, 165\]), 2025-09-21)

### md:all\_native(\[2025-04-09, 165\])

No.

### md:eval(`add(struct('$date', 2025, 4, 9), 165)`, ?P3)

- md:eval(`add(struct('$date', 2025, 4, 9), 165)`, 2025-09-21)

### md:eval\_args(\[2025-04-09, 165\], ?Q3)

- md:eval\_args(\[2025-04-09, 165\], \[2025-04-09, 165\])

### md:apply(add, \[2025-04-09, 165\], ?R3)

- md:apply(add, \[2025-04-09, 165\], 2025-09-21)

### md:calculate(add, \[2025-04-09, 165\], ?S3)

No answers.

### md:dated(add, 2025-04-09, 165, ?T3)

- md:dated(add, 2025-04-09, 165, 2025-09-21)

### md:day\_of(20352, ?U3)

- md:day\_of(20352, 2025-09-21)

### md:date\_of(20352, ?V3)

- md:date\_of(20352, 2025-09-21)

### md:day\_step(add, 2025-04-09, 165)

Yes.

### md:compare(eq, md:native(`add(struct('$date', 2025, 4, 9), 165)`, \[2025-04-09, 165\]), 2025-04-09)

No.

### md:compare(eq, md:native(`add(struct('$date', 2025, 4, 9), 165)`, \[2025-04-09, 165\]), 2025-09-21)

Yes.

### md:order(2025-09-21, 2025-09-21, ?W3)

- md:order(2025-09-21, 2025-09-21, "=")

### md:srl\_compare(20250921, 20250921, ?X3)

- md:srl\_compare(20250921, 20250921, "=")

### md:ordered(178)

Yes.

### md:number(178)

Yes.

### md:compare(eq, md:native(`add(struct('$date', 2026, 4, 3), 178)`, \[2026-04-03, 178\]), 2026-04-03)

No.

### md:eval(md:native(`add(struct('$date', 2026, 4, 3), 178)`, \[2026-04-03, 178\]), ?Y3)

- md:eval(md:native(`add(struct('$date', 2026, 4, 3), 178)`, \[2026-04-03, 178\]), 2026-09-28)

### md:all\_native(\[2026-04-03, 178\])

No.

### md:eval(`add(struct('$date', 2026, 4, 3), 178)`, ?Z3)

- md:eval(`add(struct('$date', 2026, 4, 3), 178)`, 2026-09-28)

### md:eval\_args(\[2026-04-03, 178\], ?A4)

- md:eval\_args(\[2026-04-03, 178\], \[2026-04-03, 178\])

### md:apply(add, \[2026-04-03, 178\], ?B4)

- md:apply(add, \[2026-04-03, 178\], 2026-09-28)

### md:calculate(add, \[2026-04-03, 178\], ?C4)

No answers.

### md:dated(add, 2026-04-03, 178, ?D4)

- md:dated(add, 2026-04-03, 178, 2026-09-28)

### md:day\_of(20724, ?E4)

- md:day\_of(20724, 2026-09-28)

### md:date\_of(20724, ?F4)

- md:date\_of(20724, 2026-09-28)

### md:day\_step(add, 2026-04-03, 178)

Yes.

### md:compare(eq, md:native(`add(struct('$date', 2026, 4, 3), 178)`, \[2026-04-03, 178\]), 2026-04-11)

No.

### md:compare(eq, md:native(`add(struct('$date', 2026, 4, 3), 178)`, \[2026-04-03, 178\]), 2026-09-28)

Yes.

### md:order(2026-09-28, 2026-09-28, ?G4)

- md:order(2026-09-28, 2026-09-28, "=")

### md:srl\_compare(20260928, 20260928, ?H4)

- md:srl\_compare(20260928, 20260928, "=")

### check 2 fails(?I4, ?J4)

No answers.

### check 2 holds(2025, 165)

Yes.

### check 2 holds(2026, 178)

Yes.

### check 3 holds(?K4, ?L4)

- check 3 holds(2025, Bo)
- check 3 holds(2026, Ada)

### md:min(\[2025-04-09\], ?M4)

- md:min(\[2025-04-09\], 2025-04-09)

### md:compare(eq, 2025-04-09, 2025-04-09)

Yes.

### md:min(\[2026-04-03\], ?M4)

- md:min(\[2026-04-03\], 2026-04-03)

### md:compare(eq, 2026-04-03, 2026-04-03)

Yes.

### check 3 fails(?N4, ?O4)

No answers.

### check 3 holds(2025, Bo)

Yes.

### check 3 holds(2026, Ada)

Yes.

### arrival(2025, 2025-04-09)

Yes.

### firstSeenBy(2026, Ada)

Yes.

### stay(2025, 165)

Yes.

### stay(2026, 178)

Yes.

### md:furthest(min, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-04-03)

Yes.

### md:furthest(min, \[2026-09-28\], 2026-04-03, 2026-04-03)

Yes.

### md:furthest(min, "\[\]", 2026-04-03, 2026-04-03)

Yes.

### md:furthest(min, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-04-09)

Yes.

### md:furthest(min, \[2025-09-21\], 2025-04-09, 2025-04-09)

Yes.

### md:furthest(min, "\[\]", 2025-04-09, 2025-04-09)

Yes.

### md:furthest(max, \[2026-04-11, 2026-09-28\], 2026-04-03, 2026-09-28)

Yes.

### md:furthest(max, \[2026-09-28\], 2026-04-11, 2026-09-28)

Yes.

### md:furthest(max, "\[\]", 2026-09-28, 2026-09-28)

Yes.

### md:furthest(max, \[2025-04-14, 2025-09-21\], 2025-04-09, 2025-09-21)

Yes.

### md:furthest(max, \[2025-09-21\], 2025-04-14, 2025-09-21)

Yes.

### md:furthest(max, "\[\]", 2025-09-21, 2025-09-21)

Yes.
