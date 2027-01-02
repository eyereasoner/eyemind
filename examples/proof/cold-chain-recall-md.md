# Proof in Logic Markdown

## Answers

### conflict(?handover, ?batch)

- conflict(first, A)

### chosen(?batch, ?meter, ?degrees)

- chosen(A, logger, 9.4)
- chosen(B, logger, 7.5)

### aside(?batch)

- aside(A)

### tell(?place, ?batch)

- tell(north depot, A)
- tell(station shop, A)

### inspect(?batch, ?task)

- inspect(A, some task(A))

## Check results

### chosen(?batch, ?meter, ?degrees)

- [x] chosen(A, logger, 9.4)
- [x] chosen(B, logger, 7.5)

### aside(?batch)

- [x] aside(A)

### tell(?place, ?batch)

- [x] tell(north depot, A)
- [x] tell(station shop, A)

## Steps

### question 1(first, A)

Clause 19, line 79:

?handover = first, ?batch = A

- conflict(first, A)

### conflict(first, A)

Clause 13, line 38:

?n = 43, ?handover = first, ?batch = A, ?one = handheld, ?low = 7.2, ?m = 44, ?other = logger, ?high = 9.4, ?limit = 8

- current(43, first, A, handheld, 7.2)
- current(44, first, A, logger, 9.4)
- limit(8)
- ?low must be a number or a date
- ?limit must be a number or a date
- 7.2 \<= 8
- ?high must be a number or a date
- ?limit must be a number or a date
- 9.4 \> 8

### current(43, first, A, handheld, 7.2)

Clause 12, line 32:

?n = 43, ?handover = first, ?batch = A, ?meter = handheld, ?degrees = 7.2, ?last = 42

- reading(43, first, A, handheld, 7.2)
- handled(42)
- ?n must be a number or a date
- ?last must be a number or a date
- 43 \> 42

### current(44, first, A, logger, 9.4)

Clause 12, line 32:

?n = 44, ?handover = first, ?batch = A, ?meter = logger, ?degrees = 9.4, ?last = 42

- reading(44, first, A, logger, 9.4)
- handled(42)
- ?n must be a number or a date
- ?last must be a number or a date
- 44 \> 42

### current(45, second, B, logger, 7.5)

Clause 12, line 32:

?n = 45, ?handover = second, ?batch = B, ?meter = logger, ?degrees = 7.5, ?last = 42

- reading(45, second, B, logger, 7.5)
- handled(42)
- ?n must be a number or a date
- ?last must be a number or a date
- 45 \> 42

### question 2(A, logger, 9.4)

Clause 21, line 80:

?batch = A, ?meter = logger, ?degrees = 9.4

- chosen(A, logger, 9.4)

### chosen(A, logger, 9.4)

Clause 15, line 54:

?n = 44, ?handover = first, ?batch = A, ?meter = logger, ?degrees = 9.4

- current(44, first, A, logger, 9.4)
- not replaced(44)

### question 2(B, logger, 7.5)

Clause 21, line 80:

?batch = B, ?meter = logger, ?degrees = 7.5

- chosen(B, logger, 7.5)

### chosen(B, logger, 7.5)

Clause 15, line 54:

?n = 45, ?handover = second, ?batch = B, ?meter = logger, ?degrees = 7.5

- current(45, second, B, logger, 7.5)
- not replaced(45)

### replaced(43)

Clause 14, line 46:

?n = 43, ?handover = first, ?batch = A, ?meter = handheld, ?degrees = 7.2, ?m = 44, ?better = logger, ?others = 9.4, ?low = 1, ?high = 2

- current(43, first, A, handheld, 7.2)
- current(44, first, A, logger, 9.4)
- rank(handheld, 1)
- rank(logger, 2)
- ?high must be a number or a date
- ?low must be a number or a date
- 2 \> 1

### question 3(A)

Clause 23, line 81:

?batch = A

- aside(A)

### aside(A)

Clause 16, line 59:

?batch = A, ?meter = logger, ?degrees = 9.4, ?limit = 8

- chosen(A, logger, 9.4)
- limit(8)
- ?degrees must be a number or a date
- ?limit must be a number or a date
- 9.4 \> 8

### question 4(north depot, A)

Clause 25, line 82:

?place = north depot, ?batch = A

- tell(north depot, A)

### tell(north depot, A)

Clause 17, line 65:

?batch = A, ?place = north depot

- aside(A)
- destination(A, north depot)

### question 4(station shop, A)

Clause 25, line 82:

?place = station shop, ?batch = A

- tell(station shop, A)

### tell(station shop, A)

Clause 17, line 65:

?batch = A, ?place = station shop

- aside(A)
- destination(A, station shop)

### question 5(A, some task(A))

Clause 27, line 83:

?batch = A, ?task = some task(A)

- inspect(A, some task(A))

