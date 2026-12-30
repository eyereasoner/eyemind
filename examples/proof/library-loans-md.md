# Proof in Logic Markdown

## Answers

### overdue(?loan)

- overdue([the first loan])

### reminder(?name, ?title, ?cost)

- reminder(Ann, Emma, 15.45)

## Check results

### overdue(?loan)

- [x] overdue([the first loan])

### overdue(?loan)

- [x] overdue([the first loan])

### reminder(?name, ?title, ?cost)

- [x] reminder(Ann, Emma, 15.45)

## Steps

### question 1([the first loan])

Clause 25, line 63:

?loan = [the first loan]

- overdue([the first loan])

### overdue([the first loan])

Clause 23, line 42:

?loan = [the first loan], ?date = 2026-11-20, ?today = 2026-11-28

- loan([the first loan])
- due([the first loan], 2026-11-20)
- today(2026-11-28)
- ?today must be a number or a date
- ?date must be a number or a date
- 2026-11-28 \> 2026-11-20
- not back([the first loan])

### back([the second loan])

Clause 22, line 38:

?loan = [the second loan], ?date = 2026-11-14

- returned([the second loan], 2026-11-14)

### question 2(Ann, Emma, 15.45)

Clause 27, line 64:

?name = Ann, ?title = Emma, ?cost = 15.45

- reminder(Ann, Emma, 15.45)

### reminder(Ann, Emma, 15.45)

Clause 24, line 50:

?loan = [the first loan], ?member = <https://example.org/library#ann>, ?name = Ann, ?book = <https://example.org/library#emma>, ?title = Emma, ?price = 12.95, ?fee = 2.5, ?cost = 15.45

