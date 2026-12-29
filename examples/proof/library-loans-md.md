# Proof in Logic Markdown

## Answers

### overdue(?loan)

- overdue([the first loan])

### reminder(?name, ?title, ?cost)

- reminder(Ann, Emma, 15.45)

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

## Derived facts

### question 1(?A)

- question 1([the first loan])

### overdue(?A)

- overdue([the first loan])

### back(?A)

- back([the second loan])

### question 2(?A, ?B, ?C)

- question 2(Ann, Emma, 15.45)

### reminder(?A, ?B, ?C)

- reminder(Ann, Emma, 15.45)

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

### overdue([the first loan])

Yes.

### overdue([the second loan])

No.

### overdue([the third loan])

No.

[the first loan]: https://example.org/library#loan1
[the second loan]: https://example.org/library#loan2
[the third loan]: https://example.org/library#loan3