### inspect(A, some task(A))

Clause 18, line 72:

?batch = A, ?task = some task(A)

- aside(A)

### check 1 holds(A, logger, 9.4)

Clause 29, line 89:

?batch = A, ?meter = logger, ?degrees = 9.4, ?n = 44, ?handover = first, ?any = ?A, ?value = ?B, `List0` = \[\[logger, 9.4\]\], `Total0` = 1

- chosen(A, logger, 9.4)
- current(44, first, A, logger, 9.4)
- rank(logger, 2)
- every \[?A, ?B\] for chosen(A, ?A, ?B): \[\[logger, 9.4\]\]
- 1 = count(\[\[logger, 9.4\]\])
- 1 = 1

### check 1 holds(B, logger, 7.5)

Clause 29, line 89:

?batch = B, ?meter = logger, ?degrees = 7.5, ?n = 45, ?handover = second, ?any = ?A, ?value = ?B, `List0` = \[\[logger, 7.5\]\], `Total0` = 1

- chosen(B, logger, 7.5)
- current(45, second, B, logger, 7.5)
- rank(logger, 2)
- every \[?A, ?B\] for chosen(B, ?A, ?B): \[\[logger, 7.5\]\]
- 1 = count(\[\[logger, 7.5\]\])
- 1 = 1

### check 2 holds(A)

Clause 33, line 95:

?batch = A, ?meter = logger, ?degrees = 9.4, ?task = ?C, `List0` = \[some task(A)\], `Total0` = 1

- aside(A)
- chosen(A, logger, 9.4)
- ?degrees must be a number or a date
- 9.4 \> 8
- every ?C for inspect(A, ?C): \[some task(A)\]
- 1 = count(\[some task(A)\])
- 1 = 1

### check 3 holds(north depot, A)

Clause 37, line 101:

?place = north depot, ?batch = A

- tell(north depot, A)
- destination(A, north depot)
- aside(A)

### check 3 holds(station shop, A)

Clause 37, line 101:

?place = station shop, ?batch = A

- tell(station shop, A)
- destination(A, station shop)
- aside(A)

## Derived facts

### question 1(?D, ?E)

- question 1(first, A)

### conflict(?D, ?E)

- conflict(first, A)

### current(?D, ?E, ?F, ?G, ?H)

- current(43, first, A, handheld, 7.2)
- current(44, first, A, logger, 9.4)
- current(45, second, B, logger, 7.5)

### question 2(?D, ?E, ?F)

- question 2(A, logger, 9.4)
- question 2(B, logger, 7.5)

### chosen(?D, ?E, ?F)

- chosen(A, logger, 9.4)
- chosen(B, logger, 7.5)

### replaced(?D)

- replaced(43)

### question 3(?D)

- question 3(A)

### aside(?D)

- aside(A)

### question 4(?D, ?E)

- question 4(north depot, A)
- question 4(station shop, A)

### tell(?D, ?E)

- tell(north depot, A)
- tell(station shop, A)

### question 5(?D, ?E)

- question 5(A, some task(A))

### inspect(?D, ?E)

- inspect(A, some task(A))

### check 1 holds(?D, ?E, ?F)

- check 1 holds(A, logger, 9.4)
- check 1 holds(B, logger, 7.5)

### check 1 fails(?D, ?E, ?F)

No answers.

### check 2 holds(?D)

- check 2 holds(A)

### check 2 fails(?D)

No answers.

### check 3 holds(?D, ?E)

- check 3 holds(north depot, A)
- check 3 holds(station shop, A)

### check 3 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(first, A)

### conflict(?C, ?D)

- conflict(first, A)

### current(?E, ?F, ?G, ?H, ?I)

- current(43, first, A, handheld, 7.2)
- current(44, first, A, logger, 9.4)
- current(45, second, B, logger, 7.5)

### current(?J, first, A, ?K, ?L)

- current(43, first, A, handheld, 7.2)
- current(44, first, A, logger, 9.4)

### md:ordered(7.2)

Yes.

### md:number(7.2)

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(le, 7.2, 8)

Yes.

### md:order(7.2, 8, ?M)

- md:order(7.2, 8, "\<")

### md:srl\_compare(72, 80, ?N)

- md:srl\_compare(72, 80, "\<")

### md:compare(gt, 7.2, 8)

No.

### md:ordered(9.4)

Yes.

### md:number(9.4)

Yes.

### md:compare(gt, 9.4, 8)

Yes.

### md:order(9.4, 8, ?O)

- md:order(9.4, 8, "\>")

### md:srl\_compare(94, 80, ?P)

- md:srl\_compare(94, 80, "\>")

### md:compare(le, 9.4, 8)

No.

### current(?J, second, B, ?K, ?L)

- current(45, second, B, logger, 7.5)

### md:ordered(7.5)

