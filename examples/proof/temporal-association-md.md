# Proof in Logic Markdown

## Answers

### associated(?person, ?city, ?from, ?to)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### years(?person, ?city, ?number)

- years(Alice, Berlin, 5)

## Check results

### associated(?person, ?city, ?from, ?to)

- [x] associated(Alice, Berlin, 2019, 2020)
- [x] associated(Alice, Berlin, 2023, 2025)

## Steps

### question 1(Alice, Berlin, 2019, 2020)

Clause 6, line 34:

?person = Alice, ?city = Berlin, ?from = 2019, ?to = 2020

- associated(Alice, Berlin, 2019, 2020)

### associated(Alice, Berlin, 2019, 2020)

Clause 4, line 19:

?person = Alice, ?company = CompanyX, ?a = 2018, ?b = 2020, ?city = Berlin, ?c = 2019, ?d = 2026, ?from = 2019, ?to = 2020

- works(Alice, CompanyX, 2018, 2020)
- seat(CompanyX, Berlin, 2019, 2026)
- ?a must be a number
- ?c must be a number
- 2019 = max(2018, 2019)
- ?b must be a number
- ?d must be a number
- 2020 = min(2020, 2026)
- 2019 \<= 2020

### question 1(Alice, Berlin, 2023, 2025)

Clause 6, line 34:

?person = Alice, ?city = Berlin, ?from = 2023, ?to = 2025

- associated(Alice, Berlin, 2023, 2025)

### associated(Alice, Berlin, 2023, 2025)

Clause 4, line 19:

?person = Alice, ?company = CompanyX, ?a = 2023, ?b = 2025, ?city = Berlin, ?c = 2019, ?d = 2026, ?from = 2023, ?to = 2025

- works(Alice, CompanyX, 2023, 2025)
- seat(CompanyX, Berlin, 2019, 2026)
- ?a must be a number
- ?c must be a number
- 2023 = max(2023, 2019)
- ?b must be a number
- ?d must be a number
- 2025 = min(2025, 2026)
- 2023 \<= 2025

### question 2(Alice, Berlin, 5)

Clause 8, line 35:

?person = Alice, ?city = Berlin, ?number = 5

- years(Alice, Berlin, 5)

### years(Alice, Berlin, 5)

Clause 5, line 27:

?person = Alice, ?city = Berlin, ?any = 2019, ?other = 2020, `Value0` = ?A, ?from = ?B, ?to = ?C, `List0` = \[2, 3\], ?number = 5

- associated(Alice, Berlin, 2019, 2020)
- every ?A for associated(Alice, Berlin, ?B, ?C), ?to must be a number, ?from must be a number, ?A = ?C - ?B + 1: \[2, 3\]
- 5 = sum(\[2, 3\])

### 5 = sum(\[2, 3\])

Clause 192:

`L` = \[2, 3\], `N` = 5

- md:added(\[2, 3\], 0, none, 5)

### check 1 holds(Alice, Berlin, 2019, 2020)

Clause 10, line 41:

?person = Alice, ?city = Berlin, ?from = 2019, ?to = 2020, ?company = CompanyX, ?a = 2018, ?b = 2020, ?x = ?D, ?y = ?E, `List0` = \[\[2019, 2020\], \[2023, 2025\]\], `Total0` = 2, ?p = ?F, ?q = ?G, `List1` = \[\[2018, 2020\], \[2023, 2025\]\], `Total1` = 2

- associated(Alice, Berlin, 2019, 2020)
- works(Alice, CompanyX, 2018, 2020)
- ?a must be a number or a date
- ?from must be a number or a date
- 2018 \<= 2019
- ?to must be a number or a date
- ?b must be a number or a date
- 2020 \<= 2020
- every \[?D, ?E\] for associated(Alice, Berlin, ?D, ?E): \[\[2019, 2020\], \[2023, 2025\]\]
- 2 = count(\[\[2019, 2020\], \[2023, 2025\]\])
- every \[?F, ?G\] for works(Alice, CompanyX, ?F, ?G): \[\[2018, 2020\], \[2023, 2025\]\]
- 2 = count(\[\[2018, 2020\], \[2023, 2025\]\])
- 2 \<= 2

### check 1 holds(Alice, Berlin, 2023, 2025)

Clause 10, line 41:

?person = Alice, ?city = Berlin, ?from = 2023, ?to = 2025, ?company = CompanyX, ?a = 2023, ?b = 2025, ?x = ?D, ?y = ?E, `List0` = \[\[2019, 2020\], \[2023, 2025\]\], `Total0` = 2, ?p = ?F, ?q = ?G, `List1` = \[\[2018, 2020\], \[2023, 2025\]\], `Total1` = 2