- overdue([the first loan])
- borrower([the first loan], <https://example.org/library#ann>)
- name(<https://example.org/library#ann>, Ann)
- book([the first loan], <https://example.org/library#emma>)
- title(<https://example.org/library#emma>, Emma)
- price(<https://example.org/library#emma>, 12.95)
- fee(2.5)
- ?price must be a number or a date
- ?fee must be a number or a date
- 15.45 = 12.95 + 2.5

### check 1 holds([the first loan])

Clause 29, line 70:

?loan = [the first loan], ?today = 2026-11-28, ?date = 2026-11-20, ?day = ?A, `List0` = "\[\]", `Total0` = 0

- overdue([the first loan])
- today(2026-11-28)
- due([the first loan], 2026-11-20)
- ?today must be a number or a date
- ?date must be a number or a date
- 2026-11-28 - 2026-11-20 \>= 1
- every ?A for returned([the first loan], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([the first loan])

Clause 33, line 79:

?loan = [the first loan], ?name = ?B, ?title = ?C, ?cost = ?D, `List0` = \[\[Ann, Emma, 15.45\]\], `Total0` = 1, ?any = ?E, `List1` = \[[the first loan]\]

- overdue([the first loan])
- every \[?B, ?C, ?D\] for reminder(?B, ?C, ?D): \[\[Ann, Emma, 15.45\]\]
- 1 = count(\[\[Ann, Emma, 15.45\]\])
- every ?E for overdue(?E): \[[the first loan]\]
- 1 = count(\[[the first loan]\])

### check 3 holds(Ann, Emma, 15.45)

Clause 37, line 85:

?name = Ann, ?title = Emma, ?cost = 15.45, ?book = <https://example.org/library#emma>, ?price = 12.95, ?fee = 2.5

- reminder(Ann, Emma, 15.45)
- title(<https://example.org/library#emma>, Emma)
- price(<https://example.org/library#emma>, 12.95)
- fee(2.5)
- ?cost must be a number or a date
- ?fee must be a number or a date
- ?price must be a number or a date
- 15.45 - 2.5 = 12.95

## Derived facts

### question 1(?F)

- question 1([the first loan])

### overdue(?F)

- overdue([the first loan])

### back(?F)

- back([the second loan])

### question 2(?F, ?G, ?H)

- question 2(Ann, Emma, 15.45)

### reminder(?F, ?G, ?H)

- reminder(Ann, Emma, 15.45)

### check 1 holds(?F)

- check 1 holds([the first loan])

### check 1 fails(?F)

No answers.

### check 2 holds(?F)

- check 2 holds([the first loan])

### check 2 fails(?F)

No answers.

### check 3 holds(?F, ?G, ?H)

- check 3 holds(Ann, Emma, 15.45)

### check 3 fails(?F, ?G, ?H)

No answers.

## Calls

### question 1(?A)

- question 1([the first loan])

### overdue(?B)

- overdue([the first loan])

### md:ordered(2026-11-28)

Yes.

### md:number(2026-11-28)

No.

### md:ordered(2026-11-20)

Yes.

### md:number(2026-11-20)

No.

### md:compare(gt, 2026-11-28, 2026-11-20)

Yes.

### md:order(2026-11-28, 2026-11-20, ?C)

- md:order(2026-11-28, 2026-11-20, "\>")

### md:srl\_compare(20261128, 20261120, ?D)

- md:srl\_compare(20261128, 20261120, "\>")

### back([the first loan])

No.

### md:ordered(2026-11-15)

Yes.

### md:number(2026-11-15)

No.

### md:compare(gt, 2026-11-28, 2026-11-15)

Yes.

### md:order(2026-11-28, 2026-11-15, ?E)

- md:order(2026-11-28, 2026-11-15, "\>")

### md:srl\_compare(20261128, 20261115, ?F)

- md:srl\_compare(20261128, 20261115, "\>")

### back([the second loan])

Yes.

### md:ordered(2026-12-05)

Yes.

### md:number(2026-12-05)

No.

### md:compare(gt, 2026-11-28, 2026-12-05)

No.

### md:order(2026-11-28, 2026-12-05, ?G)

- md:order(2026-11-28, 2026-12-05, "\<")

### md:srl\_compare(20261128, 20261205, ?H)

- md:srl\_compare(20261128, 20261205, "\<")

### question 2(?I, ?J, ?K)

- question 2(Ann, Emma, 15.45)

### reminder(?L, ?M, ?N)

- reminder(Ann, Emma, 15.45)

### md:ordered(12.95)

Yes.

### md:number(12.95)

Yes.

### md:ordered(2.5)

Yes.

### md:number(2.5)

Yes.

### md:is(?O, md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]))

- md:is(15.45, md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]))

### md:eval(md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]), ?P)

- md:eval(md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]), 15.45)

### md:all\_native(\[12.95, 2.5\])

No.

### md:eval(`add(decimal(1295, 2), decimal(25, 1))`, ?Q)

- md:eval(`add(decimal(1295, 2), decimal(25, 1))`, 15.45)

### md:eval\_args(\[12.95, 2.5\], ?R)

- md:eval\_args(\[12.95, 2.5\], \[12.95, 2.5\])

### md:apply(add, \[12.95, 2.5\], ?S)

- md:apply(add, \[12.95, 2.5\], 15.45)

### md:calculate(add, \[12.95, 2.5\], ?T)

- md:calculate(add, \[12.95, 2.5\], 15.45)

### md:shortest(1545, 2, ?U)

- md:shortest(1545, 2, 15.45)

### check 1 holds(?V)

- check 1 holds([the first loan])

### md:compare(ge, md:native(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, \[2026-11-28, 2026-11-20\]), 1)

Yes.

### md:eval(md:native(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, \[2026-11-28, 2026-11-20\]), ?W)

- md:eval(md:native(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, \[2026-11-28, 2026-11-20\]), 8)

### md:all\_native(\[2026-11-28, 2026-11-20\])

No.

### md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, ?X)

- md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, 8)

### md:eval\_args(\[2026-11-28, 2026-11-20\], ?Y)

- md:eval\_args(\[2026-11-28, 2026-11-20\], \[2026-11-28, 2026-11-20\])

### md:apply(sub, \[2026-11-28, 2026-11-20\], ?Z)

- md:apply(sub, \[2026-11-28, 2026-11-20\], 8)

### md:calculate(sub, \[2026-11-28, 2026-11-20\], ?A1)

No answers.

### md:dated(sub, 2026-11-28, 2026-11-20, ?B1)

- md:dated(sub, 2026-11-28, 2026-11-20, 8)

### md:day\_number(2026-11-28, ?C1)

- md:day\_number(2026-11-28, 20785)

### md:day\_number(2026-11-20, ?D1)

- md:day\_number(2026-11-20, 20777)

### md:day\_step(sub, 2026-11-28, 2026-11-20)

Yes.

### md:order(8, 1, ?E1)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?F1)

- md:srl\_compare(8, 1, "\>")

### md:count("\[\]", ?G1)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?H1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?I1)

- md:srl\_compare(0, 0, "=")

### check 1 fails(?J1)

No answers.

### check 1 holds([the first loan])

Yes.

### check 2 holds(?K1)

- check 2 holds([the first loan])

### md:count(\[\[Ann, Emma, 15.45\]\], ?L1)

- md:count(\[\[Ann, Emma, 15.45\]\], 1)

### md:count(\[[the first loan]\], 1)

Yes.

### check 2 fails(?M1)

No answers.

### check 2 holds([the first loan])

Yes.

### check 3 holds(?N1, ?O1, ?P1)

- check 3 holds(Ann, Emma, 15.45)

### md:ordered(15.45)

Yes.

### md:number(15.45)

Yes.

### md:compare(eq, md:native(`sub(decimal(1545, 2), decimal(25, 1))`, \[15.45, 2.5\]), 12.95)

Yes.

### md:eval(md:native(`sub(decimal(1545, 2), decimal(25, 1))`, \[15.45, 2.5\]), ?Q1)

- md:eval(md:native(`sub(decimal(1545, 2), decimal(25, 1))`, \[15.45, 2.5\]), 12.95)

### md:all\_native(\[15.45, 2.5\])

No.

### md:eval(`sub(decimal(1545, 2), decimal(25, 1))`, ?R1)

- md:eval(`sub(decimal(1545, 2), decimal(25, 1))`, 12.95)

### md:eval\_args(\[15.45, 2.5\], ?S1)

- md:eval\_args(\[15.45, 2.5\], \[15.45, 2.5\])

### md:apply(sub, \[15.45, 2.5\], ?T1)

- md:apply(sub, \[15.45, 2.5\], 12.95)

### md:calculate(sub, \[15.45, 2.5\], ?U1)

- md:calculate(sub, \[15.45, 2.5\], 12.95)

### md:shortest(1295, 2, ?V1)

- md:shortest(1295, 2, 12.95)

### md:order(12.95, 12.95, ?W1)

- md:order(12.95, 12.95, "=")

### md:srl\_compare(1295, 1295, ?X1)

- md:srl\_compare(1295, 1295, "=")

### check 3 fails(?Y1, ?Z1, ?A2)

No answers.

### check 3 holds(Ann, Emma, 15.45)

Yes.

### overdue([the first loan])

Yes.

### overdue([the second loan])

No.

### overdue([the third loan])

No.

[the first loan]: https://example.org/library#loan1
[the second loan]: https://example.org/library#loan2
[the third loan]: https://example.org/library#loan3