Yes.

### md:number(7.5)

Yes.

### md:compare(le, 7.5, 8)

Yes.

### md:order(7.5, 8, ?Q)

- md:order(7.5, 8, "\<")

### md:srl\_compare(75, 80, ?R)

- md:srl\_compare(75, 80, "\<")

### md:compare(gt, 7.5, 8)

No.

### md:ordered(41)

Yes.

### md:number(41)

Yes.

### md:ordered(42)

Yes.

### md:number(42)

Yes.

### md:compare(gt, 41, 42)

No.

### md:order(41, 42, ?S)

- md:order(41, 42, "\<")

### md:srl\_compare(41, 42, ?T)

- md:srl\_compare(41, 42, "\<")

### md:ordered(43)

Yes.

### md:number(43)

Yes.

### md:compare(gt, 43, 42)

Yes.

### md:order(43, 42, ?U)

- md:order(43, 42, "\>")

### md:srl\_compare(43, 42, ?V)

- md:srl\_compare(43, 42, "\>")

### md:ordered(44)

Yes.

### md:number(44)

Yes.

### md:compare(gt, 44, 42)

Yes.

### md:order(44, 42, ?W)

- md:order(44, 42, "\>")

### md:srl\_compare(44, 42, ?X)

- md:srl\_compare(44, 42, "\>")

### md:ordered(45)

Yes.

### md:number(45)

Yes.

### md:compare(gt, 45, 42)

Yes.

### md:order(45, 42, ?Y)

- md:order(45, 42, "\>")

### md:srl\_compare(45, 42, ?Z)

- md:srl\_compare(45, 42, "\>")

### question 2(?A1, ?B1, ?C1)

- question 2(A, logger, 9.4)
- question 2(B, logger, 7.5)

### chosen(?D1, ?E1, ?F1)

- chosen(A, logger, 9.4)
- chosen(B, logger, 7.5)

### replaced(43)

Yes.

### replaced(44)

No.

### replaced(45)

No.

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(gt, 1, 1)

No.

### md:order(1, 1, ?G1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?H1)

- md:srl\_compare(1, 1, "=")

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 1)

Yes.

### md:order(2, 1, ?I1)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?J1)

- md:srl\_compare(2, 1, "\>")

### md:compare(gt, 1, 2)

No.

### md:order(1, 2, ?K1)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?L1)

- md:srl\_compare(1, 2, "\<")

### md:compare(gt, 2, 2)

No.

### md:order(2, 2, ?M1)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?N1)

- md:srl\_compare(2, 2, "=")

### question 3(?O1)

- question 3(A)

### aside(?P1)

- aside(A)

### question 4(?Q1, ?R1)

- question 4(north depot, A)
- question 4(station shop, A)

### tell(?S1, ?T1)

- tell(north depot, A)
- tell(station shop, A)

### question 5(?U1, ?V1)

- question 5(A, some task(A))

### inspect(?W1, ?X1)

- inspect(A, some task(A))

### check 1 holds(?Y1, ?Z1, ?A2)

- check 1 holds(A, logger, 9.4)
- check 1 holds(B, logger, 7.5)

### current(?B2, ?C2, A, logger, 9.4)

- current(44, first, A, logger, 9.4)

### chosen(A, ?D2, ?E2)

- chosen(A, logger, 9.4)

### md:count(\[\[logger, 9.4\]\], ?F2)

- md:count(\[\[logger, 9.4\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### current(?B2, ?C2, B, logger, 7.5)

- current(45, second, B, logger, 7.5)

### chosen(B, ?D2, ?E2)

- chosen(B, logger, 7.5)

### md:count(\[\[logger, 7.5\]\], ?F2)

- md:count(\[\[logger, 7.5\]\], 1)

### check 1 fails(?G2, ?H2, ?I2)

No answers.

### check 1 holds(A, logger, 9.4)

Yes.

### check 1 holds(B, logger, 7.5)

Yes.

### check 2 holds(?J2)

- check 2 holds(A)

### inspect(A, ?K2)

- inspect(A, some task(A))

### md:count(\[some task(A)\], ?L2)

- md:count(\[some task(A)\], 1)

### check 2 fails(?M2)

No answers.

### check 2 holds(A)

Yes.

### check 3 holds(?N2, ?O2)

- check 3 holds(north depot, A)
- check 3 holds(station shop, A)

### aside(A)

Yes.

### check 3 fails(?P2, ?Q2)

No answers.

### check 3 holds(north depot, A)

Yes.

### check 3 holds(station shop, A)

Yes.

### conflict(first, A)

Yes.

### conflict(second, B)

No.

### chosen(A, logger, 9.4)

Yes.

### chosen(B, logger, 7.5)

Yes.

### tell(north depot, A)

Yes.

### tell(station shop, A)

Yes.

### aside(B)

No.