- associated(Alice, Berlin, 2023, 2025)
- works(Alice, CompanyX, 2023, 2025)
- ?a must be a number or a date
- ?from must be a number or a date
- 2023 \<= 2023
- ?to must be a number or a date
- ?b must be a number or a date
- 2025 \<= 2025
- every \[?D, ?E\] for associated(Alice, Berlin, ?D, ?E): \[\[2019, 2020\], \[2023, 2025\]\]
- 2 = count(\[\[2019, 2020\], \[2023, 2025\]\])
- every \[?F, ?G\] for works(Alice, CompanyX, ?F, ?G): \[\[2018, 2020\], \[2023, 2025\]\]
- 2 = count(\[\[2018, 2020\], \[2023, 2025\]\])
- 2 \<= 2

## Derived facts

### question 1(?H, ?I, ?J, ?K)

- question 1(Alice, Berlin, 2019, 2020)
- question 1(Alice, Berlin, 2023, 2025)

### associated(?H, ?I, ?J, ?K)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### question 2(?H, ?I, ?J)

- question 2(Alice, Berlin, 5)

### years(?H, ?I, ?J)

- years(Alice, Berlin, 5)

### check 1 holds(?H, ?I, ?J, ?K)

- check 1 holds(Alice, Berlin, 2019, 2020)
- check 1 holds(Alice, Berlin, 2023, 2025)

### check 1 fails(?H, ?I, ?J, ?K)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(Alice, Berlin, 2019, 2020)
- question 1(Alice, Berlin, 2023, 2025)

### associated(?E, ?F, ?G, ?H)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### md:number(2018)

Yes.

### md:number(2019)

Yes.

### md:is(?I, `max(2018, 2019)`)

- md:is(2019, `max(2018, 2019)`)

### md:eval(`max(2018, 2019)`, ?J)

- md:eval(`max(2018, 2019)`, 2019)

### md:eval\_args(\[2018, 2019\], ?K)

- md:eval\_args(\[2018, 2019\], \[2018, 2019\])

### md:apply(max, \[2018, 2019\], ?L)

- md:apply(max, \[2018, 2019\], 2019)

### md:calculate(max, \[2018, 2019\], ?M)

- md:calculate(max, \[2018, 2019\], 2019)

### md:order(2018, 2019, ?N)

- md:order(2018, 2019, "\<")

### md:srl\_compare(2018, 2019, ?O)

- md:srl\_compare(2018, 2019, "\<")

### md:number(2020)

Yes.

### md:number(2026)

Yes.

### md:is(?P, `min(2020, 2026)`)

- md:is(2020, `min(2020, 2026)`)

### md:eval(`min(2020, 2026)`, ?Q)

- md:eval(`min(2020, 2026)`, 2020)

### md:eval\_args(\[2020, 2026\], ?R)

- md:eval\_args(\[2020, 2026\], \[2020, 2026\])

### md:apply(min, \[2020, 2026\], ?S)

- md:apply(min, \[2020, 2026\], 2020)

### md:calculate(min, \[2020, 2026\], ?T)

- md:calculate(min, \[2020, 2026\], 2020)

### md:order(2020, 2026, ?U)

- md:order(2020, 2026, "\<")

### md:srl\_compare(2020, 2026, ?V)

- md:srl\_compare(2020, 2026, "\<")

### md:compare(le, 2019, 2020)

Yes.

### md:order(2019, 2020, ?W)

- md:order(2019, 2020, "\<")

### md:srl\_compare(2019, 2020, ?X)

- md:srl\_compare(2019, 2020, "\<")

### md:number(2023)

Yes.

### md:is(?I, `max(2023, 2019)`)

- md:is(2023, `max(2023, 2019)`)

### md:eval(`max(2023, 2019)`, ?Y)

- md:eval(`max(2023, 2019)`, 2023)

### md:eval\_args(\[2023, 2019\], ?Z)

- md:eval\_args(\[2023, 2019\], \[2023, 2019\])

### md:apply(max, \[2023, 2019\], ?A1)

- md:apply(max, \[2023, 2019\], 2023)

### md:calculate(max, \[2023, 2019\], ?B1)

- md:calculate(max, \[2023, 2019\], 2023)

### md:order(2023, 2019, ?C1)

- md:order(2023, 2019, "\>")

### md:srl\_compare(2023, 2019, ?D1)

- md:srl\_compare(2023, 2019, "\>")

### md:number(2025)

Yes.

### md:is(?P, `min(2025, 2026)`)

- md:is(2025, `min(2025, 2026)`)

### md:eval(`min(2025, 2026)`, ?E1)

- md:eval(`min(2025, 2026)`, 2025)

### md:eval\_args(\[2025, 2026\], ?F1)

- md:eval\_args(\[2025, 2026\], \[2025, 2026\])

### md:apply(min, \[2025, 2026\], ?G1)

- md:apply(min, \[2025, 2026\], 2025)

### md:calculate(min, \[2025, 2026\], ?H1)

- md:calculate(min, \[2025, 2026\], 2025)

### md:order(2025, 2026, ?I1)

- md:order(2025, 2026, "\<")

### md:srl\_compare(2025, 2026, ?J1)

- md:srl\_compare(2025, 2026, "\<")

### md:compare(le, 2023, 2025)

Yes.

### md:order(2023, 2025, ?K1)

- md:order(2023, 2025, "\<")

### md:srl\_compare(2023, 2025, ?L1)

- md:srl\_compare(2023, 2025, "\<")

### question 2(?M1, ?N1, ?O1)

- question 2(Alice, Berlin, 5)

### years(?P1, ?Q1, ?R1)

- years(Alice, Berlin, 5)

### associated(Alice, Berlin, ?S1, ?T1)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### md:is(?U1, md:native(`add(sub(2020, 2019), 1)`, \[2020, 2019\]))

- md:is(2, md:native(`add(sub(2020, 2019), 1)`, \[2020, 2019\]))

### md:eval(md:native(`add(sub(2020, 2019), 1)`, \[2020, 2019\]), ?V1)

- md:eval(md:native(`add(sub(2020, 2019), 1)`, \[2020, 2019\]), 2)

### md:all\_native(\[2020, 2019\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?U1, md:native(`add(sub(2025, 2023), 1)`, \[2025, 2023\]))

- md:is(3, md:native(`add(sub(2025, 2023), 1)`, \[2025, 2023\]))

### md:eval(md:native(`add(sub(2025, 2023), 1)`, \[2025, 2023\]), ?W1)

- md:eval(md:native(`add(sub(2025, 2023), 1)`, \[2025, 2023\]), 3)

### md:all\_native(\[2025, 2023\])

Yes.

### md:sum(\[2, 3\], ?X1)

- md:sum(\[2, 3\], 5)

### md:added(\[2, 3\], 0, none, ?Y1)

- md:added(\[2, 3\], 0, none, 5)

### md:run(sum, \[2, 3\], ?Z1, ?A2)

No answers.

### md:number(2)

Yes.

### md:exactly(0, 2, ?B2)

- md:exactly(0, 2, 2)

### md:added(\[3\], 2, none, ?C2)

- md:added(\[3\], 2, none, 5)

### md:run(sum, \[3\], ?D2, ?E2)

No answers.

### md:number(3)

Yes.

### md:exactly(2, 3, ?F2)

- md:exactly(2, 3, 5)

### md:added("\[\]", 5, none, ?G2)

- md:added("\[\]", 5, none, 5)

### check 1 holds(?H2, ?I2, ?J2, ?K2)

- check 1 holds(Alice, Berlin, 2019, 2020)
- check 1 holds(Alice, Berlin, 2023, 2025)

### md:ordered(2018)

Yes.

### md:ordered(2019)

Yes.

### md:compare(le, 2018, 2019)

Yes.

### md:ordered(2020)

Yes.

### md:compare(le, 2020, 2020)

Yes.

### md:order(2020, 2020, ?L2)

- md:order(2020, 2020, "=")

### md:srl\_compare(2020, 2020, ?M2)

- md:srl\_compare(2020, 2020, "=")

### md:count(\[\[2019, 2020\], \[2023, 2025\]\], ?N2)

- md:count(\[\[2019, 2020\], \[2023, 2025\]\], 2)

### md:count(\[\[2018, 2020\], \[2023, 2025\]\], ?O2)

- md:count(\[\[2018, 2020\], \[2023, 2025\]\], 2)

### md:compare(le, 2, 2)

Yes.

### md:order(2, 2, ?P2)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?Q2)

- md:srl\_compare(2, 2, "=")

### md:ordered(2023)

Yes.

### md:compare(le, 2023, 2019)

No.

### md:compare(le, 2018, 2023)

Yes.

### md:order(2018, 2023, ?R2)

- md:order(2018, 2023, "\<")

### md:srl\_compare(2018, 2023, ?S2)

- md:srl\_compare(2018, 2023, "\<")

### md:ordered(2025)

Yes.

### md:compare(le, 2025, 2020)

No.

### md:order(2025, 2020, ?T2)

- md:order(2025, 2020, "\>")

### md:srl\_compare(2025, 2020, ?U2)

- md:srl\_compare(2025, 2020, "\>")

### md:compare(le, 2023, 2023)

Yes.

### md:order(2023, 2023, ?V2)

- md:order(2023, 2023, "=")

### md:srl\_compare(2023, 2023, ?W2)

- md:srl\_compare(2023, 2023, "=")

### md:compare(le, 2025, 2025)

Yes.

### md:order(2025, 2025, ?X2)

- md:order(2025, 2025, "=")

### md:srl\_compare(2025, 2025, ?Y2)

- md:srl\_compare(2025, 2025, "=")

### check 1 fails(?Z2, ?A3, ?B3, ?C3)

No answers.

### check 1 holds(Alice, Berlin, 2019, 2020)

Yes.

### check 1 holds(Alice, Berlin, 2023, 2025)

Yes.

### associated(Alice, Berlin, 2019, 2020)

Yes.

### associated(Alice, Berlin, 2023, 2025)

Yes.

### associated(Alice, Berlin, 2018, 2020)

No.

### years(Alice, Berlin, 5)

Yes.

### md:added(\[2, 3\], 0, none, 5)

Yes.

### md:added(\[3\], 2, none, 5)

Yes.

### md:added("\[\]", 5, none, 5)

Yes.
